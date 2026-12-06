# AGENTS.md — Working in This Repository

Student lab project (HI1033 Lab B:2, WeatherApp, Expo SDK 58). Read `SPEC.md`, `STYLE.md`,
`CONTEXT.md` first — they define the rules below.

## Hard rules for agents

- Never tick a requirement unless the student can explain it; never write `docs/REFLECTION.md`
  or the student's `docs/LLM_PROCESS.md` entries.
- Never write Core-tier code (parsing, error-state logic, transformation) without the STYLE.md hint ladder.
- Keep the layer separation: UI in `app/`, state in `src/state/`, networking in `src/services/`,
  parsing in `src/parsing/`, models in `src/models/`. Views never call services directly.
- No new dependencies beyond CONTEXT.md without student approval. English everywhere.
- After a session, prompt the end-of-session ritual (SPEC.md Section 9).

## Commands

- `npm install` · `npm start` (then `a`/`i` for emulator) · `npm test` · `npm run typecheck`

## Architecture in one paragraph

`app/` holds expo-router screens. `src/state/` (reducer + WeatherProvider) is the single source of
truth with a `requestId` race guard. `src/services/` does all network/persistence I/O.
`src/parsing/` maps raw JSON to `src/models/weather.ts`. `src/utils/` holds pure helpers covered by
`__tests__/`.
