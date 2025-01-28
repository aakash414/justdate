import React, { useRef } from "react";
import { motion } from "framer-motion";
import Kmeter from "@/components/ui/Kmeter";
import Image from "next/image";

export const FeedDrawer = () => {
  const constraintsRef = useRef(null);

  const handleAction = (
    action: "like" | "dislike",
    event: React.MouseEvent,
  ) => {
    event.stopPropagation();
    if (action === "like") {
      console.log("Liked!");
    } else if (action === "dislike") {
      console.log("Disliked!");
    }
    setTimeout(() => {
      window.scrollTo({
        top: window.scrollY + window.innerHeight,
        behavior: "smooth",
      });
    }, 1000);
  };

  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 z-50 bg-[#F7EAEE] rounded-t-2xl"
      ref={constraintsRef}
      initial={{
        height: 80,
      }}
    >
      <motion.div
        drag="y"
        dragConstraints={{ top: -300, bottom: 0 }}
        dragElastic={0.05}
        className="w-full bg-[#F7EAEE] rounded-t-2xl py-6 max-h-screen"
      >
        <div>
          <div className="flex flex-col px-6 gap-3">
            <div className="flex justify-center items-center h-1 w-10 mx-auto rounded-full bg-[#B7ABB5]"></div>
            <div className="flex items-center gap-3">
              <p className="text-xl font-semibold font-poppins">Yasin</p>
              <span className="text-base font-semibold">•</span>
              <p className="text-base font-normal font-sans">21</p>
            </div>
            <div className="flex flex-row gap-2">
              <div className="flex flex-row bg-[#FFFCF9] rounded-full px-4 py-2 gap-1">
                <p className="text-sm font-normal">👩‍🎓</p>
                <p className="text-sm font-normal !font-sans">Singer</p>
              </div>
              <div className="flex flex-row bg-[#FFFCF9] rounded-full px-4 py-2 gap-1">
                <p className="text-sm font-normal">👩‍🎓</p>
                <p className="text-sm font-normal">Model</p>
              </div>
            </div>
            <Kmeter />

            <div className="flex flex-col gap-6 justify-between text-sm font-normal !font-sans">
              <div className="overflow-hidden">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec
                purus nec enim facilisis tristiqueLorem ipsum dolor sit amet,
                consectetur adipiscing elit. Nam nec purus nec enim facilisis
                tristiqueLorem ipsum dolor sit amet, consectetur adipiscing
                elit. Nam nec purus nec enim facilisis tristique
              </div>
              <div className="flex justify-center gap-3">
                <button onClick={(e) => handleAction("dislike", e)}>
                  <Image
                    src="/icons/close.svg"
                    alt="closelogo"
                    width={60}
                    height={60}
                  />
                </button>
                <button onClick={(e) => handleAction("like", e)}>
                  <Image
                    src="/icons/heart.svg"
                    alt="lovelogo"
                    width={60}
                    height={60}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
