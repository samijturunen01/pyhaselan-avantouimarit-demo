import { Link, useLocation } from 'react-router'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { useIsClient } from '../core/hooks/useIsClient'
import { PrivacyNotice } from '../core/privacy/PrivacyNotice'
import { Drop, Kicker, Logo, Wave } from '../components/brand'
import { ContactForm } from '../components/ContactForm'
import { Gallery } from '../components/Gallery'
import { MapCard } from '../components/MapCard'
import { OpenStatus } from '../components/OpenStatus'
import { HoursCard, NewsCard, PageHeader } from '../components/sections'
import { board, ORG } from '../data/content'
import { news } from '../data/news'
import { rules, rulesInForce } from '../data/rules'
import { contactForm, topics, type TopicValue } from '../forms'

/* ───────────── Säännöt ───────────── */

/** A line may break after a slash in long compounds ("toiminnantarkastajien/tilintarkastajien"); no word is split. */
const slash = (s: string) => s.replace(/\/(?=\p{L})/gu, '/​')

export function RulesPage() {
  return (
    <>
      <PageHeader
        kicker="Seura · Säännöt"
        title="Seuran säännöt"
        lead={
          <p>
            Pyhäselän Avantouimarit ry:n säännöt, voimassa {rulesInForce} alkaen. Sääntöjen muuttamisesta päättää vuosikokous vähintään kahden kolmasosan äänten
            enemmistöllä.
          </p>
        }
      />
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-12 pt-16 pb-24 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Sääntöjen pykälät" className="lg:sticky lg:top-28 lg:self-start">
          <ol className="grid gap-1 text-[0.98rem]">
            {rules.map((r) => (
              <li key={r.n}>
                <Link to={`/seura/saannot#pykala-${r.n}`} className="flex min-h-10 items-center gap-2 rounded-lg px-2 text-ink-soft hover:bg-ice hover:text-pau-blue">
                  <span className="w-6 font-display font-extrabold text-pau-blue">{r.n}.</span> {slash(r.title)}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="prose-pau max-w-[72ch]">
          {rules.map((r) => (
            <section key={r.n} id={`pykala-${r.n}`} className="scroll-mt-28" aria-labelledby={`pykala-${r.n}-heading`}>
              <h2 id={`pykala-${r.n}-heading`}>
                {r.n}. {slash(r.title)}
              </h2>
              {r.paragraphs.map((p) => (
                <p key={p}>{slash(p)}</p>
              ))}
              {r.list ? (
                <ul>
                  {r.list.map((li) => (
                    <li key={li}>{slash(li)}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <p className="mt-10 text-ink-soft">
            Palaa{' '}
            <Link to="/seura" className="link">
              Seura-sivulle
            </Link>{' '}
            tai katso{' '}
            <Link to="/jasenyys" className="link">
              jäsenyyden ehdot ja maksut
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  )
}

/* ───────────── Galleria ───────────── */

export function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Galleria"
        title="Sauna ja avanto vuoden ympäri"
        lead={
          <p>
            Auringonnousuja jäätyneellä Pyhäselällä, kesäiltoja terassilla, talkoita ja juhlia. Kuvat ovat seuran omia – rajaa vuodenajan mukaan ja avaa kuva suuremmaksi.
          </p>
        }
      />
      <section className="wrap pt-14 pb-24" aria-label="Kuvat">
        <Gallery />
        <p className="mt-10 text-ink-soft">
          Lisää kuvia ja tuoreimmat kuulumiset seuran{' '}
          <ExternalLink href={ORG.facebook} className="link">
            Facebook-sivulla
          </ExternalLink>
          .
        </p>
      </section>
    </>
  )
}

/* ───────────── Ajankohtaista ───────────── */

export function NewsPage() {
  return (
    <>
      <PageHeader
        kicker="Ajankohtaista"
        title="Tiedotteet ja kuulumiset"
        lead={
          <p>
            Poikkeavat aukioloajat, jäsenrannekkeiden jakopäivät, talkoot ja tapahtumat. Tiedotteet lähetetään jäsenille myös sähköpostilla, ja ne näkyvät saunan
            ilmoitustaululla.
          </p>
        }
      >
        <ExternalLink href={ORG.facebook} className="btn btn-light">
          Seuraa Facebookissa
        </ExternalLink>
      </PageHeader>
      <div className="wrap grid gap-10 pt-16 pb-24 lg:grid-cols-[1fr_22rem] lg:gap-12">
        <ol className="grid gap-6">
          {news.map((n) => (
            <li key={n.id} id={n.id} className="scroll-mt-28">
              <NewsCard item={n} headingLevel={2} />
            </li>
          ))}
        </ol>
        <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Aukioloajat">
          <HoursCard as="h2" />
        </aside>
      </div>
    </>
  )
}

/* ───────────── Yhteystiedot – the form first ───────────── */

const isTopic = (v: string | null): v is TopicValue => topics.some((t) => t.value === v)

export function ContactPage() {
  const { search } = useLocation()
  // Preselection (?aihe=avain#lomake) is applied after hydration so the prerendered HTML and
  // the first client render match; the form remounts once with the chosen topic.
  const isClient = useIsClient()
  const value = isClient ? new URLSearchParams(search).get('aihe') : null
  const topic = isTopic(value) ? value : undefined

  return (
    <>
      <div className="relative bg-night text-white on-dark" data-page-header="">
        <div className="wrap py-12 sm:py-14">
          <Kicker className="text-ranneke">Yhteystiedot</Kicker>
          <h1 className="display-l mt-4">Ota yhteyttä seuraan</h1>
          <p className="lead mt-4 max-w-[58ch] text-white/90">
            Kysy jäsenyydestä, rannekkeesta, saunan avaimesta tai mistä tahansa seuraan liittyvästä. Kiireellisissä saunan teknisissä asioissa soita puheenjohtajalle.
          </p>
          <OpenStatus tone="dark" className="mt-5" />
        </div>
        <Wave className="block h-7 w-full sm:h-10" color="var(--color-snow)" thin="var(--color-ranneke)" />
      </div>

      <section id="lomake" className="wrap scroll-mt-24 pt-12" aria-labelledby="lomake-heading">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div className="card p-6 sm:p-9">
            <h2 id="lomake-heading" className="display-m text-night">
              Lähetä viesti
            </h2>
            <p className="mt-2 text-ink-soft">
              Haluatko jäseneksi? Jäsenhakemus täytetään{' '}
              <Link to="/jasenyys#hae" className="link">
                Jäsenyys-sivulla
              </Link>
              .
            </p>
            <div className="mt-7">
              <ContactForm key={topic ?? 'none'} topic={topic} />
            </div>
          </div>
          <div className="grid content-start gap-5">
            <div className="rounded-[1.75rem] bg-pau-blue p-6 text-white on-dark sm:p-8">
              <h2 className="display-m">Suoraan yhteyttä</h2>
              <ul className="mt-5 grid gap-4">
                <li className="flex gap-3">
                  <Mail size={20} className="mt-1 shrink-0 text-ranneke" aria-hidden="true" />
                  <span>
                    <span className="block text-white/80">Jäsenasiat ja yleiset asiat</span>
                    <EmailLink email={ORG.email} location="contact" className="link font-semibold break-all" />
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone size={20} className="mt-1 shrink-0 text-ranneke" aria-hidden="true" />
                  <span>
                    <span className="block text-white/80">Puheenjohtaja {ORG.chair} – kiireelliset saunan asiat</span>
                    <PhoneLink phone={ORG.chairPhone} location="contact" className="link num font-semibold" />
                  </span>
                </li>
                <li className="flex gap-3">
                  <Mail size={20} className="mt-1 shrink-0 text-ranneke" aria-hidden="true" />
                  <span>
                    <span className="block text-white/80">Raha-asiat ja laskut</span>
                    <EmailLink email={ORG.financeEmail} location="contact" className="link font-semibold break-all" />
                  </span>
                </li>
              </ul>
            </div>
            <HoursCard as="h2" />
          </div>
        </div>
      </section>

      <section className="wrap pt-20" aria-labelledby="kartta-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <Kicker className="text-ranneke-deep">Sauna</Kicker>
            <h2 id="kartta-heading" className="display-l mt-4 text-night">
              {ORG.street}, {ORG.city}
            </h2>
            <p className="lead mt-4 text-ink-soft">
              Pyhäselän rannalla Reijolassa, satama-alueen välittömässä läheisyydessä – noin 10 km Joensuusta etelään.
            </p>
            <Link to="/vieraille" className="btn btn-ghost mt-7">
              Ohjeet ensikertalaiselle <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <MapCard />
        </div>
      </section>

      <section className="wrap pt-20 pb-24" aria-labelledby="tehtavat-heading">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 id="tehtavat-heading" className="display-m text-night">
              Hallituksen vastuualueet
            </h2>
            <dl className="mt-5 divide-y divide-frost border-y border-frost">
              {board.map((m) => (
                <div key={m.role} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]">
                  <dt className="font-semibold text-night">{m.role}</dt>
                  <dd className="text-ink-soft">{m.names.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="card p-6 sm:p-8">
            <h2 className="display-m text-night">Yhdistyksen tiedot</h2>
            <dl className="mt-4 grid gap-3">
              <div>
                <dt className="text-ink-soft">Virallinen nimi</dt>
                <dd className="font-semibold">{ORG.name}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Y-tunnus</dt>
                <dd className="font-semibold num">{ORG.businessId}</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Kotipaikka</dt>
                <dd className="font-semibold">Joensuu</dd>
              </div>
              <div>
                <dt className="text-ink-soft">Laskut ja maksut</dt>
                <dd>
                  <EmailLink email={ORG.financeEmail} location="contact_invoicing" className="link break-all" />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  )
}

/* ───────────── Tietosuojaseloste ───────────── */

export function PrivacyPage() {
  return (
    <>
      <PageHeader kicker="Tietosuoja" title="Tietosuojaseloste" lead={<p>Miten verkkosivujen yhteydenottolomakkeella lähetettyjä tietoja käsitellään.</p>} />
      <div className="wrap pt-14 pb-24">
        <PrivacyNotice
          forms={[contactForm]}
          fieldNames={['viestin aihe', 'nimi', 'sähköpostiosoite', 'puhelinnumero (vapaaehtoinen)', 'viesti']}
          className="prose-pau max-w-[72ch]"
          linkClassName="link"
        />
      </div>
    </>
  )
}

/* ───────────── 404 ───────────── */

export function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-night text-white on-dark">
      <div className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <Kicker className="text-ranneke">Virhe 404</Kicker>
          <h1 className="display-l mt-4 max-w-[16ch]">Tämä avanto on jäätynyt umpeen</h1>
          <p className="lead mt-5 max-w-[50ch] text-white/90">Hakemaasi sivua ei löytynyt. Ehkä etsit näitä:</p>
          <ul className="mt-6 grid gap-2">
            {[
              { to: '/', label: 'Etusivu' },
              { to: '/vieraille', label: 'Ohjeet ja vierasmaksut vieraille' },
              { to: '/jasenyys', label: 'Jäsenyys ja jäsenhakemus' },
              { to: '/ajankohtaista', label: 'Ajankohtaiset tiedotteet' },
              { to: '/yhteystiedot', label: 'Yhteystiedot' },
            ].map((l) => (
              <li key={l.to} className="flex items-center gap-3">
                <Drop className="h-4 w-3 shrink-0 text-ranneke" />
                <Link to={l.to} className="link text-[1.1rem]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-sm rounded-[50%] bg-white p-6">
          <Logo width={360} className="h-auto w-full" />
        </div>
      </div>
    </section>
  )
}
