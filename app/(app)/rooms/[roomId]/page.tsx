"use client";
import { ProgressMeter } from "@/components/profile/progress-meter";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, User } from "lucide-react";
import Image from "next/image";
import React, { use } from "react";
import { useRouter } from "next/navigation";
import { useGetRoom } from "@/hooks/room-hook";
import { useGetCurrentUser } from "@/hooks/user-hook";

export default function Room({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const router = useRouter();
  const { data: currentUser, isLoading } = useGetCurrentUser();
  const { data: roomDetails, isLoading: isRoomDetailsLoading } =
    useGetRoom(roomId);

  const navigateToFeed = () => {
    router.push(`/rooms/${roomId}/feed`);
  };

  const navigateToProfile = () => {
    router.push("/profile");
  };

  const navigateToMessages = () => {
    router.push(`/rooms/${roomId}/messages`);
  };

  return (
    <div className="min-h-screen bg-[#2D1B2E] text-white pt-20 pb-10">
      <header className="fixed top-0 left-0 right-0 bg-white z-10 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center px-4 py-3">
            <h1 className="text-2xl font-bold text-pink-600">justdate.</h1>
            <div className="flex gap-4">
              <button onClick={navigateToMessages} className="text-gray-600">
                <MessageCircle className="w-6 h-6" />
              </button>
              <button onClick={navigateToProfile} className="text-gray-600">
                <User className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <Card className="relative overflow-hidden hover:shadow-lg transition-shadow mx-4">
            <Image
              src="https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9"
              alt="Profile background"
              width={400}
              height={200}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6 text-white">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-lg">{roomDetails?.name}</h2>
              </div>
              <p className="text-gray-300 text-sm">Date · Location</p>
              <p className="mt-2">Short description goes here...</p>
            </div>
          </Card>
        </div>
        <div>
          <Card className="bg-[#F7EAEE] border-0 rounded-2xl mx-4 group transition-all duration-300 hover:bg-[#E0C7CD]">
            <CardContent className="py-4 px-2 text-center flex justify-between">
              <div className="flex flex-row">
                <Image
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="User 1"
                  className="rounded-full object-cover"
                  width={56}
                  height={56}
                />
                <Image
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="User 2"
                  className="rounded-full object-cover -ml-4"
                  width={56}
                  height={56}
                />
                <Image
                  src="https://randomuser.me/api/portraits/men/50.jpg"
                  alt="User 3"
                  className="rounded-full object-cover -ml-4"
                  width={56}
                  height={56}
                />
              </div>
              <button
                onClick={navigateToFeed}
                className="px-4 py-2 bg-[#2D1B2E] text-white rounded-full text-sm md:text-lg transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:border group-hover:border-black"
              >
                Get Matched
              </button>
            </CardContent>
          </Card>
        </div>
        <div>
          <div className="mt-8 px-4">
            <ProgressMeter
              roomId={roomId}
              userId={currentUser?.id}
              isLoading={isLoading}
            />
          </div>
          <div className="grid grid-cols-3 gap-4 px-4 mt-8">
            <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
              <CardContent className="p-4 text-center">
                <p className="text-2xl flex items-center justify-center">
                  50
                  <span className="ml-1 w-3 h-3 rounded-full bg-[#FF9B5C]" />
                </p>
                <p className="text-sm mt-1 text-black">You Liked</p>
              </CardContent>
            </Card>
            <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
              <CardContent className="p-4 text-center">
                <p className="text-2xl flex items-center justify-center">
                  12
                  <Image
                    src="/icons/pinkHeart.svg"
                    alt="Heart"
                    width={12}
                    height={12}
                    className="ml-1"
                  />
                </p>
                <p className="text-sm mt-1 text-black">Liked You</p>
              </CardContent>
            </Card>
            <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
              <CardContent className="p-4 text-center ">
                <p className="text-2xl  flex items-center justify-center">
                  7
                  <span className="ml-1 w-3 h-3 rounded-full bg-gradient-to-r from-[#FF9B5C] to-pink-500" />
                </p>
                <p className="text-sm mt-1 text-black">Matches</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
