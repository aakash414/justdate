import React from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface MatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  matchedUserImage: string;
  currentUserImage: string;
  matchedUsername: string;
}

export const MatchModal = ({
  isOpen,
  onClose,
  matchedUserImage,
  currentUserImage,
  matchedUsername,
}: MatchModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogTitle>It&#39;s a Match</DialogTitle>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex flex-col items-center gap-6 py-4">
            <h2 className="text-2xl font-bold text-purple-900">
              It&#39;s a Match
            </h2>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 overflow-hidden rounded-full ring-2 ring-pink-500">
                <Image
                  src={currentUserImage}
                  alt="Your profile"
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="h-16 w-16 overflow-hidden rounded-full ring-2 ring-purple-600">
                <Image
                  src={matchedUserImage}
                  alt="Matched profile"
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <p className="text-gray-600 text-center">
              You have been matched with {matchedUsername}
            </p>
            <Button
              onClick={onClose}
              className="w-full rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold"
            >
              CHAT NOW
            </Button>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};
