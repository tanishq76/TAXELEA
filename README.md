# Taxelea

Smart test preparation dashboard for SSC CGL — React + Vite front end with an embedded question bank.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build
```

## Structure

```
src/
  TaxeleaApp.jsx        root shell: state, routing between pages
  theme/                theme palettes and React context
  data/                 embedded tests and catalog metadata
  lib/storage.js        persistence helpers (window.storage)
  components/           Logo, ActivityCalendar, ui/, layout/
  pages/                Dashboard, SectionalMocks, FullTestSeries, PracticeHub,
                        PracticeRunner, Performance, Bookmarks, Streak, Settings
```

Tailwind is loaded from the CDN and a `window.storage` shim backed by `localStorage` is defined in `index.html`.
