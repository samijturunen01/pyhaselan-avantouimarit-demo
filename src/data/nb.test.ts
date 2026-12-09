import { describe, expect, it } from 'vitest'
import { nb } from './nb'

const WJ = '⁠'
const NBSP = ' '

describe('nb (no line breaks inside ranges, prices and phone numbers)', () => {
  it('joins number ranges and dates with word joiners', () => {
    expect(nb('klo 19–21')).toBe(`klo 19${WJ}–${WJ}21`)
    expect(nb('Talviaika 1.10.–30.4.')).toBe(`Talviaika 1.10.${WJ}–${WJ}30.4.`)
  })
  it('keeps amounts and units together', () => {
    expect(nb('liittymismaksu 45 €')).toBe(`liittymismaksu 45${NBSP}€`)
    expect(nb('Lapsi 7–17 v')).toBe(`Lapsi 7${WJ}–${WJ}17${NBSP}v`)
  })
  it('keeps phone numbers on one line', () => {
    expect(nb('040 773 5767')).toBe(`040${NBSP}773${NBSP}5767`)
  })
  it('leaves word ranges alone', () => {
    expect(nb('marras–maaliskuu')).toBe('marras–maaliskuu')
  })
})
