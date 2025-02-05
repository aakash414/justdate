"use client";

import Image from "next/image";
import { useGetKozhiScore } from "@/hooks/room-hook";
import { motion, useAnimationControls } from "framer-motion";
import { useEffect } from "react";

interface ProgressMeterProps {
  roomId: string | undefined;
  userId: string | undefined;
  isLoading: boolean;
}

export function ProgressMeter({
  roomId,
  userId,
  isLoading,
}: ProgressMeterProps) {
  const { data: kozhiScore, isLoading: isLoading2 } = useGetKozhiScore(
    roomId,
    userId,
  );
  const controls = useAnimationControls();

  useEffect(() => {
    if (isLoading || isLoading2) {
      controls.start({
        pathLength: [0, 1, 0],
        transition: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      });
    } else {
      controls.start({
        pathLength: kozhiScore ? kozhiScore / 100 : 0,
        transition: {
          duration: 0.5,
          ease: "easeOut",
        },
      });
    }
  }, [isLoading, isLoading2, kozhiScore, controls]);

  return (
    <div className="relative w-[180px] mx-auto">
      <motion.svg
        width="180"
        height="100"
        viewBox="0 0 180 100"
        className="mx-auto"
        style={{ overflow: "visible" }}
      >
        <g transform="translate(10, 10)">
          {/* Background arc */}
          <motion.path
            d="M 0,80 A 80,80 0 1,1 160,80"
            fill="none"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth={4}
            strokeLinecap="round"
          />

          {/* Progress arc */}
          <motion.path
            d="M 0,80 A 80,80 0 1,1 160,80"
            fill="none"
            stroke="#FF9B5C"
            strokeWidth={4}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={controls}
          />
        </g>
      </motion.svg>
      <div
        className="flex justify-between"
        style={{ width: "180px", margin: "0 auto", marginTop: "-4px" }}
      >
        <Image
          src="/icons/heartEmoji.svg"
          alt="Heart Emoji"
          width={20}
          height={20}
        />
        <Image src="/icons/hen.svg" alt="Hen" width={20} height={20} />
      </div>
    </div>
  );
}
