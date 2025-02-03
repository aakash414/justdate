"use client";
import { MainNav } from "@/components/landing/main-nav";
import { ProgressMeter } from "@/components/profile/progress-meter";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, User } from "lucide-react";
import Image from "next/image";
import React from "react";

export default function Rooms() {
  const [showProgress, setShowProgress] = React.useState(true);



  return (
    <div className="min-h-screen bg-[#2D1B2E] text-white pt-20 pb-10">
      <header className="fixed top-0 left-0 right-0 bg-white z-10 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center px-4 py-3">
            <h1 className="text-2xl font-bold text-pink-600">justdate.</h1>
            <div className="flex gap-4">
              <button className="text-gray-600">
                <MessageCircle className="w-6 h-6" />
              </button>
              <button className="text-gray-600">
                <User className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <Card className="overflow-hidden hover:shadow-lg transition-shadow mx-4">
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9"
                alt={`My's profile background`}
                width={400}
                height={200}
                className="w-full h-48 object-cover"
              />
            </div>
            <CardContent className="p-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center">
                    <span className="w-4 h-4 rounded-full bg-pink-500"></span>
                  </div>
                  <div>
                    <h2 className="font-semibold text-lg">title</h2>
                  </div>
                </div>
                <p className="text-gray-600">date</p>
                <p className="text-gray-600">description</p>
                <p className="text-gray-600">location</p>
              </div>
            </CardContent>
          </Card>
          <div className="px-4 py-4">
            <h2 className="text-xl font-semibold">Dhanush P K</h2>
            <p className="text-gray-600">Age: 25</p>
            <p className="text-gray-600">Interests: Travel, Music, Movies</p>
            <p className="text-gray-600">Bio: I am a software engineer who loves to travel and explore new places. I am looking for someone who shares the same interests as me.</p>
          </div>
        </div>
        <div>
          <Card className="bg-[#F7EAEE] border-0 rounded-2xl mx-4">
            <CardContent className="py-4 px-2 text-center flex justify-between">
              <div className="flex flex-row ">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="User 1"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="User 2"
                  className="w-16 h-16 rounded-full object-cover -ml-4"
                />
                <img
                  src="https://randomuser.me/api/portraits/men/50.jpg"
                  alt="User 3"
                  className="w-16 h-16 rounded-full object-cover -ml-4"
                />
              </div>
              <button className="px-4 py-2 bg-[#2D1B2E] text-white rounded-full text-sm md:text-lg">
                Go to Room
              </button>

            </CardContent>
          </Card>
        </div>
        <div>
          {showProgress && (
            <div className="mt-8 px-4">
              <ProgressMeter progress={50} />
            </div>
          )}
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

