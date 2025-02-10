"use client";
import { ChevronLeft, Search } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGetMatchedUsers } from "@/hooks/room-hook";
import { use } from "react";
import { MessageCard } from "@/components/messages/message-card";
import { MessageCardSkeleton } from "@/components/messages/message-card-skeleton";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMatchedUserProfiles } from "@/hooks/media-hook";

export default function MessagesPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const { data: matchedUsers, isLoading: isLoadingMatches } = useGetMatchedUsers(roomId);
  const { data: usersWithProfiles, isLoading: isLoadingProfiles } = useMatchedUserProfiles(roomId, matchedUsers);
  const [searchQuery, setSearchQuery] = useState("");

  const isLoading = isLoadingMatches || isLoadingProfiles;

  const filteredUsers = usersWithProfiles?.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full bg-pink-50">
      <motion.div
        className="flex flex-col h-screen bg-pink-50 max-w-xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.header
          className="flex items-center px-4 py-3"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.1 }}
        >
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
        </motion.header>

        <motion.div
          className="px-4 py-3"
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="relative">
            <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search Matches"
              className="pl-4 pr-9 bg-white border-none rounded-full h-10 placeholder:text-gray-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </motion.div>

        <motion.div
          className="flex flex-1 flex-col overflow-auto bg-white rounded-t-3xl p-[28px] px-[24px] gap-[12px]"
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <AnimatePresence>
            {isLoading ? (
              <>
                <MessageCardSkeleton />
                <MessageCardSkeleton />
                <MessageCardSkeleton />
              </>
            ) : filteredUsers && filteredUsers.length > 0 ? (
              filteredUsers.map((user, index) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <MessageCard roomId={roomId} user={user} />
                </motion.div>
              ))
            ) : (
              <motion.div
                className="flex flex-col items-center justify-center flex-1 text-gray-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <p>No messages found</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
