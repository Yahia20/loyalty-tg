import type { Customer, Lang } from '../types'
import { BUSINESS_RULES, EXPIRY_MONTHS } from '../config'

const EM_DASH = '—'

/** Group-format a number with Latin digits (matches prototype's en-US). */
export function fmtNum(n: number | string): string {
  return (Number(n) || 0).toLocaleString('en-US')
}

/** Date only — day / short month / year, Latin digits in both languages. */
export function fmtDate(d: string | Date | null | undefined, lang: Lang): string {
  if (!d) return EM_DASH
  try {
    return new Intl.DateTimeFormat(
      lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB',
      { day: 'numeric', month: 'short', year: 'numeric' },
    ).format(new Date(d))
  } catch {
    return new Date(d).toLocaleDateString()
  }
}

/** Date + time — used in transaction logs. */
export function fmtDateTime(d: string | Date | null | undefined, lang: Lang): string {
  if (!d) return EM_DASH
  try {
    return new Intl.DateTimeFormat(
      lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB',
      { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' },
    ).format(new Date(d))
  } catch {
    return new Date(d).toLocaleString()
  }
}

/** Points expiry date: last activity + N months. */
export function expiryOf(c: Customer): Date {
  const d = new Date(c.lastActivity)
  d.setMonth(d.getMonth() + EXPIRY_MONTHS)
  return d
}

/**
 * Normalise a Saudi mobile number to the canonical 05XXXXXXXX form.
 * Strips non-digits, handles 00966 / 966 country prefixes and bare 5XXXXXXXX.
 */
export function normMobile(v: string): string {
  let d = String(v || '').replace(/\D/g, '')
  if (d.indexOf('00966') === 0) d = d.slice(5)
  if (d.indexOf('966') === 0) d = d.slice(3)
  if (d.indexOf('5') === 0 && d.length === 9) d = '0' + d
  return d
}

/**
 * Points earned for a booking value: earnRate per 100 SAR, floored, capped at
 * maxEarnPerBooking. Returns 0 for non-positive / invalid values.
 */
export function calcPts(value: string | number): number {
  const v = parseFloat(String(value))
  if (!isFinite(v) || v <= 0) return 0
  return Math.min(
    BUSINESS_RULES.maxEarnPerBooking,
    Math.floor((v * BUSINESS_RULES.earnRate) / 100),
  )
}

/** Generate a 6-digit customer access code. */
export function genCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000))
}
