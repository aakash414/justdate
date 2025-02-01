import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "@/types/supabase/user";

export const CharHeader = ({
  user,
  roomId,
}: {
  user: User;
  roomId: string;
}) => {
  return (
    <>
      <Link href={`/rooms/${roomId}/messages`}>
        <Button variant="ghost" size="icon" className="mr-2">
          <ChevronLeft className="h-6 w-6" />
        </Button>
      </Link>
      <Avatar className="h-10 w-10">
        <AvatarImage src={user.profile_image || ""} alt={user.name} />
        <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div className="ml-3">
        <h2 className="font-semibold capitalize">{user.name}</h2>
      </div>
    </>
  );
};
