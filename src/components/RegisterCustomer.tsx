import { useStore } from '../store'

export function RegisterCustomer() {
  const { state, t, setRegField, register } = useStore()
  const { reg, regErrors } = state

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 560 }}>
      <div className="tg-form-card tg-form-card--narrow" style={{ maxWidth: 560 }}>
        <div>
          <label className="tg-label">{t.fullName}</label>
          <input
            className="tg-input"
            value={reg.name}
            onChange={(e) => setRegField('name', e.target.value)}
          />
          {regErrors.name && <div className="tg-err">{regErrors.name}</div>}
        </div>
        <div>
          <label className="tg-label">{t.mobileLbl}</label>
          <input
            className="tg-input tg-input--ltr"
            value={reg.mobile}
            onChange={(e) => setRegField('mobile', e.target.value)}
            placeholder="05xxxxxxxx"
          />
          {regErrors.mobile && <div className="tg-err">{regErrors.mobile}</div>}
        </div>
        <div>
          <label className="tg-label">{t.emailLbl}</label>
          <input
            className="tg-input tg-input--ltr"
            value={reg.email}
            onChange={(e) => setRegField('email', e.target.value)}
          />
          {regErrors.email && <div className="tg-err">{regErrors.email}</div>}
        </div>
        <div>
          <button className="tg-btn tg-btn--primary tg-btn--lg" onClick={register}>
            {t.registerBtn}
          </button>
        </div>
      </div>
    </section>
  )
}
