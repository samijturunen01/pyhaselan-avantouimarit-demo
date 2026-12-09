import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { ctaClick, EmailLink, ExternalLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { Drop, Kicker } from '../components/brand'
import { FaqList, PageHeader } from '../components/sections'
import { applications, ORG, prices } from '../data/content'
import { membershipFaq } from '../data/faq'
import { nb } from '../data/nb'

const process = [
  { title: 'Täytä jäsenhakemus', text: 'Valitse jäsenlaji ja täytä hakemus seuran jäsenrekisterin lomakkeella. Tutustu ensin sääntöihin, saunaetikettiin ja turvallisuusohjeisiin.' },
  { title: 'Hakemus menee jonoon', text: 'Jäsenmäärä on rajattu, joten hakemukset käsitellään saapumisjärjestyksessä sitä mukaa, kun jäsenpaikkoja vapautuu. Jonotusaikana voit saunoa vierasmaksulla.' },
  { title: 'Saat laskun ja ohjeet', text: 'Kun paikka vapautuu, lähetämme jäsenmaksulaskun ja ohjeet sähköpostitse. Ensimmäisenä vuonna mukana on liittymismaksu.' },
  { title: 'Hae jäsenranneke', text: 'Maksettuasi saat jäsenrannekkeen saunalla jakopäivinä. Ranneke on jäsenyyden merkki, ja sitä pidetään saunalla näkyvillä.' },
] as const

export function MembershipPage() {
  return (
    <>
      <PageHeader
        kicker="Jäsenyys"
        title="Liity Pyhäselän avantouimareihin"
        lead={
          <p>
            Jäsenenä saunot ja uit koko uintikauden ilman vierasmaksuja, voit lunastaa saunan avaimen ja olet mukana seuran talkoissa, tapahtumissa ja päätöksissä. Kausi
            alkaa marraskuussa ja jatkuu lokakuun loppuun.
          </p>
        }
        image="jasenrannekkeet"
        alt="Pussillinen turkoosinvärisiä Pyhäselän avantouimareiden jäsenrannekkeita"
      >
        <Link to="/jasenyys#hae" className="btn btn-primary">
          Valitse jäsenlaji ja hae
        </Link>
      </PageHeader>

      {/* Queue – honest and up front */}
      <section className="wrap pt-16" aria-labelledby="jono-heading">
        <div className="grid gap-6 rounded-[2rem] border-2 border-ranneke bg-white p-7 sm:p-9 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10">
          <p className="font-display text-[4.2rem] leading-none font-extrabold text-pau-blue" aria-hidden="true">
            ~{ORG.members}
          </p>
          <div>
            <h2 id="jono-heading" className="font-display text-[1.7rem] leading-tight font-extrabold text-night">
              Jäsenmäärä on rajattu – hakemukset menevät jonoon
            </h2>
            <p className="mt-3 max-w-[70ch] text-ink-soft">
              Avantouinnin suosio on kasvanut, ja yleisen turvallisuuden vuoksi seura on rajannut jäsenmäärän noin {ORG.members} jäseneen. Uudet hakemukset päätyvät jonoon,
              ja jonoa puretaan hakemusten saapumisjärjestyksessä sitä mukaa, kun jäsenpaikkoja vapautuu. Hakemuksen voi siis jättää jo nyt.
            </p>
          </div>
        </div>
      </section>

      {/* Apply */}
      <section id="hae" className="wrap scroll-mt-24 pt-20" aria-labelledby="hae-heading">
        <Kicker className="text-ranneke-deep">Jäsenhakemus</Kicker>
        <h2 id="hae-heading" className="display-l mt-4 text-night">
          Valitse jäsenlaji
        </h2>
        <p className="mt-4 max-w-[62ch] text-ink-soft">
          Hakemus täytetään seuran jäsenrekisterin (Flomembers) lomakkeella, joka avautuu uuteen välilehteen. Alle 7-vuotiaat eivät tarvitse jäsenyyttä – he pääsevät
          saunaan huoltajansa seurassa maksutta.
        </p>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {applications.map((a, i) => (
            <li key={a.id}>
              <ExternalLink
                href={a.href}
                onClick={ctaClick('membership_apply', `hakemus_${a.id}`)}
                className={`group flex h-full flex-col rounded-[2rem] p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${
                  i === 0 ? 'bg-pau-blue text-white' : 'bg-white text-night ring-1 ring-frost hover:ring-pau-blue'
                }`}
              >
                <span className={`font-display text-[2.1rem] leading-none font-extrabold uppercase ${i === 0 ? 'text-white' : 'text-night'}`}>{a.label}</span>
                <span className={`mt-3 ${i === 0 ? 'text-white/88' : 'text-ink-soft'}`}>{nb(a.note)}</span>
                <span className={`mt-auto inline-flex items-center gap-2 pt-8 font-display text-[1.15rem] font-extrabold tracking-[0.04em] uppercase ${i === 0 ? 'text-white' : 'text-green-ink'}`}>
                  Täytä hakemus <ArrowUpRight size={20} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-ink-soft">
          Ennen hakemista kannattaa lukea{' '}
          <Link to="/seura/saannot" className="link">
            seuran säännöt
          </Link>
          ,{' '}
          <Link to="/turvallisuus#saunaetiketti" className="link">
            saunaetiketti
          </Link>{' '}
          ja{' '}
          <Link to="/turvallisuus" className="link">
            turvallisuusohjeet
          </Link>
          .
        </p>
      </section>

      {/* Process */}
      <section className="wrap pt-24" aria-labelledby="prosessi-heading">
        <Kicker className="text-ranneke-deep">Hakemuksesta saunalle</Kicker>
        <h2 id="prosessi-heading" className="display-l mt-4 text-night">
          Näin jäsenyys etenee
        </h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {process.map((s, i) => (
            <li key={s.title} className="relative border-t-[0.35rem] border-pau-blue pt-6" data-reveal="">
              <span className="font-display text-[3rem] leading-none font-extrabold text-ranneke" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="mt-2 font-display text-[1.5rem] leading-tight font-extrabold text-night">{s.title}</h3>
              <p className="mt-2 text-ink-soft">{nb(s.text)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Fees */}
      <section id="jasenmaksut" className="wrap pt-24" aria-labelledby="maksut-heading">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <div>
            <Kicker className="text-ranneke-deep">Hinnasto</Kicker>
            <h2 id="maksut-heading" className="display-l mt-4 text-night">
              Jäsenmaksut kaudelle 2026–2027
            </h2>
            <p className="mt-5 text-ink-soft">
              Jäsen- ja liittymismaksujen suuruudesta päättää vuosikokous. Vuosikokous 26.10.2026 piti maksut ennallaan. {prices.season}
            </p>
            <p className="mt-4 text-ink-soft">{prices.seasonPayment}</p>
          </div>
          <div className="grid gap-6">
            <div className="card p-5 sm:p-8">
              <ul className="divide-y divide-frost border-y border-frost sm:hidden">
                {prices.membership.map((m) => (
                  <li key={m.label} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="font-semibold text-night">{nb(m.label)}</span>
                    <span className="text-right text-ink-soft">
                      <strong className="font-display text-[1.35rem] text-night">{nb(m.fee)}</strong> / kausi
                      <span className="block text-[0.92rem]">liittymismaksu {m.joining === '–' ? 'ei peritä' : nb(m.joining)}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <table className="hidden w-full text-left sm:table">
                <caption className="sr-only">Vuotuiset jäsenmaksut ja liittymismaksut</caption>
                <thead>
                  <tr className="border-b-2 border-pau-blue align-bottom font-display text-[0.95rem] leading-tight tracking-[0.04em] text-ink-soft uppercase sm:text-[1.1rem]">
                    <th scope="col" className="py-3 pr-4 font-bold">
                      Jäsenlaji
                    </th>
                    <th scope="col" className="py-3 pr-4 font-bold">
                      Jäsenmaksu / kausi
                    </th>
                    <th scope="col" className="py-3 font-bold">
                      Liittymismaksu
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {prices.membership.map((m) => (
                    <tr key={m.label} className="border-b border-frost">
                      <th scope="row" className="py-4 pr-4 font-semibold">
                        {nb(m.label)}
                      </th>
                      <td className="py-4 pr-4 font-display text-[1.35rem] font-extrabold text-night sm:text-[1.6rem]">{nb(m.fee)}</td>
                      <td className="py-4 font-display text-[1.35rem] font-extrabold text-night sm:text-[1.6rem]">{nb(m.joining)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card p-6 sm:p-8">
              <h3 className="font-display text-[1.4rem] font-extrabold text-night">Kesken kauden liittyvän ensimmäinen jäsenmaksu</h3>
              <p className="mt-1 text-[0.98rem] text-ink-soft">Liittymismaksu tulee lisäksi aikuisille ja opiskelijoille.</p>
              <ul className="mt-4 divide-y divide-frost border-y border-frost sm:hidden">
                {prices.joiningPeriods.map((p) => (
                  <li key={p.period} className="py-3">
                    <p className="font-semibold text-night">Liityttäessä {p.period}</p>
                    <p className="mt-1 text-ink-soft">
                      Aikuinen <strong className="text-night">{nb(p.adult)}</strong> · Opiskelija <strong className="text-night">{nb(p.student)}</strong> · Lapsi{' '}
                      <strong className="text-night">{nb(p.child)}</strong>
                    </p>
                  </li>
                ))}
              </ul>
              <table className="mt-4 hidden w-full text-left sm:table">
                <caption className="sr-only">Ensimmäisen kauden jäsenmaksu liittymiskuukauden mukaan</caption>
                <thead>
                  <tr className="border-b-2 border-pau-blue font-display text-[1.05rem] tracking-[0.04em] text-ink-soft uppercase">
                    <th scope="col" className="py-3 pr-3 font-bold">
                      Liittyessä
                    </th>
                    <th scope="col" className="py-3 pr-3 font-bold">
                      Aikuinen
                    </th>
                    <th scope="col" className="py-3 pr-3 font-bold">
                      Opiskelija
                    </th>
                    <th scope="col" className="py-3 font-bold">
                      Lapsi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {prices.joiningPeriods.map((p) => (
                    <tr key={p.period} className="border-b border-frost">
                      <th scope="row" className="py-3 pr-3 font-semibold">
                        {nb(p.period)}
                      </th>
                      <td className="py-3 pr-3 font-semibold text-night">{p.adult}</td>
                      <td className="py-3 pr-3 font-semibold text-night">{p.student}</td>
                      <td className="py-3 font-semibold text-night">{p.child}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Wristband & key */}
      <section className="wrap pt-24" aria-labelledby="ranneke-heading">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="relative min-h-72 overflow-hidden rounded-[2rem] bg-ice lg:row-span-2">
            <ResponsiveImage name="jasenrannekkeet" alt="Turkoosinvärisiä jäsenrannekkeita, joissa teksti Pyhäselän avantouimarit" fill sizes="(min-width: 1024px) 26rem, calc(100vw - 2.5rem)" imgClassName="h-full w-full object-cover" />
          </div>
          <article className="card p-7 sm:p-8 lg:col-span-2">
            <h2 id="ranneke-heading" className="display-m text-night">
              Jäsenranneke – jäsenyyden merkki
            </h2>
            <p className="mt-3 text-ink-soft">
              Jokainen jäsen saa kaudeksi oman rannekkeen. Pidä se saunalla näkyvillä – kädessä, jalassa tai uimapukuun kiinnitettynä. Uuden kauden rannekkeet jaetaan
              jäsenmaksun maksaneille saunalla ilmoitettuina jakopäivinä; jakopäivistä kerrotaan{' '}
              <Link to="/ajankohtaista" className="link">
                Ajankohtaista-sivulla
              </Link>
              .
            </p>
          </article>
          <article className="card p-7 sm:p-8">
            <h2 className="display-m text-night">Saunan avain</h2>
            <p className="mt-3 text-ink-soft">
              Avaimen saa {prices.keyDeposit} panttia vastaan. Lähetä sähköpostia osoitteeseen <EmailLink email={ORG.email} location="membership_key" className="link" />,
              maksa laskun ja sovi avaimen luovutuksesta hallituksen jäsenen kanssa.
            </p>
          </article>
          <article className="card p-7 sm:p-8">
            <h2 className="display-m text-night">Välivuosi ja muutokset</h2>
            <p className="mt-3 text-ink-soft">
              Välivuotta anotaan kirjallisesti hallitukselta vuosikokoukseen mennessä, ja sen voi pitää enintään kerran. Ilmoitathan muutoksista – kuten siirtymisestä
              opiskelijajäseneksi tai jäsenyyden päättämisestä – ennen kauden loppua.
            </p>
          </article>
        </div>
      </section>

      {/* FAQ */}
      <section className="wrap pt-24" aria-labelledby="jasen-ukk-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.8fr]">
          <div>
            <Kicker className="text-ranneke-deep">Usein kysyttyä</Kicker>
            <h2 id="jasen-ukk-heading" className="display-l mt-4 text-night">
              Jäsenyydestä kysyttyä
            </h2>
            <p className="mt-5 text-ink-soft">
              Eikö vastausta löytynyt?{' '}
              <Link to="/yhteystiedot?aihe=jasenasiat#lomake" className="link">
                Kysy jäsenasioista
              </Link>{' '}
              tai lähetä sähköpostia osoitteeseen <EmailLink email={ORG.email} location="membership_faq" className="link" />.
            </p>
          </div>
          <FaqList items={membershipFaq} />
        </div>
      </section>

      <section className="wrap pt-24 pb-24" aria-label="Hae jäseneksi">
        <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-night p-8 text-white on-dark sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <Drop className="mt-2 h-8 w-6 shrink-0 text-ranneke" />
            <p className="display-m max-w-[26ch]">Mitä aiemmin haet, sitä aiemmin olet jonossa vuorossa.</p>
          </div>
          <Link to="/jasenyys#hae" className="btn btn-primary">
            Valitse jäsenlaji
          </Link>
        </div>
      </section>
    </>
  )
}
