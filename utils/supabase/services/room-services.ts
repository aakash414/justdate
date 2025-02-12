import { TypedSupabaseClient } from "@/types/supabase/types";
import { getRoomDetailsById } from "@/utils/supabase/queries/room-queries";
import { Message, Room, RoomSummary } from "@/types/supabase/room";
import { Feed, FeedUser, MessageUser } from "@/types/supabase/user";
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

  // Check if user is already a member of the room
  const existingMember = await client
    .schema(roomSchema)
    .from("joined_user")
    .select("*")
    .eq("id", session.user.id)
    .single();

  if (existingMember.data) {
    const error = new Error("User is already a member of this room");
    error.name = "ALREADY_MEMBER";
    throw error;
  }

  const insertQuery = await client
    .schema(roomSchema)
    .from("joined_user")
    .insert({
      id: session.user.id,
      role: "USER",
      kozhi_meter: 50, //todo: set the details from the room uploader data
      name: session.user.user_metadata.name,
    });

  if (insertQuery.error) {
    console.error("Error inserting user to room", insertQuery.error);
    throw insertQuery.error;
  }

  const addToRoomParticipants = await client.from("user_room").insert({
    room_id: roomQuery.data.id,
    user_id: session.user.id,
  });

  if (addToRoomParticipants.error) {
    console.error(
      "Error adding user to room participants",
      addToRoomParticipants.error,
    );
    throw addToRoomParticipants.error;
  }

  return roomQuery.data.id;
}

export async function getRoom(
  client: TypedSupabaseClient,
  data: { roomId: string },
) {
  console.log("asdfasdfasdfasdfasdfasdfasdf");
  const roomQuery = await client
    .from("room")
    .select("*")
    .eq("id", data.roomId)
    .single();

  console.log("roomQuery", roomQuery);

  if (roomQuery.error) {
    console.error("Error fetching room", roomQuery.error);
    throw new Error("Error fetching room");
  }

  return roomQuery.data as Room;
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
    .from("user_room")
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
  data: { roomId: string; page: number; size: number },
) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();
  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  const feedQuery = await client.rpc("get_matching_users", {
    room_id: data.roomId,
    current_user_id: session.user.id,
    page: data.page,
    size: data.size,
  });

  console.log("feedQuery", feedQuery);

  if (feedQuery.error && feedQuery.error.code !== "PGRST116") {
    console.error("Error fetching user feed", error);
    throw new Error("Error fetching user feed");
  }

  const feed: Feed = {
    users: feedQuery.data.users as FeedUser[],
    hasNext: feedQuery.data.has_next,
  };

  return feed;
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

  const roomSchema = "room_" + data.roomId;

  const matchQuery = await client
    .schema(roomSchema)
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
      .schema(roomSchema)
      .from("joined_user")
      .select("*")
      .eq("id", otherUserId)
      .single();

    const lastMessageQuery = await client
      .schema(roomSchema)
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
        ? decryptText(lastMessageQuery.data.text, match.id)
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
    .order("created_at", { ascending: false })
    .range((data.page - 1) * data.size, data.page * data.size + 1);

  console.log("messagesQuery", messagesQuery);

  if (messagesQuery.error) {
    console.error("Error fetching messages", messagesQuery.error);
    throw new Error("Error fetching messages");
  }

  const messages: Message[] = messagesQuery.data.reverse() || [];
  const hasNext = messages.length > data.size;

  return {
    messages: hasNext ? messages.slice(0, -1) : messages,
    hasNext,
  };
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

export async function getKozhiScore(
  client: TypedSupabaseClient,
  data: { roomId: string; userId: string },
) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();
  if (error || !session) {
    console.error("Error fetching session", error);
    throw new Error("Error fetching session");
  }

  const kozhiScoreQuery = await client.rpc("get_kozhi_score", {
    room_id: data.roomId,
    user_id: data.userId,
  });

  if (kozhiScoreQuery.error) {
    console.error("Error fetching kozhi score", kozhiScoreQuery.error);
    return 50;
  }

  return kozhiScoreQuery.data;
}

export async function getRoomSummary(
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

  const roomSummaryQuery = await client
    .rpc("get_match_summary", {
      room_id: data.roomId,
      user_id: session.user.id,
    })
    .single();

  console.log("roomSummaryQuery", roomSummaryQuery);

  if (roomSummaryQuery.error) {
    console.error("Error fetching room summary", roomSummaryQuery.error);
    throw new Error("Error fetching room summary");
  }

  return roomSummaryQuery.data as RoomSummary;
}
