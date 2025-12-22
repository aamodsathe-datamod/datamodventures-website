import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type SubmissionData = {
  founder_name: string
  founder_email: string
  company_name: string
  company_stage: string
  video_url?: string
  deck_link?: string
  description: string
}