import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppSettings, DEFAULT_SETTINGS, GeoResult, WeatherForecast } from "../models/weather";

const CACHE_PREFIX = "weatherapp:cache:";
const FAVORITES_KEY = "weatherapp:favorites";
const SETTINGS_KEY = "weatherapp:settings";
const LAST_PLACE_KEY = "weatherapp:lastPlace";

export function cacheKeyFor(latitude: number, longitude: number): string {
  return `${CACHE_PREFIX}${latitude.toFixed(4)},${longitude.toFixed(4)}`;
}

export async function saveCachedForecast(key: string, forecast: WeatherForecast): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(forecast));
  } catch {
    // Caching is best-effort; a failed write must never crash the app.
  }
}

export async function loadCachedForecast(key: string): Promise<WeatherForecast | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as WeatherForecast) : null;
  } catch {
    return null;
  }
}

export async function saveLastPlace(place: GeoResult): Promise<void> {
  try {
    await AsyncStorage.setItem(LAST_PLACE_KEY, JSON.stringify(place));
  } catch {
    // Best-effort persistence.
  }
}

export async function loadLastPlace(): Promise<GeoResult | null> {
  try {
    const raw = await AsyncStorage.getItem(LAST_PLACE_KEY);
    return raw ? (JSON.parse(raw) as GeoResult) : null;
  } catch {
    return null;
  }
}

export async function loadFavorites(): Promise<GeoResult[]> {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    return raw ? (JSON.parse(raw) as GeoResult[]) : [];
  } catch {
    return [];
  }
}

export async function saveFavorites(favorites: GeoResult[]): Promise<void> {
  try {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    // Best-effort persistence.
  }
}

export async function loadSettings(): Promise<AppSettings> {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<AppSettings>) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Best-effort persistence.
  }
}
