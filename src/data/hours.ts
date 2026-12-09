/**
 * Opening hours of the PAU sauna and the live open status (Prompt.md §7 "Live open status").
 *
 * Verified: summer time 1.5.–30.9. every day 13–23 ("Saunan kesäajat 2026", 27.4.2026), otherwise
 * every day 13–22 ("Saunan kesäaika on päättymässä 1.10.2026", 26.9.2026). The door is open during
 * the opening hours when members are present. Holiday hours are announced separately.
 *
 * Pure functions – the status is always computed in Finnish time (Europe/Helsinki), whatever the
 * visitor's own time zone, and only in the browser (OpenStatus renders nothing on the server).
 */

export interface DayHours {
  open: number
  close: number
}

export const SUMMER = { fromMonth: 5, toMonth: 9, hours: { open: 13, close: 23 } } as const
export const WINTER_HOURS: DayHours = { open: 13, close: 22 }

/** The visible list (same data as the status). */
export const hoursList = [
  { label: 'Talviaika 1.10.–30.4.', days: 'joka päivä', time: `${WINTER_HOURS.open}–${WINTER_HOURS.close}` },
  { label: 'Kesäaika 1.5.–30.9.', days: 'joka päivä', time: `${SUMMER.hours.open}–${SUMMER.hours.close}` },
] as const

export interface HelsinkiParts {
  year: number
  month: number
  day: number
  weekday: number // 0 = Sunday
  minutes: number // minutes since local midnight
}

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Helsinki',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  weekday: 'short',
  hourCycle: 'h23',
})
const WD: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

export function helsinkiParts(date: Date): HelsinkiParts {
  const p = Object.fromEntries(fmt.formatToParts(date).map((x) => [x.type, x.value]))
  return {
    year: Number(p.year),
    month: Number(p.month),
    day: Number(p.day),
    weekday: WD[p.weekday as string] ?? 0,
    minutes: Number(p.hour) * 60 + Number(p.minute),
  }
}

/** Opening hours of a calendar day (month 1–12). */
export function hoursForMonth(month: number): DayHours {
  return month >= SUMMER.fromMonth && month <= SUMMER.toMonth ? SUMMER.hours : WINTER_HOURS
}

export interface OpenStatus {
  open: boolean
  /** Today's hours, e.g. "13–22". */
  today: string
  /** Finnish sentence for the badge. */
  text: string
}

const addDays = (p: HelsinkiParts, n: number) => {
  const d = new Date(Date.UTC(p.year, p.month - 1, p.day + n))
  return { month: d.getUTCMonth() + 1, weekday: d.getUTCDay() }
}

export function openStatus(now: Date): OpenStatus {
  const p = helsinkiParts(now)
  const h = hoursForMonth(p.month)
  const today = `${h.open}–${h.close}`
  const openAt = h.open * 60
  const closeAt = h.close * 60
  if (p.minutes >= openAt && p.minutes < closeAt) {
    return { open: true, today, text: `Auki nyt – sulkeutuu klo ${h.close}` }
  }
  if (p.minutes < openAt) {
    return { open: false, today, text: `Kiinni nyt – avautuu tänään klo ${h.open}` }
  }
  // After closing: the next opening is tomorrow (open every day).
  const next = addDays(p, 1)
  const nh = hoursForMonth(next.month)
  return { open: false, today, text: `Kiinni nyt – avautuu huomenna klo ${nh.open}` }
}

