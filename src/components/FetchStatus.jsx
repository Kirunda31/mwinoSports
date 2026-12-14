export function FetchStatus({ loading, error, empty = false, emptyMessage = 'Nothing has been added here yet.' }) {
  if (loading) return <p role="status" className="rounded-xl border border-border-subtle bg-white p-5 text-muted-dark">Loading…</p>
  if (error) return <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-5 text-red-900">{error}</p>
  if (empty) return <p className="rounded-xl border border-border-subtle bg-white p-5 text-muted-dark">{emptyMessage}</p>
  return null
}
