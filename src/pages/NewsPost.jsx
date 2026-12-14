import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/Button.jsx'
import { Container } from '../components/Container.jsx'
import { FetchStatus } from '../components/FetchStatus.jsx'
import { PageMeta } from '../components/PageMeta.jsx'
import { RichText } from '../components/RichText.jsx'
import { newsStories } from '../data/content.js'
import { fetchPostBySlug, isSupabaseConfigured, normalizePost } from '../lib/content.js'

export default function NewsPost() {
  const { slug } = useParams()
  const fallback = newsStories.find((item) => item.slug === slug)
  const [story, setStory] = useState(isSupabaseConfigured ? null : fallback || null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    if (!isSupabaseConfigured) { setStory(fallback || null); setLoading(false); return () => { active = false } }
    setLoading(true); setError('')
    fetchPostBySlug(slug).then(({ data, error: fetchError }) => {
      if (!active) return
      if (fetchError) setError('We could not load this story right now. Please try again shortly.')
      setStory(data ? normalizePost(data) : null)
      setLoading(false)
    }).catch(() => { if (active) { setError('We could not load this story right now. Please try again shortly.'); setLoading(false) } })
    return () => { active = false }
  }, [slug])
  if (loading || error) return <Container className="py-20"><FetchStatus loading={loading} error={error} /></Container>
  if (!story) return <Container className="py-20"><PageMeta title="Story not found" description="This MWINO story could not be found." /><h1 className="font-display text-headline-lg font-bold">We couldn’t find that story</h1><Link className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand-red" to="/news">Back to all news</Link></Container>
  const dateValue = typeof story.date === 'string' && story.date.length === 10 ? `${story.date}T00:00:00` : story.date
  const date = new Date(dateValue).toLocaleDateString('en-UG', { day: '2-digit', month: 'short', year: 'numeric' })
  const body = Array.isArray(story.body) ? story.body.join('\n\n') : (story.body || '')
  return <><PageMeta title={story.title} description={story.excerpt} /><article className="py-10 sm:py-14"><Container className="max-w-4xl"><Link to="/news" className="inline-flex min-h-11 items-center font-semibold text-brand-red">← Back to all news</Link><div className="mt-5"><span className="rounded-full bg-primary-tint px-3 py-1 text-xs font-semibold text-brand-red-dark">{story.category}</span><time className="ml-3 text-sm text-muted-dark" dateTime={story.date}>{date}</time></div><h1 className="mt-4 font-display text-display-lg font-bold leading-tight">{story.title}</h1>{story.image && <img className="mt-7 max-h-[480px] w-full rounded-2xl border border-border-subtle object-cover" src={story.image} alt={story.alt || story.title} /> }<div className="mx-auto mt-8 max-w-2xl text-base leading-7 text-muted-dark"><RichText value={body} /></div><section className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-brand-black p-6 text-white sm:flex-row sm:items-center sm:p-8"><div><h2 className="font-display text-headline-md font-bold">Support young people in our community</h2><p className="mt-2 text-muted-light">Help provide equipment and safe opportunities to play.</p></div><Button as="a" href="/#get-involved">Get involved</Button></section></Container></article></>
}
