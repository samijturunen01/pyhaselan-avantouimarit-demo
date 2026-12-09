/**
 * Photos to prepare (npm run photos:prepare): copies the chosen raw photos to source-assets/original/
 * with descriptive names, blurring licence plates and other personal data first (Prompt.md §2 and §8).
 *
 * Sources (git-ignored raw folders, see docs/ASSET_PROVENANCE.md):
 *   website-raw/  – the association's own photos from the media library of its current website
 *   facebook-raw/ – photos the association posted on its own Facebook page
 *
 * Regions are [x0, y0, x1, y1] in the source photo's pixels (read with npm run photos:grid).
 */
const w = 'website-raw'
const f = 'facebook-raw'

export default {
  from: 'source-assets',
  to: 'source-assets/original',
  photos: [
    // Hero: enlarged 2× with Real-ESRGAN (original 2048 × 1536), no content changes
    { from: `${w}/2022_11_IMG_2423-2x.jpg`, to: 'website/avanto-portaat-auringonnousu.jpg' },
    { from: `${w}/2023_02_IMG_202302041418.jpeg`, to: 'website/avanto-pakkaspaiva.jpg' },
    { from: `${w}/2022_12_IMG_202212101750.jpeg`, to: 'website/sauna-talviyo.jpg' },
    { from: `${w}/2023_06_IMG_8509.jpeg`, to: 'website/sauna-pau-kyltti-kesailta.jpg' },
    { from: `${w}/2024_05_IMG_202405181829.jpeg`, to: 'website/sauna-kevatilta.jpg' },
    { from: `${w}/2024_07_IMG_202407162139.jpeg`, to: 'website/laituri-kesailta-kukat.jpg' },
    { from: `${w}/2025_10_IMG_202510051608.jpeg`, to: 'website/sauna-syksy.jpg' },
    { from: `${w}/2025_12_IMG_3311.jpeg`, to: 'website/sauna-huurteinen-aamu.jpg' },
    { from: `${w}/2022_11_IMG_6506.jpeg`, to: 'website/avanto-yo-valaistu.jpg' },
    { from: `${w}/2022_11_IMG_1358.jpeg`, to: 'website/avanto-lumessa.jpg' },
    { from: `${w}/2022_11_IMG_6130.jpeg`, to: 'website/saunan-kiuas.jpg' },
    { from: `${w}/2022_11_ZOLL_AED.jpg`, to: 'website/defibrillaattori.jpg' },
    { from: `${w}/2024_11_IMG_6777-e1731253081214.jpeg`, to: 'website/sauna-jarvelta-marraskuu.jpg' },
    { from: `${w}/2026_04_IMG_202604172047.jpeg`, to: 'website/kevat-narsissit-laituri.jpg' },
    { from: `${w}/2024_04_IMG_2519.jpeg`, to: 'website/kevat-jaat-lahtevat.jpg' },
    { from: `${w}/2022_10_20210828_214046-scaled.jpg`, to: 'website/kesayo-pyhaselka.jpg' },
    { from: `${w}/2022_11_IMG_202008291847.jpeg`, to: 'website/pyyhkeet-kaiteella.jpg' },
    { from: `${w}/2023_01_IMG_202212241227.jpeg`, to: 'website/avanto-turvallisuuskyltti.jpg' },
    { from: `${w}/2023_01_IMG_202212241229.jpeg`, to: 'website/keinu-lumessa.jpg' },
    { from: `${w}/2022_11_IMG_202012312225.jpeg`, to: 'website/saunan-ovi-uudenvuodenaatto.jpg' },
    { from: `${w}/2026_02_IMG_202602141505.jpeg`, to: 'website/huurre-pakkasaurinko.jpg' },
    { from: `${w}/2022_11_IMG_202111301907.jpeg`, to: 'website/lammitetty-kulkuvayla-yo.jpg' },
    { from: `${w}/2026_04_IMG_4738.jpeg`, to: 'website/lampomittari-avannossa.jpg' },
    { from: `${w}/2022_11_IMG_202109111934.jpeg`, to: 'website/syysilta-laituri.jpg' },
    { from: `${w}/2020_10_lokakuu.jpg`, to: 'website/lokakuun-ilta-laituri.jpg' },
    // Facebook: photos posted by the association on its own page
    { from: `${f}/pau-fb-057.jpg`, to: 'facebook/pikkujoulut-2025-terassi.jpg' },
    { from: `${f}/pau-fb-053.jpg`, to: 'facebook/pikkujoulut-2025-avanto-yo.jpg' },
    { from: `${f}/pau-fb-027.jpg`, to: 'facebook/jaahiihto-2026-latukahvio.jpg' },
    { from: `${f}/pau-fb-032.jpg`, to: 'facebook/jaahiihto-2026-hopeasaari.jpg' },
    { from: `${f}/pau-fb2-090.jpg`, to: 'facebook/puutalkoot.jpg' },
    { from: `${f}/pau-fb-015.jpg`, to: 'facebook/puuvarasto-taynna.jpg' },
    { from: `${f}/pau-fb2-129.jpg`, to: 'facebook/jasenrannekkeet.jpg' },
    { from: `${f}/pau-fb2-148.jpg`, to: 'facebook/kesailta-terassi-lyhdyt.jpg' },
    { from: `${f}/pau-fb2-143.jpg`, to: 'facebook/kesailta-pihalla.jpg' },
    { from: `${f}/pau-fb2-109.jpg`, to: 'facebook/sateenkaari-saunan-ylla.jpg', blur: [[0, 730, 400, 896]] },
    { from: `${f}/pau-fb-001.jpg`, to: 'facebook/sauna-marraskuu-2026.jpg' },
    { from: `${f}/pau-fb2-125.jpg`, to: 'facebook/liukastumisvaara-portaat.jpg' },
    { from: `${f}/pau-fb2-154.jpg`, to: 'facebook/auringonlasku-koivu.jpg' },
  ],
}
