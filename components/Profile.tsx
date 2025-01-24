"use client";
import React, { useEffect, useState } from "react";
import Headertoggle from "./ui/Headertoggle";

const Profile = () => {
  const images = [
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    "https://plus.unsplash.com/premium_photo-1664351560745-a14ed7bfee3d",
    "https://images.unsplash.com/photo-1620320682113-e86f0eeb6ec9",
  ]; 

  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(1);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setPrevIndex(index);
  //     setIndex((index + 1) % images.length);
  //   }, 5000);
    
  //   return () => clearInterval(interval);
  // }, [images.length ,index]);

  const handleLeftClick = () => {
    setPrevIndex(index);
    setIndex((index - 1 + images.length) % images.length);
  }

  const handleRightClick = () => {
    setPrevIndex(index);
    setIndex((index + 1) % images.length);
  }


  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Headertoggle size={images.length} index={index} />
      {images.map((src, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-500 ${
            index === i
            ? "opacity-100 z-20"
            : 
            prevIndex === i
              ? "opacity-0 z-30"
              : "opacity-100 z-0"
          }`}
        >
          <img src={src} className="object-cover h-full w-full" alt={`slide-${i}`} />
        </div>
      ))}
      <div
        onClick={handleLeftClick}
        className="absolute top-0 left-0 h-full w-1/2 cursor-pointer bg-transparent z-50"
      />
      <div
        onClick={handleRightClick}
        className="absolute top-0 right-0 h-full w-1/2 cursor-pointer bg-transparent z-50"
      />
    </div>
  );
};

export default Profile;
