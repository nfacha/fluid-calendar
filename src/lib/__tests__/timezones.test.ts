import { formatTimeZone, getTimeZones, matchesTimeZone } from "../timezones";

describe("getTimeZones", () => {
  it("covers every zone the runtime supports", () => {
    const canonical = (timeZone: string) =>
      new Intl.DateTimeFormat("en-US", { timeZone }).resolvedOptions().timeZone;
    const offered = new Set(getTimeZones().map(canonical));

    for (const zone of Intl.supportedValuesOf("timeZone")) {
      expect(offered).toContain(canonical(zone));
    }
  });

  it("includes zones the old hand-written list missed", () => {
    expect(getTimeZones()).toEqual(
      expect.arrayContaining([
        "Atlantic/Azores",
        "Atlantic/Madeira",
        "Atlantic/Reykjavik",
        "Asia/Kathmandu",
        "Pacific/Chatham",
      ])
    );
  });

  it("lists UTC first and has no duplicates", () => {
    const zones = getTimeZones("UTC");
    expect(zones[0]).toBe("UTC");
    expect(new Set(zones).size).toBe(zones.length);
  });

  it("uses current names instead of the former ones", () => {
    const zones = getTimeZones();
    expect(zones).toContain("Asia/Kolkata");
    expect(zones).not.toContain("Asia/Calcutta");
  });

  it("keeps a saved zone that is only an alias", () => {
    expect(getTimeZones()).not.toContain("America/Montreal");
    expect(getTimeZones("America/Montreal")).toContain("America/Montreal");
  });
});

describe("matchesTimeZone", () => {
  it.each([
    ["Atlantic/Azores", "azores"],
    ["America/New_York", "new york"],
    ["America/New_York", "New_York"],
    ["Atlantic/Azores", "atlantic/az"],
    ["Asia/Kolkata", "calcutta"],
  ])("matches %s for %s", (zone, search) => {
    expect(matchesTimeZone(zone, search)).toBe(true);
  });

  it("rejects zones that do not contain the search", () => {
    expect(matchesTimeZone("Europe/Lisbon", "azores")).toBe(false);
  });
});

describe("formatTimeZone", () => {
  it("replaces underscores with spaces", () => {
    expect(formatTimeZone("America/New_York")).toBe("America/New York");
  });
});
