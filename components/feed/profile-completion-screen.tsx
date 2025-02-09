"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CircularProgress } from "@/components/ui/circular-progress";
import { motion } from "framer-motion";

interface ProfileCompletionScreenProps {
  percentage: number;
  roomId: string;
}

export const ProfileCompletionScreen = ({
  percentage,
  roomId,
}: ProfileCompletionScreenProps) => {
  const router = useRouter();

  const navigateToProfile = () => {
    router.push(`/rooms/${roomId}/profile`);
  };

  return (
    <div className="h-dvh w-screen bg-gradient-to-br from-[#2D1B2E] to-[#1A1A2E] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-8 p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl"
      >
        <motion.div
          className="relative w-40 h-40 mx-auto"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 260,
            damping: 20,
          }}
        >
          <CircularProgress percentage={percentage} />
          <motion.div
            className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {percentage}%
          </motion.div>
        </motion.div>
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-white">
            Complete Your Profile
          </h2>
          <p className="text-gray-300 text-sm">
            Please complete your profile to view and interact with others
          </p>
        </motion.div>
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
            onClick={navigateToProfile}
            className="bg-[#FF9B5C] hover:bg-[#FF8C4B] text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition-all duration-300"
          >
            Complete Profile
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
};
