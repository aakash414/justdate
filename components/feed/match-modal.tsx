"use client";
import Image from "next/image";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";

interface MatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  matchedUserImage: string;
  currentUserImage: string;
  matchedUsername: string;
}

export const MatchModal = ({
  isOpen,
  onClose,
  matchedUserImage,
  currentUserImage,
  matchedUsername,
}: MatchModalProps) => {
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
              <h2 className="text-3xl font-bold text-[#2D1B2E]">
                It&#39;s a Match
              </h2>

              {/* Profile Images */}
              <motion.div
                className="flex items-center gap-4"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <motion.div
                  className="h-16 w-16 overflow-hidden rounded-full ring-[3px] ring-[#FF9B5C]"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Image
                    src={currentUserImage || "/placeholder.svg"}
                    alt="Your profile"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <motion.div
                  className="h-16 w-16 overflow-hidden rounded-full ring-[3px] ring-pink-400"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Image
                    src={matchedUserImage || "/placeholder.svg"}
                    alt="Matched profile"
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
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
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="w-full"
              >
                <Button
                  onClick={onClose}
                  className="w-full rounded-full bg-[#FF9B5C] hover:bg-[#FF8B4C] text-white font-semibold py-6 text-base"
                >
                  CHAT NOW
                </Button>
              </motion.div>
            </motion.div>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  );
};
