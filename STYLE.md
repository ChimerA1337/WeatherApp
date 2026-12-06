# STYLE.md — Coding Philosophy and AI Role

Read together with SPEC.md and CONTEXT.md at the start of every AI session.

## 1. Three code tiers

| Tier | What | Who writes | AI's role |
| ---- | ---- | ---------- | --------- |
| Core | Logic the lab tests: JSON parsing, error-state reducer, data transformation | Student | Tutor/reviewer only; hint ladder mandatory. |
| Support | Wiring, navigation, service glue, unit tests | Shared | May draft small pieces; student must be able to explain every part. |
| Boilerplate | Screen layout, styling, project mechanics | AI | Writes directly, explains key parts. |

## 2. Hint ladder for Core code

1. Concept — plain words + small example. 2. Questions — what must it guarantee, what can go wrong.
3. Pseudocode. 4. Skeleton — signature + TODOs. 5. Review — student writes, AI reviews without fixing.
6. Full solution — only after 1–5, on explicit request; student then rewrites from memory.

## 3. Teach-back after every Core/Support piece

"Walk me through this with a concrete input." · "What breaks if this line is removed — which test fails?" ·
"Which oral-exam question (SPEC.md Section 7) does this answer?" If the student cannot answer, it is not done.

## 4. Conventions

- `PascalCase` components/classes, `camelCase` functions/files, `SCREAMING_CASE` constants.
- One responsibility per file. Layers depend only downwards: `app/` → `src/state` → `src/services` / `src/parsing` → `src/models`.
- Typed errors (`ApiError`, `ForecastParseError`); no dead code; English everywhere.

## 5. Session start prompt

> Read SPEC.md and STYLE.md before anything else. I write Core code myself; you act as tutor and
> reviewer. Today I want to work on: ______. Ask me what I have tried first. Run the end-of-session
> ritual in SPEC.md Section 9 at the end.
