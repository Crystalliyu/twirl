import type { DanceClass, Studio } from "@/server/types";
import { to12h } from "@/lib/date";

export default function ClassCard({
  item,
  studio,
}: {
  item: DanceClass;
  studio: Studio;
}) {
  return (
    <li className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-border py-5 sm:grid-cols-[6.5rem_1fr_auto] sm:items-center">
      <div className="font-mono text-sm">
        <p className="font-bold">{to12h(item.startTime)}</p>
        <p className="text-muted">{item.durationMin} min</p>
      </div>

      <div className="min-w-0">
        <h3 className="text-lg font-medium leading-snug">{item.title}</h3>
        <p className="mt-0.5 text-sm text-muted">
          {[item.instructor, studio.name, studio.city]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {item.styles.map((s) => (
            <li
              key={s}
              className="rounded-full bg-blush px-2.5 py-0.5 font-mono text-xs text-on-blush"
            >
              {s}
            </li>
          ))}
          {item.level && (
            <li className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted">
              {item.level}
            </li>
          )}
        </ul>
      </div>

      <a
        href={studio.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="col-start-2 w-fit rounded-full bg-berry px-4 py-2 text-sm text-on-berry transition-opacity hover:opacity-90 sm:col-start-3"
      >
        Book at {studio.name}
      </a>
    </li>
  );
}
