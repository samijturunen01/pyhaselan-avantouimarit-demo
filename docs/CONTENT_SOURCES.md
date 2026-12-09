# Content sources – Pyhäselän Avantouimarit ry

Internal research record (Prompt.md §2). All checks were made on **9.12.2026**.

## Sources

| Source | URL | What was used |
|---|---|---|
| Current website (WordPress) | https://www.paury.fi/ – all 19 pages and 110 posts read through the WordPress REST API (`/wp-json/wp/v2/pages`, `/posts`, `/media`) | Services, prices, hours, rules, history, safety, etiquette, news, photos, logo |
| Hinnasto page (modified 20.8.2026) | https://www.paury.fi/hinnasto/ | Membership, joining and guest fees, key deposit, payment methods |
| Yhteys page (modified 6.11.2026) | https://www.paury.fi/yhteys/ | Board roles 2026–2027, e-mail addresses, chair's phone, form topics |
| Säännöt page (rules in force 8.11.2025, updated 9/2026) | https://www.paury.fi/seura/saannot/ | Rules – migrated in full to `/seura/saannot` |
| Liittymislomakkeet page | https://www.paury.fi/liittymislomakkeet/ | Waiting list, Flomembers application links |
| Vieraille, Toiminta, Historia, Turvallisuus, Defibrillaattori, Saunaetiketti, English pages | paury.fi | Visitor information, history, safety, etiquette, English text |
| Talviuimarin ohjeet (PDF, 2025) | https://www.paury.fi/wp-content/uploads/2025/02/talviuimarin-ohjeet.pdf | The 8-point winter swimmer's guide – migrated to `/turvallisuus` |
| Annual meeting material 2026 (PDF) | https://www.paury.fi/wp-content/uploads/2026/11/Pyhaselan-avantouimarit-vuosikokous-2026.pdf | **Y-tunnus 1714164-3** (balance sheet, income statement, audit report), activity report 2025–2026, plan and fees 2026–2027 |
| Summer poster 2026 (PNG) | https://www.paury.fi/wp-content/uploads/2026/04/Kesaajat2026_15.png | 430 members, cap 430, queue 15 (April 2026), "Sauna on avoinna aukioloaikoina, kun paikalla on jäseniä" |
| Facebook page | https://www.facebook.com/pyhaselanavantouimarit – About, posts 11/2023–12/2026 (85 posts) and the page's own photo set (160 photos) read with Claude in Chrome | News not on the website (puutalkoot 7.6. and 16.8.2026, jäähiihto 8.3.2026), photos of events |
| Google Business Profile | "Pyhäselän Avantouimarit Ry / Avantosauna", place id `ChIJ61DZrkOPm0YRglz8Xe3E3Gc`, CID `0x469b8f43aed950eb:0x67dcc4ed5dfc5c82` (fetched through the Maps preloaded data request) | Category *Sauna*, address *Haapaniementie 51 a, 80330 Reijola*, coordinates 62.5471865, 29.8098432, rating **4,3 / 49 reviews**, five review texts, hours |
| PRH / YTJ open data API | https://avoindata.prh.fi/opendata-ytj-api/v3/companies | The association is **not** returned by the open API (name or ID search). The Y-tunnus comes from the association's own audited financial statements. |
| Flomembers application forms | edge.flomembers.com/pyhaselan-avantouimarit/… (adult, student, child) | All three respond (HTTP 200, title "Pyhäselän Avantouimarit ry – Lähetä hakemus") |
| Pyhäselkä water temperature (SYKE, vesi.fi) | https://www.vesi.fi/karttapalvelu/pikanakyma.html?suure=tw&jsonUrl=https://wwwi2.ymparisto.fi/i2/04/l043211001y/pikanakyma_tw.json&placename=Pyhäselkä | Linked in the current site top bar; responds (data updated 9.12.2026) – linked on /vieraille and in the footer |
| NHK documentary | https://vimeo.com/115593812 | Responds; title "NHK IceSwimming Document for PAU" |

## Verified facts used on the site

| Fact | Value | Source |
|---|---|---|
| Name, domicile | Pyhäselän Avantouimarit ry, Joensuu | Rules §1 |
| Business ID | 1714164-3 | Annual meeting PDF 2026 (tase, tuloslaskelma, toiminnantarkastuskertomus) |
| Address | Haapaniementie 51 a, 80330 Joensuu (Reijola), near the Reijola harbour, ~10 km south of Joensuu | Vieraille, Ajo-ohjeet, Toiminta pages; Google |
| E-mail | avanto@paury.fi (membership & general), talous@paury.fi (treasurer) | Yhteys page |
| Phone | Chair Hannu Melin 040 773 5767 – urgent technical matters by phone | Yhteys page; posts 8/2026, 2/2026 |
| Founded | 28.5.1998, 32 attendees, first chair Ossi Malinen | Historia |
| First sauna | 30 m² office barrack from Pyhäselkä municipality, first season opening 20.11.1998, 134 members in year one | Historia |
| Current sauna | Built by volunteers 2001 with EU Leader funding (139 000 mk), log frame at midsummer week, ~6 months, up to ~30 volunteers at once, "pitkälti toistatuhatta" hours, opened 26.10.2001 | Historia |
| Members | ~430, capped; waiting list, 5–30 people at times in 2025–2026; 50–100 swimmers daily in the winter season | Toiminta, English page (9/2026), poster 4/2026, activity report 2025–2026 |
| Hours | 1.5.–30.9. daily 13–23; 1.10.–30.4. daily 13–22. Door open when members are present | Posts 27.4.2026 and 26.9.2026, activity report, poster |
| Busy times | Tue, Thu, Sun 19–21 | Vieraille, English page |
| Guest fees | Adult 8 €, child 7–17 4 € (lowered to 4 € in 11/2025), under 7 free with guardian; no time limit | Hinnasto, post 5.11.2025, English page |
| Extras | Laudeliina 0,50 €, vesipullo 0,5 l 2 € | Hinnasto |
| Membership 2026–2027 | Adult 100 €, student 50 €, child 25 €; joining fee adult 45 €, student 25 €, child none; pro-rata first-season fees by month | Hinnasto, plan 2026–2027 (annual meeting 26.10.2026) |
| Key | 30 € deposit, request by e-mail, handed over against the receipt | Hinnasto |
| Payment | Guest fee: cash box in the entrance, MobilePay, ePassi, Smartum. Season fee: ePassi possible | Hinnasto, Saunaetiketti |
| Facilities | Wood-heated sauna, dressing rooms, wood store, outdoor toilet; no showers, no washing, no drinking water; heated walkway and stairs; ice-hole pumps in winter; defibrillator ZOLL AED Plus since 11/2022 | Vieraille, posts |
| Insurance | The association has not insured its members; accident insurance recommended | Turvallisuus, Saunaetiketti |
| Events | Puutalkoot (summer), vuosihuolto (Aug–Sep), vuosikokous (Sep–Oct), pikkujoulut & wristband days (Nov), Pyhäselän jäähiihto latukahvio Hopeasaari (Mar), extended midsummer and Christmas hours | Posts 2024–2026, activity report |
| Board 2026–2027 | Chair Hannu Melin; Jäsenasiat Minna Ratilainen; Tekniset asiat Hannu Melin; Yleiset asiat Kaisa Laitinen, Liisu Balk; Rahastonhoitaja Sakari Paukkunen; Verkkosivut ja tiedotus Olga Ershova | Yhteys page (modified 6.11.2026, after the annual meeting 26.10.2026) |
| NHK | Japanese NHK documentary on the club, ~20 min | Toiminta |

## Google reviews quoted (verbatim, original Finnish, 4–5 stars)

Overall rating 4,3, 49 reviews (checked 9.12.2026). Reviews link: https://search.google.com/local/reviews?placeid=ChIJ61DZrkOPm0YRglz8Xe3E3Gc

| Reviewer (shown as) | Stars | Date | Text |
|---|---|---|---|
| Ossi L. | 5 | 10/2024 | Kauniilla paikalla erinomainen sauna ja uintipaikka. Lauteilla tapaa mukavaa porukkaa ja juttua riittää. |
| Kaija I. | 5 | 8/2022 | Mukava, kotoisa paikka. Hyvät löylyt puulämmitteisessä saunassa. Mukavaa on pulahtaa Pyhäselkään ja nauttia olostaan. |
| Martti R. | 4 | 10/2018 | Saunatilat hyvät. Puulämmitteinen kiuas. Polku rantaan sekä portaat veteen lämmitettävät. Jäsenistö talkoohenkinen. Arvosana 9. |
| Venni R. | 4 | 1/2023 | Ihana tunnelmallinen ja rauhallinen sauna. Hyvät löylyt puulämmitteisessä saunassa ja avannossa mahtui uimaan kunnolla. Ainoo miinus suihkun puuttumisesta. |
| Pasi I. | 5 | 10/2023 | kiva paikka käydä löylyt ottamassa ja uimassa. uimaan helppo mennä valaistuksen ansiota.suosittelen💪👌 |

The quotes and the rating must be refreshed before production (e.g. Google Places API or a manual check).

## Conflicts and outdated information

| Topic | Conflict | Used on the site |
|---|---|---|
| Opening hours | Google Business Profile shows **13–23 every day** (summer hours); the club's own post 26.9.2026 says **13–22 from 1.10.** | 13–22 (winter) / 13–23 (summer). The club should update its Google hours. |
| Board roles | Post 5.11.2025 lists the 2025 roles (Paavo Takala technical, Niina Takala/Panu Hällström/Ville Tuononen general); the contact page (6.11.2026) lists Hannu Melin technical and Kaisa Laitinen/Liisu Balk general | The newer contact page. **Confirm.** |
| Old contact image | An image (2022) on the old site lists Mari Lundqvist as chair and other old contacts | Not used. |
| Avanto pumps | The visitor page asks guests to check the pumps are off; new air pumps (Bumppu Oy) were ordered in spring 2026 | Instruction kept. **Confirm it still applies to the new pumps.** |
| Member cap | 430 (2025–2026); the plan 2026–2027 proposes raising it to 450 | "noin 430" – **confirm whether the annual meeting raised the cap.** |
| Queue length | 15 people (poster 4/2026), 5–30 at times (activity report) | Not shown as a number. |
| Payment providers | The accounts list an Eazybreak fee; no page mentions Eazybreak | Not shown. **Confirm whether Eazybreak is accepted.** |
| Member discount | Aqua Action Finland 20 % (code, letter 1/2025) | Not shown (may have expired). **Confirm.** |
| Christmas 2026 hours | Not yet announced (2024 hours were extended) | The site says holiday hours may differ and are announced on the news page and Facebook. |

## To confirm with the customer

- Board roles 2026–2027 and whether personal e-mail addresses may be shown (the site shows only avanto@paury.fi, talous@paury.fi and the chair's phone).
- Member cap (430 or 450) and whether the queue wording is current.
- Avanto pump instruction with the new air pumps.
- Eazybreak and the Aqua Action member discount.
- Christmas and New Year 2026 hours.
- Where guests should park (only "do not park at the kota car park" is published).

## Content not migrated (not linked from the new site)

- Annual reports, balance sheets and meeting PDFs 2019–2026 (internal – the board decides what to publish).
- The association's member-register privacy notice (`/seura/tietosuojaseloste`, PDF 2024) – should be migrated as a separate page or appended to the site's privacy notice; it names the register's contact persons.
- Visitor statistics 2014–2018 (PDF/PNG) – outdated; the visitor counters installed in 6/2025 could feed a new statistics page.
- ZOLL AED Plus manuals (PDF) – the manufacturer's documents; the site shows the usage steps.
- Swedish and English versions of the winter swimmer's guide (PDF) – summarised in English on `/vieraille`.
- News before 12/2025 (archive).
- The video of the defibrillator (Tammed Oy) – third-party video.
