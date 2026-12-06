# WeatherApp — README (Appendix B)

Cross-platform weather app: **React Native (Expo SDK 58) + TypeScript**. Forecast data from
[open-meteo](https://open-meteo.com/en/docs) (no key), place search via
[Nominatim/OpenStreetMap](https://nominatim.openstreetmap.org/) (no key), local caching via
AsyncStorage, offline fallback to the last fetched forecast.

## Run and verify

```bash
npm install
npm start          # then "a" (Android Emulator) or "i" (iOS Simulator) — required for Appendix A
npm test           # 30 Jest unit tests
npm run typecheck  # tsc --noEmit
```

## Architecture

Layers depend only downwards:

```
app/                    UI (expo-router screens, "View")
  _layout.tsx             root Stack + WeatherProvider
  (tabs)/_layout.tsx      tab bar: Search / Favorites / Settings
  (tabs)/index.tsx        fixed safe-area top bar (Place/Coords + search), current-conditions
                          card, today's hourly strip, scrollable 7-day FlatList, favorite toggle
  (tabs)/favorites.tsx    favorites quick-access list
  (tabs)/settings.tsx     refresh interval + temperature unit
  day/[date].tsx          full detail for one day

src/
  models/weather.ts       internal model + AppError + AppSettings
  parsing/                JSON → model (separate parser classes, unit-tested)
    forecastParser.ts     open-meteo response → WeatherForecast, hourly grouped per day
    geocodeParser.ts      Nominatim results → GeoResult[]
  services/               all network + persistence I/O (never called from screens)
    http.ts                 fetchJson with timeout; typed ApiError (network/server/parse)
    forecastApi.ts          open-meteo request
    geocoding.ts            Nominatim place search
    connectivity.ts         NetInfo wrapper
    storage.ts              AsyncStorage: forecast cache per coordinate, last place, favorites, settings
  state/                  runtime state ("ViewModel")
    weatherReducer.ts       pure reducer: loading/ready/error, requestId race guard, offline fallback
    WeatherStore.tsx        provider: search/refresh/favorites/settings, auto-refresh timer, cache restore
  components/             DayCard, WeatherIcon, StatusViews (loading/error/empty/banner)
  utils/                  pure helpers: WMO weather codes, temperature conversion, coordinate
                          validation, date formatting (unit-tested)
  theme.ts                design tokens: colors, spacing, radii, typography, shadow
```

## Data flow (search → screen)

1. User searches in `app/(tabs)/index.tsx` → `useWeather().search(place)`.
2. `WeatherStore` runs geocoding → forecast (off the main thread) → cache write, dispatching to the
   pure `weatherReducer`; a monotonic `requestId` makes stale responses no-ops.
3. On failure the reducer keeps the cached/previous forecast and sets a typed `AppError`; the screen
   shows an error banner over stale data, or a full error state if none exists.
4. The screen re-renders from context: current card, hourly strip, 7-day list; tapping a day opens
   `day/[date]`.

## Error handling

- Offline/timeout → `network`; HTTP 4xx/5xx → `server` (with status); malformed JSON → `parse`;
  unknown place → `not-found`; invalid coordinates are rejected before any network call.

## Tests

`__tests__/`: forecastParser, geocodeParser, weatherReducer (error-state + race guard), format
(validation/transformation). `npm test` — 30 passing. UX scenarios for Appendix A go in
`docs/TEST_REPORT.md` (run on emulator/simulator).

## AI-assisted development

See `SPEC.md` (requirement IDs W-01…W-20, AI meta-instructions, oral-exam map), `docs/LLM_PROCESS.md`,
`docs/REFLECTION.md`.
