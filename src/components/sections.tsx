import { useId, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Clock, Star } from 'lucide-react'
import { ctaClick, ExternalLink } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { googleRating, googleReviewsUrl, type Review } from '../data/content'
import type { Faq } from '../data/faq'
import { hoursList } from '../data/hours'
import { formatDate, type NewsItem } from '../data/news'
import { nb } from '../data/nb'
import { Drop, Kicker, Wave } from './brand'
import { OpenStatus } from './OpenStatus'

/* ───────────── Sub-page header: kicker, H1, lead, optional photo in the logo's oval ───────────── */

export function PageHeader({
  kicker,
  title,
  lead,
  image,
  alt = '',
  children,
}: {
  kicker: string
  title: ReactNode
  lead: ReactNode
  image?: ImageName
  alt?: string
  children?: ReactNode
}) {
  return (
    <div className="relative overflow-hidden bg-night text-white on-dark" data-page-header="">
      <div className="wrap relative grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:py-20">
        <div className="relative z-10">
          <Kicker className="text-ranneke">{kicker}</Kicker>
          <h1 className="display-l mt-4 max-w-[16ch]">{title}</h1>
          <div className="lead mt-5 max-w-[56ch] text-white/88">{lead}</div>
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
        {image ? (
          <div className="relative mx-auto hidden w-full max-w-md lg:block" aria-hidden={alt ? undefined : true}>
            <div className="relative aspect-[8/5]">
              <div className="oval absolute inset-0">
                <ResponsiveImage name={image} alt={alt} sizes="28rem" fill imgClassName="h-full w-full object-cover" />
              </div>
              <div className="oval-ring pointer-events-none absolute inset-0 border-ranneke/90" />
            </div>
          </div>
        ) : null}
      </div>
      <Wave className="block h-7 w-full text-snow sm:h-10" color="var(--color-snow)" thin="var(--color-ranneke)" />
    </div>
  )
}

/* ───────────── Opening hours (same data as the live status) ───────────── */

export function HoursCard({ className = '', heading = 'Aukioloajat', as: H = 'h2' }: { className?: string; heading?: string; as?: 'h2' | 'h3' }) {
  const id = useId()
  return (
    <section className={`card p-6 sm:p-8 ${className}`} aria-labelledby={id}>
      <div className="flex items-center gap-3 text-pau-blue">
        <Clock size={22} aria-hidden="true" />
        <H id={id} className="display-m text-night">
          {heading}
        </H>
      </div>
      <OpenStatus className="mt-4" />
      <dl className="mt-5 divide-y divide-frost border-y border-frost">
        {hoursList.map((h) => (
          <div key={h.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
            <dt className="font-medium">{nb(h.label)}</dt>
            <dd className="font-display text-[1.25rem] font-bold text-night">
              {h.days} <span className="num">klo {h.time}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-[0.98rem] text-ink-soft">
        Ovi on auki aukioloaikoina, kun paikalla on jäseniä. Juhlapyhien aukioloajat voivat poiketa – niistä kerrotaan{' '}
        <Link to="/ajankohtaista" className="link">
          Ajankohtaista-sivulla
        </Link>{' '}
        ja seuran Facebook-sivulla.
      </p>
    </section>
  )
}

/* ───────────── FAQ: native disclosure, keyboard accessible ───────────── */

export function FaqList({ items, className = '' }: { items: Faq[]; className?: string }) {
  return (
    <div className={`divide-y divide-frost border-y border-frost ${className}`}>
      {items.map((f) => (
        <details key={f.question} className="group">
          <summary className="flex min-h-14 list-none items-center justify-between gap-6 py-4 font-display text-[1.25rem] font-bold text-night [&::-webkit-details-marker]:hidden">
            {f.question}
            <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-pau-blue text-pau-blue transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
              <svg viewBox="0 0 12 12" className="size-3">
                <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" />
              </svg>
            </span>
          </summary>
          <p className="max-w-[68ch] pb-5 text-ink-soft">{nb(f.answer)}</p>
        </details>
      ))}
    </div>
  )
}

/* ───────────── Google reviews – verbatim, with the true overall rating and source ───────────── */

function Stars({ n, label }: { n: number; label: string }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-[#c98a12]" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} aria-hidden="true" fill={i < n ? 'currentColor' : 'none'} strokeWidth={1.8} />
      ))}
    </span>
  )
}

export function Reviews({ items, className = '', tone = 'light' }: { items: Review[]; className?: string; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className={className}>
      <div className={`flex flex-wrap items-end justify-between gap-6 border-b pb-6 ${dark ? 'border-white/20' : 'border-frost'}`}>
        <div>
          <p className={`font-display text-[3.4rem] leading-none font-extrabold ${dark ? 'text-white' : 'text-night'}`}>
            {googleRating.rating}
            <span className={`ml-2 text-[1.4rem] font-bold ${dark ? 'text-white/80' : 'text-ink-soft'}`}>/ 5</span>
          </p>
          <p className={`mt-2 ${dark ? 'text-white/85' : 'text-ink-soft'}`}>
            Googlen kokonaisarvio, {googleRating.count} arvostelua (tarkistettu {googleRating.checked})
          </p>
        </div>
        <ExternalLink href={googleReviewsUrl} className={dark ? 'btn btn-light' : 'btn btn-ghost'} onClick={ctaClick('reviews', 'google_arvostelut')}>
          Kaikki arvostelut Googlessa <ArrowRight size={18} aria-hidden="true" />
        </ExternalLink>
      </div>
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((r) => (
          <li key={r.name} className={`flex flex-col rounded-[1.75rem] p-6 sm:p-7 ${dark ? 'bg-white/8 ring-1 ring-white/15' : 'bg-white ring-1 ring-frost'}`}>
            <Stars n={r.stars} label={`${r.stars} tähteä viidestä`} />
            <blockquote className={`mt-4 flex-1 text-[1.08rem] leading-relaxed ${dark ? 'text-white' : 'text-ink'}`}>
              <p>”{r.text}”</p>
            </blockquote>
            <p className={`mt-5 text-[0.95rem] ${dark ? 'text-white/80' : 'text-ink-soft'}`}>
              <span className={`font-semibold ${dark ? 'text-white' : 'text-night'}`}>{r.name}</span> · Google-arvostelu, {r.date}
            </p>
          </li>
        ))}
      </ul>
      <p className={`mt-6 text-[0.95rem] ${dark ? 'text-white/80' : 'text-ink-soft'}`}>
        Arvostelut on poimittu sellaisinaan seuran Google-profiilista. Näytämme valikoiman myönteisiä arvioita; kaikki arvostelut ja kokonaisarvion näet Googlessa.
      </p>
    </div>
  )
}

/* ───────────── News card ───────────── */

export function NewsCard({ item, headingLevel = 3 }: { item: NewsItem; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className="flex h-full flex-col rounded-[1.75rem] bg-white p-6 ring-1 ring-frost sm:p-7" aria-labelledby={`news-${item.id}`}>
      <p className="flex flex-wrap items-center gap-3 text-[0.95rem]">
        <time dateTime={item.date} className="font-semibold text-pau-blue">
          {formatDate(item.date)}
        </time>
        <span className="rounded-full bg-ice px-3 py-0.5 font-medium text-ranneke-deep">{item.tag}</span>
      </p>
      <H id={`news-${item.id}`} className="mt-3 font-display text-[1.45rem] leading-tight font-extrabold text-night">
        {item.title}
      </H>
      <div className="mt-3 space-y-3 text-ink-soft">
        {item.body.map((block, i) =>
          typeof block === 'string' ? (
            <p key={i}>{nb(block)}</p>
          ) : (
            <ul key={i} className="grid gap-1.5">
              {block.list.map((li) => (
                <li key={li} className="flex gap-2.5">
                  <Drop className="mt-[0.45em] h-[0.75em] w-[0.58em] shrink-0 text-pau-blue" />
                  <span>{nb(li)}</span>
                </li>
              ))}
            </ul>
          ),
        )}
      </div>
    </article>
  )
}

/* ───────────── Closing call to action ───────────── */

export function ClosingCta({
  title,
  text,
  location,
  secondary = { to: '/vieraille', label: 'Tule saunomaan vieraana' },
}: {
  title: ReactNode
  text: ReactNode
  location: string
  secondary?: { to: string; label: string }
}) {
  return (
    <section className="relative mt-24 overflow-hidden bg-pau-blue text-white on-dark" aria-labelledby={`cta-${location}`}>
      <Wave className="block h-8 w-full -scale-y-100 sm:h-11" color="var(--color-snow)" thin="var(--color-snow)" />
      <div className="wrap relative grid gap-8 py-14 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <h2 id={`cta-${location}`} className="display-l max-w-[18ch]">
            {title}
          </h2>
          <p className="lead mt-5 max-w-[52ch] text-white/90">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
          <Link to="/jasenyys#hae" className="btn btn-primary" onClick={ctaClick(location, 'hae_jaseneksi')}>
            Hae jäseneksi <ArrowRight size={19} aria-hidden="true" />
          </Link>
          <Link to={secondary.to} className="btn btn-light" onClick={ctaClick(location, 'toissijainen')}>
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  )
}
