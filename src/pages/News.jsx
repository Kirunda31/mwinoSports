import { useMemo, useState } from 'react'
import { Container } from '../components/Container.jsx'
import { FetchStatus } from '../components/FetchStatus.jsx'
import { PageMeta } from '../components/PageMeta.jsx'
import { StoryCard } from '../components/StoryCard.jsx'
import { usePublicCollection } from '../hooks/usePublicCollection.js'
import { normalizePost } from '../lib/content.js'
import { newsStories } from '../data/content.js'

export default function News() {
  const [filter, setFilter] = useState('All stories')
  const query = usePublicCollection('posts', newsStories)
  const stories = useMemo(() => query.data.map(normalizePost), [query.data])
  const filters = ['All stories', ...new Set(stories.map((story) => story.category))]
  const visibleStories = filter === 'All stories' ? stories : stories.filter((story) => story.category === filter)
  return <><PageMeta title="News and stories" description="Updates from MWINO Sport 4 Development pitches, youth tournaments, and coach workshops in Budondo and Buwenda." /><section className="bg-brand-black py-12 text-white sm:py-16"><Container><h1 className="font-display text-display-lg font-bold">Community news &amp; stories</h1><p className="mt-3 max-w-prose text-lg leading-7 text-muted-light">Updates from our pitches, youth tournaments, and coach workshops in Budondo and Buwenda.</p></Container></section><section className="bg-brand-white py-10 sm:py-14"><Container><div className="flex flex-wrap gap-2" role="group" aria-label="Filter stories by topic">{filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-11 rounded-full px-5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red ${filter === item ? 'bg-brand-black text-white' : 'border border-border-subtle bg-white text-brand-black hover:border-brand-black'}`}>{item}</button>)}</div><p className="sr-only" aria-live="polite">Showing {visibleStories.length} stories</p><div className="mt-6"><FetchStatus loading={query.loading} error={query.error} empty={!visibleStories.length} emptyMessage="There are no published stories yet. Check back soon." /></div>{visibleStories.length > 0 && <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visibleStories.map((story) => <StoryCard key={story.id || story.slug} story={story} />)}</div>}</Container></section></>
}
