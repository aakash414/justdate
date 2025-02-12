"use client";
import React, { use, useEffect, useRef, useState } from "react";
import { FeedCard } from "@/components/feed/feed-card";
import { FeedSkeleton } from "@/components/feed/feed-skeleton";
import { useGetRoomFeed } from "@/hooks/room-hook";
import { useGetProfileCompletionPercentage } from "@/hooks/user-hook";
import {
  AnimatePresence,
  motion,
  PanInfo,
  useMotionValue,
} from "framer-motion";
import { ProfileCompletionScreen } from "@/components/feed/profile-completion-screen";
import { FeedUser } from "@/types/supabase/user";
import NoProfileFoundScreen from "@/components/feed/no-profile-found-screen";
import { FeedCompletionScreen } from "@/components/feed/feed-completion-screen";

const SWIPE_THRESHOLD = 100;
const WHEEL_TIMEOUT = 200;

export default function Match({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const [page, setPage] = useState(1);
  const { data: roomFeeds, isLoading } = useGetRoomFeed(roomId, page);
  const {
    data: profileCompletionPercentage,
    isLoading: isProfileCompletionPercentageLoading,
  } = useGetProfileCompletionPercentage(roomId);

  const [feeds, setFeeds] = useState<FeedUser[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragConstraints = useRef(null);
  const y = useMotionValue(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isScrollLocked, setIsScrollLocked] = useState(false);
  const [showFeedEnd, setShowFeedEnd] = useState(false);

  const scrollTimeoutRef = useRef<{
    transition: NodeJS.Timeout | null;
    unlock: NodeJS.Timeout | null;
  }>({ transition: null, unlock: null });

  // Force unlock scroll if stuck
  const forceUnlockScroll = () => {
    if (scrollTimeoutRef.current.transition) {
      clearTimeout(scrollTimeoutRef.current.transition);
      scrollTimeoutRef.current.transition = null;
    }
    if (scrollTimeoutRef.current.unlock) {
      clearTimeout(scrollTimeoutRef.current.unlock);
      scrollTimeoutRef.current.unlock = null;
    }
    setIsTransitioning(false);
    setIsScrollLocked(false);
  };

  // Update isLastCard whenever feeds or currentIndex changes
  useEffect(() => {
    if (feeds.length > 0) {
      setShowFeedEnd(
        feeds.length > 0 && !roomFeeds?.hasNext
          ? currentIndex === feeds.length
          : false,
      );
    }
  }, [feeds.length, currentIndex]);

  // Initialize feeds when roomFeeds data is available
  useEffect(() => {
    if (roomFeeds) {
      setFeeds((prev) => [...prev, ...roomFeeds.users]);
      setShowFeedEnd(false);
    }
  }, [roomFeeds]);

  const handleScroll = (event: WheelEvent) => {
    event.preventDefault();

    if (isTransitioning || isScrollLocked || showFeedEnd) return;

    const deltaY = event.deltaY;
    if (Math.abs(deltaY) > 5) {
      setIsScrollLocked(true);

      // Set a maximum timeout to force unlock scroll if something goes wrong
      const maxTimeout = setTimeout(forceUnlockScroll, 1000);

      if (deltaY < 0 && currentIndex > 0) {
        setDirection(1);
        setCurrentIndex((prev) => prev - 1);
        setIsTransitioning(true);
      } else if (deltaY > 0 && currentIndex < feeds.length) {
        if (roomFeeds?.hasNext && currentIndex === feeds.length - 1) {
          setPage((prev) => prev + 1);
        }
        setDirection(-1);
        setCurrentIndex((prev) => prev + 1);
        setIsTransitioning(true);
      } else {
        // If no scroll happened, clear the lock immediately
        clearTimeout(maxTimeout);
        setIsScrollLocked(false);
      }
    }
  };

  useEffect(() => {
    if (isTransitioning) {
      // Clear any existing timeouts
      if (scrollTimeoutRef.current.transition) {
        clearTimeout(scrollTimeoutRef.current.transition);
      }
      if (scrollTimeoutRef.current.unlock) {
        clearTimeout(scrollTimeoutRef.current.unlock);
      }

      // Set new timeouts and store their references
      scrollTimeoutRef.current.transition = setTimeout(() => {
        setIsTransitioning(false);
        scrollTimeoutRef.current.unlock = setTimeout(() => {
          setIsScrollLocked(false);
          scrollTimeoutRef.current.unlock = null;
        }, WHEEL_TIMEOUT);
        scrollTimeoutRef.current.transition = null;
      }, 400);

      return () => {
        // Cleanup timeouts if component updates or unmounts
        if (scrollTimeoutRef.current.transition) {
          clearTimeout(scrollTimeoutRef.current.transition);
          scrollTimeoutRef.current.transition = null;
        }
        if (scrollTimeoutRef.current.unlock) {
          clearTimeout(scrollTimeoutRef.current.unlock);
          scrollTimeoutRef.current.unlock = null;
        }
      };
    }
  }, [isTransitioning]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      forceUnlockScroll();
    };
  }, []);

  const handleDragEnd = (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    setIsDragging(false);
    if (isTransitioning || showFeedEnd) return;

    const yOffset = info.offset.y;
    const velocity = info.velocity.y;

    if (Math.abs(yOffset) > SWIPE_THRESHOLD || Math.abs(velocity) > 500) {
      if ((yOffset > 0 || velocity > 500) && currentIndex > 0) {
        setDirection(1);
        setCurrentIndex((prev) => prev - 1);
        setIsTransitioning(true);
      } else if (
        (yOffset < 0 || velocity < -500) &&
        currentIndex < feeds.length
      ) {
        if (roomFeeds?.hasNext && currentIndex === feeds.length - 1) {
          setPage((prev) => prev + 1);
        }
        setDirection(-1);
        setCurrentIndex((prev) => prev + 1);
        setIsTransitioning(true);
      }
    } else {
      y.set(0);
    }
  };

  const handleRemoveFeed = (index: number) => {
    const newFeeds = feeds.filter((_, i) => i !== index);
    setFeeds(newFeeds);
    setCurrentIndex((prev) => Math.min(prev, newFeeds.length - 1));
    setShowFeedEnd(newFeeds.length === 0);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.addEventListener("wheel", handleScroll, { passive: false });
    return () => {
      window.removeEventListener("wheel", handleScroll);
    };
  }, [
    feeds.length,
    currentIndex,
    isTransitioning,
    isScrollLocked,
    showFeedEnd,
  ]);

  if (isProfileCompletionPercentageLoading || isLoading || !roomFeeds) {
    return <FeedSkeleton />;
  }

  if (
    typeof profileCompletionPercentage === "number" &&
    profileCompletionPercentage < 100
  ) {
    return (
      <ProfileCompletionScreen
        percentage={profileCompletionPercentage}
        roomId={roomId}
      />
    );
  }

  if (feeds.length === 0 && !showFeedEnd) {
    return <NoProfileFoundScreen roomId={roomId} />;
  }

  return (
    <div className="h-dvh w-full bg-gradient-to-br from-[#2D1B2E] to-[#1A1A2E] overflow-hidden">
      <div
        className="relative h-full w-full max-w-lg mx-auto"
        ref={dragConstraints}
      >
        <AnimatePresence mode="popLayout">
          {showFeedEnd ? (
            <FeedCompletionScreen
              onStartOver={() => {
                setCurrentIndex(0);
                setDirection(-1);
                setShowFeedEnd(false);
              }}
            />
          ) : (
            <div className="relative h-full w-full">
              {feeds?.map((feed, index) => {
                if (Math.abs(currentIndex - index) > 1) return null;

                const isActive = index === currentIndex;
                const isNext = index === currentIndex + 1;
                const isPrev = index === currentIndex - 1;

                const getYPosition = () => {
                  if (isActive) return 0;
                  if (isNext) return window.innerHeight * 0.6;
                  if (isPrev) return -window.innerHeight * 0.6;
                  return 0;
                };

                if (isDragging && !isActive) return null;

                return (
                  <motion.div
                    key={`${feed.name}-${index}`}
                    data-feed-index={index}
                    className="absolute inset-0 w-full h-full touch-none"
                    style={{
                      zIndex: isActive ? 10 : 5,
                      y: isActive ? y : undefined,
                    }}
                    drag={isActive && !isTransitioning ? "y" : false}
                    dragConstraints={{
                      top:
                        currentIndex < feeds.length - 1
                          ? -window.innerHeight * 0.6
                          : 0,
                      bottom: currentIndex > 0 ? window.innerHeight * 0.6 : 0,
                    }}
                    dragElastic={0.4}
                    onDragStart={() => setIsDragging(true)}
                    onDragEnd={handleDragEnd}
                    onDrag={() => y.set(0)}
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                    }}
                    animate={{
                      y: getYPosition(),
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 0.92,
                    }}
                    exit={{
                      y:
                        direction > 0
                          ? window.innerHeight * 0.6
                          : -window.innerHeight * 0.6,
                      opacity: 0.2,
                      scale: 0.85,
                      filter: "blur(2px)",
                      transition: {
                        duration: 0.35,
                        ease: [0.32, 0.72, 0, 1],
                      },
                    }}
                    transition={{
                      y: {
                        type: "spring",
                        stiffness: 160,
                        damping: 22,
                        mass: 0.5,
                        restDelta: 0.001,
                        restSpeed: 0.001,
                      },
                      opacity: {
                        duration: 0.3,
                        ease: "easeInOut",
                      },
                      scale: {
                        type: "spring",
                        stiffness: 180,
                        damping: 25,
                        mass: 0.5,
                        restDelta: 0.001,
                      },
                    }}
                  >
                    <motion.div
                      className="h-full w-full overflow-hidden rounded-lg"
                      animate={{
                        scale: isDragging ? 0.98 : 1,
                        boxShadow: isDragging
                          ? "0 20px 40px rgba(0,0,0,0.3)"
                          : "0 10px 20px rgba(0,0,0,0.2)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 25,
                      }}
                    >
                      <FeedCard
                        isLoading={isLoading}
                        roomId={roomId}
                        removeFeed={() => handleRemoveFeed(index)}
                        feed={feed}
                      />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
