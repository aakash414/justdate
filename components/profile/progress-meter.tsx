"use client";

import Image from "next/image";
import { useGetKozhiScore } from "@/hooks/room-hook";
import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useState } from "react";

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
    userId
  );

  const controls = useAnimationControls();
  const needleControls = useAnimationControls();
  const [rotation, setRotation] = useState(-90);

  useEffect(() => {
    const scorePercent = kozhiScore ? kozhiScore / 100 : 0;
    const newRotation = -90 + scorePercent * 180; // Maps 0-100 score to -110° to 110°

    setRotation(newRotation);

    if (isLoading || isLoading2) {
      // Loading animation (both arc & needle bouncing)
      controls.start({
        pathLength: [0, 1, 0],
        transition: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      });

      needleControls.start({
        rotate: [-90, 90, -90],
        transition: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      });
    } else {
      // Sync both animations: progress arc & needle
      controls.start({
        pathLength: scorePercent,
        transition: {
          duration: 0.8, // SAME duration as needle
          ease: "easeOut",
        },
      });

      needleControls.start({
        rotate: newRotation,
        transition: {
          duration: 0.8, // SAME duration as progress arc
          ease: "easeOut",
        },
      });
    }
  }, [isLoading, isLoading2, kozhiScore, controls, needleControls]);

  return (
    <div className="relative w-[180px] mx-auto">
      <div className="relative">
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

            {/* Progress arc (animated) */}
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
          style={{
            position: "absolute",
            left: "50%",
            bottom: "0",
            transform: "translateX(-50%)",
          }}>
          <motion.div
            style={{
              position: "relative",
              transformOrigin: "center bottom",
            }}
            animate={needleControls}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <svg
              width="20"
              height="60"
              viewBox="0 0 30 144"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M17.3486 0.920656L25.3277 127.679L25.3166 127.679C25.322 127.833 25.3239 127.988 25.322 128.144C25.2587 133.535 20.8377 137.853 15.4474 137.79C10.0571 137.726 5.73875 133.305 5.80203 127.915C5.80386 127.759 5.80934 127.604 5.81838 127.45L5.80766 127.45L17.3486 0.920656ZM19.2238 134.487C22.4036 132.316 23.2212 127.978 21.0498 124.798C18.8784 121.618 14.5404 120.801 11.3606 122.972C8.18076 125.144 7.36323 129.482 9.53459 132.661C11.706 135.841 16.044 136.659 19.2238 134.487Z"
                fill="url(#paint0_linear_498_1180)"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_498_1180"
                  x1="8.57715"
                  y1="129.079"
                  x2="18.8019"
                  y2="129.199"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0.6874" stopColor="#3F4142" />
                  <stop offset="0.6875" stopColor="#2C2C2C" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </div>
      </div>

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
