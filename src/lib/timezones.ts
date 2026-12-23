/**
 * Browsers built on ICU (Chrome, Safari, Node) report some zones under names
 * the IANA database has since replaced. Maps those to the current names.
 */
const RENAMED_TIME_ZONES: Record<string, string> = {
  "Africa/Asmera": "Africa/Asmara",
  "America/Buenos_Aires": "America/Argentina/Buenos_Aires",
  "America/Catamarca": "America/Argentina/Catamarca",
  "America/Coral_Harbour": "America/Atikokan",
  "America/Cordoba": "America/Argentina/Cordoba",
  "America/Godthab": "America/Nuuk",
  "America/Indianapolis": "America/Indiana/Indianapolis",
  "America/Jujuy": "America/Argentina/Jujuy",
  "America/Louisville": "America/Kentucky/Louisville",
  "America/Mendoza": "America/Argentina/Mendoza",
  "Asia/Calcutta": "Asia/Kolkata",
  "Asia/Katmandu": "Asia/Kathmandu",
  "Asia/Rangoon": "Asia/Yangon",
  "Asia/Saigon": "Asia/Ho_Chi_Minh",
  "Atlantic/Faeroe": "Atlantic/Faroe",
  "Europe/Kiev": "Europe/Kyiv",
  "Pacific/Enderbury": "Pacific/Kanton",
  "Pacific/Ponape": "Pacific/Pohnpei",
  "Pacific/Truk": "Pacific/Chuuk",
};

const FORMER_NAMES = new Map(
  Object.entries(RENAMED_TIME_ZONES).map(([former, current]) => [
    current,
    former,
  ])
);

function isSupported(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

/**
 * Every IANA time zone the runtime knows, with UTC first. `savedTimeZone` is
 * always included, so a stored alias (e.g. "America/Montreal") stays selectable.
 */
export function getTimeZones(savedTimeZone?: string): string[] {
  const zones = new Set(
    Intl.supportedValuesOf("timeZone").map((zone) => {
      const renamed = RENAMED_TIME_ZONES[zone];
      return renamed && isSupported(renamed) ? renamed : zone;
    })
  );
  if (savedTimeZone) zones.add(savedTimeZone);
  // Browsers disagree on whether UTC is part of the list
  zones.delete("UTC");

  return ["UTC", ...Array.from(zones).sort()];
}

export function formatTimeZone(timeZone: string): string {
  return timeZone.replace(/_/g, " ");
}

/** Whether every word of `search` appears in the zone's current or former name. */
export function matchesTimeZone(timeZone: string, search: string): boolean {
  const normalize = (text: string) => text.toLowerCase().replace(/[_/]/g, " ");
  const names = normalize(`${timeZone} ${FORMER_NAMES.get(timeZone) ?? ""}`);

  return normalize(search)
    .split(/\s+/)
    .every((word) => names.includes(word));
}
