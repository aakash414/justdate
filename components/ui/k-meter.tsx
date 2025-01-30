"use client";
import React from "react";

export const KMeter = ({ value }: { value: number }) => {
  const clampedValue = Math.min(Math.max(value, 0), 100);
  const knobPosition = `calc(${clampedValue}% - 6px)`;

  return (
    <div className="flex items-center w-full gap-4 pt-2">
      <div className="flex items-center justify-center">
        <span className="text-xl">❤️</span>
      </div>
      <div className="relative h-[3px] flex-1 bg-white/30 rounded-full">
        <div
          className={`absolute left-0 top-0 h-full w-full rounded-full bg-gradient-to-r from-rose-400 via-orange-400 to-orange-300`}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#FF7119] shadow-lg"
          style={{ left: knobPosition }}
        />
      </div>
      <div className="flex items-center justify-center">
        <span className="text-xl">🐔</span>
      </div>
    </div>
  );
};
