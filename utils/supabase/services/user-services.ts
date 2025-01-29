import { TypedSupabaseClient } from "@/types/supabase/types";
import { Preference, User } from "@/types/supabase/user";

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
