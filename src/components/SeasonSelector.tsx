import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Clock } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { seasons } from '../data/content'
import { nb } from '../data/nb'
import { Drop } from './brand'

/**
 * "Vuosi saunalla" – the same shore in four seasons (tab-style selector, Prompt.md §9):
 *  - every panel sits in ONE grid cell; the unselected ones are visibility:hidden + inert, so the
 *    area always has the height of the tallest panel and selecting never moves the page;
 *  - content changes only on click, tap or keyboard (not a service list → no hover preview);
 *  - arrow keys, Home and End move between the tabs.
 */
export function SeasonSelector() {
  const base = useId()
  const [active, setActive] = useState(0)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])

  const select = (i: number, focus = false) => {
    const n = (i + seasons.length) % seasons.length
    setActive(n)
    if (focus) tabs.current[n]?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: seasons.length - 1 }
    if (e.key in keys) {
      e.preventDefault()
      select(keys[e.key], true)
    }
  }

  return (
    <div data-season-selector="">
      <div role="tablist" aria-label="Vuodenajat" className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap sm:gap-3" onKeyDown={onKey}>
        {seasons.map((s, i) => {
          const selected = i === active
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              type="button"
              id={`${base}-tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${s.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={`min-h-12 rounded-full px-2 font-display text-[1.02rem] sm:px-7 sm:text-[1.15rem] font-extrabold tracking-[0.04em] uppercase transition-colors sm:px-7 ${
                selected ? 'bg-pau-blue text-white' : 'bg-white text-pau-blue ring-1 ring-frost hover:bg-ice'
              }`}
            >
              {s.label}
            </button>
          )
        })}
      </div>

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)]" data-season-panels="">
        {seasons.map((s, i) => {
          const selected = i === active
          return (
            <div
              key={s.id}
              role="tabpanel"
              id={`${base}-panel-${s.id}`}
              aria-labelledby={`${base}-tab-${s.id}`}
              tabIndex={selected ? 0 : -1}
              inert={!selected}
              className={`[grid-area:1/1] grid gap-8 rounded-[2rem] bg-white p-5 ring-1 ring-frost transition-opacity duration-500 sm:p-7 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12 ${
                selected ? 'visible opacity-100' : 'invisible opacity-0'
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-ice">
                <ResponsiveImage name={s.image} alt={s.alt} fill sizes="(min-width: 1280px) 40rem, (min-width: 1024px) 50vw, calc(100vw - 4.5rem)" imgClassName="h-full w-full object-cover" />
              </div>
              <div className="flex h-full flex-col">
                <p className="kicker text-ranneke-deep">{nb(s.months)}</p>
                <h3 className="mt-2 display-m text-night">{s.title}</h3>
                <p className="mt-3 text-ink-soft">{nb(s.text)}</p>
                <ul className="mt-5 grid gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Drop className="mt-[0.4em] h-[0.85em] w-[0.65em] shrink-0 text-pau-blue" />
                      <span>{nb(p)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto flex items-center gap-2.5 pt-6 font-display text-[1.15rem] font-bold text-night">
                  <Clock size={19} className="text-pau-green" aria-hidden="true" />
                  Sauna auki {nb(s.hours)}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
