"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface CompletionScreenProps {
  onStartOver: () => void;
}

export const FeedCompletionScreen = ({
  onStartOver,
}: CompletionScreenProps) => {
  return (
    <motion.div
      className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2D1B2E] to-[#1A1A2E] text-white z-20"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 250, damping: 25 }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
      >
        <Heart className="w-24 h-24 mb-8 text-[#FF9B5C] fill-[#FF9B5C]" />
      </motion.div>
      <motion.h1
        className="text-3xl font-bold mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        You&#39;re all caught up!
      </motion.h1>
      <motion.p
        className="text-lg text-center mb-8 max-w-md px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        You&#39;ve seen all the profiles for now. Check back later for more
        matches!
      </motion.p>
      <motion.button
        className="px-8 py-3 bg-[#FF9B5C] text-white rounded-full font-semibold text-lg shadow-lg transition-all duration-300"
        whileHover={{ scale: 1.05, backgroundColor: "#FF8C4B" }}
        whileTap={{ scale: 0.95 }}
        onClick={onStartOver}
      >
        Start Over
      </motion.button>
    </motion.div>
  );
};
