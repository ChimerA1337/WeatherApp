import { GeoResult } from "../models/weather";

export class GeocodeParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GeocodeParseError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export class GeocodeParser {
  static parse(raw: unknown): GeoResult[] {
    if (!Array.isArray(raw)) {
      throw new GeocodeParseError("Geocoding response is not a JSON list.");
    }
    const results: GeoResult[] = [];
    for (const item of raw) {
      if (!isRecord(item)) continue;
      const latitude = Number(item.lat);
      const longitude = Number(item.lon);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
      const address = isRecord(item.address) ? item.address : {};
      const fallbackName = typeof item.display_name === "string" ? item.display_name : "Unknown place";
      const name = String(address.city ?? address.town ?? address.village ?? fallbackName);
      const country = String(address.country ?? "");
      results.push({
        placeId: String(item.place_id ?? `${latitude},${longitude}`),
        name,
        country,
        latitude,
        longitude,
        displayName: fallbackName,
      });
    }
    return results;
  }
}
