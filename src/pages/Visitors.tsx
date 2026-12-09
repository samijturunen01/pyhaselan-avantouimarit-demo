import { Link } from 'react-router'
import { Ban, Droplets, Thermometer, Footprints, KeyRound, Snowflake, Users } from 'lucide-react'
import { ctaClick, ExternalLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { Drop, Kicker } from '../components/brand'
import { MapCard } from '../components/MapCard'
import { OpenStatus } from '../components/OpenStatus'
import { ClosingCta, FaqList, HoursCard, PageHeader, Reviews } from '../components/sections'
import { directionsUrl, ORG, prices, reviews, waterTemperatureUrl } from '../data/content'
import { visitorFaq } from '../data/faq'
import { nb } from '../data/nb'

const steps = [
  {
    title: 'Pakkaa kassi',
    text: 'Uimapuku, pyyhe ja laudeliina. Tossut tai villasukat avantoon mennessä sekä juomavettä tai mehua. Kertakäyttöisen laudeliinan saa saunalta 50 sentillä.',
  },
  {
    title: 'Tule aukioloaikana',
    text: 'Sauna on auki joka päivä klo 13–22, kesäaikaan klo 13–23. Ovi on auki, kun paikalla on jäseniä. Vuoroja ei varata.',
  },
  {
    title: 'Maksa vierasmaksu',
    text: 'Aikuinen 8 €, 7–17-vuotias 4 €. Käteisellä eteisen vierasmaksulippaaseen tai MobilePaylla, ePassilla tai Smartumilla.',
  },
  {
    title: 'Löylyistä avantoon',
    text: 'Anna kehon viilentyä hetki ennen veteen menoa, kulje portaita rauhallisesti ja aloita lyhyellä pulahduksella. Älä mene yksin.',
  },
  {
    title: 'Jätä hyvä mieli seuraavalle',
    text: 'Jätä puita ja löylyvettä myös seuraavalle. Jos olet viimeinen lähtijä, sammuta valot, sulje ikkunat ja lukitse ovi.',
  },
] as const

const goodToKnow = [
  { icon: Droplets, title: 'Ei suihkuja eikä juomavettä', text: 'Saunalla ei ole suihkuja tai muuta peseytymismahdollisuutta, eikä juomakelpoista vettä. Saunassa tai järvessä ei peseydytä.' },
  { icon: Users, title: 'Ruuhka-ajat', text: 'Vilkkainta on tiistaisin, torstaisin ja sunnuntaisin klo 19–21. Silloin omaa vuoroa voi joutua odottamaan hetken – muina aikoina mahtuu väljemmin.' },
  { icon: Snowflake, title: 'Avantopumput talvella', text: 'Talvella avantoa pitävät auki avantopumput. Tarkista ennen avantoon menoa, että pumput ovat pois päältä.' },
  { icon: Footprints, title: 'Lämmitetyt mutta liukkaat portaat', text: 'Ulkokäytävä ja portaat lämmitetään, mutta eri sääoloissa ne voivat silti olla jäässä ja liukkaat. Kulje rauhallisesti.' },
  { icon: KeyRound, title: 'Puuvarasto ja puucee', text: 'Puuvaraston ja puuceen avaimet löytyvät saunan ilmoitustaululta. Tuhkille on oma kannellinen peltiastia WC:n vieressä.' },
  { icon: Ban, title: 'Ei alkoholia, ei tupakkaa', text: 'Alkoholi on ehdottomasti kielletty turvallisuussyistä, eikä saunan tiloissa tupakoida. Vältä voimakkaita tuoksuja – joukossamme on allergisia.' },
] as const

export function VisitorsPage() {
  return (
    <>
      <PageHeader
        kicker="Vieraille"
        title="Tule saunomaan vieraana"
        lead={
          <p>
            PAU:n sauna on auki kaikille. Jos et ole jäsen, pääset puusaunan löylyihin ja avantoon vierasmaksulla – ilman ajanvarausta ja ilman aikarajaa. Tältä sivulta
            löydät kaiken, mitä ensimmäisellä kerralla tarvitset.
          </p>
        }
        image="avanto-yo"
        alt="Valaistu avanto ja pelastusrengas talvi-illan pimeydessä"
      >
        <div className="flex flex-col gap-4">
          <OpenStatus tone="dark" />
          <div className="flex flex-col gap-3 sm:flex-row">
            <ExternalLink href={directionsUrl} className="btn btn-primary" onClick={ctaClick('visitors_header', 'reittiohjeet', 'directions_click')}>
              Reittiohjeet saunalle
            </ExternalLink>
            <Link to="/vieraille#hinnat" className="btn btn-light">
              Vierasmaksut
            </Link>
          </div>
        </div>
      </PageHeader>

      {/* First visit step by step */}
      <section className="wrap pt-20" aria-labelledby="polku-heading">
        <Kicker className="text-ranneke-deep">Ensikertalaisen polku</Kicker>
        <h2 id="polku-heading" className="display-l mt-4 max-w-[20ch] text-night">
          Näin ensimmäinen saunakerta sujuu
        </h2>
        <ol className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title} className="relative" data-reveal="">
              <span className="grid h-14 w-[5.5rem] place-items-center rounded-[50%] border-[0.3rem] border-pau-blue font-display text-[1.7rem] font-extrabold text-pau-blue" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-[1.5rem] leading-tight font-extrabold text-night">{s.title}</h3>
              <p className="mt-2 text-ink-soft">{nb(s.text)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Prices + hours */}
      <section id="hinnat" className="wrap pt-24" aria-labelledby="hinnat-heading">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="card p-6 sm:p-8" data-reveal="">
            <Kicker className="text-ranneke-deep">Hinnasto</Kicker>
            <h2 id="hinnat-heading" className="display-m mt-3 text-night">
              Vierasmaksut
            </h2>
            <dl className="mt-6 divide-y divide-frost border-y border-frost">
              {prices.guest.map((g) => (
                <div key={g.label} className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-medium">{g.label}</dt>
                  <dd className="font-display text-[1.7rem] font-extrabold text-night">
                    {g.value} <span className="font-sans text-[0.95rem] font-normal text-ink-soft">{g.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-7 font-display text-[1.3rem] font-extrabold text-night">Saunalta saa myös</h3>
            <dl className="mt-2 divide-y divide-frost">
              {prices.extras.map((x) => (
                <div key={x.label} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt>{x.label}</dt>
                  <dd className="font-semibold text-night">{x.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 flex gap-3 text-ink-soft">
              <Drop className="mt-1 h-4 w-3 shrink-0 text-pau-blue" />
              <span>{prices.guestPayment} Vierasmaksulla ei ole aikarajaa: se on voimassa aukioloaikana.</span>
            </p>
          </div>
          <HoursCard className="h-full" />
        </div>
      </section>

      {/* Good to know */}
      <section className="wrap pt-24" aria-labelledby="hyva-tietaa-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div data-reveal="">
            <Kicker className="text-ranneke-deep">Hyvä tietää</Kicker>
            <h2 id="hyva-tietaa-heading" className="display-l mt-4 text-night">
              Talkoohengen sauna
            </h2>
            <p className="lead mt-5 text-ink-soft">
              PAU:n sauna ei ole kylpylä vaan seuran yhteinen paikka: jäsenet lämmittävät saunan, pitävät tilat siisteinä ja hoitavat käytännön työt itse. Siksi muutama
              asia kannattaa tietää etukäteen.
            </p>
            <div className="relative mx-auto mt-8 aspect-[4/5] max-w-[14rem] overflow-hidden rounded-[50%] bg-ice sm:mx-0 sm:max-w-sm">
              <ResponsiveImage name="pyyhkeet-kaiteella" alt="Pyyhkeitä kuivumassa rantaan johtavan kulkuväylän kaiteella kesäiltana" fill sizes="(min-width: 1024px) 24rem, 80vw" imgClassName="h-full w-full object-cover" />
            </div>
          </div>
          <ul className="grid content-start gap-5 sm:grid-cols-2">
            {goodToKnow.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-6" data-reveal="">
                <Icon size={24} className="text-pau-blue" aria-hidden="true" />
                <h3 className="mt-3 font-display text-[1.35rem] leading-tight font-extrabold text-night">{title}</h3>
                <p className="mt-2 text-ink-soft">{nb(text)}</p>
              </li>
            ))}
            <li className="card p-6 sm:col-span-2" data-reveal="">
              <Thermometer size={24} className="text-pau-blue" aria-hidden="true" />
              <h3 className="mt-3 font-display text-[1.35rem] leading-tight font-extrabold text-night">Veden lämpötila</h3>
              <p className="mt-2 text-ink-soft">
                Pyhäselän veden lämpötilan ja sen ennusteen näet Suomen ympäristökeskuksen vesi.fi-palvelusta.{' '}
                <ExternalLink href={waterTemperatureUrl} className="link">
                  Katso Pyhäselän veden lämpötila
                </ExternalLink>
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Location */}
      <section className="wrap pt-24" aria-labelledby="sijainti-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div data-reveal="">
            <Kicker className="text-ranneke-deep">Sijainti</Kicker>
            <h2 id="sijainti-heading" className="display-l mt-4 text-night">
              Pyhäselän rannalla Reijolassa
            </h2>
            <p className="lead mt-5 text-ink-soft">
              Sauna sijaitsee Pyhäselän rannalla satama-alueen välittömässä läheisyydessä, noin 10 km Joensuusta etelään: {ORG.street}, {ORG.postalCode} {ORG.city}.
            </p>
            <p className="mt-5 text-ink-soft">
              Jos kuljet metsän läpi saunalle, käytä polkua, joka tulee lentopallokentän nurkalle ja jatkuu tietä pitkin saunalle. Älä oikaise Mulon kodan takaa äläkä
              pysäköi kodan vieressä olevalle parkkipaikalle – molemmat laukaisevat kalastuskunnan hälytysjärjestelmän.
            </p>
          </div>
          <MapCard />
        </div>
      </section>

      {/* Reviews */}
      <section className="wrap pt-24" aria-labelledby="vieraat-arviot-heading">
        <Kicker className="text-ranneke-deep">Kävijöiden kokemuksia</Kicker>
        <h2 id="vieraat-arviot-heading" className="display-l mt-4 max-w-[20ch] text-night">
          Mitä saunalla kävijät sanovat
        </h2>
        <Reviews items={[reviews[3], reviews[4], reviews[1]]} className="mt-10" />
      </section>

      {/* FAQ */}
      <section className="wrap pt-24" aria-labelledby="ukk-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.8fr]">
          <div>
            <Kicker className="text-ranneke-deep">Usein kysyttyä</Kicker>
            <h2 id="ukk-heading" className="display-l mt-4 text-night">
              Kysymyksiä ennen ensimmäistä kertaa
            </h2>
            <p className="mt-5 text-ink-soft">
              Avantouinnin turvallisuusohjeet ja saunaetiketti löydät{' '}
              <Link to="/turvallisuus" className="link">
                Turvallisuus-sivulta
              </Link>
              .
            </p>
          </div>
          <FaqList items={visitorFaq} />
        </div>
      </section>

      {/* In English – exchange students and other visitors */}
      <section className="wrap pt-24" aria-labelledby="english-heading" lang="en">
        <div className="rounded-[2rem] bg-ice p-7 sm:p-10">
          <p className="kicker text-ranneke-deep">In English</p>
          <h2 id="english-heading" className="display-m mt-3 text-night">
            Visiting the Pyhäselkä Ice-Swimming Club
          </h2>
          <div className="mt-5 grid gap-6 text-ink-soft md:grid-cols-2">
            <p>
              The club&apos;s wood-heated sauna and ice hole are on the shore of Lake Pyhäselkä, about 10 km south of Joensuu, at Haapaniementie 51 a. The sauna is open every
              day 1 pm–10 pm (1 pm–11 pm from May to September) when members are present. Visitor fee: adults €8, children 7–17 €4, children under 7 free with a guardian. No
              time limit and no booking.
            </p>
            <p>
              Bring a swimsuit, a towel, a bench cloth (sold at the sauna for 50 cents), sandals or wool socks and something to drink. There are no showers and no drinking
              water. Alcohol is strictly prohibited. Never go into the ice hole alone, and if you have heart problems, consult your doctor first. Emergency number: 112.
            </p>
          </div>
        </div>
      </section>

      <ClosingCta
        location="visitors_closing"
        secondary={{ to: '/jasenyys#jasenmaksut', label: 'Katso jäsenmaksut' }}
        title="Ihastuitko? Hae jäseneksi"
        text="Jäsenenä saunot koko uintikauden ilman vierasmaksuja. Jäsenmäärä on rajattu, joten hakemukset menevät jonoon – mitä aiemmin haet, sitä aiemmin olet vuorossa."
      />
    </>
  )
}
