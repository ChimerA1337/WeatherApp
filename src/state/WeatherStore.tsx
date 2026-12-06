import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import {
  AppError,
  AppSettings,
  DayForecast,
  DEFAULT_SETTINGS,
  GeoResult,
  WeatherForecast,
} from "../models/weather";
import { initialWeatherState, weatherReducer, WeatherState } from "./weatherReducer";
import { searchPlaces } from "../services/geocoding";
import { fetchForecast } from "../services/forecastApi";
import { isOnline } from "../services/connectivity";
import {
  cacheKeyFor,
  loadCachedForecast,
  loadFavorites,
  loadLastPlace,
  loadSettings,
  saveCachedForecast,
  saveFavorites,
  saveLastPlace,
  saveSettings,
} from "../services/storage";
import { ApiError } from "../services/http";
import { isValidLatitude, isValidLongitude } from "../utils/format";

interface LastQuery {
  latitude: number;
  longitude: number;
  name: string;
}

interface WeatherContextValue {
  state: WeatherState;
  settings: AppSettings;
  favorites: GeoResult[];
  lastPlace: GeoResult | null;
  isFavorite: (placeId: string) => boolean;
  search: (place: string) => Promise<void>;
  searchCoordinates: (latInput: string, lonInput: string) => Promise<void>;
  refresh: () => Promise<void>;
  toggleFavorite: (place: GeoResult) => Promise<void>;
  updateSettings: (patch: Partial<AppSettings>) => Promise<void>;
  findDay: (date: string) => DayForecast | undefined;
}

const WeatherContext = createContext<WeatherContextValue | null>(null);

function toAppError(error: unknown): AppError {
  if (error instanceof ApiError) {
    return { kind: error.kind, message: error.message };
  }
  return { kind: "unknown", message: "Something went wrong. Please try again." };
}

export function WeatherProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(weatherReducer, initialWeatherState);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [favorites, setFavorites] = useState<GeoResult[]>([]);
  const [lastPlace, setLastPlace] = useState<GeoResult | null>(null);
  const requestIdRef = useRef(0);
  const lastQueryRef = useRef<LastQuery | null>(null);

  useEffect(() => {
    loadSettings().then(setSettings);
    loadFavorites().then(setFavorites);
    void (async () => {
      const last = await loadLastPlace();
      if (!last) return;
      const cached = await loadCachedForecast(cacheKeyFor(last.latitude, last.longitude));
      if (!cached) return;
      lastQueryRef.current = { latitude: last.latitude, longitude: last.longitude, name: last.displayName };
      setLastPlace(last);
      dispatch({ type: "search/success", requestId: 0, forecast: cached });
    })();
  }, []);

  const loadForecastFor = useCallback(async (place: GeoResult, requestId: number) => {
    try {
      if (!(await isOnline())) {
        throw new ApiError("network", "No internet connection. Showing the last saved forecast, if any.");
      }
      const forecast: WeatherForecast = await fetchForecast(place.latitude, place.longitude, place.displayName);
      await saveCachedForecast(cacheKeyFor(place.latitude, place.longitude), forecast);
      await saveLastPlace(place);
      lastQueryRef.current = { latitude: place.latitude, longitude: place.longitude, name: place.displayName };
      setLastPlace(place);
      dispatch({ type: "search/success", requestId, forecast });
    } catch (error) {
      const cached = await loadCachedForecast(cacheKeyFor(place.latitude, place.longitude));
      dispatch({ type: "search/failure", requestId, error: toAppError(error), cached });
    }
  }, []);

  const search = useCallback(
    async (place: string) => {
      const requestId = ++requestIdRef.current;
      dispatch({ type: "search/start", query: place, requestId });
      try {
        const results = await searchPlaces(place);
        await loadForecastFor(results[0], requestId);
      } catch (error) {
        const last = lastQueryRef.current;
        const cached = last ? await loadCachedForecast(cacheKeyFor(last.latitude, last.longitude)) : null;
        dispatch({ type: "search/failure", requestId, error: toAppError(error), cached });
      }
    },
    [loadForecastFor],
  );

  const searchCoordinates = useCallback(
    async (latInput: string, lonInput: string) => {
      if (!isValidLatitude(latInput) || !isValidLongitude(lonInput)) {
        const requestId = ++requestIdRef.current;
        dispatch({
          type: "search/failure",
          requestId,
          error: {
            kind: "unknown",
            message: "Coordinates must be numbers: latitude -90..90, longitude -180..180.",
          },
        });
        return;
      }
      const latitude = Number(latInput.trim());
      const longitude = Number(lonInput.trim());
      const displayName = `${latitude.toFixed(3)}, ${longitude.toFixed(3)}`;
      const place: GeoResult = {
        placeId: `${latitude.toFixed(4)},${longitude.toFixed(4)}`,
        name: displayName,
        country: "",
        latitude,
        longitude,
        displayName,
      };
      const requestId = ++requestIdRef.current;
      dispatch({ type: "search/start", query: displayName, requestId });
      await loadForecastFor(place, requestId);
    },
    [loadForecastFor],
  );

  const refresh = useCallback(async () => {
    if (!lastPlace) return;
    const requestId = ++requestIdRef.current;
    dispatch({ type: "search/start", query: lastPlace.displayName, requestId });
    await loadForecastFor(lastPlace, requestId);
  }, [loadForecastFor, lastPlace]);

  useEffect(() => {
    if (!lastPlace) return;
    const intervalMs = settings.refreshIntervalMinutes * 60 * 1000;
    const timer = setInterval(() => {
      void refresh();
    }, intervalMs);
    return () => clearInterval(timer);
  }, [settings.refreshIntervalMinutes, refresh, lastPlace]);

  const isFavorite = useCallback(
    (placeId: string) => favorites.some((fav) => fav.placeId === placeId),
    [favorites],
  );

  const toggleFavorite = useCallback(async (place: GeoResult) => {
    setFavorites((current) => {
      const exists = current.some((fav) => fav.placeId === place.placeId);
      const next = exists
        ? current.filter((fav) => fav.placeId !== place.placeId)
        : [...current, place];
      void saveFavorites(next);
      return next;
    });
  }, []);

  const updateSettings = useCallback(async (patch: Partial<AppSettings>) => {
    setSettings((current) => {
      const next = { ...current, ...patch };
      void saveSettings(next);
      return next;
    });
  }, []);

  const findDay = useCallback(
    (date: string) => state.forecast?.days.find((day) => day.date === date),
    [state.forecast],
  );

  const value = useMemo<WeatherContextValue>(
    () => ({
      state,
      settings,
      favorites,
      lastPlace,
      isFavorite,
      search,
      searchCoordinates,
      refresh,
      toggleFavorite,
      updateSettings,
      findDay,
    }),
    [
      state,
      settings,
      favorites,
      lastPlace,
      isFavorite,
      search,
      searchCoordinates,
      refresh,
      toggleFavorite,
      updateSettings,
      findDay,
    ],
  );

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}

export function useWeather(): WeatherContextValue {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error("useWeather must be used inside a WeatherProvider");
  }
  return context;
}
