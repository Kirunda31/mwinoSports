import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Button } from './Button.jsx'
import { Container } from './Container.jsx'

const links = [
  { to: '/#about', label: 'About' },
  { to: '/#what-we-do', label: 'What we do' },
  { to: '/news', label: 'News' },
  { to: '/#get-involved', label: 'Get involved' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-white">
      <Container className="flex items-center justify-between gap-4 py-3 sm:py-4">
        <Link to="/" className="flex items-center gap-2 rounded-sm" aria-label="MWINO home">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-red font-display text-lg font-bold text-white">M</span>
          <span className="font-display text-headline-sm font-bold tracking-tight text-brand-black">MWINO</span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {links.map((link) => <NavLink key={link.label} to={link.to} className="rounded-sm py-2 text-sm font-semibold text-brand-black transition-colors hover:text-brand-red">{link.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <Button as="a" href="/#get-involved" className="min-h-10 px-4 py-2 text-sm">Support us</Button>
          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-grey md:hidden" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span aria-hidden="true" className="text-xl">{open ? '×' : '☰'}</span>
          </button>
        </div>
      </Container>
      {open && <nav aria-label="Mobile navigation" className="flex flex-col gap-1 border-t border-border-subtle bg-white px-4 py-3 md:hidden">{links.map((link) => <Link key={link.label} onClick={() => setOpen(false)} to={link.to} className="rounded px-3 py-3 text-base font-semibold text-brand-black hover:bg-brand-grey">{link.label}</Link>)}</nav>}
    </header>
  )
}
