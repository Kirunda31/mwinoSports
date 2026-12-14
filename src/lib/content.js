import { isSupabaseConfigured, supabase } from './supabase.js'

export async function fetchCollection(table, { limit, upcomingOnly = false } = {}) {
  if (!supabase) return { data: null, error: null }
  let request = supabase.from(table).select('*')
  if (table === 'posts') request = request.eq('published', true).order('published_at', { ascending: false, nullsFirst: false }).order('created_at', { ascending: false })
  if (table === 'gallery') request = request.order('created_at', { ascending: false })
  if (table === 'events') {
    if (upcomingOnly) request = request.gte('event_date', new Date().toISOString())
    request = request.order('event_date', { ascending: true })
  }
  if (table === 'stats') request = request.order('label', { ascending: true })
  if (limit) request = request.limit(limit)
  const { data, error } = await request
  return { data, error }
}

export async function fetchPostBySlug(slug) {
  if (!supabase) return { data: null, error: null }
  const { data, error } = await supabase.from('posts').select('*').eq('slug', slug).eq('published', true).maybeSingle()
  return { data, error }
}

export function normalizePost(post) {
  return {
    ...post,
    image: post.cover_url || post.image,
    alt: post.title,
    date: post.published_at || post.created_at || post.date,
    category: post.category || 'Community',
    excerpt: post.excerpt || '',
    body: post.body,
  }
}

export function normalizeGalleryImage(image) {
  return { ...image, src: image.image_url || image.src, alt: image.caption || 'MWINO community sport and play' }
}

export function normalizeEvent(event) {
  return { ...event, date: event.event_date || event.date }
}

export { isSupabaseConfigured }
