# SPEC.md — WeatherApp (Lab B:2)

## 1. AI meta-instructions

> Read SPEC.md, STYLE.md and CONTEXT.md first. Where they conflict with the student's request, point out the conflict — the student decides.

- Never mark a requirement done unless the student can explain it.
- Never write test results, tick requirements, or write the student's reflection (docs/REFLECTION.md) or fill in the student's LLM log (docs/LLM_PROCESS.md).
- Follow the hint ladder in STYLE.md for Core code. Never drop a full solution without steps 1–5.
- All code, comments and documentation in English.
- Run the end-of-session ritual (Section 9) after every session.
- Remind the student of the ritual when the session ends.

## 2. Project facts

| Course | Lab | Platform | Grade target |
| ------ | --- | -------- | ------------ |
| HI1033 / CM2023 | B:2 | React Native (Expo SDK 58) + TypeScript | A |

APIs (final submission must use the real ones, not the KTH proxy):
- Forecast: https://api.open-meteo.com/v1/forecast (no key)
- Geocoding: https://nominatim.openstreetmap.org/search (no key; geocode.maps.co now requires an API key — see decision log)

Persistence: `@react-native-async-storage/async-storage`. Connectivity: `@react-native-community/netinfo`.

## 3. Requirements checklist

| ID | Requirement | Status |
| -- | ----------- | ------ |
| W-01 | Forecast for requested location; ≥2 screens (search/home + detail) | ✅ implemented |
| W-02 | Favorites + dedicated quick-access view | ✅ implemented |
| W-03 | Settings: refresh rate + UI preferences (temperature unit, light/dark/system theme) | ✅ implemented |
| W-04 | Forecast from open-meteo.com | ✅ implemented |
| W-05 | Temp + visual condition for each of the next 7 days | ✅ implemented |
| W-06 | Hourly detail today, daily overview for the rest | ✅ implemented |
| W-07 | City name or coordinates; geocoding API for names | ✅ implemented (Nominatim) |
| W-08 | Parsed data stored locally (offline fallback) | ✅ implemented |
| W-09 | Offline: no crash, message, last data shown | ✅ implemented |
| W-10 | Portrait + landscape | ✅ implemented (`useWindowDimensions`) |
| W-11 | Separate parser class JSON → model | ✅ `ForecastParser`, `GeocodeParser` |
| W-12 | Scrollable list | ✅ `FlatList` |
| W-13 | Coordinates accept only valid floats | ✅ `isValidCoordinate` + range check |
| W-14 | Network off the main thread | ✅ services called from store actions |
| W-15 | All errors handled, no crash/blank screen | ✅ typed `ApiError` + reducer error state |
| W-16 | Runnable passing tests for ≥2 of parsing / error-state / transformation | ✅ 30 tests, 3 categories |
| W-17 | Test report with ≥20 UX scenarios | ☐ student fills docs/TEST_REPORT.md on emulator |
| W-18 | Structured code, separated concerns, deliberate naming | ✅ see README + Section 4 |
| W-19 | Designed UI: hierarchy, spacing, designed loading/error states | ✅ dark theme tokens, fixed top bar, cards, empty/error/loading states |
| W-20 | Oral exam depth: requirement IDs traceable to code | ✅ Section 7 |

## 4. Component specs

### ForecastParser (`src/parsing/forecastParser.ts`)
- Maps open-meteo JSON → `WeatherForecast`; groups hourly arrays into per-day buckets; throws `ForecastParseError` on missing/invalid fields. Tests: `__tests__/forecastParser.test.ts`.

### GeocodeParser (`src/parsing/geocodeParser.ts`)
- Maps Nominatim results → `GeoResult[]`; skips entries without numeric coordinates. Tests: `__tests__/geocodeParser.test.ts`.

### weatherReducer (`src/state/weatherReducer.ts`)
- Pure reducer: `idle/loading/ready/error`, `requestId` race guard, offline fallback keeps cached forecast. Tests: `__tests__/weatherReducer.test.ts`.

### WeatherStore (`src/state/WeatherStore.tsx`)
- Context provider; all network I/O orchestrated here (never in views); cache + last-place persistence; auto-refresh timer from settings.

### Services (`src/services/`)
- `http.ts` `fetchJson` (timeout, typed `ApiError`: network/server/parse), `forecastApi.ts`, `geocoding.ts`, `connectivity.ts`, `storage.ts`.

### Screens (`app/`)
- `(tabs)/index.tsx` fixed top bar (safe-area), current card, today's hourly strip, 7-day `FlatList`, favorite toggle.
- `day/[date].tsx` day detail. `(tabs)/favorites.tsx`, `(tabs)/settings.tsx`.

## 5. Open questions

- (fill during the lab)

## 6. Decision log

| Date | Decision | Rationale |
| ---- | -------- | --------- |
| — | Expo SDK 58 + expo-router | User chose latest SDK; verified bundling + tests. |
| — | Nominatim instead of geocode.maps.co | geocode.maps.co returns 401 without an API key; Nominatim is keyless and matches the parser shape. |
| — | Cache keyed by coordinates | Same place via name or coords shares one cache entry. |
| — | `requestId` race guard in reducer | Simple, unit-testable alternative to AbortController for stale responses. |
| — | Reducer + Context, no external state lib | Zero extra deps; reducer is pure and testable. |
| — | Theme via context + `useColorScheme`, preference persisted in settings, default "system" | Follows the phone's light/dark setting without native config changes (`userInterfaceStyle: automatic`). |

## 7. Oral exam map

| # | Topic | Code location | Test |
| - | ----- | ------------- | ---- |
| Q1 | API request function | `src/services/forecastApi.ts` | — |
| Q2 | JSON → model | `src/parsing/forecastParser.ts` | forecastParser.test.ts |
| Q3 | Fields used vs ignored | `ForecastParser.parse` | — |
| Q4 | HTTP 200, missing field | throws `ForecastParseError` | `throws ForecastParseError …` |
| Q5 | Search → screen flow | `WeatherStore.search` → reducer → `app/(tabs)/index.tsx` | — |
| Q6 | Caching | `src/services/storage.ts` | — |
| Q7 | Where forecast state lives | `src/state/weatherReducer.ts` | — |
| Q8 | New city replaces data | `search/success` | `search/success stores…` |
| Q9 | Data → UI update | context value in `WeatherStore.tsx` | — |
| Q10 | State across restarts | AsyncStorage last-place + cache | — |
| Q11 | Loading, no stale flash | `search/start` keeps forecast | `search/start sets loading…` |
| Q12 | Rapid double search | `requestId` guard | `ignores … stale request` |
| Q13 | Timeout | `http.ts` AbortController | — |
| Q14 | Network vs API error | `ApiError.kind` | — |
| Q15 | Offline first launch | failure + `cached: null` | `search/failure without cache…` |
| Q16 | Offline with cache | failure + cached | `search/failure keeps the cached…` |
| Q17 | Error state declaration | `WeatherState.error` | — |
| Q18 | Hardest error case | offline-with-cache in store | reducer tests |
| Q19 | MVVM layers | `app/` / `src/state` / `src/services`+`src/parsing` | — |
| Q20 | No network in View | services only used by store | — |
| Q21 | Testable logic separated | `src/parsing`, `weatherReducer.ts`, `src/utils` | all tests |
| Q22 | Navigation | expo-router | — |
| Q23 | Req ID → code | this table | — |
| Q24 | Hourly support tomorrow | already parsed per day | `groups hourly points…` |
| Q25 | AI-written function explained | (fill in) | — |
| Q26 | AI meta-instructions | SPEC.md Section 1 | — |
| Q27 | Pushback on AI | docs/LLM_PROCESS.md | — |
| Q28 | Verifying AI code | `__tests__/` | — |
| Q29 | Best prompt | docs/LLM_PROCESS.md | — |
| Q30 | Do differently | docs/REFLECTION.md | — |

## 8. Plan and status

| Step | Component | Status |
| ---- | --------- | ------ |
| 1 | Scaffold + layers + screens | ✅ |
| 2 | Unit tests (30) | ✅ |
| 3 | SDK 58 upgrade + Nominatim geocoding | ✅ |
| 4 | UI fixes + polish (top bar, icons, heart, day labels) | ✅ |
| 5 | Docs (SPEC/README/STYLE/CONTEXT/AGENTS) | ✅ |
| 6 | Manual UX scenarios on emulator (Appendix A) | ☐ student |
| 7 | LLM_PROCESS.md + REFLECTION.md entries | ☐ student |

## 9. End-of-session ritual

1. Summarise the session (1–2 sentences).
2. Update the plan table (Section 8).
3. Tick requirements in Section 3 only if the student can explain them.
4. Update the decision log (Section 6).
5. Update the oral exam map (Section 7).
6. Log the session in docs/LLM_PROCESS.md.
7. Running notes in docs/REFLECTION.md.

## 10. Done

- [x] Requirements implemented and mapped
- [x] Unit tests passing (`npm test`, 30 tests)
- [ ] 20 UX scenarios documented on emulator
- [ ] docs/LLM_PROCESS.md and docs/REFLECTION.md completed by the student
