import { Chat } from "@/components/messages/chat";
import { use } from "react";

export default function ChatPage({
  params,
}: {
  params: Promise<{ roomId: string; matchId: string }>;
}) {
  const { roomId, matchId } = use(params);

  return <Chat matchId={matchId} roomId={roomId} />;
}
