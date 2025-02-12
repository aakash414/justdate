import React from "react";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const NoProfileFoundScreen = ({ roomId }: { roomId: string }) => {
  const router = useRouter();
  return (
    <div className="h-dvh w-full bg-gradient-to-br from-[#2D1B2E] to-[#1A1A2E] overflow-hidden flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-white text-center p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl"
      >
        <motion.h1
          className="text-3xl font-bold mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          No profiles found
        </motion.h1>
        <motion.p
          className="text-lg max-w-md px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          There are no profiles available in this room. Check back later for
          more matches!
        </motion.p>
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
            onClick={() => router.push(`/rooms/${roomId}`)}
            className="bg-[#FF9B5C] hover:bg-[#FF8C4B] text-white mt-4 mx-1 px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition-all duration-300"
          >
            Go back
          </Button>
          <Button
            onClick={() => router.push(`/rooms/${roomId}/messages`)}
            className="bg-[#FF9B5C] hover:bg-[#FF8C4B] text-white mt-4 mx-1 px-8 py-3 rounded-full text-lg font-semibold shadow-lg transition-all duration-300"
          >
            Chat to Chat
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NoProfileFoundScreen;
