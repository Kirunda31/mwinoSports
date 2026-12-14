import { supabase } from './supabase.js'

export async function signInWithEmail(email, password) {
  if (!supabase) throw new Error('Add your Supabase URL and anon key to .env.local first.')
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  if (!supabase) return
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}
