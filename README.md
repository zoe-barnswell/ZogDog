# FindADog

A local dog discovery experience that helps people describe the kind of dog they want, explore nearby adoptable dogs on a map, and compare breed, temperament, energy, and compatibility matches.

The app includes:

- A guided intake flow for describing your ideal dog and search area
- A local Express API backed by generated SQLite dog data
- A MapLibre map for browsing nearby adoptable dogs
- A synced results list and adoption detail panel for comparing matches

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

- `npm run dev`: start the local API and Vite app together
- `npm run build`: type-check and build both workspaces
- `npm run db:seed`: seed the local SQLite database if it is empty
- `npm run db:reset`: rebuild the local SQLite database with fresh dog data

## Tech stack

- Frontend: React + Vite + TypeScript
- Backend: Express + TypeScript
- Database: SQLite via `better-sqlite3`
- Map: `MapLibre GL`

## Local data

- The SQLite database lives at `server/data/dog-finder.db`
- Seed data creates nearby adoptable dog profiles across multiple US metro areas
- No external shelter or adoption APIs are used

## Project structure

- `client/`: React app, onboarding flow, map, cards, and detail views
- `server/`: Express API, SQLite schema, dog search logic, and seed scripts
- `docs/figma-cursor-workflow.md`: workflow notes for iterating on the experience with Figma and Cursor

## Suggested workflow

1. Start on the onboarding screen and enter the breed, temperament, and compatibility details you care about.
2. Submit the form to explore the map, ranked dogs, and adoption details together.
3. Refine the search filters to compare breed, size, energy, and home compatibility options.
4. Use the workflow notes in `docs/figma-cursor-workflow.md` when you want to iterate on the UI in Figma and Cursor.
