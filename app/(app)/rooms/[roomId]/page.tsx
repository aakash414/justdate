"use client";
import React, { use, useEffect, useRef, useState } from "react";
import { FeedCard } from "@/components/feed/feed-card";
import { FeedSkeleton } from "@/components/feed/feed-skeleton";
import { useGetRoomFeed } from "@/hooks/feed-hook";
import { useGetProfileCompletionPercentage } from "@/hooks/user-hook";

export default function Match({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);

  const { isLoading } = useGetRoomFeed(roomId);
  const {
    data: profileCompletionPercentage,
    isLoading: isProfileCompletionPercentageLoading,
  } = useGetProfileCompletionPercentage();

  const DUMMY_DATA = [
    { name: "John Doe 1", age: 25 },
    { name: "Jane Doe 2", age: 30 },
    { name: "Alex Smith 3", age: 28 },
    { name: "Emily Davis 4", age: 24 },
    { name: "Chris Johnson 5", age: 32 },
    { name: "Sophia Brown 6", age: 26 },
    { name: "Sophia Brown 7", age: 26 },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const feedRef = useRef<HTMLDivElement>(null);
  const [dragStart, setDragStart] = useState(0);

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

  const handleRemovFeed = (index: number) => {
    console.log("remove feed", index);
    DUMMY_DATA.filter((_, i) => i !== index);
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
  }, [handleScroll]);

  if (isProfileCompletionPercentageLoading) {
    return <FeedSkeleton />;
  }

  // if (
  //   typeof profileCompletionPercentage === "number" &&
  //   profileCompletionPercentage < 100
  // ) {
  //   return <ProfileCompletionScreen percentage={profileCompletionPercentage} />;
  // }

  return (
    <div className="h-screen w-full bg-black overflow-hidden flex justify-center">
      <div
        ref={feedRef}
        className="h-full overflow-y-auto snap-y snap-mandatory"
        style={{ scrollSnapType: "y mandatory" }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        {DUMMY_DATA.map((item, index) => (
          <div
            key={`-${index}`}
            className="h-full snap-start flex justify-center"
          >
            {isLoading ? (
              <FeedSkeleton />
            ) : (
              <FeedCard
                roomId={roomId}
                removeFeed={() => {
                  handleRemovFeed(index);
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
