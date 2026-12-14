import { useEffect, useState } from 'react'
import { AdminPageHeading } from '../../components/AdminPageHeading.jsx'
import { Button } from '../../components/Button.jsx'
import { Card } from '../../components/Card.jsx'
import { FetchStatus } from '../../components/FetchStatus.jsx'
import { supabase } from '../../lib/supabase.js'

export default function ImpactManager() {
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  useEffect(() => {
    supabase.from('stats').select('*').order('label').then(({ data, error: queryError }) => {
      if (queryError) setError('We could not load impact numbers. Please try again.')
      else setStats(data || [])
      setLoading(false)
    }).catch(() => { setError('We could not load impact numbers. Please try again.'); setLoading(false) })
  }, [])
  async function save(event) {
    event.preventDefault(); setSaving(true); setError(''); setNotice('')
    const results = await Promise.all(stats.map((stat) => supabase.from('stats').update({ label: stat.label, value: Number(stat.value) }).eq('id', stat.id)))
    setSaving(false)
    if (results.some((result) => result.error)) setError('Some numbers could not be saved. Please review and try again.')
    else setNotice('Impact numbers saved.')
  }
  return <><AdminPageHeading title="Impact numbers" description="Keep the impact figures on the website up to date." /><FetchStatus loading={loading} error={error && !stats.length ? error : ''} empty={!stats.length && !loading && !error} emptyMessage="No impact numbers are set up yet." />{!loading && stats.length > 0 && <Card><form onSubmit={save} className="max-w-2xl"><div className="flex flex-col gap-4">{stats.map((stat) => <div key={stat.id} className="grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold">Label<input required value={stat.label} onChange={(event) => setStats(stats.map((row) => row.id === stat.id ? { ...row, label: event.target.value } : row))} className="mt-2 min-h-12 w-full rounded-xl border border-border-subtle px-4 font-normal" /></label><label className="text-sm font-semibold">Number<input required min="0" type="number" value={stat.value} onChange={(event) => setStats(stats.map((row) => row.id === stat.id ? { ...row, value: event.target.value } : row))} className="mt-2 min-h-12 w-full rounded-xl border border-border-subtle px-4 font-normal" /></label></div>)}</div>{error && <p role="alert" className="mt-4 text-sm text-red-800">{error}</p>}{notice && <p role="status" className="mt-4 text-sm text-success">{notice}</p>}<Button type="submit" disabled={saving} className="mt-6">{saving ? 'Saving…' : 'Save numbers'}</Button></form></Card>}</>
}
