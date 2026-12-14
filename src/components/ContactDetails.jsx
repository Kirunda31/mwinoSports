import { organization } from '../data/content.js'

export function ContactDetails() {
  return <div className="flex flex-col gap-5">
    <div><span className="text-xs font-semibold uppercase tracking-wide text-muted-dark">Email</span><a className="mt-1 block text-base font-medium hover:text-brand-red" href={`mailto:${organization.email}`}>{organization.email}</a></div>
    <div><span className="text-xs font-semibold uppercase tracking-wide text-muted-dark">Phone &amp; WhatsApp</span>{organization.phones.map((phone) => <a key={phone} className="mt-1 block text-base font-medium tabular-nums hover:text-brand-red" href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>)}</div>
    <div><span className="text-xs font-semibold uppercase tracking-wide text-muted-dark">Address</span><p className="mt-1 text-base">{organization.address}</p></div>
  </div>
}
