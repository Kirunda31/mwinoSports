import { useEffect, useState } from 'react'
import { Container } from '../components/Container.jsx'
import { FetchStatus } from '../components/FetchStatus.jsx'
import { usePublicCollection } from '../hooks/usePublicCollection.js'
import { normalizeGalleryImage } from '../lib/content.js'
import { PageMeta } from '../components/PageMeta.jsx'
import { galleryImages } from '../data/content.js'

export default function Gallery() {
  const [selected, setSelected] = useState(null)
  const query = usePublicCollection('gallery', galleryImages)
  const images = query.data.map(normalizeGalleryImage)
  useEffect(() => {
    if (selected === null) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null)
      if (event.key === 'ArrowRight') setSelected((index) => (index + 1) % images.length)
      if (event.key === 'ArrowLeft') setSelected((index) => (index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected, images.length])
  return <><PageMeta title="Gallery" description="See moments of joy, teamwork, and community spirit from MWINO sessions in Budondo and Buwenda." /><section className="bg-brand-black py-12 text-white sm:py-16"><Container><h1 className="font-display text-display-lg font-bold">On the pitch</h1><p className="mt-3 max-w-prose text-lg text-muted-light">Moments of joy, teamwork, and community spirit across our sessions.</p></Container></section><section className="bg-brand-white py-10 sm:py-14"><Container><FetchStatus loading={query.loading} error={query.error} empty={!images.length} emptyMessage="There are no photos in the gallery yet." />{images.length > 0 && <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">{images.map((image, index) => <button key={image.id || image.src} onClick={() => setSelected(index)} type="button" aria-label={`View image: ${image.alt}`} className="overflow-hidden rounded-xl border border-border-subtle bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"><img src={image.src} alt={image.alt} loading="lazy" className="h-40 w-full object-cover transition-transform hover:scale-105 sm:h-56" />{image.caption && <span className="block p-3 text-sm leading-5 text-muted-dark">{image.caption}</span>}</button>)}</div>}</Container></section>{selected !== null && images[selected] && <div role="dialog" aria-modal="true" aria-label="Gallery image" className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setSelected(null)}><button type="button" autoFocus onClick={() => setSelected(null)} aria-label="Close image" className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl text-black">×</button><img src={images[selected].src} alt={images[selected].alt} className="max-h-[85vh] max-w-full rounded-xl object-contain" onClick={(event) => event.stopPropagation()} /></div>}</>
}
