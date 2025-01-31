"use client";
import React, { useEffect, useRef, useState } from "react";
import FeedImagesDash from "./feed-images-dash";
import FeedHeader from "./feed-header";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { KMeter } from "@/components/ui/k-meter";
import { useLikeUser } from "@/hooks/room-hook";
import { MatchModal } from "@/components/feed/match-modal";

export const FeedCard = ({
  feed,
  roomId,
  removeFeed,
}: {
  feed: {
    name: string;
    age: number;
  };
  roomId: string;
  removeFeed: () => void;
}) => {
  const likeUser = useLikeUser();

  const images = [
    "https://plus.unsplash.com/premium_photo-1664351560745-a14ed7bfee3d",
    "https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9",
    "https://plus.unsplash.com/premium_photo-1664351560745-a14ed7bfee3d",
  ];

  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(1);
  const lastTap = useRef(0);
  const doubleTapDetected = useRef(false);
  const [showHeart, setShowHeart] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [loadedImages, setLoadedImages] = useState(
    new Array(images.length).fill(false),
  );
  const [showMatchModal, setShowMatchModal] = useState(false);

  useEffect(() => {
    setIsLiked(false);
  }, [feed.name]);

  const handleTap = (direction: "left" | "right") => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastTap.current < DOUBLE_TAP_DELAY) {
      doubleTapDetected.current = true;
      likeHandler();
    } else {
      doubleTapDetected.current = false;
      lastTap.current = now;

      setTimeout(() => {
        if (!doubleTapDetected.current) {
          if (direction === "left") {
            handleLeftClick();
          } else if (direction === "right") {
            handleRightClick();
          }
        }
      }, DOUBLE_TAP_DELAY);
    }
  };

  const handleLeftClick = () => {
    setPrevIndex(index);
    setIndex((index - 1 + images.length) % images.length);
  };

  const handleRightClick = () => {
    setPrevIndex(index);
    setIndex((index + 1) % images.length);
  };

  const handleImageLoad = (i: number) => {
    setLoadedImages((prev) => {
      const newLoadedImages = [...prev];
      newLoadedImages[i] = true;
      return newLoadedImages;
    });
  };

  const likeHandler = () => {
    if (isLiked) return;
    setIsLiked(true);
    likeUser.mutate(
      {
        userId: "ffe4e82e-1d90-4bd9-a303-c2c456215fb5",
        roomId,
      },
      {
        onSuccess: (data) => {
          if (data) {
            setShowMatchModal(true);
          } else {
            removeFeed();
          }
        },
      },
    );
    setShowHeart(true);
    setTimeout(() => {
      setShowHeart(false);
    }, 1000);
  };

  const onLickClick = () => {
    likeHandler();
  };

  const handleMathModalClose = () => {
    setShowMatchModal(false);
    removeFeed();
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <FeedHeader />
      <FeedImagesDash size={images.length} index={index} />

      {/* Image Container */}
      <div className="absolute inset-0">
        {images.map((src, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-500 ${
              i === index
                ? "opacity-100 z-20"
                : prevIndex === i
                  ? "opacity-0 z-30"
                  : "opacity-0 z-0"
            }`}
          >
            {!loadedImages[i] && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-300 animate-pulse" />
            )}
            <Image
              src={src}
              width={100}
              height={100}
              className={`object-cover h-full w-full transition-opacity duration-500 ${
                loadedImages[i] ? "opacity-100" : "opacity-0"
              }`}
              alt={`slide-${i}`}
              onLoadingComplete={() => handleImageLoad(i)}
            />
          </div>
        ))}
      </div>

      {/* Tap Handlers */}
      <div className="absolute inset-0 z-30">
        <div
          onClick={() => handleTap("left")}
          className="absolute top-0 left-0 h-full w-1/2 cursor-pointer bg-transparent"
        />
        <div
          onClick={() => handleTap("right")}
          className="absolute top-0 right-0 h-full w-1/2 cursor-pointer bg-transparent"
        />
      </div>

      {/* Heart Animation */}
      <AnimatePresence>
        {showHeart && (
          <motion.div
            className="absolute inset-0 flex justify-center items-center z-50"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
          >
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 0.3,
                times: [0, 0.5, 1],
              }}
            >
              <div className="text-white text-7xl drop-shadow-lg">❤️</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {showMatchModal && (
        <MatchModal
          isOpen={true}
          onClose={handleMathModalClose}
          matchedUserImage={images[0]}
          currentUserImage={images[1]}
          matchedUsername={feed.name}
          onChatNow={handleMathModalClose}
        />
      )}

      {/* Bottom Info Section */}
      <div className="absolute bottom-0 left-0 right-0 z-40 bg-gradient-to-t from-black/70 via-black/40 to-transparent pb-6">
        <div className="flex flex-col px-4 gap-4">
          {/* Name and Age */}
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold text-white">{feed.name}</h2>
            <span className="text-xl text-white">•</span>
            <p className="text-xl text-white">{feed.age}</p>
            <div className="absolute right-4">
              <motion.button
                onClick={onLickClick}
                whileTap={{ scale: 0.9 }}
                className="p-1"
              >
                <motion.div
                  animate={isLiked ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <Heart
                    className={`w-7 h-7 ${
                      isLiked ? "fill-white stroke-white" : "stroke-white"
                    } transition-colors duration-200`}
                    strokeWidth={2}
                  />
                </motion.div>
              </motion.button>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-row gap-2 overflow-x-auto pb-2 no-scrollbar">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-lg">🎤</span>
              <p className="text-base font-medium text-white">Singer</p>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-lg">👠</span>
              <p className="text-base font-medium text-white">Model</p>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-lg">🎨</span>
              <p className="text-base font-medium text-white">Artist</p>
            </div>
          </div>

          <KMeter value={30} />
        </div>
      </div>
    </div>
  );
};
