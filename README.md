# nicelydone-cloud-capture

Monorepo containing three Node.js + Express applications for Laravel Cloud capture workflows:

- `apps/site` — HTML landing page (`Nicelydone Site`), `/health`, and `/status`
- `apps/api` — JSON API (`/`, `/health`, `/status`, `/slow`, `/error`)
- `apps/worker` — Worker service (`/`, `/health`, `/status`) and `npm run schedule:report`
