import { TypedSupabaseClient } from "@/types/supabase/types";
import { getRoomDetailsById } from "@/utils/supabase/queries/room-queries";
import { Message, Room } from "@/types/supabase/room";
import { FeedUser, MessageUser } from "@/types/supabase/user";
import { v4 as uuidv4 } from "uuid";
import { decryptText } from "@/utils/utils";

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

  console.log("users", users);

  return users;
}

export async function likeUser(
  client: TypedSupabaseClient,
  data: { userId: string; roomId: string },
) {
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

export async function getMatchedUsers(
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

  const matchQuery = await client
    .schema("room_" + data.roomId)
    .from("match")
    .select("*")
    .eq("status", "MATCHED")
    .or(`initiator.eq.${session.user.id}, receiver.eq.${session.user.id}`);

  console.log("matchQuery", matchQuery);

  if (matchQuery.error) {
    console.error("Error fetching matches", matchQuery.error);
    throw new Error("Error fetching matches");
  }

  const users: MessageUser[] = [];

  for (let i = 0; i < matchQuery.data.length; i++) {
    const match = matchQuery.data[i];
    const otherUserId =
      match.initiator === session.user.id ? match.receiver : match.initiator;

    const user = await client
      .from("user")
      .select("*")
      .eq("id", otherUserId)
      .single();

    const lastMessageQuery = await client
      .schema("room_" + data.roomId)
      .from("message")
      .select("*")
      .eq("match_id", match.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    console.log("lastMessageQuery", lastMessageQuery);

    users.push({
      ...user.data,
      match_id: match.id,
      last_message: lastMessageQuery.data
        ? decryptText(lastMessageQuery.data.text)
        : null,
      last_message_time: lastMessageQuery.data
        ? lastMessageQuery.data.created_at
        : null,
    });
  }

  console.log("users", users);

  return users;
}

export async function getMessagesForMatch(
  client: TypedSupabaseClient,
  data: { matchId: string; roomId: string; page: number; size: number },
) {
  const messagesQuery = await client
    .schema("room_" + data.roomId)
    .from("message")
    .select("*")
    .eq("match_id", data.matchId)
    .order("created_at", { ascending: true })
    .range((data.page - 1) * data.size, data.page * data.size);

  console.log("messagesQuery", messagesQuery);

  if (messagesQuery.error) {
    console.error("Error fetching messages", messagesQuery.error);
    throw new Error("Error fetching messages");
  }

  const messages: Message[] = messagesQuery.data || [];

  return messages;
}

export async function sendMessage(
  client: TypedSupabaseClient,
  data: { message: Message; roomId: string },
) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();

  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  const insertMessage = await client
    .schema("room_" + data.roomId)
    .from("message")
    .insert([
      {
        id: data.message.id,
        text: data.message.text,
        match_id: data.message.match_id,
        send_by: data.message.send_by,
        created_at: data.message.created_at,
      },
    ]);

  console.log("insertMessage", insertMessage);

  if (insertMessage.error) {
    console.error("Error inserting message", insertMessage.error);
    throw new Error("Error inserting message");
  }

  return true;
}
