import type { Lang, Transaction } from '../types'
import type { Strings } from '../i18n'
import { productKey } from '../i18n'
import { fmtDateTime, fmtNum } from './format'

/** View model for a single transaction row (dashboard + profile history). */
export interface TxRowView {
  date: string
  typeLabel: string
  typeBg: string
  typeColor: string
  ref: string
  value: string
  product: string
  bitrix: string
  trax: string
  pts: string
  ptsColor: string
  after: string
}

export function txRow(x: Transaction, t: Strings, lang: Lang): TxRowView {
  const earn = x.type === 'earn'
  return {
    date: fmtDateTime(x.date, lang),
    typeLabel: earn ? t.earn : t.redeem,
    typeBg: earn ? 'rgba(47,184,158,0.14)' : 'rgba(232,130,92,0.16)',
    typeColor: earn ? '#1E7A69' : '#B85B33',
    ref: x.ref || '—',
    value: earn ? fmtNum(x.value) + ' ' + t.sar : '—',
    product: earn && x.product ? t[productKey(x.product)] : '—',
    bitrix: x.bitrix,
    trax: x.trax,
    pts: (x.points > 0 ? '+' : '−') + fmtNum(Math.abs(x.points)),
    ptsColor: x.points > 0 ? '#1E7A69' : '#B85B33',
    after: fmtNum(x.after),
  }
}
