import { Link } from 'react-router'
import { ArrowRight, Flame, Snowflake, Users } from 'lucide-react'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { Drop, Kicker, OvalPhoto } from '../components/brand'
import { Hero } from '../components/Hero'
import { SeasonSelector } from '../components/SeasonSelector'
import { ClosingCta, HoursCard, NewsCard, Reviews } from '../components/sections'
import { ORG, prices, reviews } from '../data/content'
import { news } from '../data/news'
import { nb } from '../data/nb'

const strengths = [
  {
    icon: Flame,
    title: 'Puulämmitteinen sauna',
    text: 'Puulämmitys tuo saunaan mukavan pehmeät mutta silti riittävät löylyt. Jäsenet lämmittävät saunan itse talkoohengessä.',
  },
  {
    icon: Snowflake,
    title: 'Avanto ja lämmitetyt portaat',
    text: 'Talvella avantopumput pitävät avannon auki, ja ulkokäytävä sekä portaat veteen lämmitetään. Valaistuksen ansiosta uimaan on helppo mennä myös pimeällä.',
  },
  {
    icon: Users,
    title: 'Noin 430 jäsenen yhteisö',
    text: 'Seura toteuttaa avantouinnin rennompaa ja stressittömämpää linjaa – pääasiana jäsenten virkistys ja hyvinvointi. Saunassamme hyväksytään jokainen kävijä.',
  },
] as const

export function HomePage() {
  const latest = news.slice(0, 2)
  return (
    <>
      <Hero />

      {/* Why PAU – the place, the löyly, the people */}
      <section className="wrap pt-20 sm:pt-24" aria-labelledby="miksi-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div data-reveal="">
            <Kicker className="text-ranneke-deep">Reijolassa, noin 10 km Joensuusta etelään</Kicker>
            <h2 id="miksi-heading" className="display-l mt-4 text-night">
              Löylyt, avanto ja hyvä seura
            </h2>
            <p className="lead mt-5 text-ink-soft">
              PAU:n hirsisauna seisoo Pyhäselän rannalla Reijolan venesataman läheisyydessä. Seura rakensi sen talkoilla vuonna 2001, ja yhä saunaa pidetään kunnossa
              yhdessä tekemällä.
            </p>
            <ul className="mt-9 grid gap-7">
              {strengths.map(({ icon: Icon, title, text }) => (
                <li key={title} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span className="grid size-12 place-items-center rounded-[50%] bg-ice text-pau-blue ring-2 ring-pau-blue/20" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.45rem] leading-tight font-extrabold text-night">{title}</h3>
                    <p className="mt-1.5 text-ink-soft">{nb(text)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative" data-reveal="">
            <OvalPhoto
              image="sauna-talviyo"
              alt="Lumen peittämä PAU:n sauna valaistuna talviyönä, kulkuväylä ja katulamppu"
              sizes="(min-width: 1280px) 40rem, (min-width: 1024px) 50vw, calc(100vw - 2.5rem)"
              className="w-full"
            />
            <div className="absolute -bottom-6 left-2 w-[42%] sm:left-6">
              <OvalPhoto image="saunan-kiuas" alt="Saunan puukiuas, löylykauhat ja lauteet" sizes="(min-width: 1024px) 16rem, 40vw" ratio="1 / 1" className="w-full drop-shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Two paths: member or guest – the conversion core */}
      <section className="wrap pt-24 sm:pt-28" aria-labelledby="polut-heading">
        <div className="max-w-2xl" data-reveal="">
          <Kicker className="text-ranneke-deep">Kaksi tapaa tulla mukaan</Kicker>
          <h2 id="polut-heading" className="display-l mt-4 text-night">
            Jäseneksi vai ensin vieraaksi?
          </h2>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <article className="relative flex flex-col overflow-hidden rounded-[2rem] bg-pau-blue p-7 text-white on-dark sm:p-10" data-reveal="">
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-[50%] border-[0.6rem] border-white/12" aria-hidden="true" />
            <p className="kicker text-ranneke">Jäsenyys</p>
            <h3 className="mt-3 display-m">Oma avanto koko kaudeksi</h3>
            <p className="mt-4 max-w-[46ch] text-white/90">
              Jäsenenä saunot ja uit koko uintikauden ilman vierasmaksuja, voit lunastaa saunan avaimen ja olet mukana päättämässä seuran asioista.
            </p>
            <dl className="mt-7 grid grid-cols-3 gap-3 border-y border-white/20 py-5">
              {prices.membership.map((m) => (
                <div key={m.label}>
                  <dt className="text-[0.92rem] text-white/80">{m.label}</dt>
                  <dd className="mt-1 font-display text-[1.9rem] leading-none font-extrabold">
                    {m.fee}
                    <span className="block pt-1 font-sans text-[0.85rem] font-normal text-white/80">/ kausi</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 flex gap-3 text-white/90">
              <Drop className="mt-1 h-4 w-3 shrink-0 text-ranneke" />
              <span>
                Jäsenmäärä on rajattu noin {ORG.members} jäseneen, joten uudet hakemukset menevät jonoon. Jonoa puretaan saapumisjärjestyksessä.
              </span>
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <Link to="/jasenyys#hae" className="btn btn-primary" onClick={ctaClick('home_paths', 'hae_jaseneksi')}>
                Hae jäseneksi <ArrowRight size={19} aria-hidden="true" />
              </Link>
              <Link to="/jasenyys" className="btn btn-light">
                Jäsenmaksut ja ehdot
              </Link>
            </div>
          </article>
          <article className="flex flex-col rounded-[2rem] bg-white p-7 ring-1 ring-frost sm:p-10" data-reveal="">
            <p className="kicker text-ranneke-deep">Vieraana</p>
            <h3 className="mt-3 display-m text-night">Kokeile ensin – ilman ajanvarausta</h3>
            <p className="mt-4 text-ink-soft">
              PAU:n sauna on auki kaikille. Jos et ole jäsen, pääset löylyihin vierasmaksulla aina aukioloaikana, kun paikalla on jäseniä.
            </p>
            <dl className="mt-7 divide-y divide-frost border-y border-frost">
              {prices.guest.map((g) => (
                <div key={g.label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt>{g.label}</dt>
                  <dd className="font-display text-[1.45rem] font-extrabold text-night">
                    {g.value} <span className="font-sans text-[0.9rem] font-normal text-ink-soft">{g.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[0.98rem] text-ink-soft">Ota mukaan uimapuku, pyyhe ja laudeliina. Saunalla ei ole suihkuja eikä juomavettä.</p>
            <div className="mt-auto pt-8">
              <Link to="/vieraille" className="btn btn-blue" onClick={ctaClick('home_paths', 'vierailu')}>
                Ohjeet ensikertalaiselle <ArrowRight size={19} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* The year at the sauna */}
      <section className="wrap pt-24 sm:pt-28" aria-labelledby="vuosi-heading">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div data-reveal="">
            <Kicker className="text-ranneke-deep">Auki ympäri vuoden</Kicker>
            <h2 id="vuosi-heading" className="display-l mt-4 text-night">
              Vuosi saunalla
            </h2>
          </div>
          <p className="max-w-[52ch] text-ink-soft lg:justify-self-end" data-reveal="">
            Sauna on auki joka päivä vuoden ympäri. Avantokausi on parhaimmillaan, kun Pyhäselkä on jäässä – mutta kesäillan löylyt ja uinti järvessä kuuluvat seuran
            vuoteen yhtä lailla.
          </p>
        </div>
        <div className="mt-10">
          <SeasonSelector />
        </div>
      </section>

      {/* Reviews */}
      <section className="mt-24 bg-night py-20 text-white on-dark sm:mt-28 sm:py-24" aria-labelledby="arviot-heading">
        <div className="wrap">
          <Kicker className="text-ranneke">Kävijöiden kokemuksia</Kicker>
          <h2 id="arviot-heading" className="display-l mt-4 max-w-[18ch]">
            ”Lauteilla tapaa mukavaa porukkaa”
          </h2>
          <Reviews items={reviews.slice(0, 3)} tone="dark" className="mt-10" />
        </div>
      </section>

      {/* Community */}
      <section className="wrap pt-24 sm:pt-28" aria-labelledby="yhdessa-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
          <div data-reveal="">
            <Kicker className="text-ranneke-deep">Talkoohengellä vuodesta 1998</Kicker>
            <h2 id="yhdessa-heading" className="display-l mt-4 text-night">
              Yhteistyöllä suurempi nautinto
            </h2>
            <p className="lead mt-5 text-ink-soft">
              Talven polttopuut kannetaan varastoon puutalkoissa, sauna huolletaan yhdessä joka loppukesä, ja viime pikkujouluissa paistettiin lettuja ja lämmitettiin telttasauna. Maaliskuussa seura
              pitää Pyhäselän jäähiihdossa latukahviota Hopeasaaressa.
            </p>
            <Link to="/seura" className="btn btn-ghost mt-8">
              Tutustu seuraan <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-6 grid-rows-[auto_auto] gap-3 sm:gap-4" data-reveal="">
            <figure className="relative col-span-4 aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-ice">
              <ResponsiveImage name="puutalkoot" alt="Talkoolaiset kantavat polttopuita puuvarastoon aurinkoisena päivänä" fill sizes="(min-width: 1024px) 26rem, calc(66vw - 1.5rem)" imgClassName="h-full w-full object-cover" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-[0.88rem] font-semibold text-white">Puutalkoot</figcaption>
            </figure>
            <figure className="relative col-span-2 overflow-hidden rounded-[1.5rem] bg-ice">
              <ResponsiveImage name="pikkujoulut-avanto" alt="Uimari valaistussa avannossa marraskuun illan pimeydessä" fill sizes="(min-width: 1024px) 13rem, calc(33vw - 1.5rem)" imgClassName="h-full w-full object-cover" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-[0.88rem] font-semibold text-white">Pikkujoulut</figcaption>
            </figure>
            <figure className="relative col-span-3 aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-ice">
              <ResponsiveImage name="jaahiihto-latukahvio" alt="Hiihtäjiä ja talkoolaisia nuotiolla Hopeasaaren latukahviossa" fill sizes="(min-width: 1024px) 19rem, calc(50vw - 1.5rem)" imgClassName="h-full w-full object-cover" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-[0.88rem] font-semibold text-white">Latukahvio Hopeasaaressa</figcaption>
            </figure>
            <figure className="relative col-span-3 aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-ice">
              <ResponsiveImage name="kesailta-terassi" alt="Saunan terassi kesäillan lyhtyjen valossa" fill sizes="(min-width: 1024px) 19rem, calc(50vw - 1.5rem)" imgClassName="h-full w-full object-cover" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-[0.88rem] font-semibold text-white">Kesäilta terassilla</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* News + hours */}
      <section className="wrap pt-24 sm:pt-28" aria-labelledby="ajankohtaista-heading">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker className="text-ranneke-deep">Ajankohtaista</Kicker>
            <h2 id="ajankohtaista-heading" className="display-l mt-4 text-night">
              Saunalla tapahtuu
            </h2>
          </div>
          <Link to="/ajankohtaista" className="btn btn-ghost">
            Kaikki tiedotteet <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="grid gap-6 lg:col-span-2 md:grid-cols-2">
            {latest.map((n) => (
              <NewsCard key={n.id} item={n} />
            ))}
          </div>
          <HoursCard as="h3" />
        </div>
      </section>

      <ClosingCta
        location="home_closing"
        title="Nähdään saunalla!"
        text="Hae jäseneksi, niin pääset jonoon – tai tule jo tänään löylyihin vierasmaksulla. Sauna on auki joka päivä, ja avanto odottaa."
      />
    </>
  )
}
