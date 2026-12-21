import Link from "next/link";
import { dayOfMonth, weekdayShort } from "@/lib/date";

export default function DayStrip({
  days,
  selected,
  today,
  hrefFor,
}: {
  days: string[];
  selected: string;
  today: string;
  hrefFor: (date: string) => string;
}) {
  return (
    <nav aria-label="Pick a day">
      <ul className="grid grid-cols-7 gap-1.5">
        {days.map((d) => {
          const active = d === selected;
          return (
            <li key={d}>
              <Link
                href={hrefFor(d)}
                aria-current={active ? "date" : undefined}
                className={`flex flex-col items-center rounded-2xl py-2.5 transition-colors ${
                  active
                    ? "bg-forest text-on-forest"
                    : "hover:bg-surface"
                }`}
              >
                <span className={`text-xs ${active ? "" : "text-muted"}`}>
                  {d === today ? "Today" : weekdayShort(d)}
                </span>
                <span className="font-display text-2xl leading-tight">
                  {dayOfMonth(d)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
