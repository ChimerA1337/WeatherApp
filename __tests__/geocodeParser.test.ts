import { GeocodeParser, GeocodeParseError } from "../src/parsing/geocodeParser";

describe("GeocodeParser.parse", () => {
  it("maps geocode.maps.co entries to GeoResult", () => {
    const raw = [
      {
        place_id: 123,
        display_name: "Mora, Dalarna, Sweden",
        lat: "60.383",
        lon: "14.333",
        address: { city: "Mora", country: "Sweden" },
      },
    ];
    const results = GeocodeParser.parse(raw);
    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({
      placeId: "123",
      name: "Mora",
      country: "Sweden",
      latitude: 60.383,
      longitude: 14.333,
    });
  });

  it("skips entries without numeric coordinates", () => {
    const raw = [
      { place_id: 1, display_name: "Broken", lat: "abc", lon: "14.3" },
      { place_id: 2, display_name: "Ok", lat: "59.3", lon: "18.0" },
    ];
    const results = GeocodeParser.parse(raw);
    expect(results).toHaveLength(1);
    expect(results[0].name).toBe("Ok");
  });

  it("returns an empty list for an empty result set", () => {
    expect(GeocodeParser.parse([])).toEqual([]);
  });

  it("throws GeocodeParseError when the payload is not a list", () => {
    expect(() => GeocodeParser.parse({ error: "nope" })).toThrow(GeocodeParseError);
  });
});
