import { useMutation, useQuery } from "@tanstack/react-query";
import useSupabaseBrowser from "@/utils/supabase/browser-client";
import {
  addUserToRoom,
  getAllRoomsForCurrentUser,
} from "@/utils/supabase/services/room-services";

export function useAddToRoom() {
  const supabase = useSupabaseBrowser();
  return useMutation({
    mutationFn: (inviteCode: string) => addUserToRoom(supabase, { inviteCode }),
  });
}

export function useGetRooms() {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["rooms"],
    queryFn: () => getAllRoomsForCurrentUser(supabase),
  });
}
