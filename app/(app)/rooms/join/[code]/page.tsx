"use client";

import React, { use, useEffect, useRef, useState } from "react";
import { useAddToRoom } from "@/hooks/room-hook";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default function Page({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = use(params);
  const addUserToRoom = useAddToRoom();
  const router = useRouter();
  const [isJoining, setIsJoining] = useState(false);
  const hasAttemptedJoin = useRef(false);

  useEffect(() => {
    const joinRoom = async () => {
      if (!code || isJoining || hasAttemptedJoin.current) return;

      hasAttemptedJoin.current = true;

      try {
        setIsJoining(true);
        const roomId = await addUserToRoom.mutateAsync(code);

        if (roomId) {
          toast.success("Successfully joined the room!");
          router.push(`/rooms/${roomId}`);
        }
      } catch (error) {
        // @ts-expect-error -- the error object is not typed
        if (error?.name === "ALREADY_MEMBER") {
          toast.error("You are already a member of this room");
        } else {
          toast.error(
            "Failed to join room. The invite may be invalid or expired.",
          );
        }
        router.push("/rooms");
      } finally {
        setIsJoining(false);
      }
    };

    joinRoom();
  }, [code, router, addUserToRoom, isJoining]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#2D1B2E]">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-semibold text-white mb-4">
          Joining Room...
        </h1>
        <Button disabled className="bg-[#FF9B5C] text-white" size="lg">
          {isJoining ? "Joining..." : "Please wait"}
        </Button>
      </div>
    </div>
  );
}
