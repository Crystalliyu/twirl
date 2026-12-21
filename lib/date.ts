const TZ = "America/Los_Angeles";

/** Today's date in the Bay Area, as YYYY-MM-DD */
export function todayInBayArea(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
}

/** The current time in the Bay Area, as HH:mm (24h) */
export function nowTimeInBayArea(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());
}

export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function weekFrom(date: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(date, i));
}

export function isDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function asUTC(date: string) {
  return new Date(`${date}T12:00:00Z`);
}

export function weekdayShort(date: string) {
  return asUTC(date).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
}

export function dayOfMonth(date: string) {
  return asUTC(date).getUTCDate();
}

export function longDate(date: string) {
  return asUTC(date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** "19:40" → "7:40 PM" */
export function to12h(time: string) {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
}
