import {
  convertTemperature,
  formatHour,
  formatTemperature,
  isValidCoordinate,
  isValidLatitude,
  isValidLongitude,
  parseCoordinate,
} from "../src/utils/format";
import { describeWeatherCode } from "../src/utils/weatherCode";

describe("coordinate validation", () => {
  it("accepts valid floating-point values", () => {
    expect(isValidCoordinate("14.333")).toBe(true);
    expect(isValidCoordinate("-60.383")).toBe(true);
    expect(isValidCoordinate("0")).toBe(true);
    expect(isValidCoordinate(" 59.3293 ")).toBe(true);
  });

  it("rejects non-numeric and malformed input", () => {
    expect(isValidCoordinate("abc")).toBe(false);
    expect(isValidCoordinate("12,5")).toBe(false);
    expect(isValidCoordinate("1.2.3")).toBe(false);
    expect(isValidCoordinate("")).toBe(false);
    expect(isValidCoordinate("--5")).toBe(false);
    expect(isValidCoordinate("1e5")).toBe(false);
  });

  it("parseCoordinate returns the number or null", () => {
    expect(parseCoordinate("14.333")).toBeCloseTo(14.333);
    expect(parseCoordinate("abc")).toBeNull();
  });

  it("enforces latitude and longitude ranges", () => {
    expect(isValidLatitude("90")).toBe(true);
    expect(isValidLatitude("91")).toBe(false);
    expect(isValidLongitude("180")).toBe(true);
    expect(isValidLongitude("-181")).toBe(false);
    expect(isValidLongitude("abc")).toBe(false);
  });
});

describe("temperature transformation", () => {
  it("converts celsius to fahrenheit", () => {
    expect(convertTemperature(0, "fahrenheit")).toBe(32);
    expect(convertTemperature(100, "fahrenheit")).toBe(212);
    expect(convertTemperature(-40, "fahrenheit")).toBe(-40);
  });

  it("keeps celsius unchanged", () => {
    expect(convertTemperature(21.6, "celsius")).toBe(21.6);
  });

  it("formats rounded temperatures with the unit symbol", () => {
    expect(formatTemperature(21.6, "celsius")).toBe("22°C");
    expect(formatTemperature(0, "fahrenheit")).toBe("32°F");
  });
});

describe("date and time formatting", () => {
  it("extracts HH:MM from ISO timestamps", () => {
    expect(formatHour("2024-06-10T14:05")).toBe("14:05");
    expect(formatHour("2024-06-10T09:30:00")).toBe("09:30");
  });
});

describe("weather code mapping", () => {
  it("maps known WMO codes to a label and icon", () => {
    expect(describeWeatherCode(0).label).toBe("Clear sky");
    expect(describeWeatherCode(95).icon).toBe("⛈️");
  });

  it("falls back to Unknown for unmapped codes", () => {
    expect(describeWeatherCode(1234).label).toBe("Unknown");
  });
});
