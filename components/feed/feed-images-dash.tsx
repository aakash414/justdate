import React from "react";

interface HeaderToggleProps {
  size: number;
  index: number;
}

const FeedImagesDash: React.FC<HeaderToggleProps> = ({ size, index }) => {
  return (
    <div className="absolute top-14 left-0 right-0 flex px-3 gap-1 z-50">
      {Array.from({ length: size }, (_, i) => (
        <div
          key={i}
          className={`h-[2px] flex-1 rounded-full transition-all duration-300 ${
            i === index ? "bg-white" : "bg-white/30"
          }`}
        />
      ))}
    </div>
  );
};

export default FeedImagesDash;
