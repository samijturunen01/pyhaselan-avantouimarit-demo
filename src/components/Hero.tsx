import { useEffect } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { endIntro, hasIntro } from '../core/intro'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ORG } from '../data/content'
import { SUMMER, WINTER_HOURS } from '../data/hours'
import { Kicker, Wave } from './brand'
import { OpenStatus } from './OpenStatus'

/**
 * Home hero – full-bleed photo of the club's own avanto at sunrise (desktop: text over the calm
 * dark water with a night-blue scrim from the left; phones: photo band on top, text on a solid
 * night panel below, so the photo never has to hold the text).
 *
 * Signature moment "Avanto aukeaa": on a fresh load the photo opens through the logo's oval like an
 * ice hole, the oval ring flashes and the logo's wave draws itself along the bottom (CSS in
 * styles/index.css, ~1.4 s, plays once). The H1, lead, CTAs and navigation never wait for it.
 */
export function Hero() {
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1700)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section className="relative isolate overflow-hidden bg-night text-white on-dark" aria-labelledby="hero-title" data-hero="">
      {/* Photo layer */}
      <div className="relative h-[34svh] min-h-[13.5rem] md:h-[44svh] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[30%] lg:h-auto">
        <div className="hero-photo absolute inset-0">
          <ResponsiveImage
            name="hero-avanto"
            alt="Avannon lämmitetyt portaat johtavat tummaan veteen, takana jäätynyt Pyhäselkä ja nouseva aurinko"
            priority
            fill
            sizes="(min-width: 1024px) 70vw, 100vw"
            imgClassName="h-full w-full object-cover object-[50%_62%] lg:object-[0%_18%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-night to-transparent lg:hidden" />
        </div>
        <div className="hero-ring pointer-events-none absolute top-[62%] left-1/2 aspect-[8/5] w-[34rem] rounded-[50%] border-[0.5rem] border-white/90" aria-hidden="true" />
      </div>

      {/* Desktop scrim in hero coordinates: solid behind the text, gone before the sun (~64 %) */}
      <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-night)_0%,rgb(13_34_54/0.95)_30%,rgb(13_34_54/0.82)_44%,rgb(13_34_54/0.45)_53%,rgb(13_34_54/0)_60%)] lg:block" aria-hidden="true" />

      {/* Text layer – final position from the first paint */}
      <div className="wrap relative z-10 pt-1 pb-14 lg:flex lg:min-h-[min(calc(100svh-var(--header-offset)),56rem)] lg:items-center lg:py-10">
        <div className="max-w-[40rem]">
          <Kicker className="text-ranneke">
            {ORG.name} · vuodesta {ORG.founded}
          </Kicker>
          <h1 id="hero-title" className="display-xl mt-3 lg:mt-4">
            Avanto ja puusauna Pyhäselän rannalla
          </h1>
          <p className="lead mt-4 max-w-[34rem] text-white/92 lg:mt-5">
            Seuran oma puulämmitteinen sauna ja avanto Joensuun Reijolassa – auki joka päivä, talvella ja kesällä. Tule löylyihin vieraana 8 eurolla tai hae jäseneksi.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-7">
            <Link to="/jasenyys#hae" className="btn btn-primary" onClick={ctaClick('hero', 'hae_jaseneksi')}>
              Hae jäseneksi <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <Link to="/vieraille" className="btn btn-light" onClick={ctaClick('hero', 'vierailu')}>
              Tule saunomaan vieraana
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 lg:mt-7">
            <OpenStatus tone="dark" />
            <p className="text-white/85">
              Joka päivä <span className="num">{WINTER_HOURS.open}–{WINTER_HOURS.close}</span> · kesäisin{' '}
              <span className="num">
                {SUMMER.hours.open}–{SUMMER.hours.close}
              </span>
            </p>
          </div>
        </div>
      </div>

      <Wave className="hero-wave absolute inset-x-0 -bottom-px z-10 block h-8 w-full sm:h-12" color="var(--color-snow)" thin="var(--color-ranneke)" draw />
    </section>
  )
}
