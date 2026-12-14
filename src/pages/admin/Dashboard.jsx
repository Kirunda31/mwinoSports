import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AdminPageHeading } from '../../components/AdminPageHeading.jsx'
import { Card } from '../../components/Card.jsx'
import { FetchStatus } from '../../components/FetchStatus.jsx'
import { supabase } from '../../lib/supabase.js'

export default function Dashboard() {
  const [counts, setCounts] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let active = true
    async function load() {
      const [posts, photos, events, inquiries] = await Promise.all([
        supabase.from('posts').select('*', { count: 'exact', head: true }),
        supabase.from('gallery').select('*', { count: 'exact', head: true }),
        supabase.from('events').select('*', { count: 'exact', head: true }),
        supabase.from('inquiries').select('*', { count: 'exact', head: true }).eq('is_read', false),
      ])
      const failure = [posts, photos, events, inquiries].find((result) => result.error)
      if (!active) return
      if (failure) setError('We could not load your dashboard. Please refresh and try again.')
      else setCounts({ posts: posts.count || 0, photos: photos.count || 0, events: events.count || 0, inquiries: inquiries.count || 0 })
      setLoading(false)
    }
    load().catch(() => { if (active) { setError('We could not load your dashboard. Please refresh and try again.'); setLoading(false) } })
    return () => { active = false }
  }, [])
  const actions = [['/admin/news/new', 'Write a news story'], ['/admin/gallery', 'Manage photos'], ['/admin/events', 'Add an event'], ['/admin/enquiries', 'Read enquiries']]
  return <>
    <AdminPageHeading title="Dashboard" description="A quick look at your website and community messages." />
    <FetchStatus loading={loading} error={error} />
    {counts && <>
      <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {Object.entries({ Posts: counts.posts, Photos: counts.photos, Events: counts.events, 'New enquiries': counts.inquiries }).map(([label, value]) => <Card key={label} className="min-w-0 !p-4 sm:!p-6">
          <p className="text-sm font-semibold text-muted-dark">{label}</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-brand-red sm:mt-2 sm:text-4xl">{value}</p>
        </Card>)}
      </div>
      <section className="mt-7 sm:mt-8">
        <h2 className="mb-3 font-display text-headline-sm font-bold sm:mb-4 sm:text-headline-md">Quick actions</h2>
        <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
          {actions.map(([to, label]) => <Link key={to} to={to} className="flex min-h-14 min-w-0 items-center justify-between gap-3 rounded-xl border border-border-subtle bg-white px-4 py-3 font-semibold hover:border-brand-red hover:text-brand-red sm:px-5">
            <span className="min-w-0">{label}</span><span aria-hidden="true" className="shrink-0">→</span>
          </Link>)}
        </div>
      </section>
    </>}
  </>
}
