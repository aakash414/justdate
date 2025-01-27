import { TypedSupabaseClient } from "@/types/supabase/types";

export function getRoomsForUser(
  client: TypedSupabaseClient,
  data: { userId: string },
) {
  return client
    .from("room_participants")
    .select("*")
    .eq("user_id", data.userId)
    .throwOnError()
    .single();
}

export function getRoomDetailsById(
    client: TypedSupabaseClient,
    data: { roomId: string },
    ) {
    return client
        .from("room")
        .select("*")
        .eq("id", data.roomId)
        .throwOnError()
        .single();
}
