import { TypedSupabaseClient } from "@/types/supabase/types";

export const BUCKET_NAME = process.env.NEXT_PUBLIC_SUPABASE_BUCKET as string;

export const getUserImagePath = (
  roomId: string,
  userId: string,
  fileName: string,
) => {
  return `${roomId}user/${userId}/${fileName}`;
};

export async function uploadToStorage(
  client: TypedSupabaseClient,
  data: { file: File | Blob; path: string },
) {
  const fileUploadResponse = await client.storage
    .from(BUCKET_NAME)
    .update(data.path, data.file, {
      cacheControl: "3600",
      upsert: false,
    });

  console.log("fileUploadResponse", fileUploadResponse);

  if (fileUploadResponse.error) {
    console.error("Error uploading file", fileUploadResponse.error);
    throw new Error("Error uploading file");
  }

  return true;
}

export async function getFileSingedUrl(
  client: TypedSupabaseClient,
  data: { bucket_name: string; path: string },
) {
  const response = await client.storage
    .from(data.bucket_name)
    .createSignedUrl(data.path, 60);

  console.log("response", response);

  if (response.error) {
    console.error("Error getting signed url", response.error);
    // throw new Error("Error getting signed url");
  }
  return response.data?.signedUrl;
}

export async function getFileUrlFromMediaId(
  client: TypedSupabaseClient,
  data: { roomId: string; mediaId: string },
) {
  const roomSchema = "room_" + data.roomId;
  const mediaQuery = await client
    .schema(roomSchema)
    .from("media")
    .select("bucket_name, path")
    .eq("id", data.mediaId)
    .single();

  if (mediaQuery.error) {
    console.error("Error getting media", mediaQuery.error);
    throw new Error("Error getting media");
  }

  const url = await getFileSingedUrl(client, {
    bucket_name: mediaQuery.data.bucket_name,
    path: mediaQuery.data.path,
  });

  return url;
}
