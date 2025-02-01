import { TypedSupabaseClient } from "@/types/supabase/types";
import { Preference, User } from "@/types/supabase/user";
import { v4 as uuidv4 } from "uuid";
import { getCurrentUserFromSession } from "../queries/user-queries";

export async function getUserProfile(
  client: TypedSupabaseClient,
  userId: string,
) {
  const profileImageQuery = await client
    .from("user_profile_image")
    .select("media_id")
    .eq("user_id", userId)
    .eq("is_profile_picture", true)
    .single();

  if (profileImageQuery.error) {
    console.error("Error fetching profile image", profileImageQuery.error);
    throw new Error("Error fetching profile image");
  }

  const mediaQuery = await client
    .from("media")
    .select("bucket_name, path")
    .eq("id", profileImageQuery.data.media_id)
    .single();

  if (mediaQuery.error) {
    console.error("Error fetching media", mediaQuery.error);
    throw new Error("Error fetching media");
  }

  const profileUrlResponse = await client.storage
    .from(mediaQuery.data.bucket_name)
    .createSignedUrl(mediaQuery.data.path, 60);

  if (profileUrlResponse.error) {
    console.error("Error fetching profile image", profileUrlResponse.error);
    throw new Error("Error fetching profile image");
  }

  return profileUrlResponse.data?.signedUrl;
}

export async function getCurrentUser(client: TypedSupabaseClient) {
  const session = await getCurrentUserFromSession(client);

  if (!session.session?.user) {
    return null;
  }

  const userQuery = await client
    .from("user")
    .select("*")
    .eq("id", session.session.user.id)
    .throwOnError()
    .single();

  if (userQuery.error) {
    console.error("Error fetching user", userQuery.error);
    throw new Error("Error fetching user");
  }

  const user: User = {
    ...userQuery.data,
    profile: getUserProfile(client, userQuery.data.id),
  };

  console.log("user", user);
  return user;
}

export async function updateUser(
  client: TypedSupabaseClient,
  data: {
    userDetails: {
      name: string;
      email: string;
      dob: Date;
      gender: string;
      bio: string;
    };
    preference: {
      preferredGender: string;
      tags: string[]; // uuid
    };
  },
) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();
  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  const updateQuery = await client
    .from("user")
    .update({
      name: data.userDetails.name,
      email: data.userDetails.email,
      date_of_birth: data.userDetails.dob,
      bio: data.userDetails.bio,
      gender: data.userDetails.gender,
    })
    .eq("id", session.user.id);

  if (updateQuery.error) {
    console.error("Error updating user", updateQuery.error);
    throw new Error("Error updating user");
  }

  const addPreference = await client.from("preference").insert({
    user_id: session.user.id,
    preferred_gender: data.preference.preferredGender,
  });

  if (addPreference.error) {
    console.error("Error adding preference", addPreference.error);
    throw new Error("Error adding preference");
  }

  // const addPreferenceTag = await client.from("preference_tag").insert(
  //     data.preference.tags.map((tag) => ({
  //         preference_id: addPreference.data.id,
  //         tag_id: tag,
  //     })),
  // );

  return true;
}

export async function getProfileCompletions(client: TypedSupabaseClient) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();
  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  const userQuery = await client
    .from("user")
    .select("*")
    .eq("id", session.user.id)
    .throwOnError()
    .single();

  if (userQuery.error) {
    console.error("Error fetching user", userQuery.error);
    throw new Error("Error fetching user");
  }

  const preferenceQuery = await client
    .from("preference")
    .select("*")
    .eq("user_id", session.user.id)
    .throwOnError()
    .single();

  if (preferenceQuery.error) {
    console.error("Error fetching preference", preferenceQuery.error);
    throw new Error("Error fetching preference");
  }

  let score = 0;
  const user: User = userQuery.data;
  const preference: Preference = preferenceQuery.data;

  if (user.date_of_birth) {
    score += 20;
  }

  if (user.bio) {
    score += 20;
  }

  if (user.gender) {
    score += 20;
  }

  if (preference.preferred_gender) {
    score += 20;
  }

  return score;
}

export async function getOtherUserFromMath(
  client: TypedSupabaseClient,
  data: { matchId: string; roomId: string },
) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();

  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  console.log("room_" + data.roomId);

  const matchQuery = await client
    .schema("room_" + data.roomId)
    .from("match")
    .select("*")
    .eq("id", data.matchId)
    .single();

  if (matchQuery.error) {
    console.error("Error fetching match", matchQuery.error);
    throw new Error("Error fetching match");
  }

  const otherUserId =
    matchQuery.data.initiator === session.user.id
      ? matchQuery.data.receiver
      : matchQuery.data.initiator;

  const userQuery = await client
    .from("user")
    .select("*")
    .eq("id", otherUserId)
    .single();

  if (userQuery.error) {
    console.error("Error fetching user", userQuery.error);
    throw new Error("Error fetching user");
  }

  return userQuery.data as User;
}

export const BUCKET_NAME = process.env.NEXT_PUBLIC_SUPABASE_BUCKET as string;
export const getUserImagePath = (
  userId: string,
  fileName: string = "profile",
) => {
  const time = new Date().getTime();
  return `user/${userId}/${fileName}_${time}`;
};

export async function uploadUserImage(
  client: TypedSupabaseClient,
  data: { file: File | Blob; isProfile: boolean },
) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();
  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  const path = getUserImagePath(session.user.id);

  const fileUploadResponse = await client.storage
    .from(BUCKET_NAME)
    .upload(path, data.file, {
      cacheControl: "3600",
      upsert: false,
    });

  console.log("fileUploadResponse", fileUploadResponse);

  const mediaId = uuidv4();
  const mediaInsert = await client.from("media").insert({
    id: mediaId,
    owner_id: session.user.id,
    owner_type: "USER",
    bucket_name: BUCKET_NAME,
    path: path,
  });

  if (mediaInsert.error) {
    console.error("Error inserting media", mediaInsert.error);
    throw new Error("Error inserting media");
  }

  const userProfileImageInsertQuery = await client
    .from("user_profile_image")
    .insert({
      user_id: session.user.id,
      media_id: mediaId,
      is_profile_picture: data.isProfile,
    });

  if (userProfileImageInsertQuery.error) {
    console.error(
      "Error inserting user profile image",
      userProfileImageInsertQuery.error,
    );
    throw new Error("Error inserting user profile image");
  }

  return true;
}
