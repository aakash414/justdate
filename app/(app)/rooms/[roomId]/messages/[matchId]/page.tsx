"use client";
import { Chat } from "@/components/messages/chat";
import { use, useEffect, useRef } from "react";
import { useGetMessages } from "@/hooks/room-hook";
import { useMessage } from "@/store/message";
import { motion } from "framer-motion";

export default function ChatPage({
  params,
}: {
  params: Promise<{ roomId: string; matchId: string }>;
}) {
  const { roomId, matchId } = use(params);
  const initState = useRef(false);
  const messageStore = useMessage();
  const page = messageStore.page[roomId] || 1;

  const { data, isFetched } = useGetMessages({
    roomId,
    matchId,
    page,
  });

  useEffect(() => {
    if (isFetched && data) {
      if (!initState.current) {
        initState.current = true;
        messageStore.setActiveMatch(roomId);
      }
      messageStore.setMessages(matchId, data.messages, data.hasNext);
    }
  }, [isFetched, data, roomId, matchId, page]);

  return (
    <div className="w-full flex mx-auto gap-0 bg-pink-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col flex-1 h-screen bg-white max-w-xl mx-auto border-l border-r border-gray-300" 
      >
        <Chat matchId={matchId} roomId={roomId} />
      </motion.div>
    </div>
  );
}
