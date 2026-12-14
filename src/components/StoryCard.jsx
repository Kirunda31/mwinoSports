import { Link } from 'react-router-dom'

export function StoryCard({ story }) {
  const dateValue = typeof story.date === 'string' && story.date.length === 10 ? `${story.date}T00:00:00` : story.date
  const date = new Date(dateValue).toLocaleDateString('en-UG', { day: '2-digit', month: 'short', year: 'numeric' })
  return <Link to={`/news/${story.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white transition-colors hover:border-brand-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red">
    {story.image && <img src={story.image} alt={story.alt || story.title} loading="lazy" className="aspect-video w-full bg-brand-grey object-cover" />}
    <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-2"><span className="rounded-full bg-primary-tint px-3 py-1 text-xs font-semibold text-brand-red-dark">{story.category || 'Community'}</span><time className="text-xs text-muted-dark" dateTime={story.date}>{date}</time></div><h3 className="font-title text-lg font-semibold leading-6 text-brand-black group-hover:text-brand-red">{story.title}</h3>{story.excerpt && <p className="text-sm leading-5 text-muted-dark">{story.excerpt}</p>}</div>
  </Link>
}
