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
  profile: string | null;
}

export interface FeedUser {
  id: string;
  name: string;
  age: number;
  kozhi_meter: number;
  images: string[];
  tags: string[];
}

export interface Feed {
    users: FeedUser[];
    hasNext: boolean;
}

export interface MessageUser extends User {
  match_id: string;
  last_message: string;
  last_message_time: string;
}

export interface UserDetailsWithPreference extends User {
  preferred_gender: GENDER | null;
  interests: Tag[];
}

export interface Preference {
  id: string;
  user_id: string;
  preferred_gender: GENDER;
  created_at: string;
  updated_at: string;
}

export interface Tag {
  id: string;
  name: string;
}
