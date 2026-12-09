import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { ArrowRight, Menu, X } from 'lucide-react'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { ctaClick, EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { Logo, Wave } from '../components/brand'
import { OpenStatus } from '../components/OpenStatus'
import { directionsUrl, ORG, waterTemperatureUrl } from '../data/content'
import { hoursList } from '../data/hours'
import { nb } from '../data/nb'

/** Scroll reveals: positions come only from IntersectionObserver entries (speed rule). */
function useReveal(pathname: string) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('#main [data-reveal]:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  const { pathname } = useLocation()
  useReveal(pathname)

  return (
    <div className="flex min-h-screen flex-col bg-snow text-ink">
      <SkipLink>Siirry sisältöön</SkipLink>
      <header ref={header} className="sticky top-0 z-40 border-b border-frost/80 bg-snow/94 backdrop-blur-md">
        <div className="wrap flex items-center justify-between gap-4 py-2">
          <HomeLink className="-my-0.5 block shrink-0 rounded-full py-0.5">
            <Logo width={104} eager className="h-auto w-[78px] sm:w-[92px] xl:w-[104px]" />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden xl:block">
            <ul className="flex items-center gap-5 2xl:gap-7">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className="nav-link" />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/jasenyys#hae" className="btn btn-primary hidden !min-h-11 !px-5 !text-[1.02rem] sm:inline-flex" onClick={ctaClick('header', 'hae_jaseneksi')}>
              Hae jäseneksi
            </Link>
            <button
              {...menu.buttonProps}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-pau-blue px-4 font-display text-[1.05rem] font-bold tracking-[0.03em] text-pau-blue uppercase xl:hidden"
            >
              {menu.open ? <X aria-hidden="true" size={19} /> : <Menu aria-hidden="true" size={19} />}
              {menu.open ? 'Sulje' : 'Valikko'}
            </button>
          </div>
        </div>
        <nav {...menu.panelProps} aria-label="Mobiilivalikko" data-nav="mobile" className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-frost bg-snow xl:hidden">
          <ul className="wrap grid gap-0.5 py-4 sm:grid-cols-2 sm:gap-x-8">
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className="nav-link w-full !min-h-12 !text-[1.55rem] font-extrabold uppercase" />
              </li>
            ))}
          </ul>
          <div className="wrap flex flex-col gap-3 pb-6 sm:flex-row">
            <Link to="/jasenyys#hae" className="btn btn-primary" onClick={ctaClick('mobile_menu', 'hae_jaseneksi')}>
              Hae jäseneksi
            </Link>
            <Link to="/vieraille" className="btn btn-ghost" onClick={ctaClick('mobile_menu', 'vierailu')}>
              Tule saunomaan vieraana
            </Link>
          </div>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <footer className="relative bg-night text-white on-dark">
        <Wave className="block h-7 w-full -scale-y-100 text-night sm:h-10" color="var(--color-snow)" thin="var(--color-snow)" />
        <div className="wrap grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Logo width={150} className="h-auto w-[140px]" alt="PAU – Pyhäselän Avantouimarit ry" />
            <p className="mt-5 max-w-xs text-white/85">
              Avantouintia ja puusaunan löylyjä Pyhäselän rannalla vuodesta {ORG.founded}. Nähdään saunalla!
            </p>
          </div>
          <div>
            <h2 className="kicker text-ranneke">Sauna</h2>
            <address className="mt-4 space-y-1 not-italic">
              <p className="font-semibold">{ORG.name}</p>
              <p>{ORG.street}</p>
              <p>
                {ORG.postalCode} {ORG.city} ({ORG.district})
              </p>
              <p className="pt-2">
                <ExternalLink href={directionsUrl} className="link">
                  Reittiohjeet
                </ExternalLink>
              </p>
              <p>
                <ExternalLink href={waterTemperatureUrl} className="link">
                  Pyhäselän veden lämpötila
                </ExternalLink>
              </p>
            </address>
          </div>
          <div>
            <h2 className="kicker text-ranneke">Aukioloajat</h2>
            <ul className="mt-4 space-y-2">
              {hoursList.map((h) => (
                <li key={h.label}>
                  <span className="block text-white/80">{nb(h.label)}</span>
                  <span className="font-semibold">
                    {h.days} <span className="num">klo {h.time}</span>
                  </span>
                </li>
              ))}
            </ul>
            <OpenStatus tone="dark" className="mt-3 !text-[1rem]" />
          </div>
          <div>
            <h2 className="kicker text-ranneke">Yhteystiedot</h2>
            <ul className="mt-4 space-y-2">
              <li>
                <EmailLink email={ORG.email} location="footer" className="link break-all" />
              </li>
              <li>
                Puheenjohtaja <PhoneLink phone={ORG.chairPhone} location="footer" className="link num" />
              </li>
              <li>
                <ExternalLink href={ORG.facebook} className="link">
                  Seuraa Facebookissa
                </ExternalLink>
              </li>
              <li className="pt-2">
                <Link to="/jasenyys#hae" className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-ranneke" onClick={ctaClick('footer', 'hae_jaseneksi')}>
                  Hae jäseneksi <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="wrap flex flex-col gap-3 py-6 text-[0.95rem] text-white/80 md:flex-row md:flex-wrap md:items-center md:justify-between">
            <p>
              © 2026 {ORG.name} · <span className="whitespace-nowrap">Y-tunnus {ORG.businessId}</span>
            </p>
            <PrivacyLink className="link" />
            <p>
              <DemoNotice className="text-white/85">– Hades Designin uudistusehdotus, ei seuran virallinen verkkosivusto.</DemoNotice>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
