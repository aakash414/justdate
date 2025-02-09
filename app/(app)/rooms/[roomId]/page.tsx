"use client";

import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useGetRoom, useGetRoomSummary } from "@/hooks/room-hook";
import { useGetCurrentUser } from "@/hooks/user-hook";
import { motion } from "framer-motion";
import Image from "next/image";
import { ProgressMeter } from "@/components/profile/progress-meter";
import { use } from "react";

export default function Room({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const router = useRouter();
  const { data: currentUser, isLoading: isCurrentUserDetailsLoading } =
    useGetCurrentUser(roomId);
  const { data: room } = useGetRoom(roomId);
  const { data: roomSummary, isLoading: isRoomSummaryLoading } =
    useGetRoomSummary(roomId);

  const navigateToFeed = () => {
    router.push(`/rooms/${roomId}/feed`);
  };

  const navigateToProfile = () => {
    router.push(`/rooms/${roomId}/profile`);
  };

  const navigateToMessages = () => {
    router.push(`/rooms/${roomId}/messages`);
  };

  return (
    <div className="min-h-screen bg-[#F7EAEE]">
      <div className="max-w-2xl mx-auto py-6 px-4">
        <div className="space-y-6">
          {/* Header Card */}
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-pink-600">justdate.</h1>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={navigateToMessages}
                className="text-gray-600 hover:text-pink-600 transition-colors"
              >
                <MessageCircle className="w-6 h-6" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={navigateToProfile}
                className="text-gray-600 hover:text-pink-600 transition-colors"
              >
                <User className="w-6 h-6" />
              </motion.button>
            </div>
          </div>

          {/* Main Room Card */}
          <Card className="bg-[#F7EAEE] border-0 rounded-2xl overflow-hidden">
            <div className="relative h-48">
              <Image
                src="https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9"
                alt="Room background"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h2 className="text-2xl font-semibold mb-2">
                  {room?.name || "Loading..."}
                </h2>
                <p className="text-gray-200">
                  Join the room to find your perfect match!
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-[#F7EAEE] border-0 rounded-2xl group transition-all duration-300 hover:bg-[#E0C7CD] hover:shadow-lg">
            <CardContent className="py-4 px-4 flex justify-between items-center">
              <motion.div
                className="flex flex-row"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Image
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt="User 1"
                    className="rounded-full object-cover hover:ring-2 hover:ring-[#FF9B5C] transition-all"
                    width={56}
                    height={56}
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Image
                    src="https://randomuser.me/api/portraits/women/44.jpg"
                    alt="User 2"
                    className="rounded-full object-cover -ml-4 hover:ring-2 hover:ring-[#FF9B5C] transition-all"
                    width={56}
                    height={56}
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Image
                    src="https://randomuser.me/api/portraits/men/50.jpg"
                    alt="User 3"
                    className="rounded-full object-cover -ml-4 hover:ring-2 hover:ring-[#FF9B5C] transition-all"
                    width={56}
                    height={56}
                  />
                </motion.div>
              </motion.div>
              <motion.button
                onClick={navigateToFeed}
                className="px-6 py-3 bg-[#2D1B2E] text-white rounded-full text-sm md:text-lg transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:border group-hover:border-black"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                Get Matched
              </motion.button>
            </CardContent>
          </Card>

          {/* Progress Meter */}
          <div className="px-4">
            <ProgressMeter
              roomId={roomId}
              userId={currentUser?.id}
              isLoading={isCurrentUserDetailsLoading}
            />
          </div>

          {/* Get Matched Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            ></motion.div>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4">
            {isRoomSummaryLoading ? (
              <>
                <motion.div
                  className="bg-[#d6d0d2] border-0 rounded-2xl h-[90px]"
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: [0.5, 0.8, 0.5] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="bg-[#d6d0d2] border-0 rounded-2xl h-[90px]"
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: [0.5, 0.8, 0.5] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.2,
                  }}
                />
                <motion.div
                  className="bg-[#d6d0d2] border-0 rounded-2xl h-[90px]"
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: [0.5, 0.8, 0.5] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.4,
                  }}
                />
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
                      <span className="ml-1 w-3 h-3 rounded-full bg-[#FF9B5C]" />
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
                      <Image
                        src="/icons/pinkHeart.svg"
                        alt="Heart"
                        width={12}
                        height={12}
                        className="ml-1"
                      />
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
                      <span className="ml-1 w-3 h-3 rounded-full bg-gradient-to-r from-[#FF9B5C] to-pink-500" />
                    </motion.p>
                    <p className="text-sm mt-1 text-black">Matches</p>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
