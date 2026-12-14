import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { AdminPageHeading } from '../../components/AdminPageHeading.jsx'
import { Button } from '../../components/Button.jsx'
import { Card } from '../../components/Card.jsx'
import { FetchStatus } from '../../components/FetchStatus.jsx'
import { RichTextEditor } from '../../components/RichTextEditor.jsx'
import { uploadPhoto, validatePhoto } from '../../lib/photoStorage.js'
import { supabase } from '../../lib/supabase.js'

function makeSlug(value) { return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }

export function NewsManager() {
  const location = useLocation()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState(location.state?.notice || '')
  async function load() {
    setLoading(true); setError('')
    const { data, error: queryError } = await supabase.from('posts').select('*').order('created_at', { ascending: false })
    if (queryError) setError('We could not load your stories. Please try again.')
    else setPosts(data || [])
    setLoading(false)
  }
  useEffect(() => { load() }, [])
  async function toggle(post) {
    setError('')
    const published = !post.published
    const { error: updateError } = await supabase.from('posts').update({ published, published_at: published ? (post.published_at || new Date().toISOString()) : null }).eq('id', post.id)
    if (updateError) setError('We could not update that story. Please try again.')
    else { setNotice(published ? 'Story published.' : 'Story saved as a draft.'); load() }
  }
  async function remove(post) {
    if (!window.confirm(`Delete “${post.title}”? This cannot be undone.`)) return
    const { error: deleteError } = await supabase.from('posts').delete().eq('id', post.id)
    if (deleteError) setError('We could not delete that story. Please try again.')
    else { setNotice('Story deleted.'); load() }
  }
  const filtered = posts.filter((post) => `${post.title} ${post.slug}`.toLowerCase().includes(search.toLowerCase()))
  return <><AdminPageHeading title="News" description="Create stories, update drafts, and choose what is published." action={<Button as={Link} to="/admin/news/new">New story</Button>} />{notice && <p role="status" className="mb-4 rounded-xl bg-green-50 p-3 text-sm text-success">{notice}</p>}<label className="mb-5 block max-w-lg text-sm font-semibold">Search stories<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by title" className="mt-2 min-h-12 w-full rounded-xl border border-border-subtle bg-white px-4 font-normal" /></label><FetchStatus loading={loading} error={error} empty={!filtered.length && !loading && !error} emptyMessage="No stories found. Create your first one." />{!loading && !error && filtered.length > 0 && <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-white"><table className="w-full min-w-[640px] text-left text-sm"><thead className="bg-brand-grey"><tr><th className="p-4">Story</th><th className="p-4">Status</th><th className="p-4">Updated</th><th className="p-4">Actions</th></tr></thead><tbody>{filtered.map((post) => <tr key={post.id} className="border-t border-border-subtle"><td className="p-4 font-semibold">{post.title}</td><td className="p-4">{post.published ? 'Published' : 'Draft'}</td><td className="p-4">{new Date(post.created_at).toLocaleDateString('en-UG')}</td><td className="p-4"><div className="flex flex-wrap gap-3"><Link className="font-semibold text-brand-red" to={`/admin/news/${post.id}/edit`}>Edit</Link><button type="button" onClick={() => toggle(post)} className="font-semibold underline">{post.published ? 'Unpublish' : 'Publish'}</button><button type="button" onClick={() => remove(post)} className="font-semibold text-red-800 underline">Delete</button></div></td></tr>)}</tbody></table></div>}</>
}

export function NewsEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(Boolean(id))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [slugTouched, setSlugTouched] = useState(false)
  const [uploadingCover, setUploadingCover] = useState(false)
  const [form, setForm] = useState({ title: '', slug: '', excerpt: '', cover_url: '', body: '', published: false })
  useEffect(() => {
    let active = true
    if (!id) return undefined
    supabase.from('posts').select('*').eq('id', id).single().then(({ data, error: fetchError }) => {
      if (!active) return
      if (fetchError) setError('We could not find this story.')
      else { setForm({ title: data.title, slug: data.slug, excerpt: data.excerpt || '', cover_url: data.cover_url || '', body: data.body || '', published: data.published }); setSlugTouched(true) }
      setLoading(false)
    })
    return () => { active = false }
  }, [id])
  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value, ...(field === 'title' && !slugTouched ? { slug: makeSlug(value) } : {}) }))
  }
  async function submit(event) {
    event.preventDefault(); setError(''); setNotice('')
    const payload = { ...form, slug: makeSlug(form.slug), published_at: form.published ? new Date().toISOString() : null }
    setSaving(true)
    const result = id ? await supabase.from('posts').update(payload).eq('id', id) : await supabase.from('posts').insert(payload)
    setSaving(false)
    if (result.error) { setError(result.error.code === '23505' ? 'That web address is already used by another story.' : 'We could not save this story. Please check the fields and try again.'); return }
    setNotice('Story saved.')
    navigate('/admin/news', { state: { notice: 'Story saved.' } })
  }
  async function uploadCover(event) {
    const file = event.target.files?.[0]
    setError('')
    try {
      validatePhoto(file); setUploadingCover(true)
      const uploaded = await uploadPhoto(file, 'covers')
      setForm((current) => ({ ...current, cover_url: uploaded.url }))
    } catch (uploadError) { setError(uploadError.message || 'We could not upload the cover image.') }
    finally { setUploadingCover(false); event.target.value = '' }
  }
  if (id && error && !loading && !form.title) return <><AdminPageHeading title="Edit story" description="Share a community update with readers." /><FetchStatus error={error} /></>
  return <><AdminPageHeading title={id ? 'Edit story' : 'New story'} description="Share a community update with readers." /><FetchStatus loading={loading} error={error && !form.title ? error : ''} />{!loading && <Card><form onSubmit={submit} className="flex max-w-3xl flex-col gap-4"><label className="text-sm font-semibold">Title<input required maxLength={160} value={form.title} onChange={(event) => update('title', event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-border-subtle px-4 font-normal" /></label><label className="text-sm font-semibold">Web address (slug)<input required maxLength={180} value={form.slug} onChange={(event) => { setSlugTouched(true); update('slug', event.target.value) }} className="mt-2 min-h-12 w-full rounded-xl border border-border-subtle px-4 font-normal" /><span className="mt-1 block font-normal text-muted-dark">/news/{makeSlug(form.slug) || 'your-story-title'}</span></label><label className="text-sm font-semibold">Short summary<textarea required maxLength={300} rows={2} value={form.excerpt} onChange={(event) => update('excerpt', event.target.value)} className="mt-2 w-full rounded-xl border border-border-subtle px-4 py-3 font-normal" /></label><div className="flex flex-col gap-3"><label className="text-sm font-semibold">Cover image URL<input type="url" value={form.cover_url} onChange={(event) => update('cover_url', event.target.value)} placeholder="Paste an image URL or upload a photo below" className="mt-2 min-h-12 w-full rounded-xl border border-border-subtle px-4 font-normal" /></label><label className="text-sm font-semibold">Upload a cover photo<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={uploadCover} disabled={uploadingCover} className="mt-2 block min-h-12 w-full rounded-xl border border-border-subtle p-2 text-sm" />{uploadingCover && <span role="status" className="block font-normal text-muted-dark">Uploading cover…</span>}</label>{form.cover_url && <img src={form.cover_url} alt="Cover image preview" className="max-h-56 w-fit rounded-xl object-cover" />}</div><label className="text-sm font-semibold">Story body<RichTextEditor required value={form.body} onChange={(body) => update('body', body)} /></label><label className="flex min-h-11 items-center gap-3 text-sm font-semibold"><input type="checkbox" checked={form.published} onChange={(event) => update('published', event.target.checked)} className="h-5 w-5 rounded border-border-subtle text-brand-red focus:ring-brand-red" />Publish this story</label>{error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-900">{error}</p>}{notice && <p role="status" className="text-sm text-success">{notice}</p>}<div className="flex flex-wrap gap-3"><Button type="submit" disabled={saving || uploadingCover}>{saving ? 'Saving…' : 'Save story'}</Button><Button as={Link} to="/admin/news" variant="secondary">Cancel</Button></div></form></Card>}</>
}
