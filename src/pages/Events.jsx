import { Container } from '../components/Container.jsx'
import { PageMeta } from '../components/PageMeta.jsx'
import { Card } from '../components/Card.jsx'
import { FetchStatus } from '../components/FetchStatus.jsx'
import { usePublicCollection } from '../hooks/usePublicCollection.js'
import { normalizeEvent } from '../lib/content.js'
import { events as fallbackEvents } from '../data/content.js'

export default function Events() {
  const query = usePublicCollection('events', fallbackEvents, { upcomingOnly: true })
  const upcoming = query.data.map(normalizeEvent).filter((event) => new Date(event.date).getTime() >= Date.now()).sort((a, b) => new Date(a.date) - new Date(b.date))
  return <><PageMeta title="Upcoming events" description="Find upcoming MWINO community sport and play events in Budondo and Buwenda, Jinja." /><section className="bg-brand-black py-12 text-white sm:py-16"><Container><h1 className="font-display text-display-lg font-bold">Upcoming events</h1><p className="mt-3 text-lg text-muted-light">Come play, learn, and connect with young people and families in our community.</p></Container></section><section className="bg-brand-white py-10 sm:py-14"><Container><FetchStatus loading={query.loading} error={query.error} empty={!upcoming.length} emptyMessage="There are no upcoming events listed right now. Please check again soon." />{upcoming.length > 0 && <div className="grid gap-4 md:grid-cols-2">{upcoming.map((event) => <Card key={event.id || event.title}><time dateTime={event.date} className="text-sm font-semibold text-brand-red">{new Date(event.date).toLocaleString('en-UG', { dateStyle: 'full', timeStyle: 'short' })}</time><h2 className="mt-3 font-display text-headline-md font-bold">{event.title}</h2><p className="mt-2 font-semibold">{event.location}</p><p className="mt-3 leading-6 text-muted-dark">{event.description}</p></Card>)}</div>}</Container></section></>
}
