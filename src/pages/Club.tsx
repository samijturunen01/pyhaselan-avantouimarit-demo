import { Link } from 'react-router'
import { ArrowRight, Play } from 'lucide-react'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { Drop, Kicker, OvalPhoto } from '../components/brand'
import { ClosingCta, PageHeader } from '../components/sections'
import { board, history, nhkDocumentaryUrl, ORG } from '../data/content'
import { nb } from '../data/nb'

const figures = [
  { value: '1998', label: 'perustettu Reijolassa' },
  { value: '2001', label: 'nykyinen sauna valmistui talkoilla' },
  { value: `~${ORG.members}`, label: 'jäsentä' },
  { value: ORG.dailyWinter, label: 'avantouimaria päivässä talvisesongin aikaan' },
] as const

const yearRound = [
  { when: 'Maaliskuu', what: 'Pyhäselän jäähiihto – seura pitää latukahviota Hopeasaaressa' },
  { when: 'Kesäkuu', what: 'Puutalkoot: talven polttopuut varastoon · juhannuksena sauna auki yöhön' },
  { when: 'Elo–syyskuu', what: 'Saunan vuosihuolto talkoovoimin' },
  { when: 'Syys–lokakuu', what: 'Vuosikokous: hallitus, toimintasuunnitelma ja jäsenmaksut' },
  { when: 'Marraskuu', what: 'Uusi uintikausi alkaa · pikkujoulut · jäsenrannekkeiden jako' },
  { when: 'Joulu', what: 'Juhlapyhinä perinteisesti pidennetyt aukioloajat' },
] as const

export function ClubPage() {
  return (
    <>
      <PageHeader
        kicker="Seura"
        title="Talkoohengellä vuodesta 1998"
        lead={
          <p>
            Avantouinnin terveyttä edistävistä vaikutuksista ei liene epäilystä, mutta lajia voi harrastaa monella tavalla. Pyhäselän Avantouimarit eli PAU toteuttaa lajin
            rennompaa ja stressittömämpää linjaa – pääasiana jäsenten virkistys ja hyvinvointi.
          </p>
        }
        image="sauna-kyltti"
        alt="Saunan seinässä soikea PAU-kyltti vuodelta 2001 kesäillan valossa"
      />

      {/* Figures */}
      <section className="wrap pt-16" aria-label="Seura lukuina">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-y border-frost py-10 lg:grid-cols-4">
          {figures.map((f) => (
            <div key={f.label}>
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-display text-[clamp(2.6rem,5vw,4rem)] leading-none font-extrabold text-pau-blue">{f.value}</span>
                <span className="mt-2 block max-w-[18ch] text-ink-soft">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* History timeline */}
      <section className="wrap pt-20" aria-labelledby="historia-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Kicker className="text-ranneke-deep">Historia</Kicker>
            <h2 id="historia-heading" className="display-l mt-4 text-night">
              Toimistoparakista hirsisaunaksi
            </h2>
            <OvalPhoto
              image="sauna-jarvelta"
              alt="PAU:n sauna ja uimaportaat järven toiselta puolelta nähtynä marraskuussa"
              sizes="(min-width: 1024px) 26rem, calc(100vw - 2.5rem)"
              className="mt-8 w-full max-w-md"
            />
          </div>
          <ol className="relative grid gap-10 border-l-[0.3rem] border-ranneke/60 pl-8 sm:pl-10">
            {history.map((h) => (
              <li key={h.title} className="relative" data-reveal="">
                <span className="absolute top-1.5 -left-[2.95rem] grid h-7 w-10 place-items-center rounded-[50%] border-[0.28rem] border-pau-blue bg-snow sm:-left-[3.45rem]" aria-hidden="true" />
                <p className="font-display text-[1.25rem] font-extrabold text-pau-blue">{h.year}</p>
                <h3 className="mt-1 font-display text-[1.7rem] leading-tight font-extrabold text-night">{h.title}</h3>
                <p className="mt-2 max-w-[62ch] text-ink-soft">{nb(h.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Year round */}
      <section className="mt-24 bg-night py-20 text-white on-dark" aria-labelledby="toiminta-heading">
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Kicker className="text-ranneke">Toiminta</Kicker>
            <h2 id="toiminta-heading" className="display-l mt-4">
              Seuran vuosi
            </h2>
            <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
              {yearRound.map((y) => (
                <li key={y.when} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <span className="font-display text-[1.2rem] font-extrabold text-ranneke uppercase">{nb(y.when)}</span>
                  <span className="text-white/90">{nb(y.what)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-white/85">
              Talkoisiin ja tapahtumiin kutsutaan jäsenkirjeissä, saunan ilmoitustaululla ja{' '}
              <Link to="/ajankohtaista" className="link">
                Ajankohtaista-sivulla
              </Link>
              .
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[1.5rem]">
              <ResponsiveImage name="jaahiihto-hopeasaari" alt="Ihmisiä laavun ja nuotion ympärillä Hopeasaaren latukahviossa maaliskuussa 2026" fill sizes="(min-width: 1024px) 34rem, calc(100vw - 2.5rem)" imgClassName="h-full w-full object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
              <ResponsiveImage name="puuvarasto" alt="Puuvarasto täynnä siististi pinottuja polttopuita talkoiden jälkeen" fill sizes="(min-width: 1024px) 17rem, calc(50vw - 2rem)" imgClassName="h-full w-full object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
              <ResponsiveImage name="pikkujoulut-terassi" alt="Jäseniä saunan terassilla marraskuun pikkujouluissa 2025" fill sizes="(min-width: 1024px) 17rem, calc(50vw - 2rem)" imgClassName="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* NHK + rules */}
      <section className="wrap pt-24" aria-label="Dokumentti ja säännöt">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="card flex flex-col p-7 sm:p-9">
            <p className="kicker text-ranneke-deep">Japanin televisiossa</p>
            <h2 className="display-m mt-3 text-night">NHK:n dokumentti seuran toiminnasta</h2>
            <p className="mt-3 text-ink-soft">Japanilainen NHK esitti noin 20 minuutin dokumentin PAU:n avantouinnista. Dokumentti on katsottavissa Vimeossa.</p>
            <ExternalLink href={nhkDocumentaryUrl} className="btn btn-blue mt-auto self-start">
              <Play size={18} aria-hidden="true" /> Katso dokumentti
            </ExternalLink>
          </article>
          <article className="card flex flex-col p-7 sm:p-9">
            <p className="kicker text-ranneke-deep">Yhdistys</p>
            <h2 className="display-m mt-3 text-night">Säännöt ja vuosikokous</h2>
            <p className="mt-3 text-ink-soft">
              Seuran asioista päättää vuosikokous syys–lokakuussa. Säännöt kertovat seuran tarkoituksen, jäsenten oikeudet ja velvollisuudet sekä välivuoden ehdot.
            </p>
            <Link to="/seura/saannot" className="btn btn-ghost mt-auto self-start">
              Lue säännöt <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>

      {/* Board */}
      <section className="wrap pt-24" aria-labelledby="hallitus-heading">
        <Kicker className="text-ranneke-deep">Hallitus 2026–2027</Kicker>
        <h2 id="hallitus-heading" className="display-l mt-4 text-night">
          Ketkä seuraa pyörittävät
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {board.map((m) => (
            <li key={m.role} className="card p-6">
              <p className="kicker text-ranneke-deep">{m.role}</p>
              <p className="mt-2 font-display text-[1.5rem] leading-tight font-extrabold text-night">{m.names.join(', ')}</p>
              {'contact' in m && m.contact ? (
                <p className="mt-2">
                  {'phone' in m.contact ? <PhoneLink phone={m.contact.phone} location="board" className="link num" /> : null}
                  {'email' in m.contact ? <EmailLink email={m.contact.email} location="board" className="link break-all" /> : null}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="mt-6 flex gap-3 text-ink-soft">
          <Drop className="mt-1 h-4 w-3 shrink-0 text-pau-blue" />
          <span>
            Yleiset yhteydenotot:{' '}
            <Link to="/yhteystiedot" className="link">
              yhteydenottolomake
            </Link>{' '}
            tai <EmailLink email={ORG.email} location="board" className="link" />.
          </span>
        </p>
      </section>

      <ClosingCta
        location="club_closing"
        title="Tule mukaan porukkaan"
        text="Seura on sen jäsenten näköinen: lämmitetään yhdessä, kannetaan puut yhdessä ja saunotaan yhdessä. Hae jäseneksi tai tule ensin tutustumaan vieraana."
      />
    </>
  )
}
