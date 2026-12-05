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
| HI1033 / CM2023 | B:2 | React Native (Expo) + TypeScript | A |

APIs (final submission must use the real ones, not the KTH proxy):
- Forecast: https://api.open-meteo.com/v1/forecast (open-meteo, no key)
- Geocoding: https://geocode.maps.co/search?q={place}

Persistence: `@react-native-async-storage/async-storage`. Connectivity: `@react-native-community/netinfo`.

## 3. Requirements checklist

| ID | Requirement | Status |
| -- | ----------- | ------ |
| W-01 | App shows the forecast for the requested location; at least two screens (search/home + detail) | ☐ |
| W-02 | Places can be marked as favorites with a dedicated quick-access view | ☐ |
| W-03 | Settings screen: data refresh rate + UI preferences (temperature unit) | ☐ |
| W-04 | Forecast fetched from open-meteo.com | ☐ |
| W-05 | Temperature + visual weather condition for each of the next 7 days | ☐ |
| W-06 | Hourly detail for today, daily overview for the remaining days | ☐ |
| W-07 | City name or coordinates as input; city resolved via geocoding API | ☐ |
| W-08 | Parsed data stored locally (offline fallback) | ☐ |
| W-09 | Offline: no crash, meaningful message, last fetched data shown if available | ☐ |
| W-10 | Correct layout in portrait and landscape | ☐ |
| W-11 | Separate parser class mapping JSON to the internal model | ☐ |
| W-12 | Forecast shown in a scrollable list | ☐ |
| W-13 | Coordinate input accepts only valid floating-point values | ☐ |
| W-14 | All network requests off the main thread | ☐ |
| W-15 | All errors handled: failed request never crashes or shows a blank screen | ☐ |
| W-16 | Runnable passing tests for ≥2 of: JSON parsing, error-state logic, data transformation | ☐ |
| W-17 | Test report (Appendix A) documents ≥20 distinct UX scenarios | ☐ |
| W-18 | Structured code: networking / transformation / state / UI separated, deliberate naming | ☐ |
| W-19 | Designed UI: hierarchy, spacing, designed loading and error states | ☐ |
| W-20 | Oral exam depth: requirement IDs traceable to code (Section 7) | ☐ |

## 4. Component specs (spec before code)

### ForecastParser (`src/parsing/forecastParser.ts`)
- Purpose: map the open-meteo JSON response to `WeatherForecast`; group hourly arrays into per-day buckets.
- Inputs: raw `unknown` JSON, place name. Output: `WeatherForecast` or `ForecastParseError`.
- Edge cases: missing `current`/`daily`, wrong array lengths, non-object payload, missing `hourly` (defaults to empty).
- Requirements: W-05, W-06, W-11. Tests: `__tests__/forecastParser.test.ts`.

### GeocodeParser (`src/parsing/geocodeParser.ts`)
- Purpose: map geocode.maps.co results to `GeoResult[]`.
- Edge cases: non-list payload, entries without numeric lat/lon are skipped.
- Requirements: W-07. Tests: covered via parser tests pattern.

### WeatherStore / weatherReducer (`src/state/`)
- Purpose: single source of truth for forecast state, favorites and settings; race-safe search via `requestId`.
- Edge cases: offline first launch (no cache → error state), offline with cache (stale data + banner), rapid double search (stale response ignored).
- Requirements: W-08, W-09, W-15. Tests: `__tests__/weatherReducer.test.ts`.

### Services (`src/services/`)
- `http.ts` — `fetchJson` with timeout + typed `ApiError` (network vs HTTP status vs parse).
- `forecastApi.ts`, `geocoding.ts` — thin API clients, never called from components.
- `connectivity.ts` — NetInfo wrapper. `storage.ts` — AsyncStorage cache/favorites/settings.
- Requirements: W-04, W-07, W-08, W-09, W-14, W-15.

### Screens (`app/`)
- `(tabs)/index.tsx` — search (place or coordinates), current conditions, today's hourly strip, 7-day scrollable list, favorite toggle.
- `day/[date].tsx` — full day detail incl. wind and precipitation.
- `(tabs)/favorites.tsx` — quick-access favorites. `(tabs)/settings.tsx` — refresh rate + unit.
- Requirements: W-01, W-02, W-03, W-05, W-06, W-10, W-12.

## 5. Open questions

- (fill during the lab)

## 6. Decision log

| Date | Decision | Rationale |
| ---- | -------- | --------- |
| — | Expo + expo-router, TypeScript | Lab platform choice; file-based routing keeps navigation declarative. |
| — | Reducer + Context instead of an external state library | Zero extra dependencies; reducer is pure and unit-testable. |
| — | Cache keyed by coordinates, not place name | Same place searched by name or coords shares one cache entry. |
| — | `requestId` monotonic counter for race guard | Simple, testable alternative to AbortController for stale responses. |

## 7. Oral exam map

| # | Question topic | Code location | Test |
| - | -------------- | ------------- | ---- |
| Q1 | API request function | `src/services/forecastApi.ts` | — |
| Q2 | JSON → model parsing | `src/parsing/forecastParser.ts` | `forecastParser.test.ts` |
| Q3 | Fields used vs ignored | `src/parsing/forecastParser.ts` | — |
| Q4 | HTTP 200 but missing field | `ForecastParser.parse` throws `ForecastParseError` | `throws ForecastParseError …` |
| Q5 | Search → screen data flow | `WeatherStore.search` → `weatherReducer` → `app/(tabs)/index.tsx` | — |
| Q6 | Caching | `src/services/storage.ts` | — |
| Q7 | Where forecast state lives | `src/state/weatherReducer.ts` | — |
| Q8 | New city search replaces data | `search/success` in reducer | `search/success stores the new forecast` |
| Q9 | Data → UI update | Context value in `WeatherStore.tsx` | — |
| Q10 | State preserved across app restarts | AsyncStorage cache + settings | — |
| Q11 | Loading state, no stale flash | `search/start` keeps old forecast | `search/start sets loading…` |
| Q12 | Rapid double search / race | `requestId` guard in reducer | `ignores a success response from a stale request` |
| Q13 | Timeout handling | `src/services/http.ts` AbortController | — |
| Q14 | Network vs API error | `ApiError.kind` | — |
| Q15 | Offline, first launch | failure + `cached: null` | `search/failure without cache…` |
| Q16 | Offline, second launch | failure + cached forecast | `search/failure keeps the cached forecast…` |
| Q17 | Error state declaration | `WeatherState.error` | — |
| Q18 | Hardest error case | offline-with-cache flow in `WeatherStore` | reducer tests |
| Q19 | MVVM layers | `app/` (View) / `src/state` (ViewModel) / `src/services`+`src/parsing` (Model) | — |
| Q20 | No network calls from View | services only used by `WeatherStore` | — |
| Q21 | Testable logic separated | `src/parsing`, `src/state/weatherReducer.ts`, `src/utils` | all tests |
| Q22 | Navigation | expo-router; View never navigates the store | — |
| Q23 | Requirement ID → code | this table | — |
| Q24 | Adding hourly support tomorrow | hourly already parsed per day | `groups hourly points…` |
| Q25 | AI-written function explained | (fill during lab) | — |
| Q26 | AI meta-instructions | SPEC.md Section 1 | — |
| Q27 | Pushback on AI suggestion | docs/LLM_PROCESS.md | — |
| Q28 | Verifying AI code | `__tests__/` | — |
| Q29 | Most effective prompt | docs/LLM_PROCESS.md | — |
| Q30 | What to do differently | docs/REFLECTION.md | — |

## 8. Plan and status

| Step | Component | Status |
| ---- | --------- | ------ |
| 1 | Project scaffold + context files | ☐ |
| 2 | Models + parsers + parser tests | ☐ |
| 3 | Services (http, forecast, geocoding, storage, connectivity) | ☐ |
| 4 | State (reducer + provider) + reducer tests | ☐ |
| 5 | Screens + components | ☐ |
| 6 | Manual UX testing on emulator (20 scenarios, Appendix A) | ☐ |
| 7 | Polish UI, portrait/landscape check | ☐ |

## 9. End-of-session ritual

1. Summarise the session: what was coded, tested, or designed? (1–2 sentences)
2. Update the plan table in Section 8.
3. Tick completed requirements in Section 3 — only if the student can explain the requirement.
4. Update the decision log (Section 6) with new architectural choices.
5. Update the oral exam map (Section 7) for newly completed components.
6. Write a log entry in docs/LLM_PROCESS.md: date, what was done, approximate time.
7. Write running notes in docs/REFLECTION.md: what was hard today? What do you understand better now?

## 10. Done

- [ ] Requirements ticked
- [ ] Unit tests passing (`npm test`)
- [ ] 20 UX scenarios documented
- [ ] docs/LLM_PROCESS.md, docs/TEST_REPORT.md, docs/REFLECTION.md complete
