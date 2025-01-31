import { TypedSupabaseClient } from "@/types/supabase/types";
import { FeedUser } from "@/types/supabase/user";
import { v4 as uuidv4 } from "uuid";

export async function getRoomFeed(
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

  const preferenceQuery = await client
    .from("preference")
    .select("*")
    .eq("user_id", session.user.id)
    .single();

  console.log("preferenceQuery", preferenceQuery);

  if (preferenceQuery.error) {
    console.error("Error fetching preference", preferenceQuery.error);
    throw new Error("Error fetching preference");
  }

  const roomUserQuery = await client
    .schema("room_" + data.roomId)
    .from("joined_user")
    .select("*");
  // .neq("role", "ADMIN");

  console.log("roomUserQuery", roomUserQuery);

  if (roomUserQuery.error) {
    console.error("Error fetching room users", roomUserQuery.error);
    throw new Error("Error fetching room users");
  }

  const users: FeedUser[] = [];

  for (let i = 0; i < roomUserQuery.data.length; i++) {
    const user = await client
      .from("user")
      .select("*")
      .eq("id", roomUserQuery.data[i].id)
      .single();
    users.push(user.data);
  }

  console.log("users", users);

  return users;
}

export async function likeUser(
  client: TypedSupabaseClient,
  data: { userId: string; roomId: string },
) {
  return false;

  const {
    data: { session },
    error,
  } = await client.auth.getSession();

  console.log("session", session);

  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  const matchQuery = await client
    .schema("room_" + data.roomId)
    .from("match")
    .select("*")
    .eq("initiator", data.userId)
    .eq("receiver", session.user.id)
    .single();

  console.log("matchQuery", matchQuery);

  if (!matchQuery.data) {
    const insertMatch = await client
      .schema("room_" + data.roomId)
      .from("match")
      .insert([
        {
          id: uuidv4(),
          initiator: session.user.id,
          receiver: data.userId,
          status: "PENDING",
        },
      ]);

    console.log("insertMatch", insertMatch);

    if (insertMatch.error) {
      console.error("Error inserting match", insertMatch.error);
      throw new Error("Error inserting match");
    }

    return false;
  }

  if (matchQuery.data?.status === "PENDING") {
    const updateMatch = await client
      .schema("room_" + data.roomId)
      .from("match")
      .update({ status: "MATCHED" })
      .eq("initiator", data.userId)
      .eq("receiver", session.user.id);

    console.log("updateMatch", updateMatch);

    if (updateMatch.error) {
      console.error("Error updating match", updateMatch.error);
      throw new Error("Error updating match");
    }

    return true; // Matched
  }

  return false;
}
