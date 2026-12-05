# TEST_REPORT.md — Appendix A

> Filled in by the student. Tests must run on a physical device, the Android Emulator, or the
> iOS Simulator — a browser preview does not count. Attach the test files (`__tests__/`).

## 1. Unit tests

Run with `npm test` (Jest). All tests must pass on the submitted code.

| Component | Test name | Requirement | Result |
| --------- | --------- | ----------- | ------ |
| ForecastParser | `parses current conditions` / `groups hourly points under the correct day` | W-05, W-06, W-11 | ☐ Pass |
| ForecastParser | `throws ForecastParseError when daily/current is missing` | W-15, W-16 | ☐ Pass |
| weatherReducer | `search/failure keeps the cached forecast…` (offline fallback) | W-09, W-16 | ☐ Pass |
| weatherReducer | `ignores a success response from a stale request` (race guard) | W-15, W-16 | ☐ Pass |
| format utils | coordinate validation + temperature conversion | W-13, W-16 | ☐ Pass |

### Mutation tests (prove each key test can fail)

| Test | Mutation made in production code | Test failed as expected? |
| ---- | --------------------------------- | ------------------------ |
| (fill in) | | ☐ |

## 2. UX scenarios (at least 20)

For each scenario: starting state → action → expected result. Run each on the emulator/simulator.

| # | Scenario | Starting state | Action | Expected result |
| - | -------- | -------------- | ------ | --------------- |
| 1 | Search by place name | App just opened, empty search field | Type "Stockholm", press Search | Current conditions + 7-day list for Stockholm shown |
| 2 | Failed place search | Online, search field empty | Search for "asdfghjkl" | "No places found" message, no crash, previous data (if any) kept |
| 3 | Search by coordinates | Coordinate mode selected | Enter 59.3293 / 18.0686, press Go | Forecast for those coordinates shown |
| 4 | Invalid coordinate input | Coordinate mode, fields filled with "abc" | Press Go | Validation message, no network request, no crash |
| 5 | Pull to refresh | Forecast visible | Pull down on the list | Loading indicator, data refreshed |
| 6 | Add a favorite | Forecast for a place shown | Tap the ♡ button | Place appears in the Favorites tab |
| 7 | Remove a favorite | Favorites tab, one favorite listed | Tap Remove | Favorite disappears from the list |
| 8 | Open favorite | Favorites tab with a favorite | Tap the favorite | Home tab shows that place's forecast |
| 9 | Open day detail | 7-day list visible | Tap a day row | Detail screen with temps, condition, wind, precip, hourly list |
| 10 | Back from detail | Detail screen open | Tap back | Returns to the 7-day list, state preserved |
| 11 | Offline with cached data | Forecast loaded, then enable airplane mode | Pull to refresh | Error banner shown, last cached data still displayed, no crash |
| 12 | Offline on first launch | Airplane mode, fresh install (no cache) | Open app, search a city | Meaningful offline message, no blank screen, no crash |
| 13 | Offline recovery | Airplane mode with error banner | Disable airplane mode, pull to refresh | Fresh data loads, banner disappears |
| 14 | API error (HTTP 500) | Online | (simulate via proxy/timeout) | Server-error message shown, cached data kept |
| 15 | Request timeout | Online, slow network | Trigger search | Timeout message after ~10 s, no crash |
| 16 | Rapid double search | Online | Search "Oslo" then quickly " Bergen" | Final screen shows the last search (Bergen), no flicker to Oslo |
| 17 | Switch to landscape | Forecast visible in portrait | Rotate device | Layout adapts, list still scrollable, nothing clipped |
| 18 | Switch back to portrait | Landscape | Rotate device | Layout adapts back correctly |
| 19 | Change refresh rate | Settings tab | Select "Every 15 minutes" | Setting persisted; survives app restart |
| 20 | Change temperature unit | Settings tab | Select Fahrenheit | All temperatures on all screens shown in °F |
| 21 | Restart app | Forecast + settings configured | Kill and reopen the app | Last forecast shown immediately from cache, settings restored |
| 22 | Switch tabs | Any tab | Tap through Search / Favorites / Settings | Correct screen each time, no crash |

## 3. Device/emulator used

- (fill in: e.g. Android Emulator, Pixel 7, API 34 / iOS Simulator, iPhone 15)
