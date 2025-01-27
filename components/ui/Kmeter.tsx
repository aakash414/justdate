"use client";
import { ChangeEvent, useState } from "react";

const Kmeter = () => {
  const [volume, setVolume] = useState(0);


  return (
    <div className="flex items-center relative w-full justify-between">
      <span className="text-sm text-gray-600">💌</span>
      <input
        type="range"
        min="-100"
        max="100"
        value={volume}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setVolume(parseInt(e.target.value))}
        className="max-w-64 h-2 bg-[#B7ABB5] rounded-full z-20 mx-auto"
      />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-24 h-2 bg-[#FFC39E] rounded-full z-10"></div>
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-64 h-2 bg-[#B7ABB5] rounded-full z-0"></div>
      <span className="text-sm text-gray-600">🐔</span>
    </div>
  );
};

export default Kmeter;
