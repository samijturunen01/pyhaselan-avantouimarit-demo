/**
 * Word breaks (Prompt.md §4): no heading, button, label or key figure may overflow its box at the
 * narrowest phone width – with overflow-wrap left at "normal", an overflowing box is the only way a
 * long Finnish word could fail to fit. Also checks that no page scrolls sideways at 320 px.
 */
import { expect, test } from '@playwright/test'
import { pages, url } from '../starter/helpers'

test.skip(({ isMobile }) => isMobile, 'runs its own viewports once (desktop project)')

for (const width of [320, 360, 390, 768, 1024, 1366]) {
  test(`display text fits at ${width} px on every page`, async ({ browser }) => {
    test.setTimeout(90_000)
    const context = await browser.newContext({ viewport: { width, height: 740 }, reducedMotion: 'reduce' })
    const page = await context.newPage()
    const all: Record<string, string[]> = {}
    for (const route of pages) {
      await page.goto(url(route.path))
      const problems = await page.evaluate(() => {
        const out: string[] = []
        if (document.documentElement.scrollWidth > window.innerWidth + 1) {
          out.push(`page ${document.documentElement.scrollWidth}px wide`)
          for (const el of document.querySelectorAll<HTMLElement>('body *')) {
            const r = el.getBoundingClientRect()
            if (r.right > window.innerWidth + 1 && r.width > 0) out.push(`wide: ${el.tagName.toLowerCase()}.${String(el.className).slice(0, 50)} right=${Math.round(r.right)}`)
          }
        }
        for (const el of document.querySelectorAll<HTMLElement>('h1, h2, h3, .btn, .kicker, [data-nav] a, [role="tab"], dt, dd')) {
          if (el.offsetParent === null || el.closest('.sr-only')) continue
          if (el.scrollWidth > el.clientWidth + 1) out.push(`${el.tagName.toLowerCase()} "${el.textContent?.trim().slice(0, 40)}" ${el.scrollWidth}>${el.clientWidth}`)
        }
        return out
      })
      if (problems.length) all[route.path] = problems.slice(0, 8)
    }
    expect(all).toEqual({})
    await context.close()
  })
}
