"use client";

import { useCallback, useEffect, useRef, useState, useMemo } from "react";
import { ChevronDown, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGetCurrentUser, useGetOtherUserFromMatch } from "@/hooks/user-hook";
import { ChatHeaderSkeleton } from "@/components/messages/chat-header-skeleton";
import { CharHeader } from "@/components/messages/char-header";
import { Message } from "@/types/supabase/room";
import { useMessage } from "@/store/message";
import { v4 as uuidv4 } from "uuid";
import { useSendMessage } from "@/hooks/room-hook";
import useSupabaseBrowser from "@/utils/supabase/browser-client";
import { decryptText, encryptText, formatTime } from "@/utils/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ChatSkeleton } from "@/components/messages/chat-skeleton";

export function Chat({ matchId, roomId }: { matchId: string; roomId: string }) {
  const {
    addMessage,
    messages: globalMessage,
    nextPage,
    hasMore,
  } = useMessage((state) => state);

  const messages = globalMessage[matchId] || [];
  const hasMoreMessages = hasMore[matchId] || false;
  const loadingRef = useRef<HTMLDivElement>(null);
  const prevScrollHeight = useRef<number>(0);
  const isLoadingMore = useRef<boolean>(false);

  const { data: currentUser } = useGetCurrentUser();
  const me = currentUser?.id;
  const { data: receiver, isLoading: isReceiverLoading } =
    useGetOtherUserFromMatch({ matchId, roomId });
  const sendMessage = useSendMessage();

  const [newMessage, setNewMessage] = useState("");
  const [showScrollDown, setShowScrollDown] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [reachedBottom, setReachedBottom] = useState(false);

  const scrollToBottom = useCallback(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, []);

  // Initial scroll to bottom
  useEffect(() => {
    if (messages.length > 0) {
      // For both initial load and navigation
      const timeoutId = setTimeout(scrollToBottom, 0);
      return () => clearTimeout(timeoutId);
    }
  }, [messages, scrollToBottom]);

  // Preserve scroll position when loading older messages
  useEffect(() => {
    if (
      chatContainerRef.current &&
      prevScrollHeight.current &&
      isLoadingMore.current
    ) {
      const newScrollHeight = chatContainerRef.current.scrollHeight;
      const scrollDiff = newScrollHeight - prevScrollHeight.current;
      chatContainerRef.current.scrollTop = scrollDiff;
      prevScrollHeight.current = newScrollHeight;
      isLoadingMore.current = false;
    }
  }, [messages]);

  // Set up intersection observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];
        if (firstEntry.isIntersecting && hasMoreMessages) {
          if (chatContainerRef.current) {
            prevScrollHeight.current = chatContainerRef.current.scrollHeight;
            isLoadingMore.current = true;
          }
          nextPage(roomId);
        }
      },
      { threshold: 0.1 },
    );

    const currentLoadingRef = loadingRef.current;
    if (currentLoadingRef) {
      observer.observe(currentLoadingRef);
    }

    return () => {
      if (currentLoadingRef) {
        observer.unobserve(currentLoadingRef);
      }
    };
  }, [hasMoreMessages, roomId]);

  // Memoize date formatting functions to prevent unnecessary recalculations
  const formatDate = useCallback((dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    }

    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }, []);

  // Memoize grouped messages to prevent unnecessary recalculations
  const groupedMessages = useMemo(() => {
    const groups: { [key: string]: Message[] } = {};
    messages.forEach((message) => {
      const date = new Date(message.created_at).toISOString().split("T")[0];
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(message);
    });
    return groups;
  }, [messages]);

  // Memoize scroll handler to prevent unnecessary re-renders
  const handleScroll = useCallback(() => {
    if (!chatContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    const isNotAtBottom = scrollHeight - scrollTop - clientHeight > 100;
    setShowScrollDown(isNotAtBottom);

    const isAtBottom = Math.abs(scrollHeight - scrollTop - clientHeight) < 10;
    setReachedBottom(isAtBottom);
  }, []);

  // Memoize submit handler
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !me) return;

    const message: Message = {
      id: uuidv4(),
      text: encryptText(newMessage),
      send_by: me,
      match_id: matchId,
      created_at: new Date().toISOString(),
    };

    addMessage(matchId, message);
    setNewMessage("");

    try {
      await sendMessage.mutateAsync({ roomId, message });
      scrollToBottom();

      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } catch (error) {
      console.error('Error sending message:', error);
    }
  }, [newMessage, me, matchId, addMessage, sendMessage, roomId, scrollToBottom]);

  // Memoize message rendering component
  const MessageBubble = useCallback(({ message, index }: { message: Message, index: number }) => (
    <div
      className={`flex message-container opacity-0 transition-all duration-300 ${message.send_by === me ? "justify-end" : "justify-start"
        } mt-1`}
      style={{
        animation: "fadeIn 0.3s ease-in-out forwards",
        animationDelay: `${index * 0.05}s`,
      }}
    >
      <div
        className={`max-w-[75%] px-4 py-2 break-words whitespace-pre-wrap ${message.send_by === me
          ? "bg-[#FFD7C6] rounded-t-2xl rounded-l-2xl rounded-br-lg"
          : "bg-[#FFE6E6] rounded-t-2xl rounded-r-2xl rounded-bl-lg"
          }`}
      >
        <p className="text-[15px] break-words">{decryptText(message.text)}</p>
        <p className="text-[11px] text-gray-500 mt-1">{formatTime(message.created_at)}</p>
      </div>
    </div>
  ), [me]);

  const supabase = useSupabaseBrowser();
  useEffect(() => {
    const channelName = `room_${roomId}_${matchId}`;
    const table = "message";
    const schema = "room_" + roomId;
    const channel = supabase
      .channel(channelName)
      .on(
        "postgres_changes",
        { event: "INSERT", schema, table },
        async (payload) => {
          console.log("payload", payload);
          const newMessage = payload.new as Message;
          if (newMessage.match_id !== matchId || newMessage.send_by === me)
            return;
          addMessage(matchId, newMessage);
        },
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [messages]);

  useEffect(() => {
    const chatContainer = chatContainerRef.current;
    if (chatContainer) {
      chatContainer.addEventListener("scroll", handleScroll);
      return () => chatContainer.removeEventListener("scroll", handleScroll);
    }
  }, []);

  // Initial focus effect
  useEffect(() => {
    // Focus the input when component mounts
    const timer = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Re-focus when disabled state changes
  useEffect(() => {
    if (!isReceiverLoading && receiver && !sendMessage.isPending) {
      inputRef.current?.focus();
    }
  }, [isReceiverLoading, receiver, sendMessage.isPending]);

  return (
    <div className="flex flex-col h-screen bg-pink-50">
      <header className="flex items-center p-4 border-b bg-[#F7EAEE]">
        {isReceiverLoading || !receiver ? (
          <ChatHeaderSkeleton />
        ) : (
          <CharHeader user={receiver} roomId={roomId} />
        )}
      </header>

      <div
        ref={chatContainerRef}
        className="flex-1 overflow-auto p-4 pb-16 relative scroll-smooth bg-white"
      >
        {isReceiverLoading || !currentUser ? (
          <ChatSkeleton />
        ) : (
          <div className="space-y-4 ">
            {Object.entries(groupedMessages).map(([date, dateMessages]) => (
              <div key={date}>
                <div className="flex justify-center my-4">
                  <div className="bg-white/80 backdrop-blur-sm px-4 py-1 rounded-full text-sm text-gray-600">
                    {formatDate(date)}
                  </div>
                </div>
                {dateMessages.map((message, i) => (
                  <MessageBubble key={`${message.id}-${i}`} message={message} index={i} />
                ))}
              </div>
            ))}
          </div>
        )}

        <div ref={messagesEndRef} />

        <AnimatePresence>
          {reachedBottom && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 25
              }}
              className="fixed bottom-[90px] left-1/2 transform -translate-x-1/2"
            >
              <div className="h-[3px] w-10 rounded-full bg-gray-400/30 backdrop-blur" />
            </motion.div>
          )}
        </AnimatePresence>

        {showScrollDown && (
          <button
            onClick={scrollToBottom}
            className="fixed bottom-[80px] right-4 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-2 text-gray-600 hover:bg-white transition-all z-10"
          >
            <ChevronDown className="h-6 w-6" />
          </button>
        )}
      </div>

      <footer className="p-4 bg-[#F7EAEE]">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            ref={inputRef}
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 rounded-full border-gray-300 focus:border-gray-400 focus:ring-0"
            disabled={isReceiverLoading || !receiver || sendMessage.isPending}
            onBlur={() => {
              if (!isReceiverLoading && receiver && !sendMessage.isPending) {
                requestAnimationFrame(() => {
                  inputRef.current?.focus()
                })
              }
            }}
          />
          <Button
            type="submit"
            disabled={!newMessage.trim()}
            className="rounded-full bg-[#F5855D] hover:bg-[#F5855D]/90 h-10 w-10 p-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </footer>
    </div>
  );
}
