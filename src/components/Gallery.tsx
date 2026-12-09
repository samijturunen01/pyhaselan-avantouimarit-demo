import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { gallery, seasonLabels, type GallerySeason } from '../data/content'

type Filter = 'kaikki' | GallerySeason
const filters: Filter[] = ['kaikki', 'talvi', 'kevat', 'kesa', 'syksy']
const filterLabel = (f: Filter) => (f === 'kaikki' ? 'Kaikki' : seasonLabels[f])

/**
 * Photo gallery by season. Filters are toggle buttons (aria-pressed); every photo opens in an
 * accessible native <dialog> (focus trap, Escape, focus returns to the photo, arrow keys browse).
 */
export function Gallery() {
  const [filter, setFilter] = useState<Filter>('kaikki')
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const photos = filter === 'kaikki' ? gallery : gallery.filter((p) => p.season === filter)
  const current = photos[index]

  const open = useCallback((i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }, [])
  const step = useCallback((d: number) => setIndex((i) => (i + d + photos.length) % photos.length), [photos.length])

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (!el.open) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    el.addEventListener('keydown', onKey)
    return () => el.removeEventListener('keydown', onKey)
  }, [step])

  return (
    <>
      <div className="flex flex-wrap gap-2 sm:gap-3" role="group" aria-label="Rajaa kuvia vuodenajan mukaan">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`min-h-11 rounded-full px-5 font-display text-[1.08rem] font-extrabold tracking-[0.04em] uppercase transition-colors ${
              filter === f ? 'bg-pau-blue text-white' : 'bg-white text-pau-blue ring-1 ring-frost hover:bg-ice'
            }`}
          >
            {filterLabel(f)}
            <span className="sr-only">{` (${f === 'kaikki' ? gallery.length : gallery.filter((p) => p.season === f).length} kuvaa)`}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {`Näytetään ${photos.length} kuvaa`}
      </p>

      <ul className="mt-8 grid grid-flow-row-dense grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4" data-gallery="">
        {photos.map((p, i) => (
          <li key={p.image} className={i % 7 === 0 ? 'col-span-2 row-span-2' : ''}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-[4/3] h-full w-full overflow-hidden rounded-[1.25rem] bg-ice"
              aria-label={`Avaa kuva: ${p.caption}`}
            >
              <ResponsiveImage
                name={p.image}
                alt={p.alt}
                fill
                sizes={i % 7 === 0 ? '(min-width: 1024px) 38rem, (min-width: 768px) 66vw, calc(100vw - 2.5rem)' : '(min-width: 1024px) 19rem, (min-width: 768px) 33vw, calc(50vw - 1.5rem)'}
                imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/85 to-transparent px-4 pt-10 pb-3 text-left text-[0.95rem] font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                {p.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="lightbox" aria-label="Kuva suurempana" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div className="flex flex-col gap-3 p-2 sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-white/85 tabular-nums">
              {photos.length ? `${index + 1} / ${photos.length}` : ''}
            </p>
            <button type="button" onClick={() => dialog.current?.close()} className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-white/70 px-4 font-semibold text-white" autoFocus>
              <X size={18} aria-hidden="true" /> Sulje
            </button>
          </div>
          {current ? (
            <figure className="flex flex-col items-center">
              <ResponsiveImage key={current.image} name={current.image} alt={current.alt} sizes="min(94vw, 1150px)" imgClassName="max-h-[74vh] w-auto max-w-full rounded-xl object-contain" />
              <figcaption className="mt-3 text-center text-white">{current.caption}</figcaption>
            </figure>
          ) : null}
          <div className="flex justify-center gap-3">
            <button type="button" onClick={() => step(-1)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/12 px-4 font-semibold text-white hover:bg-white/20">
              <ChevronLeft size={20} aria-hidden="true" /> Edellinen
            </button>
            <button type="button" onClick={() => step(1)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white/12 px-4 font-semibold text-white hover:bg-white/20">
              Seuraava <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
