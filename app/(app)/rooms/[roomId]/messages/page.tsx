"use client"
import { Search } from "lucide-react"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft } from "lucide-react"

export default function MessagesPage() {
  return (
    <div className="flex flex-col h-screen bg-pink-50">
      <header className="flex items-center p-4 border-b">
        <Button variant="ghost" size="icon" className="mr-2">
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-semibold">messages</h1>
      </header>

      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search Matches" className="pl-9 bg-white rounded-full" />
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="divide-y">
          <Link href="/app/(app)/rooms/[roomId]/messages/yazmin" className="flex items-center gap-3 p-4 hover:bg-pink-100/50">
            <Avatar className="h-12 w-12">
              <AvatarImage
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/messages-chat-ZbAqMvfThAiZ2U3JRujk15oD4lv91o.png"
                alt="Yazmin"
              />
              <AvatarFallback>YZ</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Yazmin</h3>
                <span className="text-sm text-muted-foreground">10/12</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">
                  New Match
                </span>
              </div>
            </div>
          </Link>

          <Link href="/app/(app)/rooms/[roomId]/messages/albina" className="flex items-center gap-3 p-4 hover:bg-pink-100/50">
            <Avatar className="h-12 w-12">
              <AvatarImage src="/placeholder.svg" alt="Albina" />
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Albina</h3>
                <span className="text-sm text-muted-foreground">10/12</span>
              </div>
              <p className="text-sm text-muted-foreground truncate">Hey how are you today</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
