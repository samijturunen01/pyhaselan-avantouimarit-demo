/**
 * Customer-specific browser tests for Pyhäselän Avantouimarit ry. The generic suite in
 * tests/starter covers routing, SEO, forms, privacy, a11y, cursor and responsiveness.
 */
import { expect, test, type Page } from '@playwright/test'
import { pages, ready, trackErrors, url } from '../starter/helpers'

const firstScreens = [
  { width: 1366, height: 768 },
  { width: 1280, height: 720 },
  { width: 390, height: 844 },
  { width: 360, height: 740 },
]

const box = (page: Page, selector: string) => page.locator(selector).first().evaluate((el) => el.getBoundingClientRect().toJSON() as DOMRect)

test('home: H1, value proposition, primary CTA and verified prices on first paint', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/'))
  await expect(page.locator('h1')).toHaveText(/Avanto ja puusauna Pyhäselän rannalla/)
  await expect(page.getByText('Tule löylyihin vieraana 8 eurolla tai hae jäseneksi.')).toBeVisible()
  await expect(page.locator('[data-hero]').getByRole('link', { name: /Hae jäseneksi/ })).toBeVisible()
  await expect(page.getByText('100 €').first()).toBeAttached()
  await ready(page)
  expect(errors).toEqual([])
})

for (const vp of firstScreens) {
  test(`home: hero photo, H1 and primary CTA are in the first screen at ${vp.width}×${vp.height}`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.goto(url('/'))
    await ready(page)
    const photo = await box(page, '[data-hero] .hero-photo')
    const h1 = await box(page, '#hero-title')
    const cta = await box(page, '[data-hero] a[href$="jasenyys#hae"]')
    const header = await box(page, 'header')
    expect(photo.top).toBeGreaterThanOrEqual(header.bottom - 1)
    // The photo layer itself is fully visible without scrolling.
    expect(photo.bottom).toBeLessThanOrEqual(vp.height + 1)
    expect(h1.bottom).toBeLessThanOrEqual(vp.height)
    expect(cta.bottom).toBeLessThanOrEqual(vp.height)
    // The logo in the header is never cut off.
    const logo = await box(page, 'header [data-home-link] img')
    expect(logo.top).toBeGreaterThanOrEqual(0)
    expect(logo.left).toBeGreaterThanOrEqual(0)
    expect(logo.bottom).toBeLessThanOrEqual(header.bottom)
    await context.close()
  })
}

test('home: "Avanto aukeaa" plays on a fresh load, never hides the headline and ends', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.locator('html')).toHaveClass(/intro/)
  expect(await page.locator('h1').evaluate((el) => getComputedStyle(el).opacity)).toBe('1')
  expect(await page.locator('[data-hero] a[href$="jasenyys#hae"]').evaluate((el) => getComputedStyle(el).opacity)).toBe('1')
  await ready(page)
  await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 4000 })
  // Internal navigation back home does not replay it.
  await page.locator('[data-nav="main"] a[href$="/vieraille"], [data-nav="mobile"] a[href$="/vieraille"]').first().evaluate((a) => (a as HTMLAnchorElement).click())
  await expect(page).toHaveURL(/vieraille/)
  await page.locator('header [data-home-link]').click()
  await expect(page.locator('h1')).toHaveText(/Avanto ja puusauna/)
  await expect(page.locator('html')).not.toHaveClass(/intro/)
})

test('open status follows Finnish time: open in the afternoon, closed late in the evening', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-09T15:00:00+02:00'))
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  await expect(page.locator('[data-open-status="open"]').first()).toContainText('Auki nyt – sulkeutuu klo 22')

  await page.clock.setFixedTime(new Date('2026-12-09T22:30:00+02:00'))
  await page.reload()
  await ready(page)
  await expect(page.locator('[data-open-status="closed"]').first()).toContainText('avautuu huomenna klo 13')
})

test('open status changes at closing time without a reload', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-09T21:59:00+02:00') })
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  await expect(page.locator('[data-open-status]').first()).toHaveAttribute('data-open-status', 'open')
  await page.clock.runFor(70_000)
  await expect(page.locator('[data-open-status]').first()).toHaveAttribute('data-open-status', 'closed')
})

test('season selector keeps the same height: nothing below moves (click and keyboard)', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const selector = page.locator('[data-season-selector]')
  await selector.scrollIntoViewIfNeeded()
  const below = page.locator('#arviot-heading')
  const tabs = selector.getByRole('tab')
  const start = (await below.boundingBox())!.y
  for (let i = 0; i < (await tabs.count()); i++) {
    await tabs.nth(i).click()
    await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
    expect(Math.abs((await below.boundingBox())!.y - start)).toBeLessThan(1)
  }
  await tabs.first().click()
  await tabs.first().press('End')
  await expect(tabs.last()).toHaveAttribute('aria-selected', 'true')
  await tabs.last().press('ArrowRight')
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  expect(Math.abs((await below.boundingBox())!.y - start)).toBeLessThan(1)
})

test('season selector is not a service list: hovering a tab changes nothing', async ({ page, isMobile }) => {
  test.skip(isMobile, 'mouse hover only')
  await page.goto(url('/'))
  await ready(page)
  const tabs = page.locator('[data-season-selector]').getByRole('tab')
  await tabs.nth(2).hover()
  await page.waitForTimeout(250)
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await expect(page.locator('[data-season-selector] [role="tabpanel"]:not([inert])')).toHaveCount(1)
  await expect(page.locator('[data-season-selector] [role="tabpanel"]:not([inert]) h3')).toHaveText('Avantokausi on parhaimmillaan')
})

test('contact: the inquiry form is the first content after the page heading', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  const order = await page.locator('#main').evaluate((main) =>
    [...main.children].map((el) => (el.hasAttribute('data-page-header') ? 'page-header' : el.tagName.toLowerCase() + (el.id ? `#${el.id}` : ''))),
  )
  expect(order[0]).toBe('page-header')
  expect(order[1]).toBe('section#lomake')
})

test('contact: ?aihe= preselects the topic and a demo submission says nothing was sent', async ({ page }) => {
  await page.goto(url('/yhteystiedot?aihe=avain#lomake'))
  await ready(page)
  const form = page.locator('form[data-form="contact"]')
  await expect(form.locator('select[name="aihe"]')).toHaveValue('avain')
  const origin = new URL(page.url()).origin
  const external: string[] = []
  page.on('request', (r) => {
    if (new URL(r.url()).origin !== origin) external.push(r.url())
  })
  await form.getByLabel('Nimi').fill('Testi Henkilö')
  await form.getByLabel('Sähköposti').fill('testi@example.com')
  await form.getByLabel('Viesti').fill('Haluaisin saunan avaimen ensi viikolla.')
  await form.getByRole('button', { name: 'Lähetä viesti' }).click()
  await expect(page.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(external).toEqual([])
})

test('contact: errors keep the input and offer another way to get in touch', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const form = page.locator('form[data-form="contact"]')
  await form.getByLabel('Nimi').fill('Testi')
  await form.getByRole('button', { name: 'Lähetä viesti' }).click()
  await expect(page.locator('[data-error-summary]')).toBeVisible()
  await expect(form.getByLabel('Nimi')).toHaveValue('Testi')
  await expect(form.getByRole('link', { name: 'avanto@paury.fi' })).toBeVisible()
})

test('membership: the three applications open the association’s member register in a new tab', async ({ page }) => {
  await page.goto(url('/jasenyys'))
  const links = page.locator('#hae a[href*="flomembers.com/pyhaselan-avantouimarit"]')
  await expect(links).toHaveCount(3)
  for (const kind of ['adult', 'student', 'child']) {
    const link = page.locator(`#hae a[href$="/${kind}"]`)
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', /noopener/)
  }
  await expect(page.getByText('Jäsenmäärä on rajattu – hakemukset menevät jonoon')).toBeVisible()
})

test('gallery: season filter and an accessible lightbox', async ({ page }) => {
  await page.goto(url('/galleria'))
  await ready(page)
  const items = page.locator('[data-gallery] > li')
  const all = await items.count()
  await page.getByRole('button', { name: /^Kesä/ }).click()
  await expect(page.getByRole('button', { name: /^Kesä/ })).toHaveAttribute('aria-pressed', 'true')
  const summer = await items.count()
  expect(summer).toBeGreaterThan(0)
  expect(summer).toBeLessThan(all)
  const first = items.first().getByRole('button')
  await first.click()
  const dialog = page.locator('dialog.lightbox')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(dialog.getByText(`2 / ${summer}`)).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(first).toBeFocused()
})

test('map: nothing loads from Google before the visitor asks', async ({ page }) => {
  const google: string[] = []
  page.on('request', (r) => {
    if (/google\./.test(new URL(r.url()).hostname)) google.push(r.url())
  })
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  expect(google).toEqual([])
  await page.getByRole('button', { name: 'Näytä kartta' }).click()
  await expect(page.locator('iframe[src*="google.com/maps"]')).toHaveAttribute('src', /62\.547/)
  await expect(page.getByRole('link', { name: /Katso reittiohjeet/ })).toHaveAttribute('href', /google\.com\/maps\/dir/)
})

test('safety: emergency number and defibrillator instructions', async ({ page }) => {
  await page.goto(url('/turvallisuus'))
  await expect(page.locator('a[href="tel:112"]')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'ZOLL AED Plus – toimi näin' })).toBeVisible()
  await expect(page.locator('#saunaetiketti li')).toHaveCount(10)
})

test('no page links to or loads anything from the old website (e-mail addresses are fine)', async ({ page }) => {
  for (const route of pages) {
    await page.goto(url(route.path))
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('[href], [src], [srcset]')]
        .flatMap((el) => [el.getAttribute('href'), el.getAttribute('src'), el.getAttribute('srcset')])
        .filter((v): v is string => Boolean(v) && /paury\.fi/i.test(v as string) && !/^mailto:/i.test(v as string)),
    )
    expect(bad, route.path).toEqual([])
  }
})
