import { WeatherForecast } from "../models/weather";
import { ForecastParser } from "../parsing/forecastParser";
import { ApiError, fetchJson } from "./http";

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export async function fetchForecast(
  latitude: number,
  longitude: number,
  placeName: string,
): Promise<WeatherForecast> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: "temperature_2m,weather_code,wind_speed_10m",
    hourly: "temperature_2m,weather_code,precipitation_probability,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max",
    forecast_days: "7",
    timezone: "auto",
  });
  const raw = await fetchJson(`${FORECAST_URL}?${params.toString()}`);
  try {
    return ForecastParser.parse(raw, placeName);
  } catch (error) {
    throw new ApiError("parse", "The forecast data could not be understood.");
  }
}
