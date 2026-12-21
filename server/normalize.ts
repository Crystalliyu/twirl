import type { DanceClass, Style } from "./types";
import type { RawClass } from "./data/seed";

// Studios write titles their own way. These helpers turn a raw title
// into clean fields, so every source looks the same downstream.

const STYLE_RULES: [Style, RegExp][] = [
  ["K-pop", /k-?pop/i],
  ["Jazz Funk", /jazz\s?funk|jazz/i],
  ["Hip-hop", /hip\s?-?hop/i],
  ["Heels", /heels/i],
  ["Chinese", /chinese|中国|古典/i],
  ["Choreo", /choreo/i],
];

export function inferStyles(title: string): Style[] {
  return STYLE_RULES.filter(([, re]) => re.test(title)).map(([s]) => s);
}

export function inferLevel(title: string): string | null {
  if (/beg\s?\/\s?int/i.test(title)) return "Beg/Int";
  if (/int\s?\/\s?adv/i.test(title)) return "Int/Adv";
  if (/beg(inner)?\b/i.test(title)) return "Beginner";
  if (/\bint(ermediate)?\b/i.test(title)) return "Intermediate";
  if (/\badv(anced)?\b/i.test(title)) return "Advanced";
  return null;
}

export function cleanTitle(title: string): string {
  return title
    .replace(/\[[^\]]*\]/g, "") // [Drop In], [Sunnyvale]
    .replace(/\(\d+\s*credits?\)/i, "") // (3 Credits)
    .replace(/\((mon|tue|wed|thu|fri|sat|sun)[a-z]*\)/i, "") // (Thursday)
    .replace(/\s+/g, " ")
    .trim();
}

/** "7:40 PM" → "19:40" */
export function to24h(time: string): string {
  const m = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) throw new Error(`Unrecognized time: ${time}`);
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

export function normalize(raw: RawClass): DanceClass {
  const startTime = to24h(raw.start);
  return {
    id: `${raw.studioId}-${raw.date}-${startTime}`,
    studioId: raw.studioId,
    title: cleanTitle(raw.rawTitle),
    instructor: raw.instructor ?? null,
    room: raw.room ?? null,
    date: raw.date,
    startTime,
    durationMin: raw.durationMin,
    styles: inferStyles(raw.rawTitle),
    level: inferLevel(raw.rawTitle),
  };
}
