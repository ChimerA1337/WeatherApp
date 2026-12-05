# CONTEXT.md — Course-Specific Constraints

Read together with SPEC.md and STYLE.md at the start of every AI session.

## Course and lab

- Course: HI1033 / CM2023, Lab B:2 — native weather app, solved in pairs.
- Platform (fixed for the whole lab): React Native (Expo) with TypeScript, one codebase for iOS and Android.
- Submission is a single reflection report with Appendices A–D (TEST_REPORT, README, SPEC, LLM_PROCESS). Code is reviewed at the oral presentation, not submitted separately.

## Hard constraints

- Dependencies are limited to the Expo SDK plus `@react-native-async-storage/async-storage`, `@react-native-community/netinfo`, and dev-only Jest tooling. No other external libraries without asking first.
- The final submission must call the real APIs (open-meteo.com, geocode.maps.co). The KTH proxy (maceo.sth.kth.se) may only be used during development to avoid rate limits.
- All network requests run off the main thread; all errors are handled — no crash, no silent blank screen.
- Tests must run on the Android Emulator or iOS Simulator, not a browser preview, and must pass on the submitted code.
- All code, comments, commit messages and documentation in English.
- The AI may never write docs/REFLECTION.md (the student's own reflection) or fill in docs/LLM_PROCESS.md entries on the student's behalf.
- The student must be able to explain every line of code at the oral exam.
