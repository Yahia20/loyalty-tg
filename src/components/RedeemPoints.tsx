import { useStore } from '../store'
import { fmtNum } from '../lib/format'

export function RedeemPoints() {
  const {
    state,
    t,
    nav,
    setRedeemField,
    pickRedeemCustomer,
    clearRedeemCustomer,
    redeemSubmit,
  } = useStore()
  const { customers, redeem, redeemErrors } = state

  const hasCustomers = customers.length > 0
  const rc = customers.find((c) => c.id === redeem.customerId) || null

  const qq = String(redeem.q || '').trim().toLowerCase()
  const qd = qq.replace(/\D/g, '')
  const matches = customers
    .filter(
      (c) =>
        !qq ||
        c.name.toLowerCase().indexOf(qq) >= 0 ||
        (qd !== '' && c.mobile.indexOf(qd) >= 0),
    )
    .slice(0, 8)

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

        {hasCustomers && !rc && (
          <div>
            <label className="tg-label">{t.selectCustomer}</label>
            <input
              className="tg-input"
              value={redeem.q}
              onChange={(e) => setRedeemField('q', e.target.value)}
              placeholder={t.searchPh}
            />
            <div className="tg-match-list">
              {matches.map((c) => (
                <button
                  key={c.id}
                  className="tg-match tg-match--orange"
                  onClick={() => pickRedeemCustomer(c.id)}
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

        {rc && (
          <>
            <div className="tg-selected-cust tg-selected-cust--orange">
              <div>
                <div className="tg-selected-name">{rc.name}</div>
                <div className="tg-selected-meta">
                  <span className="tg-ltr">{rc.mobile}</span> · {t.currentBalance}:{' '}
                  {fmtNum(rc.balance)} {t.pts}
                </div>
              </div>
              <button className="tg-btn tg-btn--ghost tg-btn--sm" onClick={clearRedeemCustomer}>
                {t.change}
              </button>
            </div>

            <div>
              <label className="tg-label">{t.pointsToRedeem}</label>
              <input
                className="tg-input tg-input--ltr tg-input--orange"
                type="number"
                min={0}
                value={redeem.points}
                onChange={(e) => setRedeemField('points', e.target.value)}
              />
              <div className="tg-help">{t.minNote}</div>
              {redeemErrors.points && <div className="tg-err">{redeemErrors.points}</div>}
            </div>

            <div className="tg-fields-2">
              <div className="tg-field-half">
                <label className="tg-label">Bitrix ID</label>
                <input
                  className="tg-input tg-input--ltr tg-input--orange"
                  value={redeem.bitrix}
                  onChange={(e) => setRedeemField('bitrix', e.target.value)}
                />
                <div className="tg-help">{t.bitrixHelp}</div>
                {redeemErrors.bitrix && <div className="tg-err">{redeemErrors.bitrix}</div>}
              </div>
              <div className="tg-field-half">
                <label className="tg-label">Trax ID</label>
                <input
                  className="tg-input tg-input--ltr tg-input--orange"
                  value={redeem.trax}
                  onChange={(e) => setRedeemField('trax', e.target.value)}
                />
                <div className="tg-help">{t.traxHelp}</div>
                {redeemErrors.trax && <div className="tg-err">{redeemErrors.trax}</div>}
              </div>
            </div>

            <div>
              <button className="tg-btn tg-btn--orange tg-btn--lg" onClick={redeemSubmit}>
                {t.redeemBtn}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Balance panel */}
      <div className="tg-preview tg-preview--orange">
        <div className="tg-preview-title tg-preview-title--orange">{t.currentBalance}</div>
        <div className="tg-preview-big" style={{ color: '#1A2B33' }}>
          {rc ? fmtNum(rc.balance) : '—'}
        </div>
        <div className="tg-preview-unit">{t.pts}</div>
        <div className="tg-preview-note tg-preview-note--orange">{t.redeemNote}</div>
      </div>
    </section>
  )
}
