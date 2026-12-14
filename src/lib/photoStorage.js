import { supabase } from './supabase.js'

export const MAX_PHOTO_SIZE = 5 * 1024 * 1024
const photoTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif'])

export function validatePhoto(file) {
  if (!file) throw new Error('Choose an image to upload.')
  if (!photoTypes.has(file.type)) throw new Error('Choose a JPG, PNG, WebP, or AVIF image.')
  if (file.size > MAX_PHOTO_SIZE) throw new Error('Each image must be 5 MB or smaller.')
}

export async function uploadPhoto(file, folder) {
  validatePhoto(file)
  if (!supabase) throw new Error('Add your Supabase settings before uploading photos.')
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-|-$/g, '').slice(-100) || 'photo'
  const uniqueId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
  const path = `${folder}/${uniqueId}-${safeName}`
  const { error } = await supabase.storage.from('photos').upload(path, file, {
    cacheControl: '3600',
    contentType: file.type,
    upsert: false,
  })
  if (error) throw error
  const { data } = supabase.storage.from('photos').getPublicUrl(path)
  return { path, url: data.publicUrl }
}
