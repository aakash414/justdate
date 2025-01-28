"use client";
import React, { useEffect, useRef, useState } from "react";
import ScrollTrigger from "gsap/ScrollTrigger";
import gsap from "gsap";
import FeedCard from "@/components/room/feed-card";
import { PanInfo } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function Match() {
  const DUMMY_DATA = [
    { name: "John Doe", age: 25 },
    { name: "Jane Doe", age: 30 },
    { name: "Alex Smith", age: 28 },
    { name: "Emily Davis", age: 24 },
    { name: "Chris Johnson", age: 32 },
    { name: "Sophia Brown", age: 26 },
    { name: "Sophia Brown", age: 26 },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedBio, setExpandedBio] = useState(false);
  const [likeAnimation, setLikeAnimation] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);
  const [dragStart, setDragStart] = useState(0);

  const handleDragEnd = (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const dragDistance = info.offset.y;
    const dragThreshold = 50;

    if (dragDistance < -dragThreshold) {
      setExpandedBio(true);
    } else if (dragDistance > dragThreshold) {
      setExpandedBio(false);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setDragStart(e.touches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touchY = e.touches[0].clientY;
    const deltaY = touchY - dragStart;

    if (Math.abs(deltaY) > 50) {
      if (deltaY < 0) {
        setCurrentIndex((prevIndex) =>
          Math.min(prevIndex + 1, DUMMY_DATA.length - 1),
        );
      } else {
        setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
      }
      setDragStart(touchY);
    }
  };

  const handleScroll = () => {
    if (feedRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = feedRef.current;
      const scrollPercentage =
        (scrollTop / (scrollHeight - clientHeight)) * 100;

      if (scrollPercentage > 80 && currentIndex < DUMMY_DATA.length - 1) {
        setCurrentIndex((prevIndex) => prevIndex + 1);
      } else if (scrollPercentage < 20 && currentIndex > 0) {
        setCurrentIndex((prevIndex) => prevIndex - 1);
      }
    }
  };

  useEffect(() => {
    const feedElement = feedRef.current;
    if (feedElement) {
      feedElement.addEventListener("scroll", handleScroll);
      return () => feedElement.removeEventListener("scroll", handleScroll);
    }
  }, [handleScroll]); // Added handleScroll to dependencies

  const currentItem = DUMMY_DATA[currentIndex];

  const handleLike = () => {
    setLikeAnimation(true);
    setTimeout(() => setLikeAnimation(false), 1000);
  };

  return (
    <div className="h-screen w-full bg-black overflow-hidden">
      <div
        ref={feedRef}
        className="h-full overflow-y-auto snap-y snap-mandatory"
        style={{ scrollSnapType: "y mandatory" }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        {DUMMY_DATA.map((item, index) => (
          <div key={`${item.id}-${index}`} className="h-full w-full snap-start">
            <FeedCard />
          </div>
        ))}
      </div>
    </div>
  );
}
