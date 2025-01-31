import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useSupabaseBrowser from "@/utils/supabase/browser-client";
import {
  addUserToRoom,
  getAllRoomsForCurrentUser,
  getMatchedUsers,
  getRoomFeed,
  likeUser,
} from "@/utils/supabase/services/room-services";

export function useAddToRoom() {
  const queryClient = useQueryClient();
  const supabase = useSupabaseBrowser();
  return useMutation({
    mutationFn: (inviteCode: string) => addUserToRoom(supabase, { inviteCode }),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["rooms"],
      });
    },
  });
}

export function useGetRooms() {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["rooms"],
    queryFn: () => getAllRoomsForCurrentUser(supabase),
  });
}

export function useGetRoomFeed(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["room", roomId],
    queryFn: () => getRoomFeed(supabase, { roomId }),
  });
}

export function useLikeUser() {
  const supabase = useSupabaseBrowser();
  return useMutation({
    mutationFn: (data: { userId: string; roomId: string }) =>
      likeUser(supabase, data),
  });
}

export function useGetMatchedUsers(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["matched-users"],
    queryFn: () => getMatchedUsers(supabase, { roomId }),
  });
}
