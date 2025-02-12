"use client";

import useSupabaseBrowser from "@/utils/supabase/browser-client";
import { getFileUrlFromMediaId } from "@/utils/supabase/services/media-services";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "@/utils/supabase/services/user-services";
import { MessageUser } from "@/types/supabase/user";

// export const useMediaUrl = (mediaId: string) => {
//   const supabase = useSupabaseBrowser();
//
//   return useQuery({
//     queryKey: ["media", mediaId],
//     queryFn: async () => {
//       if (!mediaId) return null;
//       return getFileUrlFromMediaId(supabase, { mediaId });
//     },
//     staleTime: 1000 * 60 * 5, // 5 minutes
//   });
// };

// Hook to fetch multiple media URLs
export const useMediaUrls = (roomId: string, mediaIds: string[]) => {
  const supabase = useSupabaseBrowser();

  return useQuery({
    queryKey: ["media-urls", roomId, mediaIds],
    queryFn: async () => {
      if (!mediaIds?.length) return [];

      // Fetch URLs sequentially to avoid rate limiting
      const urls = [];
      for (const mediaId of mediaIds) {
        const url = await getFileUrlFromMediaId(supabase, { mediaId, roomId });
        urls.push(url);
      }
      return urls;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Add this new hook
export const useMatchedUserProfiles = (
  roomId: string,
  users: MessageUser[] | undefined,
) => {
  const supabase = useSupabaseBrowser();

  return useQuery({
    queryKey: ["matched-user-profiles", roomId, users?.map((u) => u.id)],
    queryFn: async () => {
      if (!users?.length) return [];

      const usersWithProfiles = await Promise.all(
        users.map(async (user) => {
          try {
            const profileUrl = await getUserProfile(supabase, {
              userId: user.id,
              roomId,
            });
            return {
              ...user,
              profile: profileUrl,
            };
          } catch (error) {
            console.error("Error fetching profile for user", user.id, error);
            return {
              ...user,
              profile: null,
            };
          }
        }),
      );

      return usersWithProfiles;
    },
    enabled: !!users?.length && !!roomId,
  });
};

export const useGetUserProfile = (roomId: string, userId: string) => {
  const supabase = useSupabaseBrowser();
  return useQuery({
    queryKey: ["user-profile", roomId, userId],
    queryFn: async () => {
      return getUserProfile(supabase, { userId, roomId });
    },
    enabled: !!userId && !!roomId,
  });
};
