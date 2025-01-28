export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      media: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          owner_id: string
          owner_type: Database["public"]["Enums"]["mediaownertype"]
          updated_at: string
          url: string
        }
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id: string
          owner_id: string
          owner_type: Database["public"]["Enums"]["mediaownertype"]
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          owner_id?: string
          owner_type?: Database["public"]["Enums"]["mediaownertype"]
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      preference: {
        Row: {
          created_at: string
          id: string
          preferred_gender: Database["public"]["Enums"]["gender"]
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id: string
          preferred_gender: Database["public"]["Enums"]["gender"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          preferred_gender?: Database["public"]["Enums"]["gender"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "preference_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user"
            referencedColumns: ["id"]
          },
        ]
      }
      preference_tag: {
        Row: {
          preference_id: string
          tag_id: string
        }
        Insert: {
          preference_id: string
          tag_id: string
        }
        Update: {
          preference_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "preference_tag_preference_id_fkey"
            columns: ["preference_id"]
            isOneToOne: false
            referencedRelation: "preference"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "preference_tag_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tag"
            referencedColumns: ["id"]
          },
        ]
      }
      room: {
        Row: {
          banner: string | null
          completed_at: string | null
          created_at: string
          deleted_at: string | null
          id: string
          invite_code: string
          match_request_per_user: number | null
          name: string
          start_date: string
          status: Database["public"]["Enums"]["roomstatus"]
          updated_at: string
        }
        Insert: {
          banner?: string | null
          completed_at?: string | null
          created_at?: string
          deleted_at?: string | null
          id: string
          invite_code: string
          match_request_per_user?: number | null
          name: string
          start_date: string
          status?: Database["public"]["Enums"]["roomstatus"]
          updated_at?: string
        }
        Update: {
          banner?: string | null
          completed_at?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          invite_code?: string
          match_request_per_user?: number | null
          name?: string
          start_date?: string
          status?: Database["public"]["Enums"]["roomstatus"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_banner_fkey"
            columns: ["banner"]
            isOneToOne: false
            referencedRelation: "media"
            referencedColumns: ["id"]
          },
        ]
      }
      room_participants: {
        Row: {
          room_id: string
          user_id: string
        }
        Insert: {
          room_id: string
          user_id: string
        }
        Update: {
          room_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_participants_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "room"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "room_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user"
            referencedColumns: ["id"]
          },
        ]
      }
      tag: {
        Row: {
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      user: {
        Row: {
          bio: string | null
          created_at: string
          date_of_birth: string
          email: string
          gender: Database["public"]["Enums"]["gender"]
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          bio?: string | null
          created_at?: string
          date_of_birth: string
          email: string
          gender: Database["public"]["Enums"]["gender"]
          id: string
          name: string
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          date_of_birth?: string
          email?: string
          gender?: Database["public"]["Enums"]["gender"]
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_profile_image: {
        Row: {
          is_profile_picture: boolean | null
          media_id: string
          user_id: string
        }
        Insert: {
          is_profile_picture?: boolean | null
          media_id: string
          user_id: string
        }
        Update: {
          is_profile_picture?: boolean | null
          media_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_profile_image_media_id_fkey"
            columns: ["media_id"]
            isOneToOne: false
            referencedRelation: "media"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_profile_image_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      execute_sql: {
        Args: {
          query: string
          params: Json
        }
        Returns: undefined
      }
    }
    Enums: {
      gender: "MALE" | "FEMALE"
      mediaownertype: "USER" | "ROOM"
      roomstatus: "NOT_STARTED" | "STARTED" | "COMPLETED"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never
