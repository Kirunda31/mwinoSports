import { useEffect, useRef, useState } from 'react'
import { AdminPageHeading } from '../../components/AdminPageHeading.jsx'
import { Button } from '../../components/Button.jsx'
import { Card } from '../../components/Card.jsx'
import { FetchStatus } from '../../components/FetchStatus.jsx'
import { uploadPhoto, validatePhoto } from '../../lib/photoStorage.js'
import { supabase } from '../../lib/supabase.js'

export default function GalleryManager() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState('')
  const [caption, setCaption] = useState('')
  const uploadForm = useRef(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  async function load() {
    setLoading(true); setError('')
    const { data, error: queryError } = await supabase.from('gallery').select('*').order('created_at', { ascending: false })
    if (queryError) setError('We could not load your photos. Please try again.')
    else setPhotos(data || [])
    setLoading(false)
  }
  useEffect(() => { load() }, [])
  async function upload(event) {
    event.preventDefault()
    setError(''); setNotice('')
    const files = Array.from(uploadForm.current?.elements.photos.files || [])
    if (!files.length) { setError('Choose one or more photos first.'); return }
    try { files.forEach(validatePhoto) } catch (validationError) { setError(validationError.message); return }
    setUploading(true)
    const added = []
    try {
      for (const [index, file] of files.entries()) {
        setProgress(`Uploading photo ${index + 1} of ${files.length}…`)
        const uploaded = await uploadPhoto(file, 'gallery')
        const { data, error: insertError } = await supabase.from('gallery').insert({ image_url: uploaded.url, caption: caption.trim() }).select().single()
        if (insertError) {
          await supabase.storage.from('photos').remove([uploaded.path])
          throw insertError
        }
        added.push(data)
      }
      setNotice(`${added.length} ${added.length === 1 ? 'photo' : 'photos'} uploaded.`)
      uploadForm.current?.reset()
      setCaption('')
      await load()
    } catch (uploadError) {
      setError(uploadError.message || 'Some photos could not be uploaded. Please try again.')
      if (added.length) await load()
    } finally { setUploading(false); setProgress('') }
  }
  async function remove(photo) {
    if (!window.confirm('Delete this photo from the gallery?')) return
    const { error: deleteError } = await supabase.from('gallery').delete().eq('id', photo.id)
    if (deleteError) { setError('We could not delete this photo. Please try again.'); return }
    const match = photo.image_url.match(/\/storage\/v1\/object\/public\/photos\/(.+)$/)
    if (match) {
      const { error: storageError } = await supabase.storage.from('photos').remove([decodeURIComponent(match[1])])
      if (storageError) setNotice('The photo was removed from the gallery, but its stored file could not be deleted.')
    }
    await load()
  }
  return <><AdminPageHeading title="Gallery" description="Choose the photos and captions visitors see on the website." /><Card className="mb-6"><h2 className="font-display text-headline-md font-bold">Upload photos</h2><p className="mt-2 text-sm text-muted-dark">Add JPG, PNG, WebP, or AVIF images up to 5 MB each. The caption will be used as the image description.</p><form ref={uploadForm} onSubmit={upload} className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end"><label className="flex-1 text-sm font-semibold">Photos<input required multiple name="photos" type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="mt-2 block min-h-12 w-full rounded-xl border border-border-subtle p-2 text-sm" /></label><label className="flex-1 text-sm font-semibold">Caption<input value={caption} onChange={(event) => setCaption(event.target.value)} maxLength={160} className="mt-2 min-h-12 w-full rounded-xl border border-border-subtle px-4 font-normal" placeholder="Describe these photos" /></label><Button type="submit" disabled={uploading}>{uploading ? 'Uploading…' : 'Upload photos'}</Button></form>{progress && <p role="status" className="mt-3 text-sm text-muted-dark">{progress}</p>}{error && <p role="alert" className="mt-3 text-sm text-red-800">{error}</p>}{notice && <p role="status" className="mt-3 text-sm text-success">{notice}</p>}</Card><FetchStatus loading={loading} error={error && !photos.length ? error : ''} empty={!photos.length && !loading && !error} emptyMessage="No photos yet. Add photos to start your gallery." />{!loading && photos.length > 0 && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{photos.map((photo) => <Card key={photo.id} className="overflow-hidden p-0"><img src={photo.image_url} alt={photo.caption || 'MWINO gallery photo'} loading="lazy" className="aspect-video w-full object-cover" /><div className="p-4"><p className="min-h-10 text-sm">{photo.caption || 'No caption'}</p><button type="button" onClick={() => remove(photo)} className="mt-3 min-h-11 font-semibold text-red-800 underline">Delete photo</button></div></Card>)}</div>}</>
}
