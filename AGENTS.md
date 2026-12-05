# AGENTS.md — Working in This Repository

This is a student lab project (HI1033 Lab B:2, WeatherApp). Any AI agent working here must follow the rules below. They come from the lab instructions and the files in this repo.

## Read first

1. `SPEC.md` — living requirements document (IDs W-01…W-20) and AI meta-instructions (Section 1). Read before anything else.
2. `STYLE.md` — code tiers, hint ladder, naming conventions.
3. `CONTEXT.md` — course constraints (allowed dependencies, real APIs in the final submission, English only).

## Hard rules for agents

- Never tick a requirement in SPEC.md unless the student can explain it.
- Never write or edit `docs/REFLECTION.md` (student-owned) and never write log entries in `docs/LLM_PROCESS.md` on the student's behalf.
- Never write Core-tier code (parsing, error-state logic, data transformation) without walking the hint ladder in STYLE.md first.
- Keep the layer separation: UI in `app/`, state in `src/state/`, networking in `src/services/`, parsing in `src/parsing/`, models in `src/models/`. Views never call services directly.
- No new dependencies beyond CONTEXT.md without explicit student approval.
- English for all code, comments, commits and docs.
- After a working session, prompt the student to run the end-of-session ritual (SPEC.md Section 9).

## Useful commands

- `npm install` — install dependencies (first run).
- `npm test` — run the Jest unit tests (`__tests__/`).
- `npm run typecheck` — TypeScript check.
- `npm start` — start Expo; then press `a` for Android Emulator or `i` for iOS Simulator.

## Architecture in one paragraph

`app/` holds expo-router screens (search/home, day detail, favorites, settings). `src/state/WeatherStore.tsx` + `weatherReducer.ts` hold all runtime state; searches go through a monotonically increasing `requestId` so stale responses are ignored. `src/services/` performs all network I/O (open-meteo forecast, geocode.maps.co, NetInfo connectivity) and AsyncStorage persistence. `src/parsing/` maps raw JSON to the models in `src/models/weather.ts`. `src/utils/` holds pure helpers (weather codes, formatting, coordinate validation) covered by unit tests.
