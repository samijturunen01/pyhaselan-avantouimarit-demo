import { MapPin, Navigation } from 'lucide-react'
import { track } from '../core/analytics'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { ExternalLink } from '../core/media/links'
import { directionsUrl, mapsEmbedUrl, mapsLinkUrl, ORG } from '../data/content'
import { Drop } from './brand'

/** Privacy-conscious Google Maps embed: nothing loads from Google before the visitor asks. */
export function MapCard({ className = '' }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-frost ${className}`}>
      <ClickToLoadEmbed
        title={`Kartta: ${ORG.name}, ${ORG.street}, ${ORG.postalCode} ${ORG.city}`}
        src={mapsEmbedUrl}
        buttonLabel="Näytä kartta"
        className="relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 bg-ice p-6 text-center sm:aspect-[16/10]"
        frameClassName="absolute inset-0 h-full w-full border-0"
        buttonClassName="btn btn-blue relative"
      >
        <svg viewBox="0 0 400 250" className="pointer-events-none absolute inset-0 h-full w-full text-frost" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <ellipse cx="200" cy="125" rx="170" ry="96" fill="none" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="200" cy="125" rx="118" ry="66" fill="none" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="200" cy="125" rx="66" ry="37" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span className="relative grid size-16 place-items-center rounded-full bg-pau-blue text-white" aria-hidden="true">
          <MapPin size={28} />
        </span>
        <p className="relative max-w-sm text-ink-soft">
          {ORG.street}, {ORG.postalCode} {ORG.city} – Reijolan venesataman läheisyydessä. Kartta ladataan Google Mapsista vasta, kun avaat sen.
        </p>
      </ClickToLoadEmbed>
      <div className="flex flex-wrap items-center gap-3 border-t border-frost p-4 sm:p-5">
        <ExternalLink href={directionsUrl} className="btn btn-primary !min-h-11" onClick={() => track('directions_click')}>
          <Navigation size={18} aria-hidden="true" /> Katso reittiohjeet
        </ExternalLink>
        <ExternalLink href={mapsLinkUrl} className="btn btn-ghost !min-h-11">
          <Drop className="h-4 w-3" /> Avaa Google Mapsissa
        </ExternalLink>
      </div>
    </div>
  )
}
