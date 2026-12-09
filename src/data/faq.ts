/**
 * Frequently asked questions – answers built only from the association's own published facts
 * (docs/CONTENT_SOURCES.md). Pure data: also used for FAQ structured data in src/routes.ts.
 */
export interface Faq {
  question: string
  answer: string
}

export const visitorFaq: Faq[] = [
  {
    question: 'Pitääkö saunavuoro varata etukäteen?',
    answer:
      'Ei tarvitse. Saunaan ei varata vuoroja: tule aukioloaikana ja maksa vierasmaksu paikan päällä. Ruuhkaisimpina aikoina (ti, to ja su klo 19–21) omaa saunomisvuoroa voi joutua odottamaan hetken.',
  },
  {
    question: 'Paljonko vierasmaksu on?',
    answer:
      'Aikuinen 8 € ja 7–17-vuotias 4 € kerralta. Alle 7-vuotiaat pääsevät huoltajansa seurassa maksutta. Vierasmaksulla ei ole aikarajaa – se on voimassa aukioloaikana.',
  },
  {
    question: 'Miten vierasmaksu maksetaan?',
    answer: 'Käteisellä saunan eteisen vierasmaksulippaaseen tai MobilePaylla, ePassilla tai Smartumilla.',
  },
  {
    question: 'Onko sauna varmasti auki, kun tulen?',
    answer:
      'Sauna on avoinna aukioloaikoina, kun paikalla on jäseniä – jäsenet lämmittävät saunan itse talkoohengessä. Jos haluat olla varma seurasta, tule ruuhka-aikaan: tiistaisin, torstaisin ja sunnuntaisin klo 19–21 saunalla on eniten väkeä.',
  },
  {
    question: 'Onko saunalla suihkut ja juomavettä?',
    answer:
      'Ei ole. Saunalla ei ole suihkuja tai muuta peseytymismahdollisuutta eikä juomakelpoista vettä. Ota juomavettä tai mehua mukaan – vesipullon voi myös ostaa saunalta 2 eurolla.',
  },
  {
    question: 'Mitä minun pitää ottaa mukaan?',
    answer:
      'Uimapuku, pyyhe ja laudeliina. Kertakäyttöisen laudeliinan saa saunalta 50 sentillä. Avantoon mennessä tossut tai villasukat suojaavat liukastumiselta, ja juotavaa kannattaa ottaa mukaan.',
  },
  {
    question: 'Voiko lapsia tuoda mukaan?',
    answer:
      'Voi. 7–17-vuotiaan vierasmaksu on 4 €, ja alle 7-vuotiaat pääsevät huoltajansa seurassa maksutta. Valvothan lasten avantouintia koko ajan.',
  },
  {
    question: 'Saako saunalla nauttia alkoholia?',
    answer: 'Ei. Alkoholi on ehdottomasti kielletty turvallisuussyistä, eikä saunan tiloissa myöskään tupakoida.',
  },
]

export const membershipFaq: Faq[] = [
  {
    question: 'Miksi jäseneksi pääsee jonon kautta?',
    answer:
      'Avantouinnin suosio on kasvanut, ja yleisen turvallisuuden vuoksi seuran jäsenmäärä on rajattu noin 430 jäseneen. Uudet jäsenhakemukset menevät jonoon, ja jonoa puretaan hakemusten saapumisjärjestyksessä sitä mukaa, kun jäsenpaikkoja vapautuu.',
  },
  {
    question: 'Mitä tapahtuu, kun olen lähettänyt hakemuksen?',
    answer: 'Kun jäsenpaikka vapautuu, lähetämme sinulle jäsenmaksulaskun ja ohjeet sähköpostitse. Jonotusaikana voit käydä saunalla vierasmaksulla.',
  },
  {
    question: 'Paljonko jäsenyys maksaa?',
    answer:
      'Kauden jäsenmaksu on aikuiselle 100 €, opiskelijalle 50 € ja 7–17-vuotiaalle 25 €. Ensimmäisenä vuonna maksetaan lisäksi liittymismaksu: aikuinen 45 € ja opiskelija 25 €. Kesken kauden liittyvän ensimmäinen jäsenmaksu on pienempi.',
  },
  {
    question: 'Milloin uintikausi alkaa?',
    answer: 'Uintikausi alkaa marraskuussa ja jatkuu lokakuun loppuun. Jäsenmaksulaskut lähetetään sähköpostitse kauden alussa.',
  },
  {
    question: 'Miten saan saunan avaimen?',
    answer:
      'Jäsenet saavat saunan avaimen 30 euron panttia vastaan. Lähetä sähköpostia osoitteeseen avanto@paury.fi. Maksettuasi laskun saat avaimen maksutositetta vastaan – sovi luovutuksesta seuran hallituksen jäsenen kanssa.',
  },
  {
    question: 'Mikä on jäsenranneke?',
    answer:
      'Ranneke on jäsenyyden merkki, ja sitä pidetään saunalla näkyvillä – kädessä, jalassa tai uimapukuun kiinnitettynä. Uuden kauden rannekkeet jaetaan jäsenmaksun maksaneille saunalla ilmoitettuina jakopäivinä.',
  },
  {
    question: 'Voinko pitää välivuoden?',
    answer:
      'Voit anoa välivuotta perustellusta syystä kirjallisesti hallitukselta kyseisen vuoden vuosikokoukseen mennessä. Välivuoden ajan olet vapautettu vuosimaksusta ja palautat uintipaikan avaimen. Välivuoden voi pitää enintään kerran.',
  },
  {
    question: 'Tarvitsevatko pienet lapset jäsenyyden?',
    answer: 'Alle 7-vuotiaat eivät tarvitse jäsenyyttä: he pääsevät huoltajansa seurassa saunaan maksutta.',
  },
  {
    question: 'Onko jäsenillä vakuutus?',
    answer: 'Ei ole. Seura ei ole vakuuttanut jäsenistöään, joten toimimme omalla vastuullamme. Suosittelemme tapaturmavakuutusta.',
  },
]
