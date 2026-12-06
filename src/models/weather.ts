export interface GeoResult {
  placeId: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  displayName: string;
}

export interface CurrentConditions {
  time: string;
  temperature: number;
  weatherCode: number;
  windSpeed: number;
}

export interface HourlyPoint {
  time: string;
  temperature: number;
  weatherCode: number;
  precipitationProbability: number;
  windSpeed: number;
}

export interface DayForecast {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipitationProbabilityMax: number;
  windSpeedMax: number;
  hourly: HourlyPoint[];
}

export interface WeatherForecast {
  latitude: number;
  longitude: number;
  placeName: string;
  fetchedAt: string;
  current: CurrentConditions;
  days: DayForecast[];
}

export type LoadStatus = "idle" | "loading" | "ready" | "error";

export type ErrorKind = "network" | "server" | "not-found" | "parse" | "unknown";

export interface AppError {
  kind: ErrorKind;
  message: string;
}

export type TemperatureUnit = "celsius" | "fahrenheit";

export type ThemePreference = "system" | "light" | "dark";

export interface AppSettings {
  refreshIntervalMinutes: number;
  temperatureUnit: TemperatureUnit;
  themePreference: ThemePreference;
}

export const DEFAULT_SETTINGS: AppSettings = {
  refreshIntervalMinutes: 30,
  temperatureUnit: "celsius",
  themePreference: "system",
};
