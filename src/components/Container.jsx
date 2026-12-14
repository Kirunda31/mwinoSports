export function Container({ as: Element = 'div', className = '', children, ...props }) {
  return <Element className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`} {...props}>{children}</Element>
}
