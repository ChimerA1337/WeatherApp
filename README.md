# WeatherApp — README (Appendix B)

A cross-platform weather app built with **React Native (Expo) + TypeScript**. It fetches real
forecast data from [open-meteo](https://open-meteo.com/en/docs), resolves place names to
coordinates via [geocode.maps.co](https://geocode.maps.co), caches the last forecast locally,
and works offline by showing the cached data with a clear message.

## Run it

```bash
npm install
npm start          # then press "a" (Android Emulator) or "i" (iOS Simulator)
npm test           # unit tests (Jest)
npm run typecheck  # TypeScript check
```

Testing must be done on the Android Emulator or iOS Simulator — a browser preview does not count.

## Architecture

The app is split into layers that only depend downwards:

```
app/                  UI layer — expo-router screens (View)
  _layout.tsx             root stack + WeatherProvider
  (tabs)/_layout.tsx      tab bar: Search / Favorites / Settings
  (tabs)/index.tsx        search screen: place or coordinates, current conditions,
                          today's hourly strip, scrollable 7-day list, favorite toggle
  (tabs)/favorites.tsx    quick-access list of favorite places
  (tabs)/settings.tsx     refresh interval + temperature unit
  day/[date].tsx          detail screen for one day (temps, condition, wind, precip, hourly)

src/
  models/weather.ts       internal data model: GeoResult, WeatherForecast, DayForecast,
                          HourlyPoint, CurrentConditions, AppError, AppSettings
  parsing/                JSON → model (Core, unit-tested)
    forecastParser.ts       ForecastParser: open-meteo response → WeatherForecast,
                            groups hourly arrays into per-day buckets, throws ForecastParseError
    geocodeParser.ts        GeocodeParser: geocode.maps.co list → GeoResult[]
  services/               all network and persistence I/O (never called from screens)
    http.ts                 fetchJson: timeout via AbortController, typed ApiError
                            (network / HTTP status / parse)
    forecastApi.ts          open-meteo forecast request
    geocoding.ts            place-name search
    connectivity.ts         NetInfo wrapper (isOnline, subscribe)
    storage.ts              AsyncStorage: cached forecast per coordinate, favorites, settings
  state/                  runtime state (ViewModel)
    weatherReducer.ts       pure reducer: loading/ready/error, requestId race guard,
                            offline fallback keeps cached forecast (unit-tested)
    WeatherStore.tsx        WeatherProvider + useWeather(): search, refresh, favorites,
                            settings, auto-refresh timer
  components/             DayCard, WeatherIcon, StatusViews (loading/error/empty/banner)
  utils/                  pure helpers: WMO weather-code mapping, temperature conversion,
                          coordinate validation, date formatting (unit-tested)
  theme.ts                colors, spacing, radii
```

## Data flow (search → screen)

1. User types a city and presses Search in `app/(tabs)/index.tsx`.
2. `useWeather().search(place)` in `src/state/WeatherStore.tsx` runs: geocoding request →
   forecast request (both via `src/services/`, off the main thread) → cache write.
3. Each step dispatches to the pure `weatherReducer`; a monotonically increasing `requestId`
   makes stale responses (rapid double search) no-ops.
4. On failure the reducer keeps the cached (or previous) forecast and sets a typed `AppError`;
   the screen shows an error banner over the stale data, or a full error state if there is none.
5. The screen re-renders from the context value: current conditions, today's hourly strip, and
   the scrollable 7-day `FlatList`. Tapping a day navigates to `day/[date]`.

## Error handling

- Network down or timeout → `ApiError kind="network"` → banner + last cached forecast.
- HTTP error (404/500/…) → `ApiError kind="server"` with the status code.
- Malformed JSON / missing fields → `ForecastParseError` → `kind="parse"`.
- Unknown place → `kind="not-found"`. Invalid coordinates never reach the network
  (`isValidCoordinate` accepts only floats; range-checked separately).

## Tests

`__tests__/forecastParser.test.ts` (JSON parsing), `__tests__/weatherReducer.test.ts`
(error-state logic incl. race guard and offline fallback), `__tests__/format.test.ts`
(data transformation: temperature conversion, coordinate validation, weather codes).
Run with `npm test`. Manual UX scenarios (20+) are documented in `docs/TEST_REPORT.md`.

## AI-assisted development

LLM assistance was used for scaffolding and boilerplate. See `SPEC.md` (AI meta-instructions,
requirement IDs W-01…W-20), `docs/LLM_PROCESS.md` (session log) and `docs/REFLECTION.md`.
