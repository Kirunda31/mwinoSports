import { useEffect, useState } from 'react'
import { AdminPageHeading } from '../../components/AdminPageHeading.jsx'
import { Card } from '../../components/Card.jsx'
import { FetchStatus } from '../../components/FetchStatus.jsx'
import { supabase } from '../../lib/supabase.js'

export default function Enquiries() {
  const [items, setItems] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  async function load() {
    setLoading(true); setError('')
    const { data, error: queryError } = await supabase.from('inquiries').select('*').order('created_at', { ascending: false })
    if (queryError) setError('We could not load enquiries. Please try again.')
    else setItems(data || [])
    setLoading(false)
  }
  useEffect(() => { load() }, [])
  async function markRead(item) {
    const { error: updateError } = await supabase.from('inquiries').update({ is_read: !item.is_read }).eq('id', item.id)
    if (updateError) setError('We could not update this enquiry. Please try again.')
    else { if (selected?.id === item.id) setSelected({ ...item, is_read: !item.is_read }); await load() }
  }
  return <><AdminPageHeading title="Enquiries" description="Messages from parents, supporters, partners, and volunteers." /><FetchStatus loading={loading} error={error} empty={!items.length && !loading && !error} emptyMessage="Your inbox is clear. New messages will show here." />{!loading && !error && items.length > 0 && <div className="grid items-start gap-4 lg:grid-cols-[minmax(280px,1fr)_minmax(0,1.4fr)]"><section aria-label="Enquiry list" className="flex flex-col gap-2">{items.map((item) => <button type="button" key={item.id} onClick={() => setSelected(item)} className={`rounded-xl border p-4 text-left ${selected?.id === item.id ? 'border-brand-red bg-red-50' : 'border-border-subtle bg-white hover:border-brand-black'}`}><span className="flex items-center justify-between gap-2"><span className="font-semibold">{item.name}</span>{!item.is_read && <span className="rounded-full bg-brand-red px-2 py-1 text-xs font-semibold text-white">New</span>}</span><span className="mt-1 block truncate text-sm text-muted-dark">{item.message}</span><time className="mt-2 block text-xs text-muted-dark" dateTime={item.created_at}>{new Date(item.created_at).toLocaleString('en-UG')}</time></button>)}</section>{selected ? <Card><div className="flex items-start justify-between gap-4"><div><h2 className="font-display text-headline-md font-bold">{selected.name}</h2><a className="mt-1 inline-block font-semibold text-brand-red" href={`mailto:${selected.email}?subject=${encodeURIComponent('Re: MWINO enquiry')}`}>{selected.email}</a></div><button type="button" onClick={() => markRead(selected)} className="min-h-11 shrink-0 font-semibold underline">Mark {selected.is_read ? 'new' : 'read'}</button></div><p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-dark">{selected.type || 'General enquiry'}</p><p className="mt-2 whitespace-pre-wrap leading-6">{selected.message}</p><p className="mt-5 text-xs text-muted-dark">Received {new Date(selected.created_at).toLocaleString('en-UG')}</p><a className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand-red" href={`mailto:${selected.email}?subject=${encodeURIComponent('Re: MWINO enquiry')}`}>Reply by email →</a></Card> : <p className="rounded-xl border border-border-subtle bg-white p-5 text-muted-dark">Choose a message to read it.</p>}</div>}</>
}
