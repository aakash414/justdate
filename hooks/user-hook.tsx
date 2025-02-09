import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useSupabaseBrowser from "@/utils/supabase/browser-client";
import {
  getCurrentUser,
  getCurrentUserDetailsWithPreference,
  getCurrentUserImages,
  getOtherUserFromMath,
  getProfileCompletions,
  getTags,
  updateUser,
  uploadUserImage,
} from "@/utils/supabase/services/user-services";
import { editUserFormValues } from "@/components/profile/consts";
import { getCurrentUserFromSession } from "@/utils/supabase/queries/user-queries";

export function useGetCurrentUser(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["currentUser", roomId],
    queryFn: () => getCurrentUser(supabase, { roomId }),
    staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
    refetchOnWindowFocus: true,
    retry: false,
  });
}

export function useGetAuthenticatedUser() {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: () => getCurrentUserFromSession(supabase),
    staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
    refetchOnWindowFocus: true,
    retry: false,
  });
}

export function useGetCurrentUserDetailsWithPreference(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["currentUserWithPreference", roomId],
    queryFn: () => getCurrentUserDetailsWithPreference(supabase, { roomId }),
    staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
    refetchOnWindowFocus: true,
    retry: false,
  });
}

export function useGetProfileCompletionPercentage(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["profileCompletion", roomId],
    queryFn: () => getProfileCompletions(supabase, { roomId }),
  });
}

export function useGetOtherUserFromMatch({
  matchId,
  roomId,
}: {
  matchId: string;
  roomId: string;
}) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["otherUser", roomId, matchId],
    queryFn: () => getOtherUserFromMath(supabase, { matchId, roomId }),
  });
}

export function useUploadUserImage(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useMutation({
    mutationFn: ({
      file,
      imageId,
      isProfile = false,
    }: {
      file: File | Blob;
      imageId?: number;
      isProfile?: boolean;
    }) =>
      uploadUserImage(supabase, {
        roomId,
        file,
        imageId,
        isProfile,
      }),
  });
}

export function useGetCurrentUserImages(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["currentUserImages", roomId],
    queryFn: () => getCurrentUserImages(supabase, { roomId }),
  });
}

export function useGetTags(roomId: string) {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["tags", roomId],
    queryFn: () => getTags(supabase, { roomId }),
  });
}

export function useUpdateUser(roomId: string) {
  const queryClient = useQueryClient();
  const supabase = useSupabaseBrowser();
  return useMutation({
    mutationFn: (data: editUserFormValues) =>
      updateUser(supabase, { userDetails: data, roomId }),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["currentUserWithPreference", roomId],
      });
    },
  });
}
