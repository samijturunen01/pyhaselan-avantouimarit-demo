/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 * Every photo is the association's own (its website media library or its own Facebook page),
 * prepared with npm run photos:prepare – see docs/ASSET_PROVENANCE.md. No stock or AI photos.
 */
const w = 'source-assets/original/website'
const f = 'source-assets/original/facebook'
const std = [480, 720, 1000, 1400]

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  quality: 80,
  images: {
    // Hero – avanto stairs at sunrise (enlarged 2× with Real-ESRGAN, see ASSET_PROVENANCE)
    'hero-avanto': { file: `${w}/avanto-portaat-auringonnousu.jpg`, widths: [560, 800, 1100, 1500, 1920, 2560], quality: 78 },
    'avanto-pakkaspaiva': { file: `${w}/avanto-pakkaspaiva.jpg`, widths: [...std, 1900] },
    'sauna-talviyo': { file: `${w}/sauna-talviyo.jpg`, widths: [...std, 1900] },
    'sauna-kyltti': { file: `${w}/sauna-pau-kyltti-kesailta.jpg`, widths: std },
    'sauna-kevatilta': { file: `${w}/sauna-kevatilta.jpg`, widths: std },
    'laituri-kesailta': { file: `${w}/laituri-kesailta-kukat.jpg`, widths: std },
    'sauna-syksy': { file: `${w}/sauna-syksy.jpg`, widths: std },
    'sauna-huurre': { file: `${w}/sauna-huurteinen-aamu.jpg`, widths: [...std, 1900] },
    'avanto-yo': { file: `${w}/avanto-yo-valaistu.jpg`, widths: std },
    'avanto-lumessa': { file: `${w}/avanto-lumessa.jpg`, widths: std },
    'saunan-kiuas': { file: `${w}/saunan-kiuas.jpg`, widths: [400, 640, 900, 1200] },
    defibrillaattori: { file: `${w}/defibrillaattori.jpg`, widths: [400, 640, 900] },
    'sauna-jarvelta': { file: `${w}/sauna-jarvelta-marraskuu.jpg`, widths: [...std, 1900] },
    'kevat-narsissit': { file: `${w}/kevat-narsissit-laituri.jpg`, widths: std },
    'kevat-jaat': { file: `${w}/kevat-jaat-lahtevat.jpg`, widths: std },
    'kesayo-pyhaselka': { file: `${w}/kesayo-pyhaselka.jpg`, widths: [...std, 1900] },
    'pyyhkeet-kaiteella': { file: `${w}/pyyhkeet-kaiteella.jpg`, widths: [400, 640, 900, 1200] },
    'avanto-turvakyltti': { file: `${w}/avanto-turvallisuuskyltti.jpg`, widths: std },
    'keinu-lumessa': { file: `${w}/keinu-lumessa.jpg`, widths: std },
    'saunan-ovi-valot': { file: `${w}/saunan-ovi-uudenvuodenaatto.jpg`, widths: [400, 640, 900, 1200] },
    'huurre-aurinko': { file: `${w}/huurre-pakkasaurinko.jpg`, widths: std },
    'kulkuvayla-yo': { file: `${w}/lammitetty-kulkuvayla-yo.jpg`, widths: [400, 640, 900, 1200] },
    lampomittari: { file: `${w}/lampomittari-avannossa.jpg`, widths: std },
    'syysilta-laituri': { file: `${w}/syysilta-laituri.jpg`, widths: std },
    'lokakuu-laituri': { file: `${w}/lokakuun-ilta-laituri.jpg`, widths: std },
    'pikkujoulut-terassi': { file: `${f}/pikkujoulut-2025-terassi.jpg`, widths: std },
    'pikkujoulut-avanto': { file: `${f}/pikkujoulut-2025-avanto-yo.jpg`, widths: std },
    'jaahiihto-latukahvio': { file: `${f}/jaahiihto-2026-latukahvio.jpg`, widths: std },
    'jaahiihto-hopeasaari': { file: `${f}/jaahiihto-2026-hopeasaari.jpg`, widths: std },
    puutalkoot: { file: `${f}/puutalkoot.jpg`, widths: std },
    puuvarasto: { file: `${f}/puuvarasto-taynna.jpg`, widths: std },
    jasenrannekkeet: { file: `${f}/jasenrannekkeet.jpg`, widths: [400, 640, 900], crop: [0, 240, 1080, 1440] },
    'kesailta-terassi': { file: `${f}/kesailta-terassi-lyhdyt.jpg`, widths: std },
    'kesailta-piha': { file: `${f}/kesailta-pihalla.jpg`, widths: std },
    // Cropped right of the blurred, parked cars (x < 400)
    sateenkaari: { file: `${f}/sateenkaari-saunan-ylla.jpg`, widths: std, crop: [400, 0, 1648, 896] },
    'sauna-marraskuu': { file: `${f}/sauna-marraskuu-2026.jpg`, widths: std },
    liukastumisvaara: { file: `${f}/liukastumisvaara-portaat.jpg`, widths: [400, 640, 900] },
    'auringonlasku-koivu': { file: `${f}/auringonlasku-koivu.jpg`, widths: std },
  },
}
