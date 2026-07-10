import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type {
  Customer,
  Lang,
  ProductType,
  Route,
  Transaction,
} from './types'
import { BUSINESS_RULES, STORAGE_KEY } from './config'
import { buildStrings, type Strings } from './i18n'
import { genCode, normMobile } from './lib/format'

interface RegForm {
  name: string
  mobile: string
  email: string
}
interface EarnForm {
  customerId: string | null
  q: string
  ref: string
  value: string
  product: ProductType
  bitrix: string
  trax: string
}
interface RedeemForm {
  customerId: string | null
  q: string
  points: string
  bitrix: string
  trax: string
}

type Errors = Record<string, string>

export type SortKey = 'name' | 'mobile' | 'balance' | 'last' | 'expiry'

interface State {
  lang: Lang
  route: Route
  profileId: string | null
  customers: Customer[]
  transactions: Transaction[]
  search: string
  sortKey: SortKey
  sortDir: number
  reg: RegForm
  regErrors: Errors
  earn: EarnForm
  earnErrors: Errors
  earnOpen: boolean
  redeem: RedeemForm
  redeemErrors: Errors
  redeemOpen: boolean
  toast: { id: number; msg: string } | null
}

const EMPTY_EARN: EarnForm = {
  customerId: null,
  q: '',
  ref: '',
  value: '',
  product: 'package',
  bitrix: '',
  trax: '',
}
const EMPTY_REDEEM: RedeemForm = {
  customerId: null,
  q: '',
  points: '',
  bitrix: '',
  trax: '',
}

function loadInitial(): State {
  let saved: Partial<{
    lang: Lang
    route: Route
    profileId: string | null
    customers: Customer[]
    transactions: Transaction[]
  }> = {}
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}
  } catch {
    saved = {}
  }
  return {
    lang: saved.lang || 'ar',
    route: saved.route || 'dashboard',
    profileId: saved.profileId || null,
    customers: saved.customers || [],
    transactions: saved.transactions || [],
    search: '',
    sortKey: 'last',
    sortDir: -1,
    reg: { name: '', mobile: '', email: '' },
    regErrors: {},
    earn: EMPTY_EARN,
    earnErrors: {},
    earnOpen: false,
    redeem: EMPTY_REDEEM,
    redeemErrors: {},
    redeemOpen: false,
    toast: null,
  }
}

export interface Store {
  state: State
  t: Strings
  isAr: boolean
  dir: 'rtl' | 'ltr'
  toggleLang: () => void
  nav: (route: Route, profileId?: string | null) => void
  setSearch: (v: string) => void
  sortBy: (key: SortKey) => void
  // register
  setRegField: (key: keyof RegForm, v: string) => void
  register: () => void
  // earn
  setEarnField: (key: keyof EarnForm, v: string) => void
  pickEarnCustomer: (id: string) => void
  clearEarnCustomer: () => void
  earnSubmit: () => void
  earnApply: () => void
  earnCancel: () => void
  // redeem
  setRedeemField: (key: keyof RedeemForm, v: string) => void
  pickRedeemCustomer: (id: string) => void
  clearRedeemCustomer: () => void
  redeemSubmit: () => void
  redeemApply: () => void
  redeemCancel: () => void
  // profile shortcuts
  goEarnHere: (id: string) => void
  goRedeemHere: (id: string) => void
}

const StoreContext = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setStateRaw] = useState<State>(loadInitial)
  const stateRef = useRef(state)
  stateRef.current = state

  const setState = useCallback(
    (patch: Partial<State> | ((prev: State) => Partial<State>)) => {
      setStateRaw((prev) => ({
        ...prev,
        ...(typeof patch === 'function' ? patch(prev) : patch),
      }))
    },
    [],
  )

  // Persist the durable slice of state (mirrors the prototype's save()).
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          route: state.route,
          profileId: state.profileId,
          customers: state.customers,
          transactions: state.transactions,
        }),
      )
    } catch {
      /* ignore quota / private-mode errors */
    }
  }, [state.lang, state.route, state.profileId, state.customers, state.transactions])

  // Backfill access codes for any customer missing one (migration on mount).
  useEffect(() => {
    if (stateRef.current.customers.some((c) => !c.accessCode)) {
      setState((s) => ({
        customers: s.customers.map((c) =>
          c.accessCode ? c : { ...c, accessCode: genCode() },
        ),
      }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const strings = useMemo(() => buildStrings(BUSINESS_RULES), [])
  const t = strings[state.lang]

  const custById = useCallback(
    (id: string | null) =>
      stateRef.current.customers.find((c) => c.id === id) || null,
    [],
  )

  const showToast = useCallback(
    (msg: string) => {
      const id = Date.now()
      setState({ toast: { id, msg } })
      setTimeout(() => {
        if (stateRef.current.toast && stateRef.current.toast.id === id) {
          setState({ toast: null })
        }
      }, 2800)
    },
    [setState],
  )

  const nav = useCallback(
    (route: Route, profileId?: string | null) => {
      const next: Partial<State> = { route, earnOpen: false, redeemOpen: false }
      if (profileId !== undefined) next.profileId = profileId
      setState(next)
      try {
        window.scrollTo(0, 0)
      } catch {
        /* noop */
      }
    },
    [setState],
  )

  const toggleLang = useCallback(
    () => setState((s) => ({ lang: s.lang === 'ar' ? 'en' : 'ar' })),
    [setState],
  )

  const setSearch = useCallback((v: string) => setState({ search: v }), [setState])

  const sortBy = useCallback(
    (key: SortKey) =>
      setState((s) => ({
        sortKey: key,
        sortDir: s.sortKey === key ? -s.sortDir : key === 'name' ? 1 : -1,
      })),
    [setState],
  )

  // Generic field setter: updates the value and clears that field's error.
  const makeFieldSetter = useCallback(
    <F extends 'reg' | 'earn' | 'redeem'>(section: F) =>
      (key: string, val: string) =>
        setState((s) => {
          const errKey = (section + 'Errors') as `${F}Errors`
          const errs = { ...(s[errKey] as Errors) }
          delete errs[key]
          return {
            [section]: { ...(s[section] as object), [key]: val },
            [errKey]: errs,
          } as unknown as Partial<State>
        }),
    [setState],
  )

  const setRegField = useMemo(() => makeFieldSetter('reg'), [makeFieldSetter])
  const setEarnField = useMemo(() => makeFieldSetter('earn'), [makeFieldSetter])
  const setRedeemField = useMemo(
    () => makeFieldSetter('redeem'),
    [makeFieldSetter],
  )

  const tr = useCallback(() => strings[stateRef.current.lang], [strings])

  const register = useCallback(() => {
    const t2 = tr()
    const r = stateRef.current.reg
    const errs: Errors = {}
    if (!r.name.trim()) errs.name = t2.errName
    const nm = normMobile(r.mobile)
    if (!/^05\d{8}$/.test(nm)) errs.mobile = t2.errMobile
    else if (stateRef.current.customers.some((c) => c.mobile === nm))
      errs.mobile = t2.errDup
    if (r.email.trim() && !/^\S+@\S+\.\S+$/.test(r.email.trim()))
      errs.email = t2.errEmail
    if (Object.keys(errs).length) {
      setState({ regErrors: errs })
      return
    }
    const now = new Date().toISOString()
    const c: Customer = {
      id: 'c' + Date.now(),
      name: r.name.trim(),
      mobile: nm,
      email: r.email.trim(),
      registeredAt: now,
      balance: 0,
      lastActivity: now,
      accessCode: genCode(),
    }
    setState((s) => ({
      customers: s.customers.concat([c]),
      reg: { name: '', mobile: '', email: '' },
      regErrors: {},
      route: 'profile',
      profileId: c.id,
    }))
    showToast(t2.toastRegistered)
  }, [tr, setState, showToast])

  const pickEarnCustomer = useCallback(
    (id: string) =>
      setState((s) => ({ earn: { ...s.earn, customerId: id } })),
    [setState],
  )
  const clearEarnCustomer = useCallback(
    () => setState((s) => ({ earn: { ...s.earn, customerId: null } })),
    [setState],
  )

  const earnSubmit = useCallback(() => {
    const t2 = tr()
    const e = stateRef.current.earn
    const errs: Errors = {}
    if (!e.ref.trim()) errs.ref = t2.errRef
    const v = parseFloat(e.value)
    if (!isFinite(v) || v <= 0) errs.value = t2.errValue
    if (!e.bitrix.trim()) errs.bitrix = t2.errBitrix
    if (!e.trax.trim()) errs.trax = t2.errTrax
    if (Object.keys(errs).length) {
      setState({ earnErrors: errs })
      return
    }
    setState({ earnOpen: true })
  }, [tr, setState])

  const earnApply = useCallback(() => {
    const t2 = tr()
    const e = stateRef.current.earn
    const c = custById(e.customerId)
    if (!c) return
    // points = earnRate per 100 SAR, floored, capped
    const pts = Math.min(
      BUSINESS_RULES.maxEarnPerBooking,
      Math.floor((parseFloat(e.value) * BUSINESS_RULES.earnRate) / 100),
    )
    const now = new Date().toISOString()
    const after = c.balance + pts
    const tx: Transaction = {
      id: 'tx' + Date.now(),
      customerId: c.id,
      date: now,
      type: 'earn',
      ref: e.ref.trim(),
      value: parseFloat(e.value),
      product: e.product,
      bitrix: e.bitrix.trim(),
      trax: e.trax.trim(),
      points: pts,
      after,
    }
    setState((s) => ({
      customers: s.customers.map((x) =>
        x.id === c.id ? { ...x, balance: after, lastActivity: now } : x,
      ),
      transactions: s.transactions.concat([tx]),
      earn: EMPTY_EARN,
      earnErrors: {},
      earnOpen: false,
      route: 'profile',
      profileId: c.id,
    }))
    showToast(t2.toastEarned)
  }, [tr, custById, setState, showToast])

  const earnCancel = useCallback(() => setState({ earnOpen: false }), [setState])

  const pickRedeemCustomer = useCallback(
    (id: string) =>
      setState((s) => ({ redeem: { ...s.redeem, customerId: id } })),
    [setState],
  )
  const clearRedeemCustomer = useCallback(
    () => setState((s) => ({ redeem: { ...s.redeem, customerId: null } })),
    [setState],
  )

  const redeemSubmit = useCallback(() => {
    const t2 = tr()
    const r = stateRef.current.redeem
    const errs: Errors = {}
    const c = custById(r.customerId)
    const p = Number(r.points)
    if (!r.points || !Number.isInteger(p) || p <= 0) errs.points = t2.errPoints
    else if (p < BUSINESS_RULES.minRedeem)
      errs.points = t2.errMin.replace(
        '{n}',
        BUSINESS_RULES.minRedeem.toLocaleString('en-US'),
      )
    else if (c && p > c.balance)
      errs.points = t2.errBalance.replace(
        '{n}',
        c.balance.toLocaleString('en-US'),
      )
    if (!r.bitrix.trim()) errs.bitrix = t2.errBitrix
    if (!r.trax.trim()) errs.trax = t2.errTrax
    if (Object.keys(errs).length) {
      setState({ redeemErrors: errs })
      return
    }
    setState({ redeemOpen: true })
  }, [tr, custById, setState])

  const redeemApply = useCallback(() => {
    const t2 = tr()
    const r = stateRef.current.redeem
    const c = custById(r.customerId)
    if (!c) return
    const p = Number(r.points)
    const now = new Date().toISOString()
    const after = c.balance - p
    const tx: Transaction = {
      id: 'tx' + Date.now(),
      customerId: c.id,
      date: now,
      type: 'redeem',
      ref: '—',
      value: 0,
      product: '',
      bitrix: r.bitrix.trim(),
      trax: r.trax.trim(),
      points: -p,
      after,
    }
    setState((s) => ({
      customers: s.customers.map((x) =>
        x.id === c.id ? { ...x, balance: after, lastActivity: now } : x,
      ),
      transactions: s.transactions.concat([tx]),
      redeem: EMPTY_REDEEM,
      redeemErrors: {},
      redeemOpen: false,
      route: 'profile',
      profileId: c.id,
    }))
    showToast(t2.toastRedeemed)
  }, [tr, custById, setState, showToast])

  const redeemCancel = useCallback(
    () => setState({ redeemOpen: false }),
    [setState],
  )

  const goEarnHere = useCallback(
    (id: string) =>
      setState((s) => ({ route: 'earn', earn: { ...s.earn, customerId: id } })),
    [setState],
  )
  const goRedeemHere = useCallback(
    (id: string) =>
      setState((s) => ({
        route: 'redeem',
        redeem: { ...s.redeem, customerId: id },
      })),
    [setState],
  )

  const store: Store = {
    state,
    t,
    isAr: state.lang === 'ar',
    dir: state.lang === 'ar' ? 'rtl' : 'ltr',
    toggleLang,
    nav,
    setSearch,
    sortBy,
    setRegField,
    register,
    setEarnField,
    pickEarnCustomer,
    clearEarnCustomer,
    earnSubmit,
    earnApply,
    earnCancel,
    setRedeemField,
    pickRedeemCustomer,
    clearRedeemCustomer,
    redeemSubmit,
    redeemApply,
    redeemCancel,
    goEarnHere,
    goRedeemHere,
  }

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
}

export function useStore(): Store {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within a StoreProvider')
  return ctx
}
