export function SectionHeading({ title, description, dark = false, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className={`font-display text-headline-lg font-bold leading-tight ${dark ? 'text-white' : 'text-brand-black'}`}>{title}</h2>
      {description && <p className={`mt-3 max-w-prose text-base leading-6 ${dark ? 'text-muted-light' : 'text-muted-dark'}`}>{description}</p>}
    </div>
  )
}
