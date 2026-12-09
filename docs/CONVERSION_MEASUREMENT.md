# Conversion measurement – Pyhäselän Avantouimarit ry

Internal (Prompt.md §15). Nothing is measured in the demo: no analytics, pixels or tracking cookies
are active. The events below are already wired through the starter's `track()` (a safe no-op until
a consented analytics provider is configured in production).

## Primary conversion metric

Clicks on a membership application (`cta_click` with `label = hakemus_aikuinen | hakemus_opiskelija | hakemus_lapsi`,
`location = membership_apply`). The real conversion – a completed application – happens in
Flomembers; compare monthly clicks with the number of new applications the membership secretary
receives. A click is not a member.

## Secondary metrics

| Event | Meaning |
|---|---|
| `cta_click` (`hae_jaseneksi`, `vierailu`, `toissijainen`, `google_arvostelut`) with `location` | Which CTA and section moves visitors |
| `directions_click` | Intent to visit (guest or member) |
| `map_load` | Map opened (click-to-load) |
| `phone_click`, `email_click` (with `location`) | Direct contact |
| `form_start`, `form_validation_error`, `form_submit_success` | Contact form funnel (production only) |

No personal data is sent in events (the starter sanitises parameters).

## Baseline

No lab speed baseline was measured for the demo, and the current website has no analytics the
redesign could be compared with. Useful offline baselines the club already has: guest-fee income
(9 159 € in 2025–2026), the visitor counters installed 6/2025, the queue length (5–30), and the
number of e-mail questions about hours and membership.

## Implementation requirements (production)

- Choose GA4 or a privacy-friendly alternative; build the consent UI (starter: `useConsent`,
  `setConsent`); analytics loads only after consent.
- Set `integrations.analytics.selected` and `ANALYTICS_ID` in production only.
- Update the privacy notice (generated automatically when analytics is active).

## Future optimisation (evaluate with real data)

- Hero wording: membership-first vs. guest-first.
- Whether the queue statement changes application volume or quality.
- Use of the live open status vs. "is it open?" e-mails.
- Mobile directions clicks by time of day.
- A news/announcement workflow the board can use without the developer (see PROJECT_STATUS).
