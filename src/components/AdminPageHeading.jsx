export function AdminPageHeading({ title, description, action }) {
  return <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h1 className="font-display text-headline-lg font-bold">{title}</h1>{description && <p className="mt-2 max-w-2xl text-sm leading-5 text-muted-dark">{description}</p>}</div>{action}</div>
}
