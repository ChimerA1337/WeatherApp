import { GeoResult } from "../models/weather";
import { GeocodeParser } from "../parsing/geocodeParser";
import { ApiError, fetchJson } from "./http";

const GEOCODE_URL = "https://geocode.maps.co/search";

export async function searchPlaces(query: string): Promise<GeoResult[]> {
  const trimmed = query.trim();
  if (trimmed.length === 0) {
    return [];
  }
  const raw = await fetchJson(`${GEOCODE_URL}?q=${encodeURIComponent(trimmed)}`);
  let results: GeoResult[];
  try {
    results = GeocodeParser.parse(raw);
  } catch (error) {
    throw new ApiError("parse", "The place search result could not be understood.");
  }
  if (results.length === 0) {
    throw new ApiError("not-found", `No places found for "${trimmed}".`);
  }
  return results;
}
