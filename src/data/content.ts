/**
 * Verified content of Pyhäselän Avantouimarit ry – the single place for facts the pages show.
 * Every fact has a source in docs/CONTENT_SOURCES.md (the association's own website, its
 * Facebook page, its annual-meeting documents 2026 and its Google Business Profile, checked
 * 9.12.2026). Items marked CONFIRM are listed there for the customer to confirm.
 */
import { site } from '../../site.config'
import type { ImageName } from '../core/media/ResponsiveImage'

const b = site.business

export const ORG = {
  name: b.legalName,
  short: 'PAU',
  businessId: b.businessId,
  street: b.address.street,
  postalCode: b.address.postalCode,
  city: b.address.city,
  district: 'Reijola',
  email: b.email,
  financeEmail: 'talous@paury.fi',
  chair: 'Hannu Melin',
  chairPhone: b.phone,
  facebook: 'https://www.facebook.com/pyhaselanavantouimarit',
  founded: 1998,
  foundedDate: '28.5.1998',
  saunaBuilt: 2001,
  members: 430,
  dailyWinter: '50–100',
  lat: 62.5471865,
  lng: 29.8098432,
} as const

const placeId = 'ChIJ61DZrkOPm0YRglz8Xe3E3Gc'
export const mapsLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Pyhäselän Avantouimarit ry, Haapaniementie 51 a, Joensuu')}&query_place_id=${placeId}`
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${ORG.lat},${ORG.lng}&destination_place_id=${placeId}`
export const mapsEmbedUrl = `https://www.google.com/maps?q=${ORG.lat},${ORG.lng}&z=15&hl=fi&output=embed`
export const googleReviewsUrl = `https://search.google.com/local/reviews?placeid=${placeId}`

/** Membership applications go to the association's member register service (Flomembers). */
export const applications = [
  {
    id: 'aikuinen',
    label: 'Aikuinen',
    note: 'Jäsenmaksu 100 €/kausi + liittymismaksu 45 €',
    href: 'https://edge.flomembers.com/pyhaselan-avantouimarit/members/application/createAdHocApplication/adult',
  },
  {
    id: 'opiskelija',
    label: 'Opiskelija',
    note: 'Jäsenmaksu 50 €/kausi + liittymismaksu 25 €',
    href: 'https://edge.flomembers.com/pyhaselan-avantouimarit/members/application/createAdHocApplication/student',
  },
  {
    id: 'lapsi',
    label: 'Lapsi 7–17 v',
    note: 'Jäsenmaksu 25 €/kausi, ei liittymismaksua',
    href: 'https://edge.flomembers.com/pyhaselan-avantouimarit/members/application/createAdHocApplication/child',
  },
] as const

export const nhkDocumentaryUrl = 'https://vimeo.com/115593812'

/** Pyhäselkä water temperature (Finnish Environment Institute, vesi.fi) – linked on the club's current site. */
export const waterTemperatureUrl =
  'https://www.vesi.fi/karttapalvelu/pikanakyma.html?suure=tw&jsonUrl=https://wwwi2.ymparisto.fi/i2/04/l043211001y/pikanakyma_tw.json&placename=Pyh%C3%A4selk%C3%A4'

/* ─────────────── Prices (hinnasto 20.8.2026; vuosikokous 26.10.2026 – maksut ennallaan) ─────────────── */

export const prices = {
  guest: [
    { label: 'Aikuinen', value: '8 €', unit: '/ kerta' },
    { label: 'Lapsi 7–17 v', value: '4 €', unit: '/ kerta' },
    { label: 'Alle 7-vuotias huoltajan seurassa', value: 'maksuton', unit: '' },
  ],
  extras: [
    { label: 'Kertakäyttöinen laudeliina', value: '0,50 €' },
    { label: 'Vesipullo 0,5 l', value: '2 €' },
  ],
  membership: [
    { label: 'Aikuinen', fee: '100 €', joining: '45 €' },
    { label: 'Opiskelija', fee: '50 €', joining: '25 €' },
    { label: 'Lapsi 7–17 v', fee: '25 €', joining: '–' },
  ],
  /** First season's membership fee by the month of joining (joining fee comes on top). */
  joiningPeriods: [
    { period: 'marras–maaliskuu', adult: '100 €', student: '50 €', child: '25 €' },
    { period: 'huhti–kesäkuu', adult: '65 €', student: '40 €', child: '25 €' },
    { period: 'heinä–lokakuu', adult: '50 €', student: '30 €', child: '15 €' },
  ],
  keyDeposit: '30 €',
  season: 'Uintikausi alkaa marraskuussa ja jatkuu lokakuun loppuun.',
  guestPayment: 'Vierasmaksun voi maksaa käteisellä saunan eteisen vierasmaksulippaaseen tai MobilePaylla, ePassilla tai Smartumilla.',
  seasonPayment: 'Jäsenmaksulasku lähetetään sähköpostitse. Kausimaksun voi maksaa myös ePassilla.',
} as const

/* ─────────────── Google reviews (verbatim, checked 9.12.2026) ─────────────── */

export const googleRating = { rating: '4,3', count: 49, checked: '9.12.2026' } as const

export interface Review {
  name: string
  stars: 4 | 5
  date: string
  text: string
}

export const reviews: Review[] = [
  {
    name: 'Ossi L.',
    stars: 5,
    date: 'lokakuu 2024',
    text: 'Kauniilla paikalla erinomainen sauna ja uintipaikka. Lauteilla tapaa mukavaa porukkaa ja juttua riittää.',
  },
  {
    name: 'Kaija I.',
    stars: 5,
    date: 'elokuu 2022',
    text: 'Mukava, kotoisa paikka. Hyvät löylyt puulämmitteisessä saunassa. Mukavaa on pulahtaa Pyhäselkään ja nauttia olostaan.',
  },
  {
    name: 'Martti R.',
    stars: 4,
    date: 'lokakuu 2018',
    text: 'Saunatilat hyvät. Puulämmitteinen kiuas. Polku rantaan sekä portaat veteen lämmitettävät. Jäsenistö talkoohenkinen. Arvosana 9.',
  },
  {
    name: 'Venni R.',
    stars: 4,
    date: 'tammikuu 2023',
    text: 'Ihana tunnelmallinen ja rauhallinen sauna. Hyvät löylyt puulämmitteisessä saunassa ja avannossa mahtui uimaan kunnolla. Ainoo miinus suihkun puuttumisesta.',
  },
  {
    name: 'Pasi I.',
    stars: 5,
    date: 'lokakuu 2023',
    text: 'kiva paikka käydä löylyt ottamassa ja uimassa. uimaan helppo mennä valaistuksen ansiota.suosittelen💪👌',
  },
]

/* ─────────────── Board 2026–2027 (the association's contact page, updated 6.11.2026) ─────────────── */

export const board = [
  { role: 'Puheenjohtaja', names: ['Hannu Melin'], contact: { phone: ORG.chairPhone } },
  { role: 'Jäsenasiat', names: ['Minna Ratilainen'], contact: { email: ORG.email } },
  { role: 'Tekniset asiat', names: ['Hannu Melin'] },
  { role: 'Yleiset asiat', names: ['Kaisa Laitinen', 'Liisu Balk'] },
  { role: 'Rahastonhoitaja', names: ['Sakari Paukkunen'], contact: { email: ORG.financeEmail } },
  { role: 'Verkkosivut ja tiedotus', names: ['Olga Ershova'] },
] as const

/* ─────────────── History (the association's history page and annual reports) ─────────────── */

export const history = [
  {
    year: '1998',
    title: 'Seura perustetaan',
    text: 'Perustamiskokous pidettiin 28.5.1998, ja paikalla oli 32 avantouinnista kiinnostunutta. Ensimmäiseksi puheenjohtajaksi valittiin Ossi Malinen.',
  },
  {
    year: '1998',
    title: 'Toimistoparakista sauna',
    text: 'Pyhäselän kunnalta saatu 30 neliön toimistoparakki kunnostettiin talkoilla saunaksi, ja ensimmäisiä avantouintikauden avajaisia vietettiin jo 20.11.1998. Ensimmäisenä vuonna jäseniä oli 134.',
  },
  {
    year: '2000',
    title: 'Ensimmäiset SM-kisat',
    text: 'PAUlaiset osallistuivat avantouinnin SM-kisoihin ensimmäistä kertaa Varkaudessa. Myöhemmin joukolla matkattiin Kajaaniin, Ikaalisiin ja Valkealaan – mutta kisamenestystä tärkeämpää on aina ollut mukava yhdessäolo.',
  },
  {
    year: '2001',
    title: 'Uusi sauna talkoovoimin',
    text: 'Vanha sauna kävi pieneksi, ja satama-altaan eteläpuolelle rakennettiin uusi hirsisauna EU:n Leader-tuella. Hirsikehikko nousi juhannusviikolla, talkoisiin osallistui parhaimmillaan kolmisenkymmentä henkeä kerralla ja työtunteja kertyi pitkälti toistatuhatta. Avajaisia saunottiin 26.10.2001.',
  },
  {
    year: '2003',
    title: 'Yli 200 jäsentä',
    text: 'Avantouinnin suosio kasvoi tasaisesti: vuoden 2000 lopussa jäseniä oli 148, ja vuonna 2003 ylitettiin 200 jäsenen rajapyykki.',
  },
  {
    year: '2025',
    title: 'Auki joka päivä',
    text: 'Jäsenmäärän kasvun takia sauna on 6.1.2025 alkaen ollut auki joka päivä. Vuodenvaihteessa saunalle saatiin talvella toimiva vesipumppu ja tehostettu ulkokäytävän lämmitys, ja kesällä 2025 asennettiin kävijälaskurit.',
  },
  {
    year: '2026',
    title: 'Sauna täyttää 25 vuotta',
    text: 'Saunan 25-vuotisjuhlaa vietettiin marraskuussa, ja päivän aikana vieraita kävi noin 80. Seurassa on noin 430 jäsentä, ja talvisesongin aikaan avannossa käy päivittäin 50–100 jäsentä.',
  },
] as const

/* ─────────────── The year at the sauna (season selector on the home page) ─────────────── */

export interface Season {
  id: 'talvi' | 'kevat' | 'kesa' | 'syksy'
  label: string
  months: string
  hours: string
  title: string
  text: string
  points: string[]
  image: ImageName
  alt: string
}

export const seasons: Season[] = [
  {
    id: 'talvi',
    label: 'Talvi',
    months: 'joulu–maaliskuu',
    hours: 'joka päivä 13–22',
    title: 'Avantokausi on parhaimmillaan',
    text: 'Kun Pyhäselkä jäätyy, avantopumput pitävät avannon auki ja lämmitetyt portaat vievät veteen. Talvisesongin aikaan avannossa käy päivittäin 50–100 jäsentä.',
    points: ['Ruuhkaisimmat ajat ti, to ja su klo 19–21', 'Juhlapyhinä usein pidennetyt aukioloajat', 'Maaliskuussa latukahvio Hopeasaaressa'],
    image: 'avanto-pakkaspaiva',
    alt: 'Avanto ja lämmitetyt portaat pakkaspäivänä, takana luminen Pyhäselkä',
  },
  {
    id: 'kevat',
    label: 'Kevät',
    months: 'huhti–toukokuu',
    hours: 'huhtikuu 13–22, toukokuusta 13–23',
    title: 'Jäät lähtevät, valo palaa',
    text: 'Keväällä avanto laajenee pikkuhiljaa avovedeksi ja illat pitenevät. Kesäaika alkaa toukokuun alussa, jolloin sauna on auki tuntia pidempään.',
    points: ['Kesäaukiolo alkaa 1.5.', 'Uusien jäsenten jäsenmaksu huhti–kesäkuussa kevyempi', 'Kevätillat laiturilla'],
    image: 'kevat-narsissit',
    alt: 'Narsissit kukkivat laiturin kaiteella keväisen Pyhäselän rannalla illalla',
  },
  {
    id: 'kesa',
    label: 'Kesä',
    months: 'kesä–elokuu',
    hours: 'joka päivä 13–23',
    title: 'Löylyt ja uinti kesäillassa',
    text: 'Kesällä uidaan suoraan järvestä ja istutaan terassilla auringonlaskua katsellen. Juhannuksena sauna on perinteisesti auki yöhön asti.',
    points: ['Puutalkoot tuovat seuraavan talven polttopuut varastoon', 'Juhannuksena pidennetyt aukioloajat', 'Elo–syyskuussa saunan vuosihuolto'],
    image: 'laituri-kesailta',
    alt: 'Laituri ja punaiset kesäkukat auringonlaskussa Pyhäselän rannalla',
  },
  {
    id: 'syksy',
    label: 'Syksy',
    months: 'syys–marraskuu',
    hours: 'syyskuu 13–23, lokakuusta 13–22',
    title: 'Uusi uintikausi alkaa',
    text: 'Syksyllä vesi viilenee ja kausi vaihtuu: uusi uintikausi alkaa marraskuussa, jolloin jäsenet hakevat uuden kauden jäsenrannekkeen.',
    points: ['Vuosikokous syys–lokakuussa', 'Pikkujoulut ja rannekkeiden jako marraskuussa', 'Vesi kylmenee – avantokausi lähestyy'],
    image: 'sauna-syksy',
    alt: 'PAU:n hirsisauna syksyllä, maassa keltaisia lehtiä ja taustalla järvi',
  },
]

/* ─────────────── Gallery ─────────────── */

export type GallerySeason = 'talvi' | 'kevat' | 'kesa' | 'syksy'
export interface GalleryPhoto {
  image: ImageName
  alt: string
  caption: string
  season: GallerySeason
}

export const gallery: GalleryPhoto[] = [
  { image: 'hero-avanto', season: 'talvi', caption: 'Avanto auringonnousussa', alt: 'Avannon lämmitetyt portaat johtavat tummaan veteen, takana jäätynyt Pyhäselkä ja nouseva aurinko' },
  { image: 'sauna-talviyo', season: 'talvi', caption: 'Sauna talviyönä', alt: 'Lumen peittämä PAU:n sauna valaistuna talviyönä, kulkuväylä ja katulamppu' },
  { image: 'avanto-pakkaspaiva', season: 'talvi', caption: 'Pakkaspäivän avanto', alt: 'Avanto ja portaat sinisenä pakkaspäivänä lumisen järven keskellä' },
  { image: 'pikkujoulut-avanto', season: 'syksy', caption: 'Pikkujoulut 2025: uimassa valaistussa avannossa', alt: 'Uimari valaistussa avannossa marraskuun illan pimeydessä, portaat ja kaide etualalla' },
  { image: 'sauna-huurre', season: 'talvi', caption: 'Huurteinen aamu', alt: 'PAU:n sauna lumisena aamuna, aurinko nousee puiden takaa' },
  { image: 'avanto-yo', season: 'talvi', caption: 'Avanto illalla', alt: 'Valaistu avanto ja pelastusrengas talvi-illan pimeydessä' },
  { image: 'jaahiihto-latukahvio', season: 'talvi', caption: 'Pyhäselän jäähiihto 2026: latukahvio Hopeasaaressa', alt: 'Hiihtäjiä ja talkoolaisia nuotiopaikalla Hopeasaaren latukahviossa lumisessa metsässä' },
  { image: 'jaahiihto-hopeasaari', season: 'talvi', caption: 'Hopeasaaren latukahvio', alt: 'Ihmisiä laavun ja nuotion ympärillä Hopeasaaressa maaliskuussa' },
  { image: 'keinu-lumessa', season: 'talvi', caption: 'Saunan piha talvella', alt: 'Lumen peittämä keinu ja pöydät saunan pihalla, taustalla jäätynyt järvi' },
  { image: 'huurre-aurinko', season: 'talvi', caption: 'Pakkasaurinko', alt: 'Huurteiset pensaat ja matala talviaurinko rannalla' },
  { image: 'avanto-lumessa', season: 'talvi', caption: 'Avanto lumen keskellä', alt: 'Avanto ylhäältä katsottuna, portaiden kaiteet ja lumiset reunat' },
  { image: 'kevat-jaat', season: 'kevat', caption: 'Jäät lähtevät', alt: 'Rannan laituri ja kaide keväällä, järvellä vielä jäätä' },
  { image: 'kevat-narsissit', season: 'kevat', caption: 'Kevätilta laiturilla', alt: 'Narsissit laiturin kaiteella keväisessä illassa' },
  { image: 'sauna-kevatilta', season: 'kevat', caption: 'Sauna toukokuussa', alt: 'Sauna, jonka seinässä PAU-kyltti, polkupyörä ja rantakaide toukokuun illassa' },
  { image: 'laituri-kesailta', season: 'kesa', caption: 'Kesäilta laiturilla', alt: 'Punaiset kukat ja laiturin kaide auringonlaskussa' },
  { image: 'kesailta-terassi', season: 'kesa', caption: 'Lyhdyt terassilla', alt: 'Saunan terassi koristeltuna värikkäillä lyhdyillä ja krysanteemeilla, saunojia pöydän ääressä' },
  { image: 'kesailta-piha', season: 'kesa', caption: 'Yhteinen ilta saunan pihalla', alt: 'Saunojia ja grilli saunan pihalla kesäillassa' },
  { image: 'kesayo-pyhaselka', season: 'kesa', caption: 'Kesäyö Pyhäselällä', alt: 'Tyyni Pyhäselkä ja ruovikko kesäyön oranssissa valossa' },
  { image: 'puutalkoot', season: 'kesa', caption: 'Puutalkoot', alt: 'Talkoolaiset kantavat polttopuita puuvarastoon aurinkoisena päivänä' },
  { image: 'puuvarasto', season: 'kesa', caption: 'Talven puut varastossa', alt: 'Puuvarasto täynnä siististi pinottuja polttopuita' },
  { image: 'sauna-kyltti', season: 'kesa', caption: 'PAU-kyltti vuodelta 2001', alt: 'Saunan seinässä soikea PAU-kyltti ja kukkapenkki kesäillassa' },
  { image: 'sateenkaari', season: 'syksy', caption: 'Sateenkaari saunan yllä', alt: 'Kaksinkertainen sateenkaari PAU:n saunan yllä' },
  { image: 'sauna-syksy', season: 'syksy', caption: 'Syksyn lehdet', alt: 'Sauna syksyllä, keltaiset lehdet nurmikolla' },
  { image: 'syysilta-laituri', season: 'syksy', caption: 'Syysilta', alt: 'Rantaportti ja laituri pilvisenä syysiltana' },
  { image: 'lokakuu-laituri', season: 'syksy', caption: 'Lokakuun ilta', alt: 'Koivu ja laituri lokakuun illan pilvitaivaan alla' },
  { image: 'pikkujoulut-terassi', season: 'syksy', caption: 'Pikkujoulut 2025', alt: 'Jäseniä saunan terassilla ja telttakatoksen alla marraskuun pikkujouluissa' },
  { image: 'sauna-jarvelta', season: 'syksy', caption: 'Sauna järveltä nähtynä', alt: 'PAU:n sauna ja uimaportaat järven toiselta puolelta marraskuussa' },
]

export const seasonLabels: Record<GallerySeason, string> = { talvi: 'Talvi', kevat: 'Kevät', kesa: 'Kesä', syksy: 'Syksy' }
