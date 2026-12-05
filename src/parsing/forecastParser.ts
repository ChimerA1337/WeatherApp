import {
  CurrentConditions,
  DayForecast,
  HourlyPoint,
  WeatherForecast,
} from "../models/weather";

export class ForecastParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ForecastParseError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredNumber(value: unknown, field: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new ForecastParseError(`Missing or invalid numeric field "${field}".`);
  }
  return value;
}

function requiredString(value: unknown, field: string): string {
  if (typeof value !== "string" || value.length === 0) {
    throw new ForecastParseError(`Missing or invalid string field "${field}".`);
  }
  return value;
}

function numberArray(value: unknown, field: string, length: number): number[] {
  if (!Array.isArray(value) || value.length !== length) {
    throw new ForecastParseError(`Field "${field}" must be an array of ${length} numbers.`);
  }
  return value.map((entry, index) => requiredNumber(entry, `${field}[${index}]`));
}

function stringArray(value: unknown, field: string, length: number): string[] {
  if (!Array.isArray(value) || value.length !== length) {
    throw new ForecastParseError(`Field "${field}" must be an array of ${length} strings.`);
  }
  return value.map((entry, index) => requiredString(entry, `${field}[${index}]`));
}

function dateKey(isoDateTime: string): string {
  return isoDateTime.slice(0, 10);
}

export class ForecastParser {
  static parse(raw: unknown, placeName: string): WeatherForecast {
    if (!isRecord(raw)) {
      throw new ForecastParseError("Forecast response is not a JSON object.");
    }

    const currentRaw = raw.current;
    if (!isRecord(currentRaw)) {
      throw new ForecastParseError('Missing "current" section in forecast response.');
    }
    const current: CurrentConditions = {
      time: requiredString(currentRaw.time, "current.time"),
      temperature: requiredNumber(currentRaw.temperature_2m, "current.temperature_2m"),
      weatherCode: requiredNumber(currentRaw.weather_code, "current.weather_code"),
      windSpeed: requiredNumber(currentRaw.wind_speed_10m, "current.wind_speed_10m"),
    };

    const dailyRaw = raw.daily;
    if (!isRecord(dailyRaw)) {
      throw new ForecastParseError('Missing "daily" section in forecast response.');
    }
    const rawDayTimes = dailyRaw.time;
    if (!Array.isArray(rawDayTimes) || rawDayTimes.length === 0) {
      throw new ForecastParseError('"daily.time" must be a non-empty array of dates.');
    }
    const dayTimes = stringArray(rawDayTimes, "daily.time", rawDayTimes.length);
    const dayCount = dayTimes.length;
    const dayCodes = numberArray(dailyRaw.weather_code, "daily.weather_code", dayCount);
    const tempMax = numberArray(dailyRaw.temperature_2m_max, "daily.temperature_2m_max", dayCount);
    const tempMin = numberArray(dailyRaw.temperature_2m_min, "daily.temperature_2m_min", dayCount);
    const precipMax = numberArray(
      dailyRaw.precipitation_probability_max,
      "daily.precipitation_probability_max",
      dayCount,
    );
    const windMax = numberArray(dailyRaw.wind_speed_10m_max, "daily.wind_speed_10m_max", dayCount);

    const hourlyByDay = new Map<string, HourlyPoint[]>();
    const hourlyRaw = raw.hourly;
    if (isRecord(hourlyRaw) && Array.isArray(hourlyRaw.time)) {
      const times = hourlyRaw.time as unknown[];
      const count = times.length;
      const temps = Array.isArray(hourlyRaw.temperature_2m) ? (hourlyRaw.temperature_2m as unknown[]) : [];
      const codes = Array.isArray(hourlyRaw.weather_code) ? (hourlyRaw.weather_code as unknown[]) : [];
      const precips = Array.isArray(hourlyRaw.precipitation_probability)
        ? (hourlyRaw.precipitation_probability as unknown[])
        : [];
      const winds = Array.isArray(hourlyRaw.wind_speed_10m) ? (hourlyRaw.wind_speed_10m as unknown[]) : [];
      for (let i = 0; i < count; i += 1) {
        const time = String(times[i]);
        if (time.length < 16) continue;
        const point: HourlyPoint = {
          time,
          temperature: typeof temps[i] === "number" ? (temps[i] as number) : 0,
          weatherCode: typeof codes[i] === "number" ? (codes[i] as number) : 0,
          precipitationProbability: typeof precips[i] === "number" ? (precips[i] as number) : 0,
          windSpeed: typeof winds[i] === "number" ? (winds[i] as number) : 0,
        };
        const key = dateKey(time);
        const bucket = hourlyByDay.get(key) ?? [];
        bucket.push(point);
        hourlyByDay.set(key, bucket);
      }
    }

    const days: DayForecast[] = dayTimes.map((date, index) => ({
      date,
      weatherCode: dayCodes[index],
      tempMax: tempMax[index],
      tempMin: tempMin[index],
      precipitationProbabilityMax: precipMax[index],
      windSpeedMax: windMax[index],
      hourly: hourlyByDay.get(date) ?? [],
    }));

    return {
      latitude: requiredNumber(raw.latitude, "latitude"),
      longitude: requiredNumber(raw.longitude, "longitude"),
      placeName,
      fetchedAt: new Date().toISOString(),
      current,
      days,
    };
  }
}
