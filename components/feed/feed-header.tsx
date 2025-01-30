import React from "react";
import { ArrowLeft, MessageCircle, User2 } from "lucide-react";
import Link from "next/link";

const FeedHeader = () => {
  return (
    <div className="absolute top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/60 via-black/30 to-transparent pt-2">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-3">
          <Link href="/rooms">
            <ArrowLeft className="w-5 h-5 text-white" strokeWidth={2.5} />
          </Link>
          <div className="flex items-center gap-1.5">
            <h1
              className="text-2xl font-bold text-white"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Kaathal
            </h1>
            <span className="text-rose-500 text-xl">❤️</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-1">
            <MessageCircle className="w-6 h-6 text-white" strokeWidth={2} />
          </button>
          <button className="p-1">
            <User2 className="w-6 h-6 text-white" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedHeader;
