import { useStore } from '../store'
import { fmtDate, fmtNum, expiryOf } from '../lib/format'
import { txRow } from '../lib/txRow'

export function CustomerProfile() {
  const { state, t, nav, goEarnHere, goRedeemHere } = useStore()
  const { customers, transactions, profileId, lang } = state

  const pc = customers.find((c) => c.id === profileId) || null

  if (!pc) {
    return (
      <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="tg-centered-card">
          <div style={{ color: '#5B6E75' }}>{t.notFound}</div>
          <button className="tg-btn tg-btn--ghost tg-btn--md" onClick={() => nav('customers')}>
            {t.backToCustomers}
          </button>
        </div>
      </section>
    )
  }

  const pTx = transactions
    .filter((x) => x.customerId === pc.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const stats = [
    { label: t.balancePts, value: fmtNum(pc.balance), color: '#2FB89E' },
    { label: t.balanceSar, value: fmtNum(pc.balance) + ' ' + t.sar, color: '#1A2B33' },
    { label: t.lastLbl, value: fmtDate(pc.lastActivity, lang), color: '#1A2B33' },
    { label: t.expiryLbl, value: fmtDate(expiryOf(pc), lang), color: '#B85B33' },
  ]

  const initial = pc.name.trim().charAt(0) || ''

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header card */}
      <div className="tg-profile-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, minWidth: 240 }}>
          <div className="tg-avatar">{initial}</div>
          <div>
            <div className="tg-profile-name">{pc.name}</div>
            <div className="tg-profile-meta">
              <span className="tg-ltr">{pc.mobile}</span> · {pc.email || '—'}
            </div>
            <div className="tg-profile-sub">
              {t.registeredLbl}: {fmtDate(pc.registeredAt, lang)}
            </div>
            <div className="tg-profile-sub">
              {t.codeLbl}:{' '}
              <span
                className="tg-ltr"
                style={{ fontWeight: 700, color: '#1E7A69', letterSpacing: 1 }}
              >
                {pc.accessCode || '—'}
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="tg-btn tg-btn--primary" onClick={() => goEarnHere(pc.id)}>
            {t.addBtn}
          </button>
          <button className="tg-btn tg-btn--orange" onClick={() => goRedeemHere(pc.id)}>
            {t.redeemBtn}
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="tg-stat-grid">
        {stats.map((k) => (
          <div key={k.label} className="tg-stat">
            <div className="tg-stat-label">{k.label}</div>
            <div className="tg-stat-value" style={{ color: k.color }}>
              {k.value}
            </div>
          </div>
        ))}
      </div>

      {/* History */}
      <div className="tg-card tg-card--clip">
        <div className="tg-section-title">{t.history}</div>
        {pTx.length > 0 ? (
          <div className="tg-scroll-x" style={{ paddingTop: 8 }}>
            <table className="tg-table">
              <thead>
                <tr>
                  <th className="tg-th" style={{ padding: '10px 16px' }}>{t.hDate}</th>
                  <th className="tg-th" style={{ padding: '10px 12px' }}>{t.hType}</th>
                  <th className="tg-th" style={{ padding: '10px 12px' }}>{t.hRef}</th>
                  <th className="tg-th" style={{ padding: '10px 12px' }}>{t.hValue}</th>
                  <th className="tg-th" style={{ padding: '10px 12px' }}>{t.hProduct}</th>
                  <th className="tg-th" style={{ padding: '10px 12px' }}>Bitrix ID</th>
                  <th className="tg-th" style={{ padding: '10px 12px' }}>Trax ID</th>
                  <th className="tg-th" style={{ padding: '10px 12px' }}>{t.hPoints}</th>
                  <th className="tg-th" style={{ padding: '10px 16px' }}>{t.hRunning}</th>
                </tr>
              </thead>
              <tbody>
                {pTx.map((x) => {
                  const r = txRow(x, t, lang)
                  return (
                    <tr key={x.id}>
                      <td className="tg-td" style={{ padding: '10px 16px', color: '#5B6E75' }}>
                        {r.date}
                      </td>
                      <td className="tg-td" style={{ padding: '10px 12px' }}>
                        <span
                          className="tg-badge"
                          style={{ background: r.typeBg, color: r.typeColor }}
                        >
                          {r.typeLabel}
                        </span>
                      </td>
                      <td className="tg-td" style={{ padding: '10px 12px', color: '#5B6E75' }}>
                        <span className="tg-ltr">{r.ref}</span>
                      </td>
                      <td className="tg-td" style={{ padding: '10px 12px' }}>{r.value}</td>
                      <td className="tg-td" style={{ padding: '10px 12px' }}>{r.product}</td>
                      <td className="tg-td" style={{ padding: '10px 12px', color: '#5B6E75' }}>
                        <span className="tg-ltr">{r.bitrix}</span>
                      </td>
                      <td className="tg-td" style={{ padding: '10px 12px', color: '#5B6E75' }}>
                        <span className="tg-ltr">{r.trax}</span>
                      </td>
                      <td className="tg-td" style={{ padding: '10px 12px' }}>
                        <span className="tg-ltr" style={{ fontWeight: 700, color: r.ptsColor }}>
                          {r.pts}
                        </span>
                      </td>
                      <td className="tg-td" style={{ padding: '10px 16px', fontWeight: 600 }}>
                        {r.after}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="tg-empty-msg">{t.noHistory}</div>
        )}
      </div>
    </section>
  )
}
