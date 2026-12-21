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
        <p className="mt-1 text-xs text-muted">
          {ampm.toLowerCase()} · {item.durationMin} min
        </p>
      </div>

      {/* What */}
      <div className="min-w-0">
        <h3 className="text-base font-medium leading-snug text-ink">{item.title}</h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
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
      <p className="col-start-2 text-sm leading-snug md:col-start-auto">
        <span className="block font-medium text-ink">{studio.name}</span>
        <span className="text-muted">{studio.city}</span>
      </p>

      {/* Book */}
      <a
        href={studio.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="col-start-2 w-fit rounded-full bg-pink px-4 py-1.5 text-sm font-medium text-forest-deep transition-colors hover:bg-forest hover:text-paper md:col-start-auto"
      >
        Book
      </a>
    </li>
  );
}
