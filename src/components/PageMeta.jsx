import { useEffect } from 'react'

export function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = `${title} | MWINO Sport 4 Development Uganda`
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.append(meta)
    }
    meta.content = description
  }, [title, description])
  return null
}
