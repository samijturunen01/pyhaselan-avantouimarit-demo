/**
 * PROJECT ROUTE REGISTRY – Pyhäselän Avantouimarit ry (Apollo). Pure data: also read by Playwright,
 * Node scripts and the generic tests.
 *
 * Information architecture (docs/CONVERSION_STRATEGY.md): the home page leads to membership
 * (primary goal, with an honest waiting list) and to a first visit as a guest; Vieraille answers
 * everything a first-timer needs; Jäsenyys holds prices, the queue and the application; safety,
 * the club, the gallery and news build trust; Yhteystiedot opens with the form.
 */
import { site } from '../site.config'
import { faqJsonLd } from './core/seo/jsonld'
import { defineRoutes } from './core/routing/routes'
import { membershipFaq, visitorFaq } from './data/faq'

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Avanto ja puusauna Pyhäselän rannalla Joensuussa',
      description:
        'Pyhäselän Avantouimarit ry: puulämmitteinen sauna ja avanto Joensuun Reijolassa vuodesta 1998. Auki joka päivä, vierasmaksu 8 €. Hae jäseneksi.',
      nav: { label: 'Etusivu', order: 0 },
    },
    {
      id: 'visitors',
      path: '/vieraille',
      title: 'Tule saunomaan vieraana – ohjeet ensikertalaiselle',
      description:
        'Vierasmaksu 8 €, lapset 4 €. Mitä mukaan, milloin sauna on auki, miten maksat ja miten avantoon mennään turvallisesti. Haapaniementie 51 a, Joensuu.',
      nav: { label: 'Vieraille', order: 10 },
      jsonLd: () => [faqJsonLd(visitorFaq.map(({ question, answer }) => ({ question, answer })))],
    },
    {
      id: 'membership',
      path: '/jasenyys',
      title: 'Jäsenyys, jäsenmaksut ja jäsenhakemus',
      description:
        'Jäsenmaksu aikuisille 100 €, opiskelijoille 50 € ja lapsille 25 € kaudessa. Näin haet jäseneksi, miten jonotus toimii ja miten saat saunan avaimen.',
      nav: { label: 'Jäsenyys', order: 20 },
      jsonLd: () => [faqJsonLd(membershipFaq.map(({ question, answer }) => ({ question, answer })))],
    },
    {
      id: 'safety',
      path: '/turvallisuus',
      title: 'Avantouinnin turvallisuus ja saunaetiketti',
      description:
        'Talviuimarin ohjeet, avantouinnin turvallisuusohjeet, saunaetiketti ja saunan defibrillaattorin käyttö. Hätänumero 112.',
      nav: { label: 'Turvallisuus', order: 30 },
    },
    {
      id: 'gallery',
      path: '/galleria',
      title: 'Kuvagalleria – PAU:n sauna ja avanto vuoden ympäri',
      description:
        'Kuvia Pyhäselän Avantouimareiden saunalta ja avannolta talvesta kesään: auringonnousuja avannolla, talkoita, pikkujoulut ja latukahvio Hopeasaaressa.',
      nav: { label: 'Galleria', order: 40 },
    },
    {
      id: 'club',
      path: '/seura',
      title: 'Seura ja historia – talkoohengellä vuodesta 1998',
      description:
        'Pyhäselän Avantouimarit ry perustettiin 1998, ja nykyinen sauna rakennettiin talkoilla 2001. Historia, hallitus, tapahtumat ja seuran säännöt.',
      nav: { label: 'Seura', order: 50 },
    },
    {
      id: 'rules',
      path: '/seura/saannot',
      title: 'Pyhäselän Avantouimarit ry:n säännöt',
      description:
        'Yhdistyksen säännöt (voimassa 8.11.2025): tarkoitus, jäsenten oikeudet ja velvollisuudet, välivuosi, jäsenmaksut, hallitus ja vuosikokous.',
      breadcrumbLabel: 'Säännöt',
    },
    {
      id: 'news',
      path: '/ajankohtaista',
      title: 'Ajankohtaista – aukioloajat, tiedotteet ja talkoot',
      description:
        'Seuran tiedotteet: poikkeavat aukioloajat, jäsenrannekkeiden jakopäivät, talkoot, vuosikokous ja tapahtumat Pyhäselän Avantouimareiden saunalla.',
      nav: { label: 'Ajankohtaista', order: 60 },
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja yhteydenotto',
      description:
        'Ota yhteyttä Pyhäselän Avantouimareihin: avanto@paury.fi, puheenjohtaja 040 773 5767. Sauna osoitteessa Haapaniementie 51 a, 80330 Joensuu.',
      nav: { label: 'Yhteystiedot', order: 70 },
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      title: 'Tietosuojaseloste',
      description: 'Miten Pyhäselän Avantouimarit ry käsittelee verkkosivujen yhteydenottolomakkeella lähetettyjä tietoja.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle tai katso aukioloajat ja vierailuohjeet.',
    },
  ],
  site,
)
