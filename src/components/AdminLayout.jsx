import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthProvider.jsx'
import { PageMeta } from './PageMeta.jsx'
import { signOut } from '../lib/auth.js'

const items = [
  ['/admin', 'Dashboard'], ['/admin/news', 'News'], ['/admin/gallery', 'Gallery'],
  ['/admin/events', 'Events'], ['/admin/impact', 'Impact numbers'], ['/admin/enquiries', 'Enquiries'],
]

export function AdminLayout() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [error, setError] = useState('')
  async function handleSignOut() {
    try { await signOut(); navigate('/admin/login', { replace: true }) }
    catch { setError('We could not sign you out. Please try again.') }
  }
  return <div className="min-h-screen bg-brand-white md:grid md:grid-cols-[250px_1fr]">
    <PageMeta title="Staff workspace" description="Manage MWINO news, events, gallery, impact numbers, and community enquiries." />
    <aside className="bg-brand-black text-white md:min-h-screen">
      <div className="flex items-center justify-between border-b border-[#313030] px-5 py-4"><Link to="/admin" className="font-display text-xl font-bold">MWINO <span className="text-brand-red">STAFF</span></Link><button type="button" className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#313030] md:hidden" aria-label="Toggle admin navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button></div>
      <nav aria-label="Staff navigation" className={`${menuOpen ? 'flex' : 'hidden'} flex-col gap-1 p-3 md:flex`}>{items.map(([to, label]) => <NavLink key={to} to={to} end={to === '/admin'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `rounded-lg px-4 py-3 text-sm font-semibold ${isActive ? 'bg-brand-red text-white' : 'text-white hover:bg-[#313030]'}`}>{label}</NavLink>)}</nav>
    </aside>
    <div className="min-w-0"><header className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-white px-4 py-3 sm:px-8 sm:py-4"><div className="min-w-0 flex-1"><p className="text-sm text-muted-dark">Signed in as</p><p className="break-all text-sm font-semibold sm:text-base">{user?.email}</p></div><button type="button" onClick={handleSignOut} className="min-h-11 shrink-0 rounded-full border border-border-subtle px-4 text-sm font-semibold hover:border-brand-red hover:text-brand-red sm:px-5">Sign out</button></header><main className="px-3 py-5 sm:px-8 sm:py-9"><div className="mx-auto max-w-6xl">{error && <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-red-900">{error}</p>}<Outlet /></div></main></div>
  </div>
}
