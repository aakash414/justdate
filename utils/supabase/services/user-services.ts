import { TypedSupabaseClient } from "@/types/supabase/types";
import { Tag, User, UserDetailsWithPreference } from "@/types/supabase/user";
import { v4 as uuidv4 } from "uuid";
import { getCurrentUserFromSession } from "../queries/user-queries";
import { editUserFormValues } from "@/components/profile/consts";
import {
  BUCKET_NAME,
  getFileSingedUrl,
  getUserImagePath,
  uploadToStorage,
} from "@/utils/supabase/services/media-services";

export async function getUserProfile(
  client: TypedSupabaseClient,
  data: { userId: string; roomId: string },
) {
  const roomSchema = "room_" + data.roomId;

  const profileImageQuery = await client
    .schema(roomSchema)
    .from("user_profile_image")
    .select("media_id")
    .eq("user_id", data.userId)
    .eq("is_profile_picture", true)
    .limit(1)
    .single();

  if (profileImageQuery.error) {
    console.error("Error fetching profile image", profileImageQuery.error);
    throw new Error("Error fetching profile image");
  }

  const mediaQuery = await client
    .schema(roomSchema)
    .from("media")
    .select("bucket_name, path")
    .eq("id", profileImageQuery.data.media_id)
    .single();

  if (mediaQuery.error) {
    console.error("Error fetching media", mediaQuery.error);
    throw new Error("Error fetching media");
  }

  const profileUrl = getFileSingedUrl(client, {
    bucket_name: mediaQuery.data.bucket_name,
    path: mediaQuery.data.path,
  });

  return profileUrl;
}

export async function getCurrentUser(
  client: TypedSupabaseClient,
  data: { roomId: string },
) {
  const session = await getCurrentUserFromSession(client);

  if (!session.session?.user) {
    return null;
  }

  const roomSchema = "room_" + data.roomId;

  const userQuery = await client
    .schema(roomSchema)
    .from("joined_user")
    .select("*")
    .eq("id", session.session.user.id)
    .throwOnError()
    .single();

  if (userQuery.error) {
    console.error("Error fetching user", userQuery.error);
    throw new Error("Error fetching user");
  }

  let profile = null;
  try {
    profile = await getUserProfile(client, {
      userId: session.session.user.id,
      roomId: data.roomId,
    });
  } catch {
    profile = null;
  }

  const user: User = {
    ...userQuery.data,
    profile,
  };

  console.log("user", user);
  return user;
}

export async function getCurrentUserDetailsWithPreference(
  client: TypedSupabaseClient,
  data: { roomId: string },
) {
  const user = await getCurrentUser(client, { roomId: data.roomId });

  if (!user) {
    return null;
  }

  const roomSchema = "room_" + data.roomId;

  const preferenceQuery = await client
    .schema(roomSchema)
    .from("preference")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  // If there's a data error other than not found, throw it
  if (preferenceQuery.error && preferenceQuery.error.code !== "PGRST116") {
    console.error("Error fetching preference", preferenceQuery.error);
    throw new Error("Error fetching preference");
  }

  // If no preference found, it will be null which is handled gracefully
  const preference = preferenceQuery.data;

  let userWithPreference: UserDetailsWithPreference = {
    ...user,
    preferred_gender: null,
    interests: [],
  };

  if (preference) {
    const preferenceTagQuery = await client
      .schema(roomSchema)
      .from("preference_tag")
      .select("tag_id")
      .eq("preference_id", preference?.id);

    if (preferenceTagQuery.error) {
      console.error("Error fetching preference tags", preferenceTagQuery.error);
      throw new Error("Error fetching preference tags");
    }

    const tags: Tag[] = [];

    for (const preferenceTag of preferenceTagQuery.data) {
      const tagQuery = await client
        .schema(roomSchema)
        .from("tag")
        .select("id, name")
        .eq("id", preferenceTag.tag_id)
        .single();

      if (tagQuery.error) {
        console.error("Error fetching tag", tagQuery.error);
        throw new Error("Error fetching tag");
      }
      tags.push(tagQuery.data);
    }

    userWithPreference = {
      ...userWithPreference,
      preferred_gender: preference?.preferred_gender,
      interests: tags,
    };
  }

  return userWithPreference;
}

export async function updateUser(
  client: TypedSupabaseClient,
  data: {
    userDetails: editUserFormValues;
    roomId: string;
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

  const roomSchema = "room_" + data.roomId;

  const updateQuery = await client
    .schema(roomSchema)
    .from("joined_user")
    .update({
      name: data.userDetails.name,
      date_of_birth: data.userDetails.dateOfBirth,
      bio: data.userDetails.bio,
      gender: data.userDetails.gender,
    })
    .eq("id", session.user.id);

  if (updateQuery.error) {
    console.error("Error updating user", updateQuery.error);
    throw new Error("Error updating user");
  }

  const preferenceQuery = await client
    .schema(roomSchema)
    .from("preference")
    .select("id")
    .eq("user_id", session.user.id)
    .maybeSingle();

  // If there's a data error other than not found, throw it
  if (preferenceQuery.error && preferenceQuery.error.code !== "PGRST116") {
    console.error("Error fetching preference", preferenceQuery.error);
    throw new Error("Error fetching preference");
  }

  // If no preference found, it will be null which is handled gracefully
  const preference = preferenceQuery.data;

  if (!preference) {
    const preferenceId = uuidv4();
    const addPreference = await client
      .schema(roomSchema)
      .from("preference")
      .insert({
        id: preferenceId,
        user_id: session.user.id,
        preferred_gender: data.userDetails.preferredGender,
      });

    if (addPreference.error) {
      console.error("Error adding preference", addPreference.error);
      throw new Error("Error adding preference");
    }

    for (const interest of data.userDetails.interests) {
      const addPreferenceTag = await client
        .schema(roomSchema)
        .from("preference_tag")
        .insert({
          preference_id: preferenceId,
          tag_id: interest,
        });

      if (addPreferenceTag.error) {
        console.error("Error adding preference tag", addPreferenceTag.error);
        throw new Error("Error adding preference tag");
      }
    }
  } else {
    const updatePreference = await client
      .schema(roomSchema)
      .from("preference")
      .update({
        preferred_gender: data.userDetails.preferredGender,
      })
      .eq("id", preference.id);

    if (updatePreference.error) {
      console.error("Error updating preference", updatePreference.error);
      throw new Error("Error updating preference");
    }

    const deletePreferenceTag = await client
      .schema(roomSchema)
      .from("preference_tag")
      .delete()
      .eq("preference_id", preference.id);

    if (deletePreferenceTag.error) {
      console.error("Error deleting preference tag", deletePreferenceTag.error);
      throw new Error("Error deleting preference tag");
    }

    for (const interest of data.userDetails.interests) {
      const addPreferenceTag = await client
        .schema(roomSchema)
        .from("preference_tag")
        .insert({
          preference_id: preference.id,
          tag_id: interest,
        });

      if (addPreferenceTag.error) {
        console.error("Error adding preference tag", addPreferenceTag.error);
        throw new Error("Error adding preference tag");
      }
    }
  }
  return true;
}

export async function getProfileCompletions(
  client: TypedSupabaseClient,
  data: { roomId: string },
) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();
  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  const profileCompletionResponse = await client.rpc("get_profile_completion", {
    room_id: data.roomId,
    current_user_id: session.user.id,
  });

  console.log("profileCompletionResponse", profileCompletionResponse);

  if (profileCompletionResponse.error) {
    console.error("Error fetching profile completion:", error);
    throw new Error("Error fetching profile completion");
  }

  return profileCompletionResponse.data;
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

  const roomSchema = "room_" + data.roomId;

  const matchQuery = await client
    .schema(roomSchema)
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
    .schema(roomSchema)
    .from("joined_user")
    .select("*")
    .eq("id", otherUserId)
    .single();

  if (userQuery.error) {
    console.error("Error fetching user", userQuery.error);
    throw new Error("Error fetching user");
  }

  let profile = null;
  try {
    profile = await getUserProfile(client, {
      userId: otherUserId,
      roomId: data.roomId,
    });
  } catch {
    profile = null;
  }

  const user: User = {
    ...userQuery.data,
    profile,
  };
  return user;
}

export async function uploadUserImage(
  client: TypedSupabaseClient,
  data: {
    roomId: string;
    file: File | Blob;
    imageId?: number;
    isProfile: boolean;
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

  const path = getUserImagePath(
    data.roomId,
    session.user.id,
    data.isProfile ? "profile" : `image_${data.imageId}`,
  );
  uploadToStorage(client, { file: data.file, path });

  const roomSchema = "room_" + data.roomId;

  const mediaQuery = await client
    .schema(roomSchema)
    .from("media")
    .select("id")
    .eq("owner_id", session.user.id)
    .eq("owner_type", "USER")
    .eq("bucket_name", BUCKET_NAME)
    .eq("path", path)
    .single();

  if (mediaQuery.data) {
    const mediaUpdateQuery = await client
      .schema(roomSchema)
      .from("media")
      .update({
        updated_at: new Date(),
      })
      .eq("id", mediaQuery.data.id);

    console.log("mediaUpdateQuery", mediaUpdateQuery);

    if (mediaUpdateQuery.error) {
      console.error("Error fetching media", mediaQuery.error);
      throw new Error("Error fetching media");
    }
  } else {
    const mediaId = uuidv4();
    const mediaInsert = await client.schema(roomSchema).from("media").insert({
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
      .schema(roomSchema)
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
  }

  return true;
}

export async function getCurrentUserImages(
  client: TypedSupabaseClient,
  data: { roomId: string },
) {
  const session = await getCurrentUserFromSession(client);

  if (!session.session?.user) {
    return null;
  }

  const roomSchema = "room_" + data.roomId;

  const userQuery = await client
    .schema(roomSchema)
    .from("joined_user")
    .select("*")
    .eq("id", session.session.user.id)
    .throwOnError()
    .single();

  if (userQuery.error) {
    console.error("Error fetching user", userQuery.error);
    throw new Error("Error fetching user");
  }

  const userProfileImagesQuery = await client
    .schema(roomSchema)
    .from("user_profile_image")
    .select("media_id")
    .eq("user_id", session.session.user.id)
    .eq("is_profile_picture", false);

  console.log("userImagesQuery", userProfileImagesQuery);

  if (userProfileImagesQuery.error) {
    console.error("Error fetching user images", userProfileImagesQuery.error);
    throw new Error("Error fetching user images");
  }

  const userImages: string[] = [];

  for (const userProfileImage of userProfileImagesQuery.data) {
    const mediaQuery = await client
      .schema(roomSchema)
      .from("media")
      .select("bucket_name, path")
      .eq("id", userProfileImage.media_id)
      .single();

    if (mediaQuery.error) {
      console.error("Error fetching media", mediaQuery.error);
      throw new Error("Error fetching media");
    }

    const imageUrl = await getFileSingedUrl(client, {
      bucket_name: mediaQuery.data.bucket_name,
      path: mediaQuery.data.path,
    });

    if (imageUrl) {
      userImages.push(imageUrl);
    }
  }

  return userImages;
}

export async function getTags(
  client: TypedSupabaseClient,
  data: { roomId: string },
) {
  const roomSchema = "room_" + data.roomId;
  const tagQuery = await client
    .schema(roomSchema)
    .from("tag")
    .select("id ,name")
    .order("name", { ascending: true });

  if (tagQuery.error) {
    console.error("Error fetching tags", tagQuery.error);
    throw new Error("Error fetching tags");
  }

  return tagQuery.data as Tag[];
}
