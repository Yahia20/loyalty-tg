import { useStore, type SortKey } from '../store'
import { fmtDate, fmtNum, expiryOf } from '../lib/format'

export function Customers() {
  const { state, t, nav, setSearch, sortBy } = useStore()
  const { customers, search, sortKey, sortDir, lang } = state

  const q = search.trim().toLowerCase()
  const qd = q.replace(/\D/g, '')
  const filtered = customers.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().indexOf(q) >= 0 ||
      (qd !== '' && c.mobile.indexOf(qd) >= 0),
  )
  const sorted = filtered.slice().sort((a, b) => {
    if (sortKey === 'name') return sortDir * a.name.localeCompare(b.name)
    if (sortKey === 'mobile') return sortDir * a.mobile.localeCompare(b.mobile)
    if (sortKey === 'balance') return sortDir * (a.balance - b.balance)
    return (
      sortDir *
      (new Date(a.lastActivity).getTime() - new Date(b.lastActivity).getTime())
    )
  })

  const indicator = (key: SortKey) =>
    sortKey === key ? (sortDir > 0 ? '▲' : '▼') : ''

  const headers: { key: SortKey; label: string }[] = [
    { key: 'name', label: t.hName },
    { key: 'mobile', label: t.hMobile },
    { key: 'balance', label: t.hBalance },
    { key: 'last', label: t.hLast },
    { key: 'expiry', label: t.hExpiry },
  ]

  const hasCustomers = customers.length > 0

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="tg-toolbar">
        <input
          className="tg-input tg-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.searchPh}
        />
        <button className="tg-btn tg-btn--primary" onClick={() => nav('register')}>
          {t.registerBtn}
        </button>
      </div>

      {sorted.length > 0 && (
        <div className="tg-card tg-card--clip">
          <div className="tg-scroll-x">
            <table className="tg-table">
              <thead>
                <tr>
                  {headers.map((h) => (
                    <th
                      key={h.key}
                      className="tg-th tg-th--sort"
                      style={{ padding: '12px 16px' }}
                      onClick={() => sortBy(h.key)}
                    >
                      {h.label} {indicator(h.key)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((c) => (
                  <tr
                    key={c.id}
                    className="tg-row-click"
                    onClick={() => nav('profile', c.id)}
                  >
                    <td
                      className="tg-td"
                      style={{ padding: '12px 16px', fontWeight: 600, color: '#1E7A69' }}
                    >
                      {c.name}
                    </td>
                    <td className="tg-td" style={{ padding: '12px 16px' }}>
                      <span className="tg-ltr">{c.mobile}</span>
                    </td>
                    <td className="tg-td" style={{ padding: '12px 16px', fontWeight: 700 }}>
                      {fmtNum(c.balance)}
                    </td>
                    <td className="tg-td" style={{ padding: '12px 16px', color: '#5B6E75' }}>
                      {fmtDate(c.lastActivity, lang)}
                    </td>
                    <td className="tg-td" style={{ padding: '12px 16px', color: '#5B6E75' }}>
                      {fmtDate(expiryOf(c), lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!hasCustomers && (
        <div className="tg-empty-card">
          <div className="tg-empty-card-text">{t.emptyCustomers}</div>
          <button className="tg-btn tg-btn--primary" onClick={() => nav('register')}>
            {t.registerBtn}
          </button>
        </div>
      )}

      {hasCustomers && sorted.length === 0 && (
        <div className="tg-noresults">{t.noResults}</div>
      )}
    </section>
  )
}
