import type { BusinessRules } from './types'

/**
 * Program business rules. In the design prototype these were exposed as
 * tweakable settings — centralised here so they can be adjusted in one place.
 */
export const BUSINESS_RULES: BusinessRules = {
  earnRate: 3, // points per 100 SAR
  minRedeem: 100, // minimum points per redemption
  maxEarnPerBooking: 10000, // cap on points earned per booking
}

/** Points expire after this many months of inactivity. */
export const EXPIRY_MONTHS = 24

/** localStorage key for persisted state. */
export const STORAGE_KEY = 'tg-loyalty-v1'
