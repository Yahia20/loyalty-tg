import { useStore } from '../store'
import { fmtNum } from '../lib/format'
import { txRow } from '../lib/txRow'

export function Dashboard() {
  const { state, t, nav } = useStore()
  const { customers, transactions, lang } = state

  const issued = transactions
    .filter((x) => x.type === 'earn')
    .reduce((a, x) => a + x.points, 0)
  const redeemed = transactions
    .filter((x) => x.type === 'redeem')
    .reduce((a, x) => a - x.points, 0)
  const liability = customers.reduce((a, c) => a + c.balance, 0)

  const kpis = [
    { label: t.kCustomers, value: fmtNum(customers.length), color: '#1A2B33' },
    { label: t.kIssued, value: fmtNum(issued), color: '#1E7A69' },
    { label: t.kRedeemed, value: fmtNum(redeemed), color: '#B85B33' },
    { label: t.kLiability, value: fmtNum(liability) + ' ' + t.sar, color: '#1A2B33' },
  ]

  const byDate = transactions
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  const recent = byDate.slice(0, 8).map((x) => {
    const c = customers.find((cc) => cc.id === x.customerId)
    return { ...txRow(x, t, lang), cust: c ? c.name : '—', id: x.id, customerId: x.customerId }
  })

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* KPIs */}
      <div className="tg-kpi-grid">
        {kpis.map((k) => (
          <div key={k.label} className="tg-kpi">
            <div className="tg-kpi-head">
              <span className="tg-kpi-dot" style={{ background: k.color }} />
              <span className="tg-kpi-label">{k.label}</span>
            </div>
            <div className="tg-kpi-value" style={{ color: k.color }}>
              {k.value}
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="tg-qa-grid">
        <button className="tg-qa tg-qa--teal" onClick={() => nav('register')}>
          <div className="tg-qa-title tg-qa-title--teal">{t.registerBtn}</div>
          <div className="tg-qa-desc">{t.qRegDesc}</div>
        </button>
        <button className="tg-qa tg-qa--teal" onClick={() => nav('earn')}>
          <div className="tg-qa-title tg-qa-title--teal">{t.addBtn}</div>
          <div className="tg-qa-desc">{t.qEarnDesc}</div>
        </button>
        <button className="tg-qa tg-qa--orange" onClick={() => nav('redeem')}>
          <div className="tg-qa-title tg-qa-title--orange">{t.redeemBtn}</div>
          <div className="tg-qa-desc">{t.qRedeemDesc}</div>
        </button>
      </div>

      {/* Recent transactions */}
      <div className="tg-card tg-card--clip">
        <div className="tg-section-title">{t.recent}</div>
        {recent.length > 0 ? (
          <div className="tg-scroll-x" style={{ paddingTop: 8 }}>
            <table className="tg-table">
              <thead>
                <tr>
                  <th className="tg-th" style={{ padding: '10px 20px' }}>{t.hDate}</th>
                  <th className="tg-th" style={{ padding: '10px 14px' }}>{t.hCustomer}</th>
                  <th className="tg-th" style={{ padding: '10px 14px' }}>{t.hType}</th>
                  <th className="tg-th" style={{ padding: '10px 14px' }}>{t.hRef}</th>
                  <th className="tg-th" style={{ padding: '10px 20px' }}>{t.hPoints}</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((x) => (
                  <tr
                    key={x.id}
                    className="tg-row-click"
                    onClick={() => nav('profile', x.customerId)}
                  >
                    <td className="tg-td" style={{ padding: '10px 20px', color: '#5B6E75' }}>
                      {x.date}
                    </td>
                    <td className="tg-td" style={{ padding: '10px 14px', fontWeight: 600 }}>
                      {x.cust}
                    </td>
                    <td className="tg-td" style={{ padding: '10px 14px' }}>
                      <span
                        className="tg-badge"
                        style={{ background: x.typeBg, color: x.typeColor }}
                      >
                        {x.typeLabel}
                      </span>
                    </td>
                    <td className="tg-td" style={{ padding: '10px 14px', color: '#5B6E75' }}>
                      <span className="tg-ltr">{x.ref}</span>
                    </td>
                    <td className="tg-td" style={{ padding: '10px 20px' }}>
                      <span className="tg-ltr" style={{ fontWeight: 700, color: x.ptsColor }}>
                        {x.pts}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="tg-empty-msg">{t.noTx}</div>
        )}
      </div>
    </section>
  )
}
