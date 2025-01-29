import Image from "next/image";
import React from "react";

const FeedHeader = () => {
  return (
    <div className="relative z-50 flex flex-row px-5 pt-6 pb-3 justify-between items-center">
      <div className="flex flex-row gap-4">
        <Image src="/icons/leftArrow.svg" alt="left" width={10} height={20} />
        <p className="text-2xl font-bold text-white font-poppins">Kaathal</p>
      </div>
      <div className="flex flex-row gap-6">
        <Image src="/icons/message.svg" alt="heart" width={20} height={20} />
        <Image src="/icons/profile.svg" alt="close" width={20} height={20} />
      </div>
    </div>
  );
};

export default FeedHeader;
