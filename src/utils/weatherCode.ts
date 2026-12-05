export interface WeatherCondition {
  code: number;
  label: string;
  icon: string;
}

const CONDITIONS: WeatherCondition[] = [
  { code: 0, label: "Clear sky", icon: "☀️" },
  { code: 1, label: "Mainly clear", icon: "🌤️" },
  { code: 2, label: "Partly cloudy", icon: "⛅" },
  { code: 3, label: "Overcast", icon: "☁️" },
  { code: 45, label: "Fog", icon: "🌫️" },
  { code: 48, label: "Icy fog", icon: "🌫️" },
  { code: 51, label: "Light drizzle", icon: "🌦️" },
  { code: 53, label: "Drizzle", icon: "🌦️" },
  { code: 55, label: "Heavy drizzle", icon: "🌧️" },
  { code: 56, label: "Freezing drizzle", icon: "🌧️" },
  { code: 57, label: "Heavy freezing drizzle", icon: "🌧️" },
  { code: 61, label: "Light rain", icon: "🌦️" },
  { code: 63, label: "Rain", icon: "🌧️" },
  { code: 65, label: "Heavy rain", icon: "🌧️" },
  { code: 66, label: "Freezing rain", icon: "🌧️" },
  { code: 67, label: "Heavy freezing rain", icon: "🌧️" },
  { code: 71, label: "Light snow", icon: "🌨️" },
  { code: 73, label: "Snow", icon: "🌨️" },
  { code: 75, label: "Heavy snow", icon: "❄️" },
  { code: 77, label: "Snow grains", icon: "❄️" },
  { code: 80, label: "Light showers", icon: "🌦️" },
  { code: 81, label: "Showers", icon: "🌧️" },
  { code: 82, label: "Heavy showers", icon: "🌧️" },
  { code: 85, label: "Snow showers", icon: "🌨️" },
  { code: 86, label: "Heavy snow showers", icon: "❄️" },
  { code: 95, label: "Thunderstorm", icon: "⛈️" },
  { code: 96, label: "Thunderstorm with hail", icon: "⛈️" },
  { code: 99, label: "Severe thunderstorm", icon: "⛈️" },
];

const FALLBACK: WeatherCondition = { code: -1, label: "Unknown", icon: "❓" };

export function describeWeatherCode(code: number): WeatherCondition {
  return CONDITIONS.find((condition) => condition.code === code) ?? FALLBACK;
}
