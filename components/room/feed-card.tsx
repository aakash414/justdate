"use client";
import React, { useState, useRef } from "react";
import Headertoggle from "../ui/Headertoggle";
import Drawer from "../ui/Drawer";
import Headerroom from "../ui/Headerroom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const FeedCard = () => {
  const images = [
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    "https://plus.unsplash.com/premium_photo-1664351560745-a14ed7bfee3d",
    "https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9",
    "https://plus.unsplash.com/premium_photo-1664351560745-a14ed7bfee3d",
  ];

  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(1);
  const lastTap = useRef(0);
  const doubleTapDetected = useRef(false);
  const [showHeart, setShowHeart] = useState(false);
  const [loadedImages, setLoadedImages] = useState(new Array(images.length).fill(false));

  const handleTap = (direction: "left" | "right") => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;

    if (now - lastTap.current < DOUBLE_TAP_DELAY) {
      doubleTapDetected.current = true;
      setShowHeart(true);
      setTimeout(() => {
        window.scrollTo({ top: window.scrollY + window.innerHeight, behavior: "smooth" });
        setShowHeart(false);
      }, 600);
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

  return (
    <div className="relative h-dvh w-screen overflow-hidden">
      <Headerroom />
      <Headertoggle size={images.length} index={index} />
      {images.map((src, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-500 ${
            index === i
              ? "opacity-100 z-20"
              : prevIndex === i
              ? "opacity-0 z-30"
              : "opacity-100 z-0"
          }`}
        >
          {!loadedImages[i] && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-300 animate-pulse">
              <div className="w-1/2 h-1/2 bg-gray-400 rounded-lg"></div>
            </div>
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
      <div
        onClick={() => handleTap("left")}
        className="absolute top-0 left-0 h-full w-1/2 cursor-pointer bg-transparent z-50"
      />
      <div
        onClick={() => handleTap("right")}
        className="absolute top-0 right-0 h-full w-1/2 cursor-pointer bg-transparent z-50"
      />

      {/* Heart Animation */}
      <AnimatePresence>
        {showHeart && (
          <motion.div
            className="absolute inset-0 flex justify-center items-center"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-red-500 text-7xl">❤️</div>
          </motion.div>
        )}
      </AnimatePresence>

      <Drawer />
    </div>
  );
};

export default FeedCard;
