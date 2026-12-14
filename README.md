<img src="public/assets/icon.svg" width="64" height="64" alt="">

# PortfolioSite

Full-stack TypeScript portfolio built with React, Vite, Tailwind CSS, and Express.

## Scripts

- `npm run dev` — Run the Express API (`:3001`) and Vite dev server (`:5173`) concurrently
- `npm run typecheck` — Type-check client, shared types, and server
- `npm run build` — Build the Vite frontend (`dist/`) and Express server (`dist-server/`)
- `npm start` — Serve the production build via Express

## Vercel

Deploy from the repository root. Vercel builds the Vite client into `dist/`.
The function in `api/[route].ts` serves `/api/portfolio` and `/api/health` using
the same Express routes as local development. No application secrets are required.
