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
    queryKey: ["currentUser"],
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

export function useGetCurrentUserDetailsWithPreference() {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["currentUserWithPreference"],
    queryFn: () => getCurrentUserDetailsWithPreference(supabase),
    staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
    refetchOnWindowFocus: true,
    retry: false,
  });
}

export function useGetProfileCompletionPercentage() {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["profileCompletion"],
    queryFn: () => getProfileCompletions(supabase),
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
    queryKey: ["otherUser", matchId],
    queryFn: () => getOtherUserFromMath(supabase, { matchId, roomId }),
  });
}

export function useUploadUserImage() {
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
        file,
        imageId,
        isProfile,
      }),
  });
}

export function useGetCurrentUserImages() {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["currentUserImages"],
    queryFn: () => getCurrentUserImages(supabase),
  });
}

export function useGetTags() {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["tags"],
    queryFn: () => getTags(supabase),
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  const supabase = useSupabaseBrowser();
  return useMutation({
    mutationFn: (data: editUserFormValues) => updateUser(supabase, data),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["currentUser"],
      });
      void queryClient.invalidateQueries({
        queryKey: ["currentUserWithPreference"],
      });
    },
  });
}
