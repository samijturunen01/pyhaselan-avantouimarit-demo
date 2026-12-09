# Asset provenance – Pyhäselän Avantouimarit ry

Internal record (Prompt.md §8). Checked 9.12.2026. Every photo on the site is the association's
own: from the media library of its current website or posted by the association itself on its
own Facebook page. Both are covered by the image and logo authorisation in Prompt.md §8. No stock
photos, AI-generated photos or third-party brand logos are used.

## Logo and brand files

| File | Source | Notes |
|---|---|---|
| `public/brand/pau-logo.svg` | https://www.paury.fi/wp-content/uploads/2022/10/cropped-PAU_logo_transparent.png (512 × 512, the best available original) | Recreated as SVG: the blue and green artwork traced with potrace (via `scripts/brand-trace.mjs` functions) after smoothing the source's stair-stepped edges; the outer oval ring drawn as an exact ellipse with the ring thickness measured from the artwork (22.5 px sides, 20 px top/bottom at 512 px). Compared side by side with the original: letter counters open, wave and both drops preserved, colours exact. |
| `public/favicon.svg`, `public/og.jpg` | Generated with `npm run brand:assets` from the logo SVG (+ the hero photo for the share image) | – |

## Photos

Raw downloads live in the git-ignored `source-assets/website-raw/` and `source-assets/facebook-raw/`
(with `photos.json`, the source list of the Facebook bundles). The copies below were made with
`npm run photos:prepare` (`photos.config.mjs`).

| Local file | Original source | Platform | Edits |
|---|---|---|---|
| `source-assets/original/website/avanto-portaat-auringonnousu.jpg` | https://www.paury.fi/wp-content/uploads/2022/11/IMG_2423.jpeg | Association website (media library) | enlarged 2× with Real-ESRGAN (realesrgan-x4plus), no content changes; original 2048 × 1536 |
| `source-assets/original/website/avanto-pakkaspaiva.jpg` | https://www.paury.fi/wp-content/uploads/2023/02/IMG_202302041418.jpeg | Association website (media library) | – |
| `source-assets/original/website/sauna-talviyo.jpg` | https://www.paury.fi/wp-content/uploads/2022/12/IMG_202212101750.jpeg | Association website (media library) | – |
| `source-assets/original/website/sauna-pau-kyltti-kesailta.jpg` | https://www.paury.fi/wp-content/uploads/2023/06/IMG_8509.jpeg | Association website (media library) | – |
| `source-assets/original/website/sauna-kevatilta.jpg` | https://www.paury.fi/wp-content/uploads/2024/05/IMG_202405181829.jpeg | Association website (media library) | – |
| `source-assets/original/website/laituri-kesailta-kukat.jpg` | https://www.paury.fi/wp-content/uploads/2024/07/IMG_202407162139.jpeg | Association website (media library) | – |
| `source-assets/original/website/sauna-syksy.jpg` | https://www.paury.fi/wp-content/uploads/2025/10/IMG_202510051608.jpeg | Association website (media library) | – |
| `source-assets/original/website/sauna-huurteinen-aamu.jpg` | https://www.paury.fi/wp-content/uploads/2025/12/IMG_3311.jpeg | Association website (media library) | – |
| `source-assets/original/website/avanto-yo-valaistu.jpg` | https://www.paury.fi/wp-content/uploads/2022/11/IMG_6506.jpeg | Association website (media library) | – |
| `source-assets/original/website/avanto-lumessa.jpg` | https://www.paury.fi/wp-content/uploads/2022/11/IMG_1358.jpeg | Association website (media library) | – |
| `source-assets/original/website/saunan-kiuas.jpg` | https://www.paury.fi/wp-content/uploads/2022/11/IMG_6130.jpeg | Association website (media library) | – |
| `source-assets/original/website/defibrillaattori.jpg` | https://www.paury.fi/wp-content/uploads/2022/11/ZOLL_AED.jpg | Association website (media library) | – |
| `source-assets/original/website/sauna-jarvelta-marraskuu.jpg` | https://www.paury.fi/wp-content/uploads/2024/11/IMG_6777-e1731253081214.jpeg | Association website (media library) | – |
| `source-assets/original/website/kevat-narsissit-laituri.jpg` | https://www.paury.fi/wp-content/uploads/2026/04/IMG_202604172047.jpeg | Association website (media library) | – |
| `source-assets/original/website/kevat-jaat-lahtevat.jpg` | https://www.paury.fi/wp-content/uploads/2024/04/IMG_2519.jpeg | Association website (media library) | – |
| `source-assets/original/website/kesayo-pyhaselka.jpg` | https://www.paury.fi/wp-content/uploads/2022/10/20210828_214046-scaled.jpg | Association website (media library) | – |
| `source-assets/original/website/pyyhkeet-kaiteella.jpg` | https://www.paury.fi/wp-content/uploads/2022/11/IMG_202008291847.jpeg | Association website (media library) | – |
| `source-assets/original/website/avanto-turvallisuuskyltti.jpg` | https://www.paury.fi/wp-content/uploads/2023/01/IMG_202212241227.jpeg | Association website (media library) | – |
| `source-assets/original/website/keinu-lumessa.jpg` | https://www.paury.fi/wp-content/uploads/2023/01/IMG_202212241229.jpeg | Association website (media library) | – |
| `source-assets/original/website/saunan-ovi-uudenvuodenaatto.jpg` | https://www.paury.fi/wp-content/uploads/2022/11/IMG_202012312225.jpeg | Association website (media library) | – |
| `source-assets/original/website/huurre-pakkasaurinko.jpg` | https://www.paury.fi/wp-content/uploads/2026/02/IMG_202602141505.jpeg | Association website (media library) | – |
| `source-assets/original/website/lammitetty-kulkuvayla-yo.jpg` | https://www.paury.fi/wp-content/uploads/2022/11/IMG_202111301907.jpeg | Association website (media library) | – |
| `source-assets/original/website/lampomittari-avannossa.jpg` | https://www.paury.fi/wp-content/uploads/2026/04/IMG_4738.jpeg | Association website (media library) | – |
| `source-assets/original/website/syysilta-laituri.jpg` | https://www.paury.fi/wp-content/uploads/2022/11/IMG_202109111934.jpeg | Association website (media library) | – |
| `source-assets/original/website/lokakuun-ilta-laituri.jpg` | https://www.paury.fi/wp-content/uploads/2020/10/lokakuu.jpg | Association website (media library) | – |
| `source-assets/original/facebook/pikkujoulut-2025-terassi.jpg` | https://www.facebook.com/photo/?fbid=1273915901433976 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/pikkujoulut-2025-avanto-yo.jpg` | https://www.facebook.com/photo/?fbid=1273916031433963 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/jaahiihto-2026-latukahvio.jpg` | https://www.facebook.com/photo/?fbid=1353692736789625 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/jaahiihto-2026-hopeasaari.jpg` | https://www.facebook.com/photo/?fbid=1353692553456310 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/puutalkoot.jpg` | https://www.facebook.com/photo/?fbid=1151647610327473 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/puuvarasto-taynna.jpg` | https://www.facebook.com/photo/?fbid=1432167818942116 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/jasenrannekkeet.jpg` | https://www.facebook.com/photo/?fbid=982159277276308 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/kesailta-terassi-lyhdyt.jpg` | https://www.facebook.com/photo/?fbid=914608547364715 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/kesailta-pihalla.jpg` | https://www.facebook.com/photo/?fbid=914608704031366 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/sateenkaari-saunan-ylla.jpg` | https://www.facebook.com/photo/?fbid=1116649927160575 | Association Facebook page (own post) | parked cars blurred and cropped out |
| `source-assets/original/facebook/sauna-marraskuu-2026.jpg` | https://www.facebook.com/photo.php?fbid=1588861946606035 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/liukastumisvaara-portaat.jpg` | https://www.facebook.com/photo/?fbid=1008524781306424 | Association Facebook page (own post) | – |
| `source-assets/original/facebook/auringonlasku-koivu.jpg` | https://www.facebook.com/photo/?fbid=914608350698068 | Association Facebook page (own post) | – |
Publication rights: authorised by the user for this demo (Prompt.md §8 "Image and logo usage
authorization"). People in the event photos appear in photos the association itself published.

## Not used

- Photos attached to Google reviews and other Google Maps photos (uploaded by visitors through
  `photos:gmm_android`, not by the business) – not authorised.
- Photos posted by other people on the Facebook page (comments, visitor posts).
- Google Street View.
- A close-up of people in the sauna (Facebook) – left out for privacy.
- The 2026 summer poster image – used only as an information source.
