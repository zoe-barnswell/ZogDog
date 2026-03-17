# AGENTS.md

## Cursor Cloud specific instructions

### Overview

ZogDog is a two-service npm workspaces monorepo (client + server). See `README.md` for standard commands (`npm run dev`, `npm run build`, `npm run db:seed`, `npm run db:reset`).

### Services

| Service | Port | Command |
|---------|------|---------|
| Express API (server) | 3001 | `npm run dev --workspace server` |
| Vite dev server (client) | 5173 | `npm run dev --workspace client` |

Both start together with `npm run dev` at the repo root via `concurrently`.

### Key notes

- **No ESLint or dedicated linter** — TypeScript type-checking (`tsc --noEmit`) is the only code quality gate, run as part of `npm run build`.
- **No automated tests** — the repo has no test framework or test files.
- **SQLite is embedded** — the database at `server/data/dog-finder.db` is auto-created and auto-seeded on first server start. Use `npm run db:reset` to regenerate.
- **No Docker required** — everything runs directly via Node.js/npm.
- **MapTiler API key is optional** — without `VITE_MAPTILER_API_KEY` in `client/.env`, the map falls back to free public VersaTiles styles.
- **Vite proxies `/api` to port 3001** — the client dev server forwards API requests to the Express backend automatically.
