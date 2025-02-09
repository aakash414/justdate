"use client";

import { ProfilePage } from "@/components/profile/profile-page";
import { use } from "react";

export default function Profile({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  return <ProfilePage roomId={roomId} />;
}
