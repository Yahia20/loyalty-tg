import { useStore } from '../store'
import type { Strings } from '../i18n'

/** Logo lives in /public so it resolves to a stable URL. */
const LOGO_SRC = '/logo.png'

/** Routes shown in the sidebar (profile is reached via the customers list). */
const NAV_ROUTES = [
  'dashboard',
  'customers',
  'register',
  'earn',
  'redeem',
  'terms',
] as const

export function Sidebar() {
  const { state, t, nav } = useStore()

  return (
    <aside className="tg-sidebar">
      <div className="tg-logo-wrap">
        <img src={LOGO_SRC} alt="Travel Gate" className="tg-logo" />
      </div>
      <div className="tg-appsub">{t.appSub}</div>
      <nav className="tg-sidebar-nav" style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {NAV_ROUTES.map((r) => {
          const active =
            state.route === r ||
            (r === 'customers' && state.route === 'profile')
          return (
            <button
              key={r}
              className={'tg-nav-btn' + (active ? ' is-active' : '')}
              onClick={() => nav(r)}
            >
              {t[`nav_${r}` as keyof Strings]}
            </button>
          )
        })}
      </nav>
      <div className="tg-footer-note">{t.footerNote}</div>
    </aside>
  )
}
