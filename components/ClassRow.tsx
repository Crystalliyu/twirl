import type { DanceClass, Studio } from "@/server/types";
import { to12h } from "@/lib/date";
import { styleColor } from "@/lib/style-colors";

export default function ClassRow({
  item,
  studio,
}: {
  item: DanceClass;
  studio: Studio;
}) {
  const [time, ampm] = to12h(item.startTime).split(" ");

  return (
    <li className="grid grid-cols-[5.5rem_1fr] items-center gap-x-4 gap-y-3 border-b border-forest/15 py-4 md:grid-cols-[6.5rem_1fr_11rem_auto]">
      {/* When */}
      <div className="leading-none">
        <p className="font-display text-3xl text-forest">{time}</p>
        <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-muted">
          {ampm} · {item.durationMin}m
        </p>
      </div>

      {/* What */}
      <div className="min-w-0">
        <h3 className="font-display text-lg leading-snug text-ink">{item.title}</h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
          {item.styles.map((s) => (
            <span
              key={s}
              className="rounded-full px-2 py-0.5 text-forest-deep"
              style={{ background: styleColor[s] }}
            >
              {s}
            </span>
          ))}
          {item.level && (
            <span className="rounded-full border border-forest/25 px-2 py-0.5 text-muted">
              {item.level}
            </span>
          )}
          {item.instructor && (
            <span className="text-muted">with {item.instructor}</span>
          )}
        </div>
      </div>

      {/* Where */}
      <p className="col-start-2 text-xs leading-snug md:col-start-auto">
        <span className="block text-ink">{studio.name}</span>
        <span className="text-muted">{studio.city}</span>
      </p>

      {/* Book */}
      <a
        href={studio.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="col-start-2 w-fit rounded-full bg-pink px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-forest-deep transition-colors hover:bg-forest hover:text-paper md:col-start-auto"
      >
        Book
      </a>
    </li>
  );
}
