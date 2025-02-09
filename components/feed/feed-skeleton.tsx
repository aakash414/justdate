import React from "react";

export const FeedSkeleton = () => {
  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-black">
      <div className="max-w-2xl mx-auto">
      <div className="relative z-50 flex flex-row px-5 pt-6 pb-3 justify-between items-center">
        <div className="flex flex-row gap-4 justify-center items-center">
          <div className="w-[10px] h-[20px] bg-gray-600 rounded animate-pulse justify-center" />
          <div className="w-24 h-8 bg-gray-600 rounded animate-pulse" />
        </div>
        <div className="flex flex-row gap-6">
          <div className="w-[20px] h-[20px] bg-gray-600 rounded animate-pulse" />
          <div className="w-[20px] h-[20px] bg-gray-600 rounded animate-pulse" />
        </div>
      </div>

      <div className="flex gap-3 mx-4 z-50 relative">
        {Array.from({ length: 3 }, (_, i) => (
          <div
            key={i}
            className="h-[3px] bg-gray-600 rounded-full animate-pulse"
            style={{
              width: `calc(${Math.floor(95 / 3)}%)`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gray-800 animate-pulse">
        <div className="h-full w-full flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-4 border-gray-600 border-t-gray-400 animate-spin" />
        </div>
      </div>
      </div>
    </div>
  );
};
