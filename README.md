# Mini Fintech Dashboard

A client-side personal finance tracker for logging income and expenses, built with React and TypeScript — no backend required.

## Tech Stack

- **React 18** — UI components and state management via Context API
- **TypeScript** — strict typing across all layers
- **Vite** — dev server and production bundler
- **Recharts** — expense breakdown pie chart
- **Tailwind CSS** — utility-first styling base
- **localStorage** — persistent storage with versioned key (`fintech_transactions_v1`)

## Setup

```bash
git clone https://github.com/your-username/mini-fintech-dashboard.git
cd mini-fintech-dashboard
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

Output is written to `dist/`. Preview the production build locally with:

```bash
npm run preview
```

## Deploy to Vercel

1. Push the repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Leave all settings at their defaults — Vercel auto-detects Vite.
5. Click **Deploy**.

No `vercel.json` or environment variables are required.

## Features

- Add income and expense transactions with amount, category, date, and an optional note
- Category list dynamically changes based on transaction type (income vs. expense)
- Inline form validation — no browser alerts
- Persistent storage via localStorage; data survives page refreshes
- Summary cards showing total income, total expense, net balance, and top spending category
- Net balance displayed in green (positive) or red (negative)
- All monetary values formatted in Indian Rupees (INR)
- Expense breakdown donut chart grouped by category using Recharts
- Smart insight card with 7 rules: overspending alert, high spend ratio warning, category concentration warning, weekly spending spike detection, savings rate praise, and contextual defaults
- Filter transactions by type, category, and date range simultaneously
- Category filter narrows to match the selected type filter
- Delete any transaction with a single click
- Transaction list sorted newest-first with scrollable overflow
- Responsive layout — single-column stack on mobile, two-column grid on desktop
- Mobile column order optimised: form and insight appear before chart
