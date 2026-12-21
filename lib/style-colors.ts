import type { Style } from "@/server/types";

// Pastel background for each dance style (CSS variables in globals.css)
export const styleColor: Record<Style, string> = {
  "K-pop": "var(--kpop)",
  "Jazz Funk": "var(--jazz)",
  "Hip-hop": "var(--hiphop)",
  Choreo: "var(--choreo)",
  Heels: "var(--heels)",
  Chinese: "var(--chinese)",
};
