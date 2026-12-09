import { describe, expect, it } from 'vitest'
import { helsinkiParts, hoursForMonth, openStatus } from './hours'

// Helsinki is UTC+2 in winter (EET) and UTC+3 in summer (EEST).
const winter = (d: string, hhmm: string) => new Date(`2026-${d}T${hhmm}:00+02:00`)
const summer = (d: string, hhmm: string) => new Date(`2026-${d}T${hhmm}:00+03:00`)

describe('opening hours', () => {
  it('uses summer hours from May to September and winter hours otherwise', () => {
    expect(hoursForMonth(4)).toEqual({ open: 13, close: 22 })
    expect(hoursForMonth(5)).toEqual({ open: 13, close: 23 })
    expect(hoursForMonth(9)).toEqual({ open: 13, close: 23 })
    expect(hoursForMonth(10)).toEqual({ open: 13, close: 22 })
    expect(hoursForMonth(12)).toEqual({ open: 13, close: 22 })
  })

  it('is open during the hours (winter)', () => {
    expect(openStatus(winter('12-09', '17:30'))).toMatchObject({ open: true, today: '13–22', text: 'Auki nyt – sulkeutuu klo 22' })
  })

  it('is closed before opening and names today', () => {
    expect(openStatus(winter('12-09', '09:15'))).toMatchObject({ open: false, text: 'Kiinni nyt – avautuu tänään klo 13' })
  })

  it('opens exactly at opening time and closes exactly at closing time', () => {
    expect(openStatus(winter('12-09', '13:00')).open).toBe(true)
    expect(openStatus(winter('12-09', '12:59')).open).toBe(false)
    expect(openStatus(winter('12-09', '21:59')).open).toBe(true)
    expect(openStatus(winter('12-09', '22:00')).open).toBe(false)
  })

  it('after closing names tomorrow', () => {
    expect(openStatus(winter('12-09', '22:30')).text).toBe('Kiinni nyt – avautuu huomenna klo 13')
  })

  it('is open on weekends too (open every day)', () => {
    // 12.12.2026 is a Saturday, 13.12.2026 a Sunday
    expect(helsinkiParts(winter('12-12', '15:00')).weekday).toBe(6)
    expect(openStatus(winter('12-12', '15:00')).open).toBe(true)
    expect(openStatus(winter('12-13', '21:30')).open).toBe(true)
  })

  it('uses summer time (EEST) and the summer closing hour', () => {
    expect(openStatus(summer('07-15', '22:30'))).toMatchObject({ open: true, today: '13–23', text: 'Auki nyt – sulkeutuu klo 23' })
    expect(openStatus(summer('07-15', '23:00')).open).toBe(false)
  })

  it('computes the status in Finnish time whatever the visitor’s time zone', () => {
    // 21:30 UTC = 23:30 in Helsinki (winter) → closed
    expect(openStatus(new Date('2026-12-09T21:30:00Z')).open).toBe(false)
    // 11:00 UTC = 13:00 in Helsinki → open
    expect(openStatus(new Date('2026-12-09T11:00:00Z')).open).toBe(true)
  })

  it('switches to winter hours on 1 October', () => {
    expect(openStatus(summer('09-30', '22:30')).open).toBe(true)
    expect(openStatus(summer('10-01', '22:30')).open).toBe(false)
  })
})
