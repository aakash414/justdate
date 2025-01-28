import { TypedSupabaseClient } from "@/types/supabase/types";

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
    return { session: null, role: null };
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
