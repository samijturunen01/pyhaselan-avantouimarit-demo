# PROJECT STATUS – Pyhäselän Avantouimarit ry

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Pyhäselän Avantouimarit ry (PAU), Y-tunnus 1714164-3 |
| Original website | https://www.paury.fi/ (WordPress) |
| Package | apollo |
| Languages | fi (+ a short English section on /vieraille, `lang="en"`) |
| Mode | demo |
| Repository | https://github.com/samijturunen01/pyhaselan-avantouimarit-demo |
| Live demo | https://samijturunen01.github.io/pyhaselan-avantouimarit-demo/ |
| Starter | Hades Design Technical Starter v2.4.1, initialised 2026-12-09 |

## Project-specific requirements and user instructions

- Prompt.md (Apollo, no package module). No additional user instructions.

## Conversion strategy

Primary goal: membership application (Flomembers: adult / student / child) with an honest
waiting-list statement (cap ~430). Secondary: first visit as a guest (8 € / 4 €, no booking),
directions, contact form by topic. Details: `docs/CONVERSION_STRATEGY.md`, measurement:
`docs/CONVERSION_MEASUREMENT.md`.

## Brand kit

- **Logo colours** (measured with `npm run brand:colors` from
  `paury.fi/wp-content/uploads/2022/10/cropped-PAU_logo_transparent.png`, confirmed on
  `2015/01/pau-png-logo.png`): blue **#255D91** (35 %), green **#208D3F** (9 %), white #FAFDFC.
  The logo is designed for a light background → light base (`snow`), dark navy sections for
  contrast (hero, page headers, reviews, footer).
- **Colour tokens** (`src/styles/index.css`):
  - `pau-blue` #255d91 – logo blue (links, buttons, rings, structure)
  - `pau-blue-deep` #173e63 – derived darker logo blue (hover)
  - `night` #0d2236 – derived: logo blue at night (dark sections, scrims)
  - `pau-green` #208d3f – logo green (drops, nav underline, large accents)
  - `green-ink` #1a7536 – derived logo green for the primary button (white text 5.8:1)
  - `ranneke` #8ab5ba – **brand in the wild**: the turquoise member wristband (measured from the
    association's Facebook photo); `ranneke-deep` #2e6f72 derived for text
  - `snow` #f4f8fa, `ice` #e7f0f3, `frost` #d3e2e8 – the logo's white tinted toward the blue;
    `ink` #10263a, `ink-soft` #46596b – text tinted toward the blue
- **Fonts**: display **Sofia Sans Condensed** (variable, 650–800, uppercase for H1/H2) – echoes the
  tall, condensed, hand-drawn humanist uppercase "PAU" letters; body **Sofia Sans** (same humanist
  family, highly readable, full Finnish support).
- **Motif** (from the logo's geometry): the **oval ring** (photo frames, step numbers, the hero
  reveal, the 112 button), the **double wave** (header/footer/section dividers, nav underline,
  drawn in the hero), the two **splash drops** (bullets, kicker marks).
- **Brand in the wild**: grey log sauna with white carved railings and the oval "PAU 2001" plaque,
  wooden pier railings, the lit ice hole with heated stairs, turquoise member wristbands, green
  party tent; the 2026 summer poster uses navy/green/brown.
- **Voice**: warm, relaxed, community "me" ("Pidämme huolen…", "Hyväksymme saunassamme jokaisen
  kävijän"), addresses the reader with *sinä* ("Muistathan", "otathan"), emoji hearts in member
  news. Phrases kept: "Nähdään saunalla!", "talkoohengen mukaisesti", "Yhteistyöllä saamme
  suuremman nautinnon harrastuksestamme!", "rennompaa ja stressittömämpää linjaa", "mukavan
  pehmeät mutta silti riittävät löylyt".

## Creative direction – "Avanto aukeaa"

- Hero composition:
  - Material inventory: ~120 own website photos (mostly 2364 × 1330 phone photos, landscapes of
    the shore, sauna and ice hole in every season) + 160 own Facebook photos (2048 px, events,
    talkoot, people). Proof = the place itself in all seasons + the community.
  - Material in the hero: yes – the sunrise ice-hole photo (IMG_2423, 2048 × 1536) is the single
    showpiece; it shows exactly what members get (the avanto with heated stairs on Pyhäselkä).
  - Candidates: (A) full-bleed photo with text over the calm water; (B) oversized headline + the
    photo in the logo's oval beside it; (C) headline with a four-season photo strip below.
  - Chosen: **A, refined** – on desktop the photo layer starts at 30 % of the width so the sun sits
    at ~64 % clear of the night-blue scrim; text on solid night at the left. Phones/tablets: photo
    band on top, text on a solid night panel below. B lost: the oval frame makes the showpiece
    small and the composition generic side-by-side; the oval is used for the reveal instead.
    C lost: variety is shown in "Vuosi saunalla" right below; a strip would push the CTA down.
  - The hero photo was enlarged 2× with Real-ESRGAN (4096 × 3072) and passed the 100 % checks
    (no text in the photo, smoother water, natural snow texture).
  - Measured by tests: hero photo, H1 and primary CTA in the first screen at 1366×768, 1280×720,
    390×844, 360×740 (`tests/site/pau.spec.ts`). No logo/frame in the hero (the reveal ring ends
    invisible); the header logo is checked not to be cut.
- Signature hero moment: **"Avanto aukeaa"** – on a fresh home load the photo opens through the
  logo's oval like an ice hole (clip-path ellipse), a white oval ring flashes and expands, and the
  logo's wave draws itself along the bottom (~1.4 s, CSS, `html.intro`). Text, CTAs and nav are
  in place from the first paint; reduced motion shows the final state.

## Pages

/ (Etusivu) · /vieraille · /jasenyys · /turvallisuus · /galleria · /seura · /seura/saannot ·
/ajankohtaista · /yhteystiedot (form first) · /tietosuojaseloste · 404.

Features: live open status (Europe/Helsinki, minute + visibilitychange, unit-tested), season
selector (same-height tabs, keyboard), gallery season filter + lightbox, verbatim Google reviews
with rating, contact form with topic preselection (`?aihe=`), click-to-load Google Maps, FAQ
accordions + FAQ JSON-LD, rules migrated in full, English visitor section, water temperature link.

## Current phase

Phase 14 – deployed and verified 9.12.2026: GitHub Actions CI + Deploy green (152 browser tests in CI), live site checked with `LIVE_URL=https://samijturunen01.github.io npx playwright test --project=desktop` (80 passed, 3 skipped); `/jasenyys` 200, unknown URL 404, `noindex` + "Konseptidemo" present.

## Completed

Research (website, Google, Facebook, YTJ, annual-meeting PDFs), brand kit, logo SVG, photo
pipeline (38 images), all pages, docs, customer report + PDF (visual QA passed), tests.

## Remaining / production requirements

- Customer confirmations: see `docs/CONTENT_SOURCES.md` → "To confirm".
- **News publishing for the board** (the current site is a CMS): choose e.g. a headless CMS / Git
  CMS or a Google Sheet feed for `src/data/news.ts` before production.
- Migrate the member-register privacy notice (or append it to the site's privacy page).
- Production: domain/DNS, HTTPS, Apps Script + invisible Turnstile (`npm run turnstile -- create`),
  privacy retention decision + approval, analytics with consent (optional), refresh Google reviews.
- Ask the club to update its Google Business Profile hours (shows 13–23 in winter).

## Design decisions

- Dark navy hero/page headers with white wave lines echo the logo (white oval, blue waves).
- Membership queue stated up front (honesty > urgency).
- Personal e-mail addresses of board members are not published (only association addresses and
  the chair's phone, which the association lists for urgent matters).

## Known issues

- None blocking. Holiday hours are not modelled in the live status (the hours card says so).

## Asset permissions

All photos are the association's own (website media library, own Facebook posts) – authorised by
Prompt.md §8. Details: `docs/ASSET_PROVENANCE.md`. No stock/AI photos.

## Testing status (9.12.2026)

`npm run validate` green: lint, typecheck, unit tests (incl. hours and nb), build, check-dist
(0 errors, 0 warnings), check:secrets, Playwright desktop + mobile + production-preview
(generic + `tests/site/pau.spec.ts` + `tests/site/wordbreak.spec.ts`).

## Next recommended action

Present the demo and `docs/REDESIGN_IMPROVEMENTS.pdf` to the club; collect the confirmations listed in the report.
