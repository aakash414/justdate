"use client";

import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { useGetCurrentUser } from "@/hooks/user-hook";
import { useGetUserProfile } from "@/hooks/media-hook";
import { useEffect, useState } from "react";
import Link from "next/link";

interface MatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  roomId: string;
  matchedUserId: string;
  matchedUsername: string;
  matchId: string;
}

export const MatchModal = ({
  isOpen,
  onClose,
  roomId,
  matchedUserId,
  matchedUsername,
  matchId,
}: MatchModalProps) => {
  const { data: currentUser } = useGetCurrentUser(roomId);
  const { data: matchedUserProfile } = useGetUserProfile(roomId, matchedUserId);

  const [currentUserImageLoaded, setCurrentUserImageLoaded] = useState(false);
  const [matchedUserImageLoaded, setMatchedUserImageLoaded] = useState(false);

  useEffect(() => {
    setCurrentUserImageLoaded(false);
    setMatchedUserImageLoaded(false);
  }, [roomId, matchedUserId]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent className="sm:max-w-[400px] bg-[#FFF1F1] border-none rounded-[32px] p-8 shadow-xl">
            <motion.div
              className="flex flex-col items-center gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Circles at the top */}
              <div className="relative w-full h-12">
                <div className="absolute left-1/2 -translate-x-[60%] w-12 h-12 bg-[#FF9B5C] rounded-full opacity-90 blur-[2px]" />
                <div className="absolute left-1/2 -translate-x-[40%] w-12 h-12 bg-pink-400 rounded-full opacity-90 blur-[2px]" />
              </div>

              {/* Title */}
              <DialogTitle className="text-3xl font-bold text-[#2D1B2E]">
                It&#39;s a Match
              </DialogTitle>

              {/* Profile Images */}
              <motion.div
                className="flex items-center gap-4"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <motion.div
                  className="relative h-16 w-16 overflow-hidden rounded-full ring-[3px] ring-[#FF9B5C]"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {!currentUserImageLoaded && !currentUser?.profile && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{
                        repeat: Number.POSITIVE_INFINITY,
                        duration: 1.5,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                  <Image
                    src={
                      currentUser?.profile ||
                      "/placeholder.svg?height=64&width=64"
                    }
                    alt="Your profile"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                    onLoad={() => setCurrentUserImageLoaded(true)}
                    style={{
                      opacity:
                        currentUserImageLoaded && currentUser?.profile ? 1 : 0,
                    }}
                  />
                </motion.div>
                <motion.div
                  className="relative h-16 w-16 overflow-hidden rounded-full ring-[3px] ring-pink-400"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {!matchedUserImageLoaded && !matchedUserProfile && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{
                        repeat: Number.POSITIVE_INFINITY,
                        duration: 1.5,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                  <Image
                    src={
                      matchedUserProfile ||
                      "/placeholder.svg?height=64&width=64"
                    }
                    alt="Matched profile"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                    onLoad={() => setMatchedUserImageLoaded(true)}
                    style={{ opacity: matchedUserImageLoaded ? 1 : 0 }}
                  />
                </motion.div>
              </motion.div>

              {/* Match Text */}
              <motion.p
                className="text-[#2D1B2E]/80 text-center text-base"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                You have been matched with {matchedUsername}
              </motion.p>

              {/* Chat Button */}
              <Link
                href={`/rooms/${roomId}/messages/${matchId}`}
                prefetch
                onClick={onClose}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="w-full"
                >
                  <Button className="w-full rounded-full bg-[#FF9B5C] hover:bg-[#FF8B4C] text-white font-semibold py-6 text-base">
                    CHAT NOW
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  );
};
