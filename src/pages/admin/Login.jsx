import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../../components/Button.jsx'
import { useAuth } from '../../components/AuthProvider.jsx'
import { PageMeta } from '../../components/PageMeta.jsx'
import { signInWithEmail } from '../../lib/auth.js'
import { isSupabaseConfigured } from '../../lib/supabase.js'

export default function Login() {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  if (user) return <Navigate to="/admin" replace />

  async function submit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      await signInWithEmail(form.email.trim(), form.password)
      navigate(location.state?.from || '/admin', { replace: true })
    } catch (loginError) {
      setError(loginError.message || 'We could not sign you in. Check your email and password and try again.')
    } finally { setBusy(false) }
  }

  return <main className="grid min-h-screen place-items-center bg-brand-black px-4 py-10"><PageMeta title="Staff login" description="Sign in to the MWINO staff workspace." /><section className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl sm:p-9"><Link to="/" className="text-sm font-semibold text-brand-red">← Public website</Link><p className="mt-6 text-xs font-bold uppercase tracking-[.18em] text-brand-red">Staff workspace</p><h1 className="mt-2 font-display text-headline-lg font-bold">Welcome back</h1><p className="mt-2 text-sm leading-5 text-muted-dark">Sign in with the email and password provided by your organization.</p>{!isSupabaseConfigured && <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-950">Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env.local` before signing in.</p>}<form onSubmit={submit} className="mt-6 flex flex-col gap-4"><label className="flex flex-col gap-2 text-sm font-semibold">Email<input type="email" required autoComplete="username" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="min-h-12 rounded-xl border border-border-subtle px-4 font-normal focus:border-brand-red" /></label><label className="flex flex-col gap-2 text-sm font-semibold">Password<input type="password" required autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="min-h-12 rounded-xl border border-border-subtle px-4 font-normal focus:border-brand-red" /></label>{error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-900">{error}</p>}<Button type="submit" disabled={busy || !isSupabaseConfigured} className="mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in'}</Button></form><p className="mt-5 text-xs leading-5 text-muted-dark">Staff accounts are managed by MWINO. There is no public sign-up.</p></section></main>
}
