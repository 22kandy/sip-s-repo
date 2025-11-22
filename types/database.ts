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
      users: {
        Row: {
          id: string
          email: string
          unicorn_count: number
          created_at: string
        }
        Insert: {
          id: string
          email: string
          unicorn_count?: number
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          unicorn_count?: number
          created_at?: string
        }
      }
      unicorns: {
        Row: {
          id: string
          user_id: string
          features: Json
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          features: Json
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          features?: Json
          created_at?: string
        }
      }
    }
  }
}

