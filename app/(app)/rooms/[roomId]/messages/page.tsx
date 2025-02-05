"use client";
import { ChevronLeft, Search } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGetMatchedUsers } from "@/hooks/room-hook";
import { use } from "react";
import { MessageCard } from "@/components/messages/message-card";
import { MessageCardSkeleton } from "@/components/messages/message-card-skeleton";

export default function MessagesPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const { data: users, isLoading } = useGetMatchedUsers(roomId);

  return (
    <div className="flex flex-col h-screen bg-pink-50">
      <header className="flex items-center px-4 py-3">
        <div className="flex flex-1 items-center gap-3">
          <Link href={`/rooms/${roomId}`}>
            <Button variant="ghost" size="icon" className="p-0">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
        </div>
        <h1 className="flex flex-1 text-xl font-medium tracking-tight text-center">
          messages
        </h1>
        <div className="flex flex-1"></div>
      </header>

      <div className="px-4 py-3">
        <div className="relative">
          <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search Matches"
            className="pl-4 pr-9 bg-white border-none rounded-full h-10 placeholder:text-gray-500"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col overflow-auto bg-white rounded-t-3xl p-[28px] px-[24px] gap-[12px]">
        {isLoading ? (
          <>
            <MessageCardSkeleton />
            <MessageCardSkeleton />
            <MessageCardSkeleton />
          </>
        ) : users && users.length > 0 ? (
          users.map((user) => (
            <MessageCard key={user.id} roomId={roomId} user={user} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center flex-1 text-gray-500">
            <p>No messages yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
