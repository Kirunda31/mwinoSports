import { Card } from '../components/Card.jsx'
import { ContactDetails } from '../components/ContactDetails.jsx'
import { ContactForm } from '../components/ContactForm.jsx'
import { Container } from '../components/Container.jsx'
import { PageMeta } from '../components/PageMeta.jsx'
import { organization } from '../data/content.js'

export default function Contact() {
  return <><PageMeta title="Contact" description="Contact the MWINO team in Budondo, Jinja about sport, volunteering, fundraising, or community partnerships." /><section className="bg-brand-black py-12 text-white sm:py-16"><Container><h1 className="font-display text-display-lg font-bold">Get in touch</h1><p className="mt-3 max-w-prose text-lg text-muted-light">Reach our team in Budondo, Jinja—whether you are a parent, supporter, partner, or volunteer.</p></Container></section><section className="bg-brand-white py-10 sm:py-14"><Container className="grid items-start gap-5 lg:grid-cols-5"><Card className="lg:col-span-3"><h2 className="font-display text-headline-md font-bold">Send us a message</h2><div className="mt-6"><ContactForm /></div></Card><aside className="flex flex-col gap-5 lg:col-span-2"><Card><h2 className="font-display text-headline-md font-bold">Community office</h2><div className="mt-6"><ContactDetails /></div><a href={organization.instagramUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand-red">Instagram {organization.instagram} ↗</a></Card><Card className="bg-brand-grey"><h3 className="font-title text-lg font-semibold">Join the community</h3><p className="mt-2 leading-6 text-muted-dark">Get in touch to learn about upcoming sessions and events in Budondo and Buwenda.</p></Card></aside></Container></section></>
}
