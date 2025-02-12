import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useSupabaseBrowser from "@/utils/supabase/browser-client";
import {
  addUserToRoom,
  getAllRoomsForCurrentUser,
  getKozhiScore,
  getMatchedUsers,
  getMessagesForMatch,
  getRoom,
  getRoomFeed,
  getRoomSummary,
  likeUser,
  sendMessage,
} from "@/utils/supabase/services/room-services";
import { Message } from "@/types/supabase/room";
import { LIMIT_FEED, LIMIT_MESSAGE } from "@/constants/constants";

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

export function useGetRoom(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["room", roomId],
    queryFn: () => getRoom(supabase, { roomId }),
  });
}

export function useGetRooms() {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["rooms"],
    queryFn: () => getAllRoomsForCurrentUser(supabase),
  });
}

export function useGetRoomFeed(roomId: string, page: number) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["roomFeed", roomId, page],
    queryFn: () => getRoomFeed(supabase, { roomId, page, size: LIMIT_FEED }),
  });
}

export function useLikeUser() {
  const queryClient = useQueryClient();
  const supabase = useSupabaseBrowser();
  return useMutation({
    mutationFn: (data: { userId: string; roomId: string }) =>
      likeUser(supabase, data),
    onSuccess: (_, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["kozhi-score", variables.roomId, variables.userId],
      });
    },
  });
}

export function useGetMatchedUsers(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["matched-users", roomId],
    queryFn: () => getMatchedUsers(supabase, { roomId }),
  });
}

export function useGetMessages({
  roomId,
  matchId,
  page,
}: {
  roomId: string;
  matchId: string;
  page: number;
}) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["messages", roomId, matchId, page],
    queryFn: () =>
      getMessagesForMatch(supabase, {
        roomId,
        matchId,
        page,
        size: LIMIT_MESSAGE,
      }),
  });
}

export function useSendMessage() {
  const supabase = useSupabaseBrowser();
  return useMutation({
    mutationFn: (data: { message: Message; roomId: string }) =>
      sendMessage(supabase, data),
  });
}

export function useGetKozhiScore(
  roomId: string | undefined,
  userId: string | undefined,
) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["kozhi-score", roomId, userId],
    queryFn: () =>
      roomId && userId && getKozhiScore(supabase, { roomId, userId }),
    enabled: !!roomId && !!userId,
  });
}

export function useGetRoomSummary(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["room-summary", roomId],
    queryFn: () => getRoomSummary(supabase, { roomId }),
  });
}
