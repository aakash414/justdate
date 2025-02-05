export type ROOM_STATUS = "NOT_STARTED" | "STARTED" | "COMPLETED";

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
  status: ROOM_STATUS;
  updated_at: string;
};

export interface Message {
  id: string;
  send_by: string;
  match_id: string;
  text: string;
  created_at: string;
}

export type RoomSummary = {
    likes: number;
    matched: number;
    liked: number;
}
