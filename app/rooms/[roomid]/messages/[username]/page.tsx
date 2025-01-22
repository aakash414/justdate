"use client"

import { useState, use } from "react"
import { ChevronLeft, Send } from "lucide-react"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function ChatPage({ params }: { params: Promise<{ username: string }> }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there! How are you doing today?", sender: "them", time: "8:55am" },
    { id: 2, text: "I'm doing great, thanks!", sender: "me", time: "8:56am" },
    { id: 3, text: "How about you?", sender: "me", time: "8:56am" },
    { id: 4, text: "I'm fine. Nice to meet you! 😊", sender: "them", time: "8:56am" },
    { id: 5, text: "What's something fun you've done recently?", sender: "me", time: "8:58am" },
    { id: 6, text: "I went hiking last weekend!", sender: "them", time: "8:59am" },
    { id: 7, text: "It was amazing", sender: "them", time: "8:59am" },
  ])
  const [newMessage, setNewMessage] = useState("")
  const { username } = use(params)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        text: newMessage,
        sender: "me",
        time: new Date()
          .toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          })
          .toLowerCase(),
      },
    ])
    setNewMessage("")
  }

  return (
    <div className="flex flex-col h-screen bg-pink-50">
      <header className="flex items-center p-4 border-b bg-white">
        <Link href="/messages">
          <Button variant="ghost" size="icon" className="mr-2">
            <ChevronLeft className="h-6 w-6" />
          </Button>
        </Link>
        <Avatar className="h-10 w-10">
          <AvatarImage
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/messages-chat-ZbAqMvfThAiZ2U3JRujk15oD4lv91o.png"
            alt={username}
          />
          <AvatarFallback>{username[0].toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="ml-3">
          <h2 className="font-semibold capitalize">{username}</h2>
        </div>
      </header>

      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                  message.sender === "me" ? "bg-[#FFC8B0] text-black" : "bg-[#FFE6E6] text-black"
                }`}
              >
                <p>{message.text}</p>
                <p className="text-xs text-gray-500 mt-1">{message.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t bg-white">
        <div className="flex items-center gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Enter Text Here"
            className="rounded-full"
          />
          <Button type="submit" size="icon" className="rounded-full bg-[#FF9B7B] hover:bg-[#FF8B6B]">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}
