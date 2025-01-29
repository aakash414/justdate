import { TypedSupabaseClient } from "@/types/supabase/types";
import { getRoomDetailsById } from "@/utils/supabase/queries/room-queries";
import { Room } from "@/types/supabase/room";
import { FeedUser } from "@/types/supabase/user";

export async function addUserToRoom(
  client: TypedSupabaseClient,
  data: { inviteCode: string },
) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();

  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  // Fetch room details using invite code
  const roomQuery = await client
    .from("room")
    .select("*")
    .eq("invite_code", data.inviteCode)
    .single();

  if (roomQuery.error) {
    console.error("Error fetching room", roomQuery.error);
    throw new Error("Error fetching room");
  }

  // Get room schema dynamically
  const roomSchema = "room_" + roomQuery.data.id;

  const insertQuery = await client
    .schema(roomSchema)
    .from("joined_user")
    .insert({
      id: session.user.id,
      role: "USER",
      kozhi_meter: 50,
    });
  console.log("insertQuery", insertQuery);

  if (insertQuery.error) {
    console.error("Error inserting user to room", insertQuery.error);
    throw new Error("Error inserting user to room");
  }

  const addToRoomParticipants = await client.from("room_participants").insert({
    room_id: roomQuery.data.id,
    user_id: session.user.id,
  });

  console.log("addToRoomParticipants", addToRoomParticipants);

  if (addToRoomParticipants.error) {
    console.error(
      "Error adding user to room participants",
      addToRoomParticipants.error,
    );
    throw new Error("Error adding user to room participants");
  }

  return true;
}

export async function getAllRoomsForCurrentUser(client: TypedSupabaseClient) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();
  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  const roomQuery = await client
    .from("room_participants")
    .select("room_id")
    .eq("user_id", session.user.id)
    .throwOnError();

  if (roomQuery.error) {
    console.error("Error fetching room", roomQuery.error);
    throw new Error("Error fetching room");
  }

  console.log("roomQuery", roomQuery.data);

  const rooms: Room[] = [];

  for (let i = 0; i < roomQuery.data.length; i++) {
    const room = await getRoomDetailsById(client, {
      roomId: roomQuery.data[i].room_id,
    });
    rooms.push(room.data);
  }

  console.log("rooms", rooms);

  return rooms;
}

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

  return users;
}
