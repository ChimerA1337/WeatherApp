import { ForecastParser, ForecastParseError } from "../src/parsing/forecastParser";
import { WeatherForecast } from "../src/models/weather";

function sampleResponse(): Record<string, unknown> {
  return {
    latitude: 60.383,
    longitude: 14.333,
    current: {
      time: "2024-06-10T14:00",
      temperature_2m: 18.5,
      weather_code: 2,
      wind_speed_10m: 3.2,
    },
    hourly: {
      time: ["2024-06-10T12:00", "2024-06-10T13:00", "2024-06-11T12:00"],
      temperature_2m: [17, 18, 9],
      weather_code: [1, 2, 61],
      precipitation_probability: [10, 20, 80],
      wind_speed_10m: [1, 2, 12],
    },
    daily: {
      time: ["2024-06-10", "2024-06-11"],
      weather_code: [2, 61],
      temperature_2m_max: [20.4, 12.1],
      temperature_2m_min: [10.2, 5.5],
      precipitation_probability_max: [20, 80],
      wind_speed_10m_max: [5, 12],
    },
  };
}

describe("ForecastParser.parse", () => {
  it("parses current conditions", () => {
    const forecast = ForecastParser.parse(sampleResponse(), "Mora");
    expect(forecast.placeName).toBe("Mora");
    expect(forecast.current.temperature).toBe(18.5);
    expect(forecast.current.weatherCode).toBe(2);
    expect(forecast.current.windSpeed).toBe(3.2);
  });

  it("parses one DayForecast per daily entry", () => {
    const forecast = ForecastParser.parse(sampleResponse(), "Mora");
    expect(forecast.days).toHaveLength(2);
    expect(forecast.days[0].date).toBe("2024-06-10");
    expect(forecast.days[0].tempMax).toBe(20.4);
    expect(forecast.days[0].tempMin).toBe(10.2);
    expect(forecast.days[1].weatherCode).toBe(61);
  });

  it("groups hourly points under the correct day", () => {
    const forecast: WeatherForecast = ForecastParser.parse(sampleResponse(), "Mora");
    expect(forecast.days[0].hourly).toHaveLength(2);
    expect(forecast.days[0].hourly[1].time).toBe("2024-06-10T13:00");
    expect(forecast.days[1].hourly).toHaveLength(1);
    expect(forecast.days[1].hourly[0].precipitationProbability).toBe(80);
  });

  it("defaults hourly to an empty list when the hourly section is missing", () => {
    const raw = sampleResponse();
    delete raw.hourly;
    const forecast = ForecastParser.parse(raw, "Mora");
    expect(forecast.days[0].hourly).toEqual([]);
  });

  it("throws ForecastParseError when daily is missing", () => {
    const raw = sampleResponse();
    delete raw.daily;
    expect(() => ForecastParser.parse(raw, "Mora")).toThrow(ForecastParseError);
  });

  it("throws ForecastParseError when current is missing", () => {
    const raw = sampleResponse();
    delete raw.current;
    expect(() => ForecastParser.parse(raw, "Mora")).toThrow(ForecastParseError);
  });

  it("throws ForecastParseError when a numeric field is missing", () => {
    const raw = sampleResponse();
    const current = raw.current as Record<string, unknown>;
    delete current.temperature_2m;
    expect(() => ForecastParser.parse(raw, "Mora")).toThrow(ForecastParseError);
  });

  it("throws ForecastParseError when daily arrays have the wrong length", () => {
    const raw = sampleResponse();
    const daily = raw.daily as Record<string, unknown>;
    daily.weather_code = [2];
    expect(() => ForecastParser.parse(raw, "Mora")).toThrow(ForecastParseError);
  });

  it("throws ForecastParseError when the payload is not an object", () => {
    expect(() => ForecastParser.parse("nope", "Mora")).toThrow(ForecastParseError);
    expect(() => ForecastParser.parse(null, "Mora")).toThrow(ForecastParseError);
  });
});
