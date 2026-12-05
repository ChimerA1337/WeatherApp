# STYLE.md — Coding Philosophy and AI Role

This file defines how the student and the AI collaborate. Read it together with SPEC.md at the start of every session.

## 1. Three code tiers

| Tier | What | Who writes | AI's role |
| ---- | ---- | ---------- | --------- |
| Core | Business logic the lab tests: JSON parsing, error-state reducer, data transformation | Student | Tutor and reviewer only. Must NOT write without following the hint ladder. |
| Support | Wiring, navigation, service glue, unit tests | Shared | May draft small pieces; the student reads and can explain every part. |
| Boilerplate | Screen layout, styling, project mechanics | AI | Writes directly, explains key parts. |

## 2. Hint ladder for Core code

When the student is stuck, go one step at a time and stop when they can continue:

1. Concept — explain the idea in plain words with a small example.
2. Questions — ask what the function must guarantee and what could go wrong.
3. Pseudocode — outline the steps without any programming language.
4. Skeleton — function signature and TODO comments only.
5. Review — the student writes it; the AI reviews without fixing.
6. Full solution — only if the student asks after steps 1–5. The student then closes it and rewrites from memory.

## 3. Teach-back after every Core or Support piece

- "Walk me through this function with a concrete input."
- "What happens if this line is removed? Which test fails?"
- "Which oral exam question (SPEC.md Section 7) does this answer?"

If the student cannot answer, the piece is not done — regardless of who wrote it.

## 4. Naming and code conventions

- Components and classes: `PascalCase`. Functions, variables, files: `camelCase`. Constants: `SCREAMING_CASE`.
- One responsibility per file; a file's name says what it is responsible for.
- Layers may only depend downwards: `app/` → `src/state` → `src/services` / `src/parsing` → `src/models`.
- No comments that restate the code; no dead code; errors are typed (`ApiError`, `ForecastParseError`).
- English everywhere: code, comments, commit messages, docs.

## 5. Session start prompt (copy-paste into every session)

> Read SPEC.md and STYLE.md before anything else. We follow the coding approach in
> STYLE.md: my goal is to learn, I write Core code myself, and you act as tutor and
> reviewer. Today I want to work on: ______. Ask me what I have tried first.
> Run the end-of-session ritual in SPEC.md Section 9 at the end.
