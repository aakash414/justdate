"use client";
import { useEffect, useState } from "react";
import { useGetKozhiScore } from "@/hooks/room-hook";
import { motion, useAnimation } from "framer-motion";

export const KMeter = ({
  userId,
  roomId,
}: {
  roomId: string;
  userId: string;
}) => {
  const { data: kozhiScore, isLoading } = useGetKozhiScore(roomId, userId);
  const [animatedValue, setAnimatedValue] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    if (isLoading) {
      controls.start({
        left: ["0%", "100%", "0%"],
        transition: {
          duration: 1,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        },
      });
    } else {
      const clampedValue = Math.min(Math.max(kozhiScore, 0), 100);
      controls.start({
        left: `${clampedValue}%`,
        transition: {
          duration: 0.5,
          ease: "easeInOut",
        },
      });
      setAnimatedValue(clampedValue);
    }
  }, [isLoading, kozhiScore, controls]);

  return (
    <div className="flex items-center w-full gap-4 pt-2">
      <div className="flex items-center justify-center">
        <span className="text-xl">❤️</span>
      </div>
      <div className="relative h-[3px] flex-1 bg-white/30 rounded-full">
        <div
          className={`absolute left-0 top-0 h-full w-full rounded-full bg-gradient-to-r from-rose-400 via-orange-400 to-orange-300`}
          style={{ width: `${animatedValue}%` }}
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#FF7119] shadow-lg"
          animate={controls}
        />
      </div>
      <div className="flex items-center justify-center">
        <span className="text-xl">🐔</span>
      </div>
    </div>
  );
};
