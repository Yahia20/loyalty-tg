import { useStore } from '../store'
import type { ProductType } from '../types'
import { calcPts, fmtNum } from '../lib/format'

const PRODUCTS: ProductType[] = ['package', 'hotel', 'program']

export function AddPoints() {
  const {
    state,
    t,
    nav,
    setEarnField,
    pickEarnCustomer,
    clearEarnCustomer,
    earnSubmit,
  } = useStore()
  const { customers, earn, earnErrors } = state

  const hasCustomers = customers.length > 0
  const ec = customers.find((c) => c.id === earn.customerId) || null

  // Customer matches for the picker
  const qq = String(earn.q || '').trim().toLowerCase()
  const qd = qq.replace(/\D/g, '')
  const matches = customers
    .filter(
      (c) =>
        !qq ||
        c.name.toLowerCase().indexOf(qq) >= 0 ||
        (qd !== '' && c.mobile.indexOf(qd) >= 0),
    )
    .slice(0, 8)

  const earnPts = calcPts(earn.value)

  return (
    <section className="tg-form-row">
      <div className="tg-form-card">
        {!hasCustomers && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ color: '#5B6E75' }}>{t.noCustomersYet}</div>
            <button className="tg-btn tg-btn--primary" onClick={() => nav('register')}>
              {t.registerBtn}
            </button>
          </div>
        )}

        {hasCustomers && !ec && (
          <div>
            <label className="tg-label">{t.selectCustomer}</label>
            <input
              className="tg-input"
              value={earn.q}
              onChange={(e) => setEarnField('q', e.target.value)}
              placeholder={t.searchPh}
            />
            <div className="tg-match-list">
              {matches.map((c) => (
                <button
                  key={c.id}
                  className="tg-match tg-match--teal"
                  onClick={() => pickEarnCustomer(c.id)}
                >
                  <span className="tg-match-name">{c.name}</span>
                  <span className="tg-match-mobile tg-ltr">{c.mobile}</span>
                  <span className="tg-match-balance">
                    {fmtNum(c.balance)} {t.pts}
                  </span>
                </button>
              ))}
            </div>
            {matches.length === 0 && (
              <div style={{ color: '#5B6E75', fontSize: 13, marginTop: 10 }}>{t.noMatch}</div>
            )}
          </div>
        )}

        {ec && (
          <>
            <div className="tg-selected-cust tg-selected-cust--teal">
              <div>
                <div className="tg-selected-name">{ec.name}</div>
                <div className="tg-selected-meta">
                  <span className="tg-ltr">{ec.mobile}</span> · {fmtNum(ec.balance)} {t.pts}
                </div>
              </div>
              <button className="tg-btn tg-btn--ghost tg-btn--sm" onClick={clearEarnCustomer}>
                {t.change}
              </button>
            </div>

            <div>
              <label className="tg-label">{t.bookingRef}</label>
              <input
                className="tg-input tg-input--ltr"
                value={earn.ref}
                onChange={(e) => setEarnField('ref', e.target.value)}
              />
              {earnErrors.ref && <div className="tg-err">{earnErrors.ref}</div>}
            </div>

            <div>
              <label className="tg-label">{t.bookingValueLbl}</label>
              <input
                className="tg-input tg-input--ltr"
                type="number"
                min={0}
                value={earn.value}
                onChange={(e) => setEarnField('value', e.target.value)}
              />
              {earnErrors.value && <div className="tg-err">{earnErrors.value}</div>}
            </div>

            <div>
              <label className="tg-label">{t.productType}</label>
              <div className="tg-prod-options">
                {PRODUCTS.map((p) => {
                  const sel = earn.product === p
                  return (
                    <button
                      key={p}
                      className="tg-prod-btn"
                      style={{
                        border: '1.5px solid ' + (sel ? '#2FB89E' : '#D3DDD9'),
                        background: sel ? '#E7F7F3' : '#FFFFFF',
                        color: sel ? '#1E7A69' : '#4A5C63',
                      }}
                      onClick={() => setEarnField('product', p)}
                    >
                      {t[`prod_${p}` as const]}
                    </button>
                  )
                })}
              </div>
              <div className="tg-help">{t.noFlightsNote}</div>
            </div>

            <div className="tg-fields-2">
              <div className="tg-field-half">
                <label className="tg-label">Bitrix ID</label>
                <input
                  className="tg-input tg-input--ltr"
                  value={earn.bitrix}
                  onChange={(e) => setEarnField('bitrix', e.target.value)}
                />
                <div className="tg-help">{t.bitrixHelp}</div>
                {earnErrors.bitrix && <div className="tg-err">{earnErrors.bitrix}</div>}
              </div>
              <div className="tg-field-half">
                <label className="tg-label">Trax ID</label>
                <input
                  className="tg-input tg-input--ltr"
                  value={earn.trax}
                  onChange={(e) => setEarnField('trax', e.target.value)}
                />
                <div className="tg-help">{t.traxHelp}</div>
                {earnErrors.trax && <div className="tg-err">{earnErrors.trax}</div>}
              </div>
            </div>

            <div>
              <button className="tg-btn tg-btn--primary tg-btn--lg" onClick={earnSubmit}>
                {t.addBtn}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Preview panel */}
      <div className="tg-preview tg-preview--teal">
        <div className="tg-preview-title tg-preview-title--teal">{t.previewTitle}</div>
        <div className="tg-preview-big" style={{ color: '#1E7A69' }}>
          {'+' + fmtNum(earnPts)}
        </div>
        <div className="tg-preview-unit">{t.pts}</div>
        <div className="tg-preview-note tg-preview-note--teal">{t.earnRuleNote}</div>
      </div>
    </section>
  )
}
