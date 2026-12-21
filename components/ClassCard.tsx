import type { DanceClass, Studio } from "@/server/types";
import { to12h } from "@/lib/date";
import { styleColor } from "@/lib/style-colors";

export default function ClassCard({
  item,
  studio,
}: {
  item: DanceClass;
  studio: Studio;
}) {
  const tint = item.styles[0] ? styleColor[item.styles[0]] : "var(--blush)";
  const [time, ampm] = to12h(item.startTime).split(" ");

  return (
    <li className="flex w-64 shrink-0 snap-start flex-col overflow-hidden rounded-[28px] bg-card">
      {/* Pastel body: grows to fill the card, like a ticket */}
      <div
        className="flex flex-1 flex-col justify-between gap-5 px-5 pb-5 pt-4"
        style={{ background: tint }}
      >
        <div className="flex items-start justify-between gap-3">
          <p className="font-display text-4xl leading-none">
            {time}
            <span className="ml-1 font-sans text-sm font-medium">
              {ampm.toLowerCase()}
            </span>
          </p>
          <span className="rounded-full bg-card/70 px-2.5 py-1 text-xs">
            {item.durationMin} min
          </span>
        </div>

        <div className="space-y-3">
          <div>
            <h3 className="text-lg font-medium leading-snug">{item.title}</h3>
            <p className="mt-1 text-sm opacity-70">
              {item.instructor ? `with ${item.instructor}` : "Instructor TBA"}
            </p>
          </div>
          <ul className="flex flex-wrap gap-1.5 text-xs">
            {item.styles.map((s) => (
              <li key={s} className="rounded-full bg-card/70 px-2.5 py-1">
                {s}
              </li>
            ))}
            {item.level && (
              <li className="rounded-full border border-foreground/15 px-2.5 py-1">
                {item.level}
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* White stub: where, and the action */}
      <div className="flex items-center justify-between gap-3 border-t border-dashed border-border px-5 py-3">
        <p className="min-w-0 text-sm leading-tight">
          <span className="block truncate font-medium">{studio.name}</span>
          <span className="text-muted">{studio.city}</span>
        </p>
        <a
          href={studio.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full bg-forest px-4 py-2 text-sm text-card transition-opacity hover:opacity-90"
        >
          book ↗
        </a>
      </div>
    </li>
  );
}
