# نقاط ترفل جيت — Travel Gate Loyalty

An internal loyalty-points tool for the Travel Gate sales team, built in React +
TypeScript (Vite). It is the production implementation of the
`Travel Gate Loyalty` design exported from Claude Design.

Arabic (RTL) is the default language, with a one-click English toggle. All data
lives in the browser (`localStorage`) — there is no backend.

## Screens

- **Dashboard** — KPI tiles (registered customers, points issued/redeemed,
  outstanding liability), quick actions, and the most recent transactions.
- **Customers** — searchable, sortable table of all customers.
- **Customer profile** — avatar, access code, balance/value/expiry stats, and
  the full transaction history (with Bitrix & Trax IDs).
- **Register customer** — name + Saudi mobile (validated) + optional email.
- **Add points (earn)** — pick a customer, enter booking ref / value / product,
  with a live points preview and confirmation dialog.
- **Redeem points** — deduct points with balance & minimum-redemption checks.
- **Terms & conditions** — the Arabic program terms.

## Business rules

Configured in [`src/config.ts`](src/config.ts):

- **Earn rate:** 3 points per 100 SAR (3%), on booking value before taxes/fees.
- **Products:** packages, hotels and tour programs earn points; **flights do not**.
- **Per-booking cap:** 10,000 points.
- **Minimum redemption:** 100 points; 1 point = 1 SAR.
- **Mandatory identifiers:** every earn/redeem must record a Bitrix ID and a
  Trax ID.
- **Expiry:** points expire 24 months after the last activity; any earn or
  redemption renews the whole balance.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build
npm run preview   # preview the production build
```

## Project structure

```
src/
  App.tsx            layout shell, routing, header, dialogs, toast
  store.tsx          state, actions, and localStorage persistence
  i18n.ts            Arabic / English string tables
  config.ts          business rules & constants
  types.ts           shared domain types
  lib/               formatting, points math, transaction row view-model
  components/        one file per screen + shared dialogs
  index.css          reset + design tokens (colors, fonts)
  styles.css         component styles (mirrors the design values)
```

## Design source

The original Claude Design handoff bundle is preserved under
[`project/`](project/) (HTML/CSS/JS prototypes) and [`chats/`](chats/) (the
design conversation). This app recreates `project/Travel Gate Loyalty.dc.html`.
