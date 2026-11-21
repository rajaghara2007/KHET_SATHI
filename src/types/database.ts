export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          display_name: string
          preferred_language: 'en' | 'hi' | 'gu' | 'mr'
          phone: string | null
          state: string | null
          district: string | null
          village: string | null
          onboarded: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          display_name: string
          preferred_language?: 'en' | 'hi' | 'gu' | 'mr'
          phone?: string | null
          state?: string | null
          district?: string | null
          village?: string | null
          onboarded?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          display_name?: string
          preferred_language?: 'en' | 'hi' | 'gu' | 'mr'
          phone?: string | null
          state?: string | null
          district?: string | null
          village?: string | null
          onboarded?: boolean
          updated_at?: string
        }
      }
      crops: {
        Row: {
          id: string
          slug: string
          names: { en: string; hi: string; gu: string; mr: string }
          icon: string
          category: string
          created_at: string
        }
        Insert: {
          id?: string
          slug: string
          names: { en: string; hi: string; gu: string; mr: string }
          icon?: string
          category: string
          created_at?: string
        }
        Update: {
          id?: string
          slug?: string
          names?: { en: string; hi: string; gu: string; mr: string }
          icon?: string
          category?: string
        }
      }
      farms: {
        Row: {
          id: string
          user_id: string
          name: string
          area_acres: number
          location: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          area_acres?: number
          location: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          area_acres?: number
          location?: string
          updated_at?: string
        }
      }
      cases: {
        Row: {
          id: string
          user_id: string
          crop_id: string
          title: string
          language: 'en' | 'hi' | 'gu' | 'mr'
          status: 'needs_more_info' | 'answered' | 'escalated' | 'closed'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          crop_id: string
          title: string
          language?: 'en' | 'hi' | 'gu' | 'mr'
          status?: 'needs_more_info' | 'answered' | 'escalated' | 'closed'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          crop_id?: string
          title?: string
          language?: 'en' | 'hi' | 'gu' | 'mr'
          status?: 'needs_more_info' | 'answered' | 'escalated' | 'closed'
          updated_at?: string
        }
      }
      case_messages: {
        Row: {
          id: string
          case_id: string
          role: 'farmer' | 'assistant'
          message: string
          photo_paths: string[]
          structured_data: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          case_id: string
          role: 'farmer' | 'assistant'
          message: string
          photo_paths?: string[]
          structured_data?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          case_id?: string
          role?: 'farmer' | 'assistant'
          message?: string
          photo_paths?: string[]
          structured_data?: Json | null
        }
      }
      damage_reports: {
        Row: {
          id: string
          user_id: string
          crop_id: string
          damage_type: string
          event_date: string
          affected_area_acres: number
          estimated_loss_inr: number
          description: string
          photo_paths: string[]
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          crop_id: string
          damage_type: string
          event_date: string
          affected_area_acres: number
          estimated_loss_inr: number
          description: string
          photo_paths?: string[]
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          crop_id?: string
          damage_type?: string
          event_date?: string
          affected_area_acres?: number
          estimated_loss_inr?: number
          description?: string
          photo_paths?: string[]
          status?: string
          updated_at?: string
        }
      }
      expert_requests: {
        Row: {
          id: string
          user_id: string
          case_id: string
          farmer_note: string
          status: string
          expert_response: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          case_id: string
          farmer_note: string
          status?: string
          expert_response?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          case_id?: string
          farmer_note?: string
          status?: string
          expert_response?: string | null
          updated_at?: string
        }
      }
    }
  }
}
