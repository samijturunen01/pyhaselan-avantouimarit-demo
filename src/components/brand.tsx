import type { CSSProperties, ReactNode } from 'react'
import { asset } from '../core/runtime'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'

/** The authentic PAU logo (traced from the association's own logo file, public/brand/pau-logo.svg). */
export function Logo({ width = 120, className = '', eager = false, alt = 'Pyhäselän Avantouimarit ry' }: { width?: number; className?: string; eager?: boolean; alt?: string }) {
  return (
    <img
      src={asset('brand/pau-logo.svg')}
      width={width}
      height={Math.round((width * 2280) / 3656)}
      alt={alt}
      className={className}
      decoding="async"
      loading={eager ? 'eager' : 'lazy'}
    />
  )
}

/**
 * The logo's wave: the thin upper wave line and the wide band under it, rising towards the
 * splash on the right. Used as the recurring motif (dividers, hero signature, list accents).
 */
export function Wave({ className = '', color = 'currentColor', thin = 'currentColor', draw = false }: { className?: string; color?: string; thin?: string; draw?: boolean }) {
  return (
    <svg viewBox="0 0 600 60" preserveAspectRatio="none" className={className} aria-hidden="true" focusable="false">
      <path
        d="M2 40 C 70 18, 130 10, 210 22 S 360 54, 450 44 C 505 38, 540 26, 566 12"
        fill="none"
        stroke={thin}
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={draw ? 1 : undefined}
      />
      <path
        d="M2 56 C 80 34, 140 26, 220 38 S 370 62, 470 54 C 525 50, 560 40, 590 24"
        fill="none"
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
        pathLength={draw ? 1 : undefined}
      />
    </svg>
  )
}

/** One of the logo's two splash drops – the bullet and icon of the site. */
export function Drop({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 10 13" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M5 0c2.9 3.6 5 6 5 8.1A5 5 0 0 1 0 8.1C0 6 2.1 3.6 5 0z" fill="currentColor" />
    </svg>
  )
}

/**
 * A photo framed by the logo's oval (the avanto opening). The ring is drawn inside the frame so
 * it is never cut by a section edge.
 */
export function OvalPhoto({
  image,
  alt,
  sizes,
  className = '',
  ring = true,
  ratio = '8 / 5',
  imgClassName = 'h-full w-full object-cover',
}: {
  image: ImageName
  alt: string
  sizes: string
  className?: string
  ring?: boolean
  ratio?: string
  imgClassName?: string
}) {
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: ratio }}>
      <div className="oval absolute inset-0 bg-ice">
        <ResponsiveImage name={image} alt={alt} sizes={sizes} fill imgClassName={imgClassName} />
      </div>
      {ring ? <div className="oval-ring pointer-events-none absolute inset-0" aria-hidden="true" /> : null}
    </div>
  )
}

/** Section kicker with the drop – "• JÄSENYYS". */
export function Kicker({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`kicker flex items-center gap-2 ${className}`}>
      <Drop className="h-[0.8em] w-[0.62em] shrink-0 text-pau-green" />
      {children}
    </p>
  )
}
