import { Link } from 'react-router-dom'

const styles = {
  primary: 'bg-brand-red text-white hover:bg-brand-red-dark',
  secondary: 'border-2 border-brand-black bg-white text-brand-black hover:bg-brand-grey',
  dark: 'border-2 border-white bg-brand-black text-white hover:bg-[#313030]',
}

export function Button({ as = 'button', variant = 'primary', className = '', children, ...props }) {
  const classes = `inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-center text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red ${styles[variant]} ${className}`
  if (as === Link) return <Link className={classes} {...props}>{children}</Link>
  if (as === 'a') return <a className={classes} {...props}>{children}</a>
  const Element = as
  return <Element className={classes} {...props}>{children}</Element>
}
