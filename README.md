# Inventory Dashboard

A small React dashboard that turns a REST API product feed into stock figures, a category chart and a searchable inventory table.

**Live demo:** add your Vercel link here
**Source:** add your GitHub link here

## Features

- Loads inventory from the DummyJSON REST API with loading, error and retry states
- Key figures: product count, total stock value, low-stock count, average rating
- Stock value by category chart built with plain HTML and CSS; selecting a bar filters the table
- Table with debounced search, low-stock filter, sortable columns and pagination
- Responsive layout for mobile and desktop

## Tech

React 18 (hooks), Vite, plain CSS, DummyJSON REST API

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

Push to GitHub, import the repository in Vercel and click Deploy. Vite is detected automatically.

## How it works

- `hooks/useProducts.js` fetches the data and handles loading and errors.
- `hooks/useDebounce.js` delays search filtering until typing pauses.
- `utils/stats.js` holds the calculations for the figures and the chart.
- `App.jsx` owns the state. `useMemo` derives the figures, chart data and the filtered, sorted table rows.
- `KpiCards`, `CategoryChart` and `InventoryTable` are presentational components.

## Ideas to extend

- Add a line chart of stock over time with a chart library
- Edit stock levels and save them with a PUT request
- Keep filters in the URL query string
- Add tests with Vitest and React Testing Library
