import { useMutation, useQuery } from "@tanstack/react-query";
import { useQuery as usePostgrestQuery } from "@supabase-cache-helpers/postgrest-react-query";
import { getUserById } from "@/utils/supabase/queries/user-queries";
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

export function useGetCurrentUser() {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: () => getCurrentUser(supabase),
    staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
    refetchOnWindowFocus: true,
    retry: false,
  });
}

export function useGetCurrentUserDetailsWithPreference() {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: () => getCurrentUserDetailsWithPreference(supabase),
    staleTime: 1000 * 60 * 5, // Consider data fresh for 5 minutes
    refetchOnWindowFocus: true,
    retry: false,
  });
}

export function useGetUserById(id: string) {
  const supabase = useSupabaseBrowser();
  return usePostgrestQuery(getUserById(supabase, { userId: id }));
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
  const supabase = useSupabaseBrowser();
  return useMutation({
    mutationFn: (data: editUserFormValues) => updateUser(supabase, data),
  });
}
