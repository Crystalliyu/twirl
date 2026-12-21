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
