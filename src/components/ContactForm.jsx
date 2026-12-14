import { useState } from 'react'
import { organization } from '../data/content.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'
import { Button } from './Button.jsx'

export function ContactForm() {
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  async function handleSubmit(event) {
    event.preventDefault()
    setNotice(''); setError('')
    if (!isSupabaseConfigured) { setError(`The message form is not connected yet. Please email ${organization.email}.`); return }
    const form = event.currentTarget
    const values = new FormData(form)
    const inquiry = {
      name: String(values.get('name')).trim(),
      email: String(values.get('email')).trim(),
      type: String(values.get('type')),
      message: String(values.get('message')).trim(),
    }
    if (inquiry.name.length < 2 || inquiry.message.length < 5) { setError('Please add your name and a little more detail to your message.'); return }
    setSending(true)
    try {
      const { error: insertError } = await supabase.from('inquiries').insert(inquiry)
      if (insertError) { setError('We could not send your message. Please try again or email us directly.'); return }
      form.reset()
      setNotice('Thank you. Our team in Budondo will reply as soon as we can.')
    } catch {
      setError('We could not send your message. Please try again or email us directly.')
    } finally { setSending(false) }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-semibold">Name<input name="name" required minLength={2} maxLength={120} autoComplete="name" className="min-h-12 rounded-xl border border-border-subtle bg-white px-4 font-normal focus:border-brand-red" placeholder="Your full name" /></label>
        <label className="flex flex-col gap-2 text-sm font-semibold">Email<input name="email" type="email" required maxLength={254} autoComplete="email" className="min-h-12 rounded-xl border border-border-subtle bg-white px-4 font-normal focus:border-brand-red" placeholder="you@example.org" /></label>
      </div>
      <label className="flex flex-col gap-2 text-sm font-semibold">Type of enquiry<select name="type" className="min-h-12 rounded-xl border border-border-subtle bg-white px-4 font-normal focus:border-brand-red"><option>Donating or fundraising</option><option>NGO or corporate partnership</option><option>Volunteering</option><option>Parent or community question</option><option>Media or safeguarding</option></select></label>
      <label className="flex flex-col gap-2 text-sm font-semibold">Message<textarea name="message" required minLength={5} maxLength={5000} rows="4" className="rounded-xl border border-border-subtle bg-white px-4 py-3 font-normal focus:border-brand-red" placeholder="Tell us how you would like to connect with MWINO…" /></label>
      <div className="flex flex-wrap items-center gap-4"><Button type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</Button><p role="status" aria-live="polite" className="text-sm text-success">{notice}</p>{error && <p role="alert" className="text-sm text-red-800">{error}</p>}</div>
    </form>
  )
}
