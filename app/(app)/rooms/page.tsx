"use client";
import { User } from "lucide-react";
import { RoomCard } from "@/components/room/room-card";
import { RoomCardSkeleton } from "@/components/room/room-card-skeleton";
import { JoinRoom } from "@/components/room/join-room";
import { useGetRooms } from "@/hooks/room-hook";
import { useRouter } from "next/navigation";

export default function Match() {
  const router = useRouter();
  const { data: rooms, isLoading } = useGetRooms();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="fixed top-0 left-0 right-0 bg-white z-10 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center px-4 py-3">
            <h1 className="text-2xl font-bold text-pink-600">justdate.</h1>
            <div className="flex gap-4">
              <button
                className="text-gray-600"
                onClick={() => {
                  router.push("/profile");
                }}
              >
                <User className="w-6 h-6" />
              </button>
              <JoinRoom />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading || !rooms ? (
              <>
                <RoomCardSkeleton />
                <RoomCardSkeleton />
                <RoomCardSkeleton />
                <RoomCardSkeleton />
                <RoomCardSkeleton />
                <RoomCardSkeleton />
              </>
            ) : (
              rooms.map((date, index) => (
                <RoomCard
                  key={index}
                  id={date.id}
                  image={
                    "https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9"
                  }
                  date={date.start_date}
                  title={date.name}
                />
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
