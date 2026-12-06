# TEST_REPORT.md — Appendix A

> Filled in by the student. Tests must run on a physical device, the Android Emulator, or the iOS
> Simulator — a browser preview does not count. Test files live in `__tests__/`.

## 1. Unit tests

Run with `npm test` (Jest). Currently: 4 suites, 30 tests, all passing.

| Component | Test name | Requirement | Result |
| --------- | --------- | ----------- | ------ |
| ForecastParser | `parses current conditions`, `groups hourly points under the correct day` | W-05, W-06, W-11 | Pass |
| ForecastParser | `throws ForecastParseError when daily/current is missing` | W-15, W-16 | Pass |
| GeocodeParser | `maps … entries to GeoResult`, `skips entries without numeric coordinates` | W-07, W-16 | Pass |
| weatherReducer | `search/failure keeps the cached forecast…` (offline fallback) | W-09, W-16 | Pass |
| weatherReducer | `ignores a success response from a stale request` (race guard) | W-15, W-16 | Pass |
| format utils | coordinate validation + temperature conversion | W-13, W-16 | Pass |

### Mutation tests (prove each key test can fail)

| Test | Mutation in production code | Test failed as expected? |
| ---- | --------------------------- | ------------------------ |
| (fill in) | | ☐ |

## 2. UX scenarios (at least 20) — run on emulator/simulator

| # | Scenario | Starting state | Action | Expected result |
| - | -------- | -------------- | ------ | --------------- |
| 1 | Search by place name | App opened, empty search field | Type "Stockholm", press Search | Current conditions + 7-day list shown |
| 2 | Failed place search | Online | Search "asdfghjkl" | "No places found" message, no crash, previous data kept |
| 3 | Search by coordinates | Coords mode | Enter 59.3293 / 18.0686, press Go | Forecast for those coordinates |
| 4 | Invalid coordinates | Coords mode, "abc" entered | Press Go | Validation message, no request, no crash |
| 5 | Pull to refresh | Forecast visible | Pull down on list | Spinner, data refreshed |
| 6 | Add favorite | Forecast shown | Tap heart | Place appears in Favorites tab |
| 7 | Remove favorite | Favorites tab | Tap Remove | Favorite removed |
| 8 | Open favorite | Favorites tab | Tap a favorite | Home shows that place |
| 9 | Day detail | 7-day list | Tap a day | Detail with temps, condition, wind, precip, hourly |
| 10 | Back from detail | Detail open | Back | List restored |
| 11 | Offline with cache | Forecast loaded, airplane mode on | Pull to refresh | Banner + cached data, no crash |
| 12 | Offline first launch | Airplane mode, no cache | Search a city | Offline message, no blank screen |
| 13 | Offline recovery | Airplane mode, banner shown | Airplane off, pull to refresh | Fresh data, banner gone |
| 14 | HTTP error | Online | (simulate via proxy) | Server-error message, cache kept |
| 15 | Timeout | Slow network | Search | Timeout message, no crash |
| 16 | Rapid double search | Online | Search "Oslo" then "Bergen" quickly | Final result is Bergen |
| 17 | Landscape | Portrait with forecast | Rotate | Layout adapts, scrollable |
| 18 | Portrait again | Landscape | Rotate back | Layout correct |
| 19 | Refresh rate | Settings | Select 15 min | Persisted across restart |
| 20 | Temperature unit | Settings | Select °F | All screens show °F |
| 21 | Restart app | Forecast + settings set | Kill and reopen | Cached forecast shown, settings restored |
| 22 | Tab switching | Any tab | Tap through all tabs | Correct screens, no crash |

## 3. Device/emulator used

- (fill in: e.g. Android Emulator Pixel 7 API 36 / iOS Simulator iPhone 16)
