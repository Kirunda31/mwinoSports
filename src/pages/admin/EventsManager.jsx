import { useEffect, useState } from 'react'
import { AdminPageHeading } from '../../components/AdminPageHeading.jsx'
import { Button } from '../../components/Button.jsx'
import { Card } from '../../components/Card.jsx'
import { FetchStatus } from '../../components/FetchStatus.jsx'
import { supabase } from '../../lib/supabase.js'

const emptyForm = { title: '', description: '', location: '', event_date: '' }
export default function EventsManager() {
  const [events, setEvents] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  async function load() {
    setLoading(true)
    const { data, error: queryError } = await supabase.from('events').select('*').order('event_date', { ascending: true })
    if (queryError) setError('We could not load events. Please try again.')
    else { setEvents(data || []); setError('') }
    setLoading(false)
  }
  useEffect(() => { load() }, [])
  function startEdit(event) {
    setEditing(event.id)
    setForm({ title: event.title, description: event.description, location: event.location, event_date: event.event_date.slice(0, 16) })
    setNotice('')
  }
  async function save(event) {
    event.preventDefault(); setSaving(true); setError(''); setNotice('')
    const payload = { ...form, event_date: new Date(form.event_date).toISOString() }
    const result = editing ? await supabase.from('events').update(payload).eq('id', editing) : await supabase.from('events').insert(payload)
    setSaving(false)
    if (result.error) { setError('We could not save this event. Please check the information and try again.'); return }
    setNotice(editing ? 'Event updated.' : 'Event added.')
    setForm(emptyForm); setEditing(null); await load()
  }
  async function remove(event) {
    if (!window.confirm(`Delete “${event.title}”? This cannot be undone.`)) return
    const { error: deleteError } = await supabase.from('events').delete().eq('id', event.id)
    if (deleteError) setError('We could not delete this event. Please try again.')
    else { setNotice('Event deleted.'); await load() }
  }
  return <><AdminPageHeading title="Events" description="Add or update upcoming community activities." /><div className="grid items-start gap-5 lg:grid-cols-2"><Card><h2 className="mb-5 font-display text-headline-md font-bold">{editing ? 'Edit event' : 'Add an event'}</h2><form onSubmit={save} className="flex flex-col gap-4"><label className="text-sm font-semibold">Event name<input required maxLength={140} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-border-subtle px-4 font-normal" /></label><label className="text-sm font-semibold">Date and time<input required type="datetime-local" value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-border-subtle px-4 font-normal" /></label><label className="text-sm font-semibold">Location<input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-border-subtle px-4 font-normal" /></label><label className="text-sm font-semibold">Description<textarea required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-2 w-full rounded-xl border border-border-subtle px-4 py-3 font-normal" /></label>{error && <p role="alert" className="text-sm text-red-800">{error}</p>}{notice && <p role="status" className="text-sm text-success">{notice}</p>}<div className="flex gap-3"><Button type="submit" disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Add event'}</Button>{editing && <Button type="button" variant="secondary" onClick={() => { setEditing(null); setForm(emptyForm) }}>Cancel</Button>}</div></form></Card><section><h2 className="mb-4 font-display text-headline-md font-bold">Listed events</h2><FetchStatus loading={loading} error={error && !events.length ? error : ''} empty={!events.length && !loading && !error} emptyMessage="No events listed yet." />{!loading && events.length > 0 && <div className="flex flex-col gap-3">{events.map((event) => <Card key={event.id}><time className="text-xs font-semibold text-brand-red">{new Date(event.event_date).toLocaleString('en-UG', { dateStyle: 'medium', timeStyle: 'short' })}</time><h3 className="mt-2 font-semibold">{event.title}</h3><p className="mt-1 text-sm text-muted-dark">{event.location}</p><div className="mt-3 flex gap-4"><button onClick={() => startEdit(event)} className="min-h-11 font-semibold text-brand-red underline">Edit</button><button onClick={() => remove(event)} className="min-h-11 font-semibold text-red-800 underline">Delete</button></div></Card>)}</div>}</section></div></>
}
