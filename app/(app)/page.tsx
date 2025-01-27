"use client";
import { useGetUserById } from "@/hooks/user-hook";
import {addUserToRoom, getAllRoomsForCurrentUser} from "@/utils/supabase/services/room-services";
import useSupabaseBrowser from "@/utils/supabase/browser-client";
import { useEffect } from "react";

export default function Home() {
  const supabase = useSupabaseBrowser();


  useEffect(() => {
    // console.log(addUserToRoom(supabase, {inviteCode: "ROOM456"}))
      getAllRoomsForCurrentUser(supabase)
  }, []);


  return <div className={"text-red-800"}>app</div>;
}
