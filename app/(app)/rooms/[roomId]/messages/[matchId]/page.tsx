"use client";
import { Chat } from "@/components/messages/chat";
import { use, useEffect, useRef } from "react";
import { useGetMessages } from "@/hooks/room-hook";
import { useMessage } from "@/store/message";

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
    <>
      <Chat matchId={matchId} roomId={roomId} />
    </>
  );
}
