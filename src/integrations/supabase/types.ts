export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      account_recovery: {
        Row: {
          answer_hash: string
          answer_salt: string
          auth_email: string
          created_at: string
          failed_attempts: number
          last_attempt_at: string | null
          locked_until: string | null
          normalized_full_name: string
          security_question: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answer_hash: string
          answer_salt: string
          auth_email: string
          created_at?: string
          failed_attempts?: number
          last_attempt_at?: string | null
          locked_until?: string | null
          normalized_full_name: string
          security_question: string
          updated_at?: string
          user_id: string
        }
        Update: {
          answer_hash?: string
          answer_salt?: string
          auth_email?: string
          created_at?: string
          failed_attempts?: number
          last_attempt_at?: string | null
          locked_until?: string | null
          normalized_full_name?: string
          security_question?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      baptismal_candidates: {
        Row: {
          address: string | null
          anniversary_date: string | null
          applied_for_membership: boolean
          baptism_date: string | null
          birth_date: string | null
          civil_status: string | null
          class_completed_at: string | null
          created_at: string
          created_by: string | null
          date_joined: string | null
          email: string | null
          family_id: string | null
          family_role: string | null
          first_name: string
          gender: string | null
          id: string
          interviewed_for_membership: boolean
          is_baptized: boolean
          is_class_completed: boolean
          last_name: string
          membership_status: string
          middle_name: string | null
          ministry: string | null
          notes: string | null
          phone: string | null
          spiritual_maturity: string | null
          transferred_at: string | null
          transferred_member_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          anniversary_date?: string | null
          applied_for_membership?: boolean
          baptism_date?: string | null
          birth_date?: string | null
          civil_status?: string | null
          class_completed_at?: string | null
          created_at?: string
          created_by?: string | null
          date_joined?: string | null
          email?: string | null
          family_id?: string | null
          family_role?: string | null
          first_name: string
          gender?: string | null
          id?: string
          interviewed_for_membership?: boolean
          is_baptized?: boolean
          is_class_completed?: boolean
          last_name: string
          membership_status?: string
          middle_name?: string | null
          ministry?: string | null
          notes?: string | null
          phone?: string | null
          spiritual_maturity?: string | null
          transferred_at?: string | null
          transferred_member_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          anniversary_date?: string | null
          applied_for_membership?: boolean
          baptism_date?: string | null
          birth_date?: string | null
          civil_status?: string | null
          class_completed_at?: string | null
          created_at?: string
          created_by?: string | null
          date_joined?: string | null
          email?: string | null
          family_id?: string | null
          family_role?: string | null
          first_name?: string
          gender?: string | null
          id?: string
          interviewed_for_membership?: boolean
          is_baptized?: boolean
          is_class_completed?: boolean
          last_name?: string
          membership_status?: string
          middle_name?: string | null
          ministry?: string | null
          notes?: string | null
          phone?: string | null
          spiritual_maturity?: string | null
          transferred_at?: string | null
          transferred_member_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "baptismal_candidates_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      bible_study_participants: {
        Row: {
          address: string | null
          anniversary_date: string | null
          birth_date: string | null
          civil_status: string | null
          created_at: string
          created_by: string | null
          email: string | null
          first_name: string
          gender: string | null
          id: string
          last_name: string
          middle_name: string | null
          notes: string | null
          phone: string | null
          promoted_at: string | null
          promoted_candidate_id: string | null
          religion: string | null
          sessions_attended: number[]
          start_date: string
          updated_at: string
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          anniversary_date?: string | null
          birth_date?: string | null
          civil_status?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          first_name: string
          gender?: string | null
          id?: string
          last_name: string
          middle_name?: string | null
          notes?: string | null
          phone?: string | null
          promoted_at?: string | null
          promoted_candidate_id?: string | null
          religion?: string | null
          sessions_attended?: number[]
          start_date?: string
          updated_at?: string
          visitor_id?: string | null
        }
        Update: {
          address?: string | null
          anniversary_date?: string | null
          birth_date?: string | null
          civil_status?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          first_name?: string
          gender?: string | null
          id?: string
          last_name?: string
          middle_name?: string | null
          notes?: string | null
          phone?: string | null
          promoted_at?: string | null
          promoted_candidate_id?: string | null
          religion?: string | null
          sessions_attended?: number[]
          start_date?: string
          updated_at?: string
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bible_study_participants_visitor_id_fkey"
            columns: ["visitor_id"]
            isOneToOne: false
            referencedRelation: "first_time_visitors"
            referencedColumns: ["id"]
          },
        ]
      }
      bible_study_settings: {
        Row: {
          id: number
          min_tenure_months: number
          required_sessions: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          min_tenure_months?: number
          required_sessions?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: number
          min_tenure_months?: number
          required_sessions?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      church_settings: {
        Row: {
          abbreviation: string
          address: string
          church_name: string
          default_service: string | null
          id: number
          logo_url: string | null
          timezone: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          abbreviation?: string
          address?: string
          church_name?: string
          default_service?: string | null
          id?: number
          logo_url?: string | null
          timezone?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          abbreviation?: string
          address?: string
          church_name?: string
          default_service?: string | null
          id?: number
          logo_url?: string | null
          timezone?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      families: {
        Row: {
          created_at: string
          family_name: string
          id: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          family_name: string
          id?: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          family_name?: string
          id?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      first_time_visitors: {
        Row: {
          address: string | null
          anniversary_date: string | null
          birth_date: string | null
          companion_of: string | null
          complete_name: string
          contact_number: string | null
          contacted_by: string | null
          contacted_by_other: string | null
          created_at: string
          discovery_other: string | null
          discovery_source: string | null
          follow_up_result: string | null
          found_facebook: boolean
          found_google: boolean
          gender: string | null
          id: string
          recorded_by: string | null
          referred_by: string | null
          religion: string | null
          spiritual_maturity: string | null
          spiritual_needs_met: boolean | null
          updated_at: string
          urgent_outreach: boolean
          visit_date: string
          wants_bible_study: boolean
          wants_counseling: boolean
          wants_prayer: boolean
          wants_to_know_christ: boolean
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          anniversary_date?: string | null
          birth_date?: string | null
          companion_of?: string | null
          complete_name: string
          contact_number?: string | null
          contacted_by?: string | null
          contacted_by_other?: string | null
          created_at?: string
          discovery_other?: string | null
          discovery_source?: string | null
          follow_up_result?: string | null
          found_facebook?: boolean
          found_google?: boolean
          gender?: string | null
          id?: string
          recorded_by?: string | null
          referred_by?: string | null
          religion?: string | null
          spiritual_maturity?: string | null
          spiritual_needs_met?: boolean | null
          updated_at?: string
          urgent_outreach?: boolean
          visit_date?: string
          wants_bible_study?: boolean
          wants_counseling?: boolean
          wants_prayer?: boolean
          wants_to_know_christ?: boolean
        }
        Update: {
          address?: string | null
          anniversary_date?: string | null
          birth_date?: string | null
          companion_of?: string | null
          complete_name?: string
          contact_number?: string | null
          contacted_by?: string | null
          contacted_by_other?: string | null
          created_at?: string
          discovery_other?: string | null
          discovery_source?: string | null
          follow_up_result?: string | null
          found_facebook?: boolean
          found_google?: boolean
          gender?: string | null
          id?: string
          recorded_by?: string | null
          referred_by?: string | null
          religion?: string | null
          spiritual_maturity?: string | null
          spiritual_needs_met?: boolean | null
          updated_at?: string
          urgent_outreach?: boolean
          visit_date?: string
          wants_bible_study?: boolean
          wants_counseling?: boolean
          wants_prayer?: boolean
          wants_to_know_christ?: boolean
        }
        Relationships: []
      }
      members: {
        Row: {
          address: string | null
          anniversary_date: string | null
          baptism_date: string | null
          birth_date: string | null
          civil_status: string | null
          created_at: string
          created_by: string | null
          date_joined: string | null
          email: string | null
          family_id: string | null
          family_role: string | null
          first_name: string
          gender: string | null
          id: string
          last_name: string
          membership_status: string
          middle_name: string | null
          ministry: string | null
          notes: string | null
          phone: string | null
          spiritual_maturity: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          anniversary_date?: string | null
          baptism_date?: string | null
          birth_date?: string | null
          civil_status?: string | null
          created_at?: string
          created_by?: string | null
          date_joined?: string | null
          email?: string | null
          family_id?: string | null
          family_role?: string | null
          first_name: string
          gender?: string | null
          id?: string
          last_name: string
          membership_status?: string
          middle_name?: string | null
          ministry?: string | null
          notes?: string | null
          phone?: string | null
          spiritual_maturity?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          anniversary_date?: string | null
          baptism_date?: string | null
          birth_date?: string | null
          civil_status?: string | null
          created_at?: string
          created_by?: string | null
          date_joined?: string | null
          email?: string | null
          family_id?: string | null
          family_role?: string | null
          first_name?: string
          gender?: string | null
          id?: string
          last_name?: string
          membership_status?: string
          middle_name?: string | null
          ministry?: string | null
          notes?: string | null
          phone?: string | null
          spiritual_maturity?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "members_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active: boolean
          created_at: string
          email: string
          full_name: string
          id: string
          last_login_at: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          email?: string
          full_name?: string
          id: string
          last_login_at?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          last_login_at?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      visitations: {
        Row: {
          created_at: string
          follow_up_date: string | null
          id: string
          member_id: string
          notes: string | null
          outcome: string | null
          prayer_requests: string | null
          recorded_by: string | null
          status: string
          updated_at: string
          visit_date: string
          visit_type: string
          visited_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          follow_up_date?: string | null
          id?: string
          member_id: string
          notes?: string | null
          outcome?: string | null
          prayer_requests?: string | null
          recorded_by?: string | null
          status?: string
          updated_at?: string
          visit_date?: string
          visit_type?: string
          visited_by?: string | null
        }
        Update: {
          created_at?: string
          follow_up_date?: string | null
          id?: string
          member_id?: string
          notes?: string | null
          outcome?: string | null
          prayer_requests?: string | null
          recorded_by?: string | null
          status?: string
          updated_at?: string
          visit_date?: string
          visit_type?: string
          visited_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "visitations_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      visitor_follow_up_activities: {
        Row: {
          activity_date: string
          activity_type: string
          created_at: string
          details: string | null
          id: string
          recorded_by: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          activity_date?: string
          activity_type: string
          created_at?: string
          details?: string | null
          id?: string
          recorded_by?: string | null
          visitor_id: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          created_at?: string
          details?: string | null
          id?: string
          recorded_by?: string | null
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "visitor_follow_up_activities_visitor_id_fkey"
            columns: ["visitor_id"]
            isOneToOne: false
            referencedRelation: "first_time_visitors"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_capability: {
        Args: { _capability: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_active_staff: { Args: { _user_id: string }; Returns: boolean }
      promote_participant_to_candidate: {
        Args: { _participant_id: string }
        Returns: string
      }
      role_capabilities: {
        Args: { _role: Database["public"]["Enums"]["app_role"] }
        Returns: string[]
      }
      touch_last_login: { Args: Record<PropertyKey, never>; Returns: undefined }
      transfer_candidate_to_member: {
        Args: { _candidate_id: string }
        Returns: string
      }
    }
    Enums: {
      app_role:
        | "super_admin"
        | "secretary"
        | "assistant_secretary"
        | "ushering"
        | "visitation"
        | "pastor_elder"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "super_admin",
        "secretary",
        "assistant_secretary",
        "ushering",
        "visitation",
        "pastor_elder",
      ],
    },
  },
} as const
