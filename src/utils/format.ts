import { TemperatureUnit } from "../models/weather";

const FLOAT_PATTERN = /^-?\d+(\.\d+)?$/;

export function isValidCoordinate(input: string): boolean {
  return FLOAT_PATTERN.test(input.trim());
}

export function parseCoordinate(input: string): number | null {
  return isValidCoordinate(input) ? Number(input.trim()) : null;
}

export function isValidLatitude(input: string): boolean {
  const value = parseCoordinate(input);
  return value !== null && value >= -90 && value <= 90;
}

export function isValidLongitude(input: string): boolean {
  const value = parseCoordinate(input);
  return value !== null && value >= -180 && value <= 180;
}

export function convertTemperature(celsius: number, unit: TemperatureUnit): number {
  return unit === "fahrenheit" ? (celsius * 9) / 5 + 32 : celsius;
}

export function formatTemperature(celsius: number, unit: TemperatureUnit): string {
  const symbol = unit === "fahrenheit" ? "°F" : "°C";
  return `${Math.round(convertTemperature(celsius, unit))}${symbol}`;
}

export function formatHour(isoDateTime: string): string {
  const match = /^\d{4}-\d{2}-\d{2}T(\d{2}:\d{2})/.exec(isoDateTime);
  return match ? match[1] : isoDateTime;
}

function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function dayLabel(dateStr: string, today: Date = new Date()): string {
  if (dateStr === toDateKey(today)) return "Today";
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  const weekday = parsed.toLocaleDateString(undefined, { weekday: "short" });
  const dayNumber = parsed.getDate();
  const month = parsed.toLocaleDateString(undefined, { month: "short" });
  return `${weekday} ${dayNumber} ${month}`;
}
