"use client";

import { use, useEffect, useRef, useState } from "react";
import { useAddToRoom } from "@/hooks/room-hook";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";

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
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  useEffect(() => {
    const joinRoom = async () => {
      if (!code || isJoining || hasAttemptedJoin.current || !acceptedTerms) return;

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
  }, [code, router, addUserToRoom, isJoining, acceptedTerms]);

  return (
    <div className="min-h-dvh flex items-center justify-center bg-gradient-to-br from-[#2D1B2E] to-[#1A1A2E]">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-8 p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl"
      >
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-3xl font-bold text-white mb-4"
        >
          Join Room
        </motion.h1>

        <div className="flex items-start space-x-2 text-left mb-6">
          <Checkbox
            id="terms"
            checked={acceptedTerms}
            onCheckedChange={(checked: boolean) => setAcceptedTerms(checked)}
            className="mt-1 data-[state=checked]:bg-[#FF9B5C] data-[state=checked]:border-[#FF9B5C]"
          />
          <label
            htmlFor="terms"
            className="text-sm text-gray-300 leading-tight"
          >
            By joining, you agree to our{" "}
            <Link href="/terms" className="text-[#FF9B5C] hover:text-[#FF8C4B] underline">
              Terms & Conditions
            </Link>
            {" "}and{" "}
            <Link href="/privacy" className="text-[#FF9B5C] hover:text-[#FF8C4B] underline">
              Privacy Policy
            </Link>
          </label>
        </div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.4,
            type: "spring",
            stiffness: 260,
            damping: 20,
          }}
        >
          <Button
            disabled={!acceptedTerms || isJoining}
            className="bg-[#FF9B5C] hover:bg-[#FF8C4B] text-white text-lg px-8 py-3 rounded-full shadow-lg transition-all duration-300 disabled:opacity-50"
            size="lg"
            onClick={() => {
              if (!hasAttemptedJoin.current) {
                hasAttemptedJoin.current = false; // Reset to allow new attempt
              }
            }}
          >
            {isJoining ? "Joining..." : "Join Room"}
          </Button>
        </motion.div>

        {isJoining && (
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 2,
              ease: "easeInOut",
              times: [0, 0.5, 1],
              repeat: Number.POSITIVE_INFINITY,
            }}
            className="w-16 h-16 border-4 border-[#FF9B5C] border-t-transparent rounded-full mx-auto mt-8"
          />
        )}
      </motion.div>
    </div>
  );
}
