import { TypedSupabaseClient } from "@/types/supabase/types";
import { jwtDecode, type JwtPayload } from "jwt-decode";

type SupabaseJwtPayload = JwtPayload & {
  app_metadata: {
    role: string;
  };
};

export function getUserById(
  client: TypedSupabaseClient,
  data: { userId: string },
) {
  return client
    .from("user")
    .select("*")
    .eq("id", data.userId)
    .throwOnError()
    .single();
}

export async function getCurrentUserFromSession(client: TypedSupabaseClient) {
  const {
    data: { session },
    error,
  } = await client.auth.getSession();
  if (error || !session) {
    return { session: null, role: null };
  }

  const decodedJwt = jwtDecode<SupabaseJwtPayload>(session.access_token);
  return {
    session,
    role: decodedJwt.app_metadata.role,
  };
}
