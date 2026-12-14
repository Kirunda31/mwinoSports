export function Card({ as: Element = 'article', className = '', children, ...props }) {
  return <Element className={`rounded-2xl border border-border-subtle bg-white p-6 ${className}`} {...props}>{children}</Element>
}
