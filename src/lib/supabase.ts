import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vutjubaceervvinrrgkv.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1dGp1YmFjZWVydnZpbnJyZ2t2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwNjgyNzgsImV4cCI6MjA3MTY0NDI3OH0.hjANZKh4Fd1n3kn2KkLcPYwJzGqcSa1or2qtN9JStmE'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      questions: {
        Row: {
          id: string
          question: string
          options: string[] | null
          correct_answer: string
          year_level: number
          subject: string
          difficulty: 'easy' | 'medium' | 'hard'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          question: string
          options?: string[] | null
          correct_answer: string
          year_level: number
          subject: string
          difficulty: 'easy' | 'medium' | 'hard'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          question?: string
          options?: string[] | null
          correct_answer?: string
          year_level?: number
          subject?: string
          difficulty?: 'easy' | 'medium' | 'hard'
          created_at?: string
          updated_at?: string
        }
      }
      user_progress: {
        Row: {
          id: string
          user_id: string
          question_id: string
          is_correct: boolean
          attempted_at: string
        }
        Insert: {
          id?: string
          user_id: string
          question_id: string
          is_correct: boolean
          attempted_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          question_id?: string
          is_correct?: boolean
          attempted_at?: string
        }
      }
    }
  }
}