export type GENDER = "MALE" | "FEMALE";

export interface User {
  id: string;
  name: string;
  email: string;
  bio: string | null;
  gender: GENDER | null;
  date_of_birth: string | null;
  created_at: string;
  updated_at: string;
}

export interface FeedUser extends User {
  images: string[];
  tags: string[];
}

export interface Preference {
  id: string;
  user_id: string;
  preferred_gender: GENDER;
  created_at: string;
  updated_at: string;
}
