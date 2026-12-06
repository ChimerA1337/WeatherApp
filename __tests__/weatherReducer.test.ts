import {
  initialWeatherState,
  weatherReducer,
  WeatherState,
} from "../src/state/weatherReducer";
import { WeatherForecast } from "../src/models/weather";

function makeForecast(placeName = "Mora"): WeatherForecast {
  return {
    latitude: 60.383,
    longitude: 14.333,
    placeName,
    fetchedAt: "2024-06-10T14:00:00.000Z",
    current: { time: "2024-06-10T14:00", temperature: 18, weatherCode: 2, windSpeed: 3 },
    days: [],
  };
}

const networkError = { kind: "network" as const, message: "No internet connection." };

describe("weatherReducer", () => {
  it("search/start sets loading and keeps the previous forecast visible", () => {
    const before: WeatherState = { ...initialWeatherState, status: "ready", forecast: makeForecast() };
    const next = weatherReducer(before, { type: "search/start", query: "Oslo", requestId: 1 });
    expect(next.status).toBe("loading");
    expect(next.error).toBeNull();
    expect(next.forecast?.placeName).toBe("Mora");
  });

  it("search/success stores the new forecast and clears the error", () => {
    const before: WeatherState = {
      ...initialWeatherState,
      status: "loading",
      requestId: 2,
      error: networkError,
    };
    const next = weatherReducer(before, {
      type: "search/success",
      requestId: 2,
      forecast: makeForecast("Oslo"),
    });
    expect(next.status).toBe("ready");
    expect(next.forecast?.placeName).toBe("Oslo");
    expect(next.error).toBeNull();
  });

  it("ignores a success response from a stale request (race guard)", () => {
    const before: WeatherState = {
      ...initialWeatherState,
      status: "loading",
      requestId: 5,
      forecast: makeForecast("Mora"),
    };
    const next = weatherReducer(before, {
      type: "search/success",
      requestId: 4,
      forecast: makeForecast("Oslo"),
    });
    expect(next.forecast?.placeName).toBe("Mora");
    expect(next.status).toBe("loading");
  });

  it("search/failure keeps the cached forecast and surfaces the error", () => {
    const before: WeatherState = { ...initialWeatherState, status: "loading", requestId: 3 };
    const next = weatherReducer(before, {
      type: "search/failure",
      requestId: 3,
      error: networkError,
      cached: makeForecast("Cached"),
    });
    expect(next.status).toBe("error");
    expect(next.error?.kind).toBe("network");
    expect(next.forecast?.placeName).toBe("Cached");
  });

  it("search/failure without cache keeps forecast null so the UI shows the error state", () => {
    const before: WeatherState = { ...initialWeatherState, status: "loading", requestId: 7 };
    const next = weatherReducer(before, {
      type: "search/failure",
      requestId: 7,
      error: networkError,
      cached: null,
    });
    expect(next.status).toBe("error");
    expect(next.forecast).toBeNull();
    expect(next.error?.message).toBe("No internet connection.");
  });

  it("search/failure keeps the previously shown forecast when no cache exists", () => {
    const before: WeatherState = {
      ...initialWeatherState,
      status: "loading",
      requestId: 9,
      forecast: makeForecast("Mora"),
    };
    const next = weatherReducer(before, {
      type: "search/failure",
      requestId: 9,
      error: networkError,
    });
    expect(next.forecast?.placeName).toBe("Mora");
    expect(next.status).toBe("error");
  });

  it("ignores a failure from a stale request", () => {
    const before: WeatherState = {
      ...initialWeatherState,
      status: "ready",
      requestId: 6,
      forecast: makeForecast(),
    };
    const next = weatherReducer(before, {
      type: "search/failure",
      requestId: 2,
      error: networkError,
    });
    expect(next.status).toBe("ready");
    expect(next.error).toBeNull();
  });
});
