/**
 * Keeps number ranges, times, dates, prices and phone numbers on one line ("19–21", "1.5.–30.9.",
 * "45 €", "040 773 5767"): a word joiner (U+2060) on both sides of a range dash and no-break spaces
 * elsewhere forbid a line break there (Prompt.md §4 "Word breaks").
 */
const WJ = '⁠'
const NBSP = ' '

export const nb = (text: string) =>
  text
    .replace(/([\d.])\s?–\s?(\d)/g, `$1${WJ}–${WJ}$2`)
    .replace(/(\d) (€|%|kpl|km|v\b)/g, `$1${NBSP}$2`)
    .replace(/(\d{3}) (\d{3}) (\d{4})/g, `$1${NBSP}$2${NBSP}$3`)
