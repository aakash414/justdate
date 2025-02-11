"use client";
import { RoomCard } from "@/components/room/room-card";
import { RoomCardSkeleton } from "@/components/room/room-card-skeleton";
import { JoinRoom } from "@/components/room/join-room";
import { useGetRooms } from "@/hooks/room-hook";

export default function Match() {
  const { data: rooms, isLoading } = useGetRooms();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="fixed top-0 left-0 right-0 bg-white z-10 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center px-4 py-3">
            <h1 className="text-2xl font-bold text-pink-600">justdate.</h1>
            <div className="flex gap-4">
              <JoinRoom />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading || !rooms ? (
              Array.from({ length: 6 }).map((_, index) => (
                <RoomCardSkeleton key={index} />
              ))
            ) : (
              rooms.map((room, index) => (
                <RoomCard
                  key={index}
                  id={room.id}
                  image="https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9"
                  date={room.start_date}
                  title={room.name}
                />
              ))
            )}
            {rooms && rooms.length === 0 && (
              <div className="col-span-full text-center">
                <p className="text-lg text-gray-500">No rooms available</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
