import Link from "next/link";
import { dayOfMonth, weekdayShort } from "@/lib/date";

export default function DayStrip({
  days,
  selected,
  today,
  counts,
  hrefFor,
}: {
  days: string[];
  selected: string;
  today: string;
  counts: Record<string, number>;
  hrefFor: (date: string) => string;
}) {
  return (
    <nav aria-label="Pick a day" className="-mx-6 shrink-0 overflow-x-auto px-6 sm:mx-0 sm:px-0">
      <ul className="grid min-w-[560px] grid-cols-7 gap-2">
        {days.map((d) => {
          const active = d === selected;
          const n = counts[d] ?? 0;
          return (
            <li key={d}>
              <Link
                href={hrefFor(d)}
                aria-current={active ? "date" : undefined}
                className={`flex flex-col items-center rounded-3xl py-3 transition-colors ${
                  active
                    ? "bg-forest text-card"
                    : "bg-card text-foreground hover:bg-blush/50"
                }`}
              >
                <span className={`text-xs ${active ? "opacity-80" : "text-muted"}`}>
                  {d === today ? "today" : weekdayShort(d).toLowerCase()}
                </span>
                <span className="font-display text-3xl leading-tight">
                  {dayOfMonth(d)}
                </span>
                <span
                  className={`mt-0.5 text-xs ${
                    active ? "opacity-80" : n ? "text-foreground" : "text-muted"
                  }`}
                >
                  {n ? `${n} ${n === 1 ? "class" : "classes"}` : "rest day"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
