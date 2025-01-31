import useSupabaseBrowser from "@/utils/supabase/browser-client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getRoomFeed, likeUser } from "@/utils/supabase/services/feed-services";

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
