// Shared types for the class catalog. No Next.js imports here:
// everything under server/ is plain TypeScript.

export const STYLES = [
  "K-pop",
  "Jazz Funk",
  "Hip-hop",
  "Choreo",
  "Heels",
  "Chinese",
] as const;

export type Style = (typeof STYLES)[number];

export type Studio = {
  id: string;
  name: string;
  city: string;
  website: string;
  bookingUrl: string;
};

/** One class on one date, as we store and show it */
export type DanceClass = {
  id: string;
  studioId: string;
  title: string; // cleaned, e.g. "BEG/INT JazzFunk"
  instructor: string | null;
  room: string | null;
  date: string; // YYYY-MM-DD, studio local time (America/Los_Angeles)
  startTime: string; // HH:mm, 24h
  durationMin: number;
  styles: Style[];
  level: string | null; // e.g. "Beginner", "Beg/Int"
};
