// Week of Dec 21–27, 2026, copied by hand from each studio's Mindbody
// schedule. Cancelled classes are left out. Raw titles are kept as the
// studio wrote them; server/normalize.ts cleans them up.

export type RawClass = {
  studioId: string;
  date: string;
  start: string; // "6:00 PM"
  durationMin: number;
  rawTitle: string;
  instructor?: string;
  room?: string;
};

export const seedClasses: RawClass[] = [
  // Young Reach (Cupertino Studio A)
  { studioId: "young-reach", date: "2026-12-21", start: "6:00 PM", durationMin: 80, rawTitle: "BEG/INT Choreo", instructor: "Larry Li", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-21", start: "7:25 PM", durationMin: 80, rawTitle: "BEG/INT JazzFunk", instructor: "Jackson Tran", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-21", start: "8:50 PM", durationMin: 80, rawTitle: "Pop-Up INT/ADV Choreo", instructor: "Nik Bathula", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-22", start: "6:00 PM", durationMin: 80, rawTitle: "BEG JazzFunk Foundations", instructor: "Junlin F", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-22", start: "7:25 PM", durationMin: 80, rawTitle: "BEG JazzFunk | 'Kiss My Soul'", instructor: "Junlin F", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-22", start: "8:50 PM", durationMin: 80, rawTitle: "BEG/INT JazzFunk | 'A Nonsense Christmas'", instructor: "C Z", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-23", start: "6:00 PM", durationMin: 80, rawTitle: "BEG/INT Choreo | 'This Christmas'", instructor: "Ivy J", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-23", start: "7:25 PM", durationMin: 80, rawTitle: "INT/ADV Choreo", instructor: "Ben Yun", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-23", start: "8:50 PM", durationMin: 80, rawTitle: "BEG/INT JazzFunk | 'Slow Motion'", instructor: "Junlin F", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-27", start: "12:30 PM", durationMin: 80, rawTitle: "BEG Chinese Choreo |《太子妃之舞》", instructor: "Katrina Li", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-27", start: "2:00 PM", durationMin: 80, rawTitle: "BEG JazzFunk", instructor: "Junlin F", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-27", start: "3:30 PM", durationMin: 80, rawTitle: "Pop-Up BEG/INT Choreo", instructor: "Jeanie", room: "Studio A" },
  { studioId: "young-reach", date: "2026-12-27", start: "5:00 PM", durationMin: 80, rawTitle: "Pop-Up INT/ADV Choreo", instructor: "Jeanie", room: "Studio A" },

  // 85 Fun Studio
  { studioId: "85-fun", date: "2026-12-21", start: "7:40 PM", durationMin: 120, rawTitle: "[Drop In] High Heels Dance (4 Credits)", instructor: "Jennica", room: "Room A" },
  { studioId: "85-fun", date: "2026-12-22", start: "10:30 AM", durationMin: 90, rawTitle: "[Drop In] Adult Hip Hop (3 Credits)", instructor: "Vincent", room: "Room A" },
  { studioId: "85-fun", date: "2026-12-24", start: "7:45 PM", durationMin: 90, rawTitle: "[Drop In] Adult K-pop/Jazz Cover Beginner (Thursday) (3 Credits)", instructor: "Moonie", room: "Room A" },
];
