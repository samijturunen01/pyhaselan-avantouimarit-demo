/**
 * News – the association's own announcements, migrated from its current website and Facebook page
 * (texts lightly formatted, no content changes). Newest first. In production the board needs an
 * easy way to publish these (docs/PROJECT_STATUS.md → production requirements).
 */
export type NewsTag = 'Aukioloajat' | 'Jäsenille' | 'Talkoot' | 'Tapahtumat'

export type NewsBlock = string | { list: string[] }

export interface NewsItem {
  id: string
  date: string // ISO
  title: string
  tag: NewsTag
  body: NewsBlock[]
}

export const news: NewsItem[] = [
  {
    id: 'jasenrannekkeet-joulukuu-2026',
    date: '2026-12-06',
    title: 'Jäsenrannekkeiden uudet jakopäivät',
    tag: 'Jäsenille',
    body: [
      'Uuden kauden jäsenrannekkeita jaetaan jälleen saunalla seuraavina ajankohtina:',
      { list: ['Ma 7.12. klo 19.00–21.00', 'Ti 8.12. klo 20.00–21.00', 'Ke 9.12. klo 18.00–19.30', 'To 10.12. klo 19.30–21.00'] },
      'Muistathan käydä hakemassa oman jäsenrannekkeesi, jos se on vielä noutamatta! Tervetuloa ja nähdään saunalla! ❤️',
    ],
  },
  {
    id: 'marraskuun-jasenkirje-2026',
    date: '2026-11-24',
    title: 'Marraskuun jäsenkirje: kiitos 25-vuotisjuhlan kävijöille',
    tag: 'Jäsenille',
    body: [
      '❤️ Lämmin kiitos kaikille saunan 25-vuotisjuhlan kävijöille! Päivän aikana vierailijoita kävi noin 80. Oli todella mukava nähdä tuttuja, vaihtaa kuulumisia, herkutella yhdessä ja viettää aikaa mukavan yhdessäolon merkeissä.',
      'Muistutus yhteisestä viihtyvyydestä ja turvallisuudesta: mikäli saunoja kohtaa toisen saunojan taholta minkäänlaista epäasiallista käytöstä tai puhetta, pyydämme ilmoittamaan asiasta viipymättä seuran hallitukselle sähköpostitse tai yhteydenottolomakkeella.',
      'Pidetään yhdessä huolta siitä, että sauna on kaikille viihtyisä, turvallinen ja mukava paikka. ❤️',
    ],
  },
  {
    id: 'vuosikokous-2026',
    date: '2026-10-17',
    title: 'Kutsu vuosikokoukseen 26.10.2026',
    tag: 'Jäsenille',
    body: [
      'Pyhäselän Avantouimarit ry:n sääntömääräinen vuosikokous pidetään maanantaina 26.10.2026 klo 18.00 Annan kahvilassa Taitokorttelissa, Koskikatu 1, Joensuu.',
      'Kokouksessa käsitellään sääntömääräisten asioiden lisäksi lämmitettyjen kulkuväylien uusimista turvallisuuden parantamiseksi. Esityslista ja muu kokousmateriaali lähetetään jäsenille sähköpostilla, ja ne ovat luettavissa myös saunan ilmoitustaululla. Kokouksessa kahvitarjoilu.',
    ],
  },
  {
    id: 'sauna-taas-auki-lokakuu-2026',
    date: '2026-10-15',
    title: 'Sauna on taas auki',
    tag: 'Aukioloajat',
    body: [
      'Sauna oli suljettuna 12.10. alkaen ilmanvaihtokoneen rikkoutumisen takia. Rikkoutunut tuloilmapuhallin on nyt uusittu, ja sauna on taas auki. Rentouttavia saunakäyntejä!',
    ],
  },
  {
    id: 'kesaaika-paattyy-2026',
    date: '2026-09-26',
    title: 'Saunan kesäaika päättyy 1.10.',
    tag: 'Aukioloajat',
    body: [
      'Saunan kesäaika on päättymässä. 1.10. alkaen sauna on avoinna päivittäin klo 13–22.',
      'Kauden loppu lähestyy, joten pyydämme ilmoittamaan ajoissa mahdollisista jäsenyyden muutoksista. Muutoksia voivat olla esimerkiksi siirtyminen opiskelijajäseneksi, jäsenyyden päättäminen tai välivuoden pitäminen. Päivitettyjen sääntöjen mukaan vapaavuosia voi olla vain yksi. Ajoissa tehdyt ilmoitukset helpottavat laskutuksen jälkeistä työmäärää.',
    ],
  },
  {
    id: 'huoltopaivat-ohi-2026',
    date: '2026-09-05',
    title: 'Huoltopäivät ovat ohi',
    tag: 'Talkoot',
    body: [
      '🔥 Sauna avautuu taas torstaina! Saunan remontti on nyt valmis:',
      { list: ['Lauteet ja terassi hiottu ja kyllästetty', 'Ulkokäytävä ja portaat pesty', 'Kiuas huollettu (tuhkaluukku ja kivet vaihdettu)', 'Ikkunat pesty', 'Lattialämmitystermostaatit uusittu'] },
      'Kiitos kaikille mukana olleille! Huom! Lauteet on öljytty, joten lauteet ja lattiat voivat olla hetken liukkaita – olethan varovainen.',
    ],
  },
  {
    id: 'vuosihuolto-2026',
    date: '2026-08-23',
    title: 'Saunan vuosihuolto 31.8.–2.9.2026',
    tag: 'Talkoot',
    body: [
      'Saunan perinteinen vuosihuolto järjestetään tänä vuonna 31.8.–2.9.2026 (ma–ke). Huollon aikana on tarkoitus tehdä muun muassa terassin pesu ja kyllästys, lauteiden hionta ja kyllästys, ikkunoiden pesu, kiuaskivien vaihto ja kiukaan huolto sekä saunan sisäoven vaihto.',
      'Talkoisiin tarvitaan jälleen aktiivista ja remonttitaitoista porukkaa mukaan. Talo tarjoaa talkooväen eväät ja juomat. Tervetuloa mukaan tekemään yhdessä!',
    ],
  },
  {
    id: 'puutalkoot-elokuu-2026',
    date: '2026-08-16',
    title: 'Kiitos puutalkoolaisille!',
    tag: 'Talkoot',
    body: [
      'Reippaalla porukalla koko kuorma saatiin puuvarastoon vain kahdessa tunnissa. Homma hoitui hyvässä hengessä ja vauhdikkaasti – juuri tällaista yhdessä tekemistä parhaimmillaan! Lisäksi sytyketuohia jäi yli – niitä saa tulla hakemaan vapaasti.',
    ],
  },
  {
    id: 'juhannus-2026',
    date: '2026-06-18',
    title: 'Juhannuksen aukioloajat',
    tag: 'Aukioloajat',
    body: [
      'Juhannuksen kunniaksi saunan aukioloaikoja pidennettiin:',
      { list: ['Pe 19.6. klo 13.00–02.00', 'La 20.6. klo 10.00–02.00'] },
      'Muistathan lähtiessäsi tarkistaa, että kaikki on kunnossa. Jos olet viimeinen lähtijä, huolehdi ystävällisesti, että valot on sammutettu, ikkunat suljettu ja ovi lukittu.',
    ],
  },
  {
    id: 'puutalkoot-kesakuu-2026',
    date: '2026-06-07',
    title: 'Puutalkoot saatiin pidettyä',
    tag: 'Talkoot',
    body: [
      'Kiitos kaikille osallistujille ja erityiskiitos Pyhäselän Urheilijoiden apujoukolle! Oli hyvä ja iloinen meininki: kaksi puukuormaa siirrettiin sisälle alle viidessä tunnissa.',
    ],
  },
  {
    id: 'kesakuun-jasenkirje-2026',
    date: '2026-05-23',
    title: 'Kesäkuun jäsenkirje',
    tag: 'Jäsenille',
    body: [
      'Puutavaraa on tulossa saunalle kahdessa erässä: ensimmäinen kuorma saapuu lauantai-iltana 6.6. ja toinen sunnuntaiaamuna 7.6.2026. Apua puiden siirtämiseen on tiedusteltu Pyhäselän Urheilijoilta.',
      'Tämän vuoden huoltoviikon ajankohtaa suunnitellaan siirrettäväksi elo–syyskuulle suunnitteilla olevan sähköliittymän päivityksen takia. Muita kuulumisia: saunan puuliiterin lattiat on korjattu, kiuas on korjattu hitsaamalla ja savuhormi on nuohottu.',
    ],
  },
  {
    id: 'kesaajat-2026',
    date: '2026-04-27',
    title: 'Saunan kesäajat 2026',
    tag: 'Aukioloajat',
    body: ['Saunan kesäaika alkaa toukokuun alussa ja jatkuu syyskuun loppuun: 1.5.–30.9.2026 sauna on auki joka päivä klo 13–23.'],
  },
  {
    id: 'jaahiihto-2026',
    date: '2026-03-08',
    title: 'Mukava jäähiihtopäivä Hopeasaaressa',
    tag: 'Tapahtumat',
    body: [
      'Pyhäselän jäähiihdossa seura piti perinteiseen tapaan latukahviota Reijolan Hopeasaaressa. Hiihtäjiä kävi pitämässä taukoa mukavaan tahtiin, ja päivän lopuksi saimme vielä auringonkin pilkistämään.',
      'Lämmin kiitos kaikille kävijöille ja järjestäjille – sekä erityiskiitos Reijolan asukasyhdistykselle yhteistyöstä! Kakut muuten katosivat niin nopeasti parempiin suihin, etteivät ne ehtineet edes kuviin.',
    ],
  },
  {
    id: 'jasenille-ja-lenkkeilijoille-2025',
    date: '2025-12-04',
    title: 'Ilmoitus jäsenille ja lenkkeilijöille',
    tag: 'Jäsenille',
    body: [
      'Jäsenranneke toimii jäsenyyden merkkinä, joten toivomme, että kaikki jäsenet hakevat sen mahdollisimman pian. Ranneke voidaan luovuttaa vain jäsenmaksun maksaneille. Sääntöjen mukaan maksamaton jäsenmaksu johtaa jäsenyyden päättymiseen kahden kuukauden kuluttua eräpäivästä.',
      'Hei lenkkeilijät! Mikäli kuljet metsän läpi saunalle, käytäthän polkua, joka tulee lentopallokentän nurkalle ja jatkuu tietä pitkin saunalle. Kodan takaa ei kannata oikaista, sillä reitti Mulon kodan kautta aktivoi kalastuskunnan hälytysjärjestelmän. Myös auton pysäköinti kodan vieressä olevalle parkkipaikalle aiheuttaa hälytyksen.',
    ],
  },
]

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d}.${m}.${y}`
}
