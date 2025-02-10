"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Loader2, Send } from "lucide-react";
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
import { decryptText, encryptText } from "@/utils/utils";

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
  const initialScrollDone = useRef<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isLoadingMore = useRef<boolean>(false);

  const { data: currentUser, isLoading: isCurrentUserLoading } =
    useGetCurrentUser(roomId);
  const me = currentUser?.id;
  const { data: receiver, isLoading: isReceiverLoading } =
    useGetOtherUserFromMatch({ matchId, roomId });
  const sendMessage = useSendMessage();

  const showLoader = isCurrentUserLoading || isReceiverLoading;
  console.log("showLoader", showLoader);

  const [newMessage, setNewMessage] = useState("");
  const [showScrollDown, setShowScrollDown] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "instant" });
  }, []);

  // Initial scroll to bottom
  useEffect(() => {
    if (messages.length > 0 && !initialScrollDone.current) {
      scrollToBottom();
      initialScrollDone.current = true;
    }

    return () => {
      initialScrollDone.current = false;
    };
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

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [sendMessage.isPending]);

  const handleScroll = () => {
    if (!chatContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    const isNotAtBottom = scrollHeight - scrollTop - clientHeight > 100;
    setShowScrollDown(isNotAtBottom);
  };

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !me) return;

    const message: Message = {
      id: uuidv4(),
      text: encryptText(newMessage, matchId),
      send_by: me,
      match_id: matchId,
      created_at: new Date().toISOString(),
    };

    addMessage(matchId, message);
    setNewMessage("");
    sendMessage.mutateAsync({ roomId, message });
    scrollToBottom();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const groupMessagesByDate = () => {
    const groups: { [key: string]: Message[] } = {};
    messages.forEach((message) => {
      const date = new Date(message.created_at).toISOString().split("T")[0];
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(message);
    });
    return groups;
  };

  return (
    <div className="flex flex-col h-screen bg-pink-50">
      <header className="flex items-center p-4 border-b bg-white">
        {isReceiverLoading || !receiver ? (
          <ChatHeaderSkeleton />
        ) : (
          <CharHeader user={receiver} roomId={roomId} />
        )}
      </header>

      <div
        ref={chatContainerRef}
        className="flex-1 overflow-auto p-4 pb-16 relative scroll-smooth z-10 custom-scrollbar"
      >
        {hasMoreMessages && (
          <div ref={loadingRef} className="flex justify-center mb-4">
            <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-600 animate-pulse">
              Loading more messages...
            </div>
          </div>
        )}

        {showLoader && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-transparent">
            <div className="bg-white rounded-full p-4 shadow-lg">
              <Loader2 className="h-8 w-8 animate-spin text-[#F5855D]" />
            </div>
          </div>
        )}

        <div className={`space-y-4`}>
          {Object.entries(groupMessagesByDate()).map(([date, dateMessages]) => (
            <div key={date}>
              <div
                className="flex justify-center my-4"
                style={{
                  visibility: showLoader ? "hidden" : "visible",
                }}
              >
                <div className="bg-white/80 backdrop-blur-sm px-4 py-1 rounded-full text-sm text-gray-600">
                  {formatDate(date)}
                </div>
              </div>
              {dateMessages.map((message, i) => (
                <div
                  key={`${message.id}-${i}`}
                  className={`flex ${message.send_by === me ? "justify-end" : "justify-start"} mt-1`}
                  style={{
                    visibility: showLoader ? "hidden" : "visible",
                  }}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                      message.send_by === me
                        ? "bg-[#FFC8B0] text-black"
                        : "bg-[#FFE6E6] text-black"
                    }`}
                  >
                    <p>{decryptText(message.text, matchId)}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(message.created_at)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div ref={messagesEndRef} />

        {showScrollDown && (
          <button
            onClick={scrollToBottom}
            className="sticky -bottom-[40px] left-[100%]  bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-2 text-gray-600 hover:bg-white transition-all z-10"
          >
            <ChevronDown className="h-6 w-6" />
          </button>
        )}
      </div>

      <footer className="p-4 bg-[#F7EAEE] md:bg-transparent">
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
                  inputRef.current?.focus();
                });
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
