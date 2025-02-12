"use client";

import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, User } from "lucide-react";
import { useGetRoom, useGetRoomSummary } from "@/hooks/room-hook";
import { useGetCurrentUser } from "@/hooks/user-hook";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ProgressMeter } from "@/components/profile/progress-meter";
import { use } from "react";
import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function Room({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const { data: currentUser, isLoading: isCurrentUserDetailsLoading } =
    useGetCurrentUser(roomId);
  const { data: room, isFetched: isRoomFetched } = useGetRoom(roomId);
  const { data: roomSummary, isLoading: isRoomSummaryLoading } =
    useGetRoomSummary(roomId);

  if (isRoomFetched && !room) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-dvh flex flex-col items-center justify-center bg-[#F7EAEE]"
      >
        <p className="mt-4 text-gray-700 text-lg font-semibold">
          No rooms found
        </p>
        <p className="text-gray-500">Try joining a new one.</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-dvh bg-[#F7EAEE]"
    >
      <div className="max-w-2xl mx-auto py-6 px-4">
        <div className="space-y-6">
          <motion.div
            className="flex justify-between items-center"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-2xl font-bold text-pink-600">justdate.</h1>
            <div className="flex gap-4">
              <Link href={`/rooms/${roomId}/messages`} prefetch>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-600 hover:text-pink-600 transition-colors"
                >
                  <MessageCircle className="w-6 h-6" />
                </motion.button>
              </Link>
              <Link href={`/rooms/${roomId}/profile`} prefetch>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-600 hover:text-pink-600 transition-colors"
                >
                  <User className="w-6 h-6" />
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Main Room Card */}
          <AnimatePresence>
            {room && room.name ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="bg-[#F7EAEE] border-0 rounded-2xl overflow-hidden">
                  <div className="relative h-48">
                    <Image
                      src="https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9"
                      alt="Room background"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    {room && (
                      <motion.div
                        className="absolute top-2 right-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <motion.span
                                className={`block w-3 h-3 rounded-full ${
                                  room.status === "NOT_STARTED"
                                    ? "bg-orange-400"
                                    : room.status === "STARTED"
                                      ? "bg-green-400"
                                      : "bg-red-400"
                                }`}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.5, type: "spring" }}
                              />
                            </TooltipTrigger>
                            <TooltipContent side="left">
                              <p>
                                {room.status === "NOT_STARTED" &&
                                  "Room has not started yet"}
                                {room.status === "STARTED" &&
                                  "Room is currently live"}
                                {room.status === "COMPLETED" &&
                                  "Room session has ended"}
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </motion.div>
                    )}
                    <div className="absolute bottom-0 left-0 p-6 text-white">
                      <h2 className="text-2xl font-semibold mb-2">
                        {room?.name}
                      </h2>
                      <p className="text-gray-200 text-sm">
                        Jump in and find your perfect match!
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="bg-gray-200 border-0 rounded-2xl overflow-hidden">
                  <div className="relative h-48 bg-gray-200">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6 text-white">
                      <div className="h-6 w-40 bg-gray-400 rounded mb-2 animate-pulse" />
                      <div className="h-4 w-60 bg-gray-400 rounded animate-pulse" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Get Matched Card */}
          <AnimatePresence>
            {room?.status === "STARTED" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.4 }}
              >
                {room?.name ? (
                  <Card className="bg-[#F7EAEE] border-0 rounded-2xl group transition-all duration-300 hover:bg-[#E0C7CD] hover:shadow-lg">
                    <CardContent className="py-4 px-4 flex justify-between items-center">
                      <motion.div
                        className="flex flex-row"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        {[32, 44, 50].map((id, index) => (
                          <motion.div
                            key={id}
                            whileHover={{ scale: 1.1, zIndex: 10 }}
                            transition={{ type: "spring", stiffness: 400 }}
                            className={index > 0 ? "-ml-4" : ""}
                          >
                            <Image
                              src={`https://randomuser.me/api/portraits/${index % 2 === 0 ? "men" : "women"}/${id}.jpg`}
                              alt={`User ${index + 1}`}
                              className="rounded-full object-cover hover:ring-2 hover:ring-[#FF9B5C] transition-all"
                              width={56}
                              height={56}
                            />
                          </motion.div>
                        ))}
                      </motion.div>
                      <Link href={`/rooms/${roomId}/feed`} prefetch>
                        <motion.button
                          className="px-6 py-3 bg-[#2D1B2E] text-white rounded-full text-sm md:text-lg transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:border group-hover:border-black"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          Get Matched
                        </motion.button>
                      </Link>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="bg-gray-200 border-0 rounded-2xl">
                    <CardContent className="py-4 px-4 flex justify-between items-center">
                      <div className="flex flex-row gap-2">
                        {[...Array(3)].map((_, index) => (
                          <div
                            key={index}
                            className={`w-14 h-14 bg-gray-300 rounded-full animate-pulse ${index > 0 ? "-ml-4" : ""}`}
                          />
                        ))}
                      </div>
                      <div className="px-6 py-3 bg-gray-300 rounded-full w-32 animate-pulse" />
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress Meter */}
          <motion.div
            className="px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <ProgressMeter
              roomId={roomId}
              userId={currentUser?.id}
              isLoading={isCurrentUserDetailsLoading}
            />
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            className="grid grid-cols-3 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <AnimatePresence>
              {isRoomSummaryLoading ? (
                <>
                  {[0, 1, 2].map((index) => (
                    <motion.div
                      key={index}
                      className="bg-[#d6d0d2] border-0 rounded-2xl h-[90px]"
                      initial={{ opacity: 0.5 }}
                      animate={{ opacity: [0.5, 0.8, 0.5] }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 1.5,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: index * 0.2,
                      }}
                    />
                  ))}
                </>
              ) : (
                <>
                  <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
                    <CardContent className="p-4 text-center">
                      <motion.p
                        className="text-2xl flex items-center justify-center"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {roomSummary?.liked}
                        <motion.span
                          className="ml-1 w-3 h-3 rounded-full bg-[#FF9B5C]"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3, type: "spring" }}
                        />
                      </motion.p>
                      <p className="text-sm mt-1 text-black">You Liked</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
                    <CardContent className="p-4 text-center">
                      <motion.p
                        className="text-2xl flex items-center justify-center"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                      >
                        {roomSummary?.likes}
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.4, type: "spring" }}
                        >
                          <Image
                            src="/icons/pinkHeart.svg"
                            alt="Heart"
                            width={12}
                            height={12}
                            className="ml-1"
                          />
                        </motion.div>
                      </motion.p>
                      <p className="text-sm mt-1 text-black">Liked You</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
                    <CardContent className="p-4 text-center ">
                      <motion.p
                        className="text-2xl flex items-center justify-center"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                      >
                        {roomSummary?.matched}
                        <motion.span
                          className="ml-1 w-3 h-3 rounded-full bg-gradient-to-r from-[#FF9B5C] to-pink-500"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.5, type: "spring" }}
                        />
                      </motion.p>
                      <p className="text-sm mt-1 text-black">Matches</p>
                    </CardContent>
                  </Card>
                </>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
