import type { ReactNode } from 'react'
import { useStore } from '../store'
import { calcPts, fmtNum } from '../lib/format'

interface Row {
  label: string
  value: string
  color: string
}

function Dialog({
  title,
  hint,
  rows,
  cancelLabel,
  confirmLabel,
  confirmClass,
  onCancel,
  onConfirm,
}: {
  title: string
  hint: string
  rows: Row[]
  cancelLabel: string
  confirmLabel: string
  confirmClass: string
  onCancel: () => void
  onConfirm: () => void
}): ReactNode {
  const { dir } = useStore()
  return (
    <div className="tg-overlay" dir={dir} onClick={onCancel}>
      <div className="tg-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="tg-dialog-title">{title}</div>
        <div className="tg-dialog-hint">{hint}</div>
        <div className="tg-dialog-rows">
          {rows.map((r, i) => (
            <div className="tg-dialog-row" key={i}>
              <span className="tg-dialog-row-label">{r.label}</span>
              <span className="tg-dialog-row-value" style={{ color: r.color }}>
                {r.value}
              </span>
            </div>
          ))}
        </div>
        <div className="tg-dialog-actions">
          <button className="tg-btn tg-btn--ghost" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button className={confirmClass} onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export function Dialogs() {
  const { state, t, earnApply, earnCancel, redeemApply, redeemCancel } = useStore()
  const { customers, earn, redeem, earnOpen, redeemOpen } = state

  const ec = customers.find((c) => c.id === earn.customerId) || null
  const rc = customers.find((c) => c.id === redeem.customerId) || null

  return (
    <>
      {earnOpen && ec && (
        <Dialog
          title={t.confirmEarnTitle}
          hint={t.confirmHint}
          rows={buildEarnRows()}
          cancelLabel={t.cancel}
          confirmLabel={t.addBtn}
          confirmClass="tg-btn tg-btn--primary"
          onCancel={earnCancel}
          onConfirm={earnApply}
        />
      )}
      {redeemOpen && rc && (
        <Dialog
          title={t.confirmRedeemTitle}
          hint={t.confirmHint}
          rows={buildRedeemRows()}
          cancelLabel={t.cancel}
          confirmLabel={t.redeemBtn}
          confirmClass="tg-btn tg-btn--orange"
          onCancel={redeemCancel}
          onConfirm={redeemApply}
        />
      )}
    </>
  )

  function buildEarnRows(): Row[] {
    if (!ec) return []
    const earnPts = calcPts(earn.value)
    return [
      { label: t.hCustomer, value: ec.name, color: '#1A2B33' },
      { label: t.bookingRef, value: earn.ref, color: '#1A2B33' },
      { label: t.hValue, value: fmtNum(parseFloat(earn.value) || 0) + ' ' + t.sar, color: '#1A2B33' },
      { label: t.hProduct, value: t[`prod_${earn.product}` as const], color: '#1A2B33' },
      { label: 'Bitrix ID', value: earn.bitrix, color: '#1A2B33' },
      { label: 'Trax ID', value: earn.trax, color: '#1A2B33' },
      { label: t.ptsToAdd, value: '+' + fmtNum(earnPts), color: '#1E7A69' },
      { label: t.newBalance, value: fmtNum((ec.balance || 0) + earnPts), color: '#1A2B33' },
    ]
  }

  function buildRedeemRows(): Row[] {
    if (!rc) return []
    const rPts = Number(redeem.points) || 0
    return [
      { label: t.hCustomer, value: rc.name, color: '#1A2B33' },
      { label: t.currentBalance, value: fmtNum(rc.balance), color: '#1A2B33' },
      { label: 'Bitrix ID', value: redeem.bitrix, color: '#1A2B33' },
      { label: 'Trax ID', value: redeem.trax, color: '#1A2B33' },
      { label: t.ptsToRemove, value: '−' + fmtNum(rPts), color: '#B85B33' },
      { label: t.newBalance, value: fmtNum((rc.balance || 0) - rPts), color: '#1A2B33' },
    ]
  }
}
