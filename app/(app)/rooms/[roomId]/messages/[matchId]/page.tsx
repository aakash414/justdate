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

  console.log(messageStore);

  const { data, isFetched } = useGetMessages({
    roomId,
    matchId,
    page: messageStore.page[roomId] || 1,
  });

  console.log({ data });

  useEffect(() => {
    if (isFetched && data && !initState.current) {
      initState.current = true;
      messageStore.setActiveRoom(roomId);
      messageStore.setMessages(roomId, data || []);
    }
  }, [isFetched, data, roomId]);

  return (
    <>
      <Chat matchId={matchId} roomId={roomId} />
    </>
  );
}
