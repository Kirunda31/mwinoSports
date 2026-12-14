import { Link } from 'react-router-dom'
import { Container } from './Container.jsx'

export function Footer() {
  return (
    <footer className="border-t border-[#313030] bg-brand-black py-10 text-white sm:py-12">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-2"><span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-red font-display text-lg font-bold">M</span><span className="font-display text-headline-sm font-bold">MWINO</span></Link>
            <p className="mt-3 text-sm leading-5 text-muted-light">MWINO Sport 4 Development Uganda. Educating and empowering children and youth through sport in Budondo and Buwenda.</p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm font-semibold sm:flex sm:flex-wrap">
            <Link to="/#about" className="hover:text-brand-red">About</Link><Link to="/#what-we-do" className="hover:text-brand-red">What we do</Link><Link to="/news" className="hover:text-brand-red">News</Link><Link to="/gallery" className="hover:text-brand-red">Gallery</Link><Link to="/events" className="hover:text-brand-red">Events</Link><Link to="/#get-involved" className="hover:text-brand-red">Get involved</Link><Link to="/contact" className="hover:text-brand-red">Contact</Link>
          </nav>
          <a href="https://instagram.com/mwino_sports4_devt" target="_blank" rel="noreferrer" className="w-fit rounded-full border border-[#474646] px-4 py-2 text-sm font-semibold hover:border-brand-red">Instagram @mwino_sports4_devt</a>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-[#313030] pt-5 text-sm text-muted-light sm:flex-row sm:justify-between"><p>© {new Date().getFullYear()} MWINO Sport 4 Development Uganda. All rights reserved.</p><p>Budondo &amp; Buwenda, Jinja</p></div>
      </Container>
    </footer>
  )
}
