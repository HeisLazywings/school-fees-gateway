# SchoolFees Gateway

A premium fintech app for private schools to manage student fee collection through dedicated virtual accounts and payment links.

## Stack

- **TanStack Start** (React 19 + Vite, file-based routing)
- **TypeScript** (strict)
- **Tailwind CSS v4** + **shadcn/ui**
- **Recharts** for analytics
- **React Hook Form** + **Zod** for forms

## Pages

- `/` — Landing page
- `/dashboard` — School admin dashboard with KPIs & charts
- `/students` — Student management with search & filters
- `/students/$id` — Student detail: fee ledger, transactions, virtual account
- `/transactions` — All payment attempts
- `/payments` — Successful payment history grouped by day
- `/reports` — Analytics by month / channel / class
- `/settings` — School profile, settlement & notifications

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    schoolfees/       # App layout & domain components
    ui/               # shadcn/ui primitives
  lib/
    schoolfees/
      types.ts        # Domain types
      mock.ts         # Mock data & helpers (replace with API calls)
  routes/
    __root.tsx        # Root shell
    index.tsx         # Landing
    _app.tsx          # Authenticated layout (sidebar + header)
    _app.dashboard.tsx
    _app.students.tsx
    _app.students.$id.tsx
    _app.transactions.tsx
    _app.payments.tsx
    _app.reports.tsx
    _app.settings.tsx
  styles.css          # Design system tokens (oklch)
```

## API service layer

`src/lib/schoolfees/mock.ts` exposes typed helpers (`students`, `transactions`,
`ledgerForStudent`, `dashboardMetrics`, etc.). Swap these implementations with
`fetch` calls to your backend without touching components.

## Design

Inspired by OPay, PalmPay and Stripe Dashboard. Semantic design tokens are
defined in `src/styles.css` — never hard-code colors in components.

## License

MIT