import { GeoResult } from "../models/weather";
import { GeocodeParser } from "../parsing/geocodeParser";
import { ApiError, fetchJson } from "./http";

const GEOCODE_URL = "https://nominatim.openstreetmap.org/search";

export async function searchPlaces(query: string): Promise<GeoResult[]> {
  const trimmed = query.trim();
  if (trimmed.length === 0) {
    return [];
  }
  const params = new URLSearchParams({
    q: trimmed,
    format: "jsonv2",
    limit: "5",
    addressdetails: "1",
  });
  const raw = await fetchJson(`${GEOCODE_URL}?${params.toString()}`, 10000, {
    "User-Agent": "WeatherApp-lab/1.0 (student project)",
  });
  let results: GeoResult[];
  try {
    results = GeocodeParser.parse(raw);
  } catch {
    throw new ApiError("parse", "The place search result could not be understood.");
  }
  if (results.length === 0) {
    throw new ApiError("not-found", `No places found for "${trimmed}".`);
  }
  return results;
}
