"use client";
import { useGetUserById } from "@/hooks/user-hook";
import { MessageCircle, User } from "lucide-react";
import { RoomCard } from "@/components/room/room-card";

const rooms = [
  {
    id: "1",
    image:
      "https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9",
    date: "14th Aug",
    title: "Kaathal",
    subtitle: "The dating co",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9",
    date: "15th Aug",
    title: "Coffee Date",
    subtitle: "Casual meetup",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9",
    date: "16th Aug",
    title: "Dinner Plans",
    subtitle: "Fine dining",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9",
    date: "17th Aug",
    title: "Movie Night",
    subtitle: "Entertainment",
  },
];

export default function Match() {
  const { data } = useGetUserById("021203e2-304f-4518-a4e0-09d3939b6e03");

  console.log({ data });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Fixed at top */}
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

      {/* Main Content - With padding for fixed header */}
      <main className="pt-16 px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((date, index) => (
              <RoomCard
                key={index}
                id={date.id}
                image={date.image}
                date={date.date}
                title={date.title}
                subtitle={date.subtitle}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
