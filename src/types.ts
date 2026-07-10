export type Lang = 'ar' | 'en'

export type Route =
  | 'dashboard'
  | 'customers'
  | 'register'
  | 'earn'
  | 'redeem'
  | 'terms'
  | 'profile'

export type ProductType = 'package' | 'hotel' | 'program'

export type TxType = 'earn' | 'redeem'

export interface Customer {
  id: string
  name: string
  mobile: string
  email: string
  registeredAt: string
  balance: number
  lastActivity: string
  accessCode: string
}

export interface Transaction {
  id: string
  customerId: string
  date: string
  type: TxType
  ref: string
  value: number
  product: ProductType | ''
  bitrix: string
  trax: string
  /** Signed: positive for earn, negative for redeem. */
  points: number
  /** Running balance immediately after this transaction. */
  after: number
}

/** Business rules — mirror the tweakable props exposed in the prototype. */
export interface BusinessRules {
  /** Points earned per 100 SAR. */
  earnRate: number
  /** Minimum points per redemption. */
  minRedeem: number
  /** Max points earned per booking. */
  maxEarnPerBooking: number
}
