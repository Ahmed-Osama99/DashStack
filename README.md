# DashStack

A daily dashboard for a small online shop. It opens with one sentence that says what needs doing: how many orders to pack, what is on hold and which products are running out.

**Live demo:** https://ahmed-osama99.github.io/DashStack/

## What it does

- **Today:** ship or release waiting orders, reorder low stock, and see sales against the period before
- **Orders:** search, status tabs with counts, status changes, and a calendar filter built from scratch
- **Products:** how many days each product's stock lasts at its current sales pace, reordering, editing and starring
- Undo for every change
- Light and dark mode
- Works on phones, with the navigation at the bottom

Every number comes from the same list of orders, so shipping an order or changing its status updates the whole dashboard. The orders are sample data generated relative to today in `src/data/generateOrders.js`. Changes stay in memory, so a refresh restores the demo.

## Built with

React 19, React Router 7, Tailwind CSS 4, Recharts, Vite.

## Run it locally

```bash
npm install
npm run dev
```

Deploy to GitHub Pages with `npm run deploy`.
