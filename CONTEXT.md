# CONTEXT.md — Course-Specific Constraints

Read together with SPEC.md and STYLE.md at the start of every AI session.

## Course and lab

- HI1033 / CM2023, Lab B:2 — weather app in pairs. Platform fixed for the whole lab:
  React Native (Expo SDK 58) + TypeScript, one codebase for iOS and Android.
- Submission is a single reflection report with Appendices A–D (TEST_REPORT, README, SPEC,
  LLM_PROCESS). Code is reviewed at the oral presentation.

## Hard constraints

- Dependencies limited to the Expo SDK plus `@react-native-async-storage/async-storage`,
  `@react-native-community/netinfo`, `@expo/vector-icons`, and dev-only Jest tooling.
- Final submission must call the real APIs (api.open-meteo.com, nominatim.openstreetmap.org).
  The KTH proxy (maceo.sth.kth.se) may only be used during development to avoid rate limits.
- All network off the main thread; all errors handled — no crash, no silent blank screen.
- Tests must run on the Android Emulator or iOS Simulator (not a browser preview) and pass.
- English for all code, comments, commits, docs.
- The AI may never write docs/REFLECTION.md or the student's entries in docs/LLM_PROCESS.md.
- The student must be able to explain every line at the oral exam.
