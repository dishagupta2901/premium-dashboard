# Premium Dashboard (demo)

React + TypeScript dashboard with three tabs (Overview, Details, Appointments), automatic
data refresh, switchable branding and light/dark mode. Runs on sample data out of the box;
reads Google Sheets through a small Modal backend in production.

## Run locally

```bash
npm install
npm run dev
```

## Project structure

```
src/
  config/
    branding.ts           # brand presets: name, colour, logo
    tabs.tsx              # tab registry: add / remove / enable / disable tabs
    detailsInstances.tsx  # one config per instance of the reusable Details tab
  data/
    DataSource.ts         # interface the UI depends on
    SampleDataSource.ts   # sample data with simulated live changes
    ApiDataSource.ts      # Modal backend (Google Sheets)
    index.ts              # picks the source: VITE_API_URL set -> API, else sample
  hooks/useLiveData.ts    # fetch + auto-refresh (VITE_REFRESH_MS, default 10s)
  components/             # reusable UI: KpiCard, StatusBadge, DataTable, DetailDrawer, LiveIndicator
  tabs/                   # OverviewTab, DetailsTab (generic), AppointmentsTab
backend/modal_app.py      # Modal: Sheets -> cached JSON API + static hosting
```

## Common changes

**Add another instance of the Details tab** (new dataset, fields, labels)
1. Add the row type to `src/data/types.ts` (`Datasets` map).
2. Add a config object in `src/config/detailsInstances.tsx`.
3. Add one line to `src/config/tabs.tsx`.
No existing component changes. (`Clients` and `Services` are two instances of the same tab.)

**Disable a tab:** set `enabled: false` in `src/config/tabs.tsx`.

**Change branding:** edit `src/config/branding.ts` (colour, name, `logoUrl`).

**Replace the data source:** implement `DataSource` (one method, `getRows`) and return it from `src/data/index.ts`.

## Google Sheets + Modal

1. Create a Google Cloud service account, enable the Sheets API, and share the spreadsheet
   with the service account's email as **Viewer** (read-only).
2. `modal secret create google-sheets GOOGLE_SERVICE_ACCOUNT_JSON="$(cat key.json)" SPREADSHEET_ID=...`
3. Map dataset names to sheet ranges in `DATASETS` in `backend/modal_app.py`.
4. `npm run build && modal deploy backend/modal_app.py`
   (frontend and API share one origin, so set `VITE_API_URL=` to the deployed URL or `.` before building).

Credentials stay in Modal Secrets; the browser only sees the JSON API. A cron job refreshes the
cache every 5 minutes, and the UI polls the API, so changes in the sheet appear without a page reload.

## Costs

No paid components. Libraries are MIT/ISC licensed (React, Recharts, Lucide, Tailwind).
Google Sheets API is free within quota; a small Modal app typically fits in Modal's free monthly credits.
