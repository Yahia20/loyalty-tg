import { useEffect } from 'react'
import { StoreProvider, useStore } from './store'
import { Sidebar } from './components/Sidebar'
import { Dashboard } from './components/Dashboard'
import { Customers } from './components/Customers'
import { CustomerProfile } from './components/CustomerProfile'
import { RegisterCustomer } from './components/RegisterCustomer'
import { AddPoints } from './components/AddPoints'
import { RedeemPoints } from './components/RedeemPoints'
import { Terms } from './components/Terms'
import { Dialogs } from './components/Dialogs'

function pageTitle(store: ReturnType<typeof useStore>): string {
  const { state, t } = store
  if (state.route === 'profile') {
    const pc = state.customers.find((c) => c.id === state.profileId)
    if (pc) return pc.name
  }
  return t[`title_${state.route}` as const] || ''
}

function Screen() {
  switch (useStore().state.route) {
    case 'dashboard':
      return <Dashboard />
    case 'customers':
      return <Customers />
    case 'profile':
      return <CustomerProfile />
    case 'register':
      return <RegisterCustomer />
    case 'earn':
      return <AddPoints />
    case 'redeem':
      return <RedeemPoints />
    case 'terms':
      return <Terms />
    default:
      return <Dashboard />
  }
}

function Shell() {
  const store = useStore()
  const { state, t, dir, toggleLang } = store

  // Keep the document direction / language in sync with the UI language.
  useEffect(() => {
    document.documentElement.dir = dir
    document.documentElement.lang = state.lang
  }, [dir, state.lang])

  return (
    <div className="tg-app" dir={dir}>
      <Sidebar />
      <main className="tg-main">
        <header className="tg-header">
          <h1 className="tg-h1">{pageTitle(store)}</h1>
          <button className="tg-lang-btn" onClick={toggleLang}>
            {t.langToggle}
          </button>
        </header>
        <div className="tg-content">
          <Screen />
        </div>
      </main>

      <Dialogs />

      {state.toast && <div className="tg-toast">{state.toast.msg}</div>}
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}
