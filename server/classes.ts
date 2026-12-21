import { cacheLife } from "next/cache";
import { seedClasses } from "./data/seed";
import { studios } from "./data/studios";
import { normalize } from "./normalize";
import type { DanceClass, Studio, Style } from "./types";

// The catalog changes a few times a day at most, so it is cached for an
// hour. Later this reads from Postgres instead of the seed file.
async function getAllClasses(): Promise<DanceClass[]> {
  "use cache";
  cacheLife("hours");
  return seedClasses.map(normalize);
}

export function getStudios(): Studio[] {
  return studios;
}

export type ClassFilters = {
  date: string;
  style?: Style;
  studioId?: string;
};

export async function listClasses(filters: ClassFilters) {
  const all = await getAllClasses();
  return all
    .filter((c) => c.date === filters.date)
    .filter((c) => !filters.style || c.styles.includes(filters.style))
    .filter((c) => !filters.studioId || c.studioId === filters.studioId)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

/** The first date on or after `from` that has any class, for an empty day */
export async function nextDateWithClasses(from: string) {
  const all = await getAllClasses();
  return (
    all
      .map((c) => c.date)
      .filter((d) => d > from)
      .sort()[0] ?? null
  );
}

/** How many classes match the filters on each of the given dates */
export async function countByDate(
  dates: string[],
  filters: Omit<ClassFilters, "date">,
) {
  const counts: Record<string, number> = {};
  for (const date of dates) {
    counts[date] = (await listClasses({ ...filters, date })).length;
  }
  return counts;
}

/** Totals for the header: how many upcoming classes and studios we cover */
export async function getCatalogStats() {
  const all = await getAllClasses();
  return {
    classes: all.length,
    studios: new Set(all.map((c) => c.studioId)).size,
  };
}

/** The next class that starts after the given moment (studio local time) */
export async function getNextClass(date: string, time: string) {
  const all = await getAllClasses();
  return (
    all
      .filter((c) => c.date > date || (c.date === date && c.startTime > time))
      .sort((a, b) =>
        (a.date + a.startTime).localeCompare(b.date + b.startTime),
      )[0] ?? null
  );
}
