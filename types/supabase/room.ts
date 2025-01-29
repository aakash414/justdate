export type RoomStatus = "NOT_STARTED" | "STARTED" | "COMPLETED";

export type Room = {
  banner: string | null;
  completed_at: string | null;
  created_at: string;
  deleted_at: string | null;
  id: string;
  invite_code: string;
  match_request_per_user: number | null;
  name: string;
  start_date: string;
  status: RoomStatus;
  updated_at: string;
};
