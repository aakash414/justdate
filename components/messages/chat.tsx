"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGetOtherUserFromMatch } from "@/hooks/user-hook";
import { ChatHeaderSkeleton } from "@/components/messages/chat-header-skeleton";
import { CharHeader } from "@/components/messages/char-header";

type Message = {
  id: number;
  text: string;
  sender: "me" | "them";
  time: string;
  date: string;
};

export function Chat({ matchId, roomId }: { matchId: string; roomId: string }) {
  const { data: receiver, isLoading: isReceiverLoading } =
    useGetOtherUserFromMatch({ matchId, roomId });

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! How are you doing today?",
      sender: "them",
      time: "8:55am",
      date: "2024-01-25",
    },
    {
      id: 2,
      text: "I'm doing great, thanks!",
      sender: "me",
      time: "8:56am",
      date: "2024-01-25",
    },
    {
      id: 3,
      text: "How about you?",
      sender: "me",
      time: "8:56am",
      date: "2024-01-25",
    },
    {
      id: 4,
      text: "I'm fine. Nice to meet you! 😊",
      sender: "them",
      time: "8:56am",
      date: "2024-01-25",
    },
    {
      id: 5,
      text: "What's something fun you've done recently?",
      sender: "me",
      time: "8:58am",
      date: "2024-01-26",
    },
    {
      id: 6,
      text: "I went hiking last weekend!",
      sender: "them",
      time: "8:59am",
      date: "2024-01-26",
    },
    {
      id: 7,
      text: "It was amazing",
      sender: "them",
      time: "8:59am",
      date: "2024-01-26",
    },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [showScrollDown, setShowScrollDown] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleScroll = () => {
    if (!chatContainerRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    const isNotAtBottom = scrollHeight - scrollTop - clientHeight > 100;
    setShowScrollDown(isNotAtBottom);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    const chatContainer = chatContainerRef.current;
    if (chatContainer) {
      chatContainer.addEventListener("scroll", handleScroll);
      return () => chatContainer.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const now = new Date();
    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        text: newMessage,
        sender: "me",
        time: now
          .toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          })
          .toLowerCase(),
        date: now.toISOString().split("T")[0],
      },
    ]);
    setNewMessage("");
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
      if (!groups[message.date]) {
        groups[message.date] = [];
      }
      groups[message.date].push(message);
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
        className="flex-1 overflow-auto p-4 pb-16 relative scroll-smooth"
      >
        <div className="space-y-4">
          {Object.entries(groupMessagesByDate()).map(([date, dateMessages]) => (
            <div key={date}>
              <div className="flex justify-center my-4">
                <div className="bg-white/80 backdrop-blur-sm px-4 py-1 rounded-full text-sm text-gray-600">
                  {formatDate(date)}
                </div>
              </div>
              {dateMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"} mt-1`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                      message.sender === "me"
                        ? "bg-[#FFC8B0] text-black"
                        : "bg-[#FFE6E6] text-black"
                    }`}
                  >
                    <p>{message.text}</p>
                    <p className="text-xs text-gray-500 mt-1">{message.time}</p>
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
            className="fixed bottom-[80px] right-4 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-2 text-gray-600 hover:bg-white transition-all z-10"
          >
            <ChevronDown className="h-6 w-6" />
          </button>
        )}
      </div>

      <footer className="p-4 bg-white border-t">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" size="icon" disabled={!newMessage.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </footer>
    </div>
  );
}
