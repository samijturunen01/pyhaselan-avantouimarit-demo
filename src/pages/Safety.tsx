import { Link } from 'react-router'
import { HeartPulse, Phone } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { Drop, Kicker } from '../components/brand'
import { ClosingCta, PageHeader } from '../components/sections'

/** Talviuimarin ohjeet – the association's own 8-point guide (PDF on its website, 2025). */
const winterGuide = [
  'Älä mene uimaan sairaana tai alkoholin vaikutuksen alaisena. Jos epäilet talviuinnin sopivuutta itsellesi, keskustele ensin lääkärisi kanssa.',
  'Varustaudu uima-asulla, päähineellä, jalkineilla sekä halutessasi käsineillä. Älä mene yksin uimaan.',
  'Liiku rauhallisesti, sillä kulkureitit ja portaat voivat olla liukkaat.',
  'Lämmittele hyvin ennen veteen menoa esimerkiksi lyhyellä jumpalla. Jos menet suoraan saunasta uimaan, anna kehon viilentyä ennen uintia.',
  'Hengitä rauhallisesti veteen mennessä: kylmä vesi saattaa aluksi aiheuttaa vaaratonta hengen salpautumista.',
  'Aloita lyhyillä pulahduksilla ja pidennä uintiaikaa oman tuntemuksesi mukaan. Älä hyppää veteen ja vältä pään kastelemista.',
  'Lämmittele maltillisesti ja juo reilusti lämmintä juotavaa talviuinnin jälkeen.',
  'Nauti talviuinnin hyvistä terveysvaikutuksista kehoasi kuunnellen. Lapsetkin voivat kokeilla talviuintia aikuisten seurassa.',
]

/** Avantouinnin turvallisuusohjeet – Kuluttajavirasto with SUH, Suomen Latu and the Ministry of Education (as published by the association). */
const safetyRules = [
  'Avantouinti sopii lähes kaikille, mutta jos epäilet ongelmia terveytesi suhteen, käänny ensin lääkärin puoleen ja keskustele harrastukseen liittyvistä riskeistä. Neuvottele lääkärisi kanssa ennen aloittamista, jos sairastat sydän- ja verisuonisairauksia.',
  'Avantouinnin vaikutukset ovat yksilöllisiä ja riippuvat avannossa käyntien määrästä, viipymisajasta ja saunomisesta. Kuuntele omaa kehoasi.',
  'Älä mene avantoon alkoholin vaikutuksen alaisena, flunssaisena, kuumeisena tai muuten sairaana.',
  'Valvo lasten avantouintia. Lapsen hätääntyessä uimataito saattaa unohtua.',
  'Lue paikan ohjeet ennen avantoon menoa ja noudata niitä – ne saattavat vaihdella eri paikoissa.',
  'Ota kaveri mukaan. Jos jotain sattuu, kaveri voi auttaa.',
  'Saunasta ei ole hyvä mennä liian nopeasti avantoon eikä avannosta saunaan: lämpöero rasittaa sydäntä, ja verenpaineen vaihtelu voi aiheuttaa huimausta.',
  'Käytä jalkineita tai villasukkia. Avantotossut suojaavat myös liukastumiselta, teräviltä kiviltä ja suolalta. Käsineet ja päähine ovat suositeltavia.',
  'Kulkutiet ja portaat voivat olla liukkaita – kulje rauhallisesti ja varoen.',
  'Älä koskaan hyppää avantoon pää edellä. Sukeltaminen ja pään kastelu lisäävät lämmönluovutusta ja voivat johtaa alilämpöisyyteen.',
  'Ensimmäisillä kerroilla riittää kastautuminen. Kun keho sopeutuu kylmään, voit vähitellen pidentää oloaikaa.',
  'Pukeudu lämpimästi saunomisen ja avantouinnin jälkeen ja nauti tarvittaessa lämmintä juotavaa.',
  'Ilmoita havaitsemistasi puutteista heti seuralle, jotta turvallisuus paranee.',
]

/** Saunaetiketti – the association's own etiquette. */
const etiquette = [
  'Noudatamme avantouinnin turvallisuus- ja muita ohjeita sekä saunan aukioloaikoja.',
  'Huolehdimme tilojen siisteydestä, saunan lämmityksestä ja muista käytännön töistä talkoohengen mukaisesti.',
  'Pidämme huolen, että puita ja löylyvettä jää myös seuraavalle.',
  'Joukossamme on allergisia, joten vältämme voimakkaita tuoksuja ja huolehdimme hygieniasta.',
  'Käytämme saunassa laudeliinaa ja huomioimme toisemme löylyä lyödessämme.',
  'Hyväksymme saunassamme jokaisen kävijän.',
  'Emme tupakoi emmekä käytä alkoholia saunan tiloissa. Emme peseydy saunassa tai järvessä.',
  'Suosittelemme sukkien tai tossujen käyttöä sekä mukavuus- että turvallisuussyistä.',
  'Pidämme jäsenranneketta näkyvissä osoituksena jäsenyydestä. Ei-jäsen maksaa vierasmaksun.',
  'Tuhkille on oma kannellinen peltiastia WC:n vieressä.',
]

export function SafetyPage() {
  return (
    <>
      <PageHeader
        kicker="Turvallisuus"
        title="Turvallisesti avantoon"
        lead={
          <p>
            Avantouinti sopii lähes kaikille, kun kuuntelee omaa kehoaan ja noudattaa muutamaa perusohjetta. Täältä löydät seuran talviuimarin ohjeet, viralliset
            turvallisuusohjeet, saunaetiketin ja saunan defibrillaattorin käyttöohjeen.
          </p>
        }
        image="avanto-turvakyltti"
        alt="Avanto ja portaat, laiturilla uintipaikan turvallisuusohjekyltti"
      />

      {/* Emergency – first */}
      <section className="wrap pt-16" aria-labelledby="hata-heading">
        <div className="grid gap-6 rounded-[2rem] bg-[#fff4f2] p-7 ring-2 ring-alert/30 sm:p-9 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
          <a href="tel:112" className="inline-flex items-center gap-4 rounded-[50%] bg-alert px-9 py-6 font-display text-[3rem] leading-none font-extrabold text-white" aria-label="Soita hätänumeroon 112">
            <Phone size={34} aria-hidden="true" /> 112
          </a>
          <div>
            <h2 id="hata-heading" className="font-display text-[1.7rem] leading-tight font-extrabold text-night">
              Hätätilanteessa soita heti 112
            </h2>
            <p className="mt-2 max-w-[66ch] text-ink-soft">
              Mieti etukäteen, miten avun hälyttäminen käytännössä tapahtuu. Saunalla on defibrillaattori sydänpysähdyspotilaan auttamiseen – sen käyttöohje on alempana
              tällä sivulla. Seura ei ole vakuuttanut jäsenistöään, joten toimimme omalla vastuullamme. Suosittelemme tapaturmavakuutusta.
            </p>
          </div>
        </div>
      </section>

      {/* Winter swimmer's guide – 8 steps */}
      <section className="wrap pt-24" aria-labelledby="talviuimari-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <div>
            <Kicker className="text-ranneke-deep">Talviuimarin ohjeet</Kicker>
            <h2 id="talviuimari-heading" className="display-l mt-4 text-night">
              Kahdeksan kohtaa ennen avantoa
            </h2>
            <div className="relative mt-8 hidden aspect-[3/4] max-w-xs overflow-hidden rounded-[50%] bg-ice lg:block">
              <ResponsiveImage name="liukastumisvaara" alt="Varo liukastumisvaaraa -kyltti avannon lämmitetyillä portailla" fill sizes="20rem" imgClassName="h-full w-full object-cover" />
            </div>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {winterGuide.map((t, i) => (
              <li key={t} className="card flex gap-4 p-5" data-reveal="">
                <span className="grid h-10 w-14 shrink-0 place-items-center rounded-[50%] bg-pau-blue font-display text-[1.3rem] font-extrabold text-white" aria-hidden="true">
                  {i + 1}
                </span>
                <p>{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Official safety rules */}
      <section className="mt-24 bg-ice py-20" aria-labelledby="ohjeet-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <div>
            <Kicker className="text-ranneke-deep">Avantouinnin turvallisuusohjeet</Kicker>
            <h2 id="ohjeet-heading" className="display-l mt-4 text-night">
              Viralliset ohjeet
            </h2>
            <p className="mt-5 text-ink-soft">
              Kuluttajavirasto on laatinut ohjeet yhdessä Suomen Uimaopetus- ja Hengenpelastusliiton, Suomen Latu ry:n ja opetusministeriön kanssa.
            </p>
          </div>
          <ul className="prose-pau grid gap-3">
            {safetyRules.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Etiquette */}
      <section id="saunaetiketti" className="wrap scroll-mt-24 pt-24" aria-labelledby="etiketti-heading">
        <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
          <div>
            <Kicker className="text-ranneke-deep">Saunaetiketti</Kicker>
            <h2 id="etiketti-heading" className="display-l mt-4 text-night">
              Jotta jokaisen saunominen olisi viihtyisää
            </h2>
            <ul className="prose-pau mt-8">
              {etiquette.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="mt-8 font-display text-[1.5rem] font-extrabold text-pau-blue">Yhteistyöllä saamme suuremman nautinnon harrastuksestamme!</p>
            <p className="mt-4 text-ink-soft">
              Jos kohtaat saunalla epäasiallista käytöstä tai puhetta, ilmoita siitä viipymättä seuran hallitukselle{' '}
              <Link to="/yhteystiedot?aihe=palaute#lomake" className="link">
                yhteydenottolomakkeella
              </Link>{' '}
              tai sähköpostitse.
            </p>
          </div>
          <div className="relative hidden aspect-[3/4] overflow-hidden rounded-[50%] bg-ice lg:block">
            <ResponsiveImage name="saunan-ovi-valot" alt="Saunan ovi ja eteinen jouluvalojen valaisemana uudenvuodenaattona" fill sizes="24rem" imgClassName="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Defibrillator */}
      <section id="defibrillaattori" className="wrap scroll-mt-24 pt-24" aria-labelledby="defi-heading">
        <div className="grid gap-8 rounded-[2rem] bg-night p-7 text-white on-dark sm:p-10 lg:grid-cols-[auto_1fr] lg:gap-12">
          <div className="relative mx-auto aspect-[3/4] w-56 overflow-hidden rounded-[1.5rem] bg-white/10 lg:w-64">
            <ResponsiveImage name="defibrillaattori" alt="ZOLL AED Plus -defibrillaattori seinäkaapissa saunan puuseinällä" fill sizes="16rem" imgClassName="h-full w-full object-cover" />
          </div>
          <div>
            <p className="kicker flex items-center gap-2 text-ranneke">
              <HeartPulse size={18} aria-hidden="true" /> Defibrillaattori saunalla
            </p>
            <h2 id="defi-heading" className="display-m mt-3">
              ZOLL AED Plus – toimi näin
            </h2>
            <p className="mt-3 max-w-[60ch] text-white/88">
              Defibrillaattori eli sydäniskuri pyrkii sydänpysähdyksessä poistamaan sydämen pysäyttäneen rytmihäiriön antamalla tasavirtasähköiskun.
            </p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {['Soita hätänumeroon 112', 'Tarkista potilaan hengitys', 'Ota defibrillaattori kaapista kiertämällä kansi vastapäivään', 'Laita laitteen virta päälle', 'Seuraa laitteen ääniohjeita'].map((t, i) => (
                <li key={t} className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/15">
                  <span className="font-display text-[1.6rem] font-extrabold text-ranneke">{i + 1}</span>
                  <p className="mt-1">{t}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-[1.25rem] font-extrabold">Käytä, jos potilas</h3>
                <ul className="mt-2 grid gap-1.5 text-white/88">
                  {['on tajuton', 'ei hengitä normaalisti', 'on ilman pulssia'].map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <Drop className="mt-[0.45em] h-[0.8em] w-[0.6em] shrink-0 text-ranneke" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-[1.25rem] font-extrabold">Älä käytä, jos potilas</h3>
                <ul className="mt-2 grid gap-1.5 text-white/88">
                  {['on tajuissaan', 'hengittää', 'sykkeen voi havaita'].map((t) => (
                    <li key={t} className="flex gap-2.5">
                      <Drop className="mt-[0.45em] h-[0.8em] w-[0.6em] shrink-0 text-ranneke" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        location="safety_closing"
        title="Turvallisia ja rentouttavia saunahetkiä"
        text="Kun ohjeet ovat tuttuja, avantoon on helppo mennä. Tule kokeilemaan vieraana tai hae jäseneksi."
      />
    </>
  )
}
