import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import ClassRow from "@/components/ClassRow";
import {
  countByDate,
  getStudios,
  listClasses,
  nextDateWithClasses,
} from "@/server/classes";
import { STYLES, type DanceClass, type Style } from "@/server/types";
import {
  dayOfMonth,
  isDate,
  longDate,
  todayInBayArea,
  weekFrom,
  weekdayShort,
} from "@/lib/date";
import { styleColor } from "@/lib/style-colors";

type Search = { date?: string; style?: string; studio?: string };

const PARTS_OF_DAY = [
  { name: "Morning", until: "12:00" },
  { name: "Afternoon", until: "17:00" },
  { name: "Evening", until: "24:00" },
];

function groupByPartOfDay(classes: DanceClass[]) {
  return PARTS_OF_DAY.map((part, i) => ({
    name: part.name,
    items: classes.filter(
      (c) =>
        c.startTime < part.until &&
        (i === 0 || c.startTime >= PARTS_OF_DAY[i - 1].until),
    ),
  })).filter((g) => g.items.length > 0);
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <div className="flex h-dvh flex-col">
      <div className="stripes-forest h-3 shrink-0" aria-hidden="true" />
      <header className="shrink-0 border-b border-forest/15 bg-paper">
        <div className="mx-auto flex max-w-5xl items-baseline justify-between gap-4 px-6 py-4">
          <Link href="/" className="font-script text-4xl leading-none text-forest">
            twirl
          </Link>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
            Drop-in dance classes · Bay Area
          </p>
        </div>
      </header>

      <Suspense fallback={<p className="mx-auto max-w-5xl px-6 py-10 text-sm text-muted">Loading classes…</p>}>
        <Schedule searchParams={searchParams as Promise<Search>} />
      </Suspense>
    </div>
  );
}

async function Schedule({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  await io();
  const today = todayInBayArea();
  const date = isDate(params.date) ? params.date : today;
  const style = STYLES.includes(params.style as Style) ? (params.style as Style) : undefined;
  const studios = getStudios();
  const studioId = studios.some((s) => s.id === params.studio) ? params.studio : undefined;

  const classes = await listClasses({ date, style, studioId });
  const week = weekFrom(today);
  const counts = await countByDate(week, { style, studioId });
  const nextDate = classes.length ? null : await nextDateWithClasses(date);
  const studioById = new Map(studios.map((s) => [s.id, s]));
  const groups = groupByPartOfDay(classes);

  const href = (next: Partial<Search>) => {
    const merged = { date, style, studio: studioId, ...next };
    const qs = new URLSearchParams(
      Object.entries(merged).filter(([, v]) => v) as [string, string][],
    );
    return `/?${qs}`;
  };

  return (
    <>
      {/* Toolbar: fixed above the list */}
      <div className="shrink-0 border-b border-forest/15">
        <div className="mx-auto max-w-5xl space-y-3 px-6 py-4">
          <nav aria-label="Pick a day" className="-mx-6 overflow-x-auto px-6">
            <ul className="flex w-max gap-1.5 sm:w-full">
              {week.map((d) => {
                const active = d === date;
                const n = counts[d] ?? 0;
                return (
                  <li key={d} className="sm:flex-1">
                    <Link
                      href={href({ date: d })}
                      aria-current={active ? "date" : undefined}
                      className={`flex w-16 flex-col items-center border py-2 transition-colors sm:w-full ${
                        active
                          ? "border-forest bg-forest text-paper"
                          : "border-forest/20 bg-paper text-forest hover:border-forest"
                      }`}
                    >
                      <span className="text-[10px] uppercase tracking-[0.2em]">
                        {d === today ? "Today" : weekdayShort(d)}
                      </span>
                      <span className="font-display text-2xl leading-tight">{dayOfMonth(d)}</span>
                      <span className={`text-[10px] ${active ? "text-pink" : n ? "text-forest" : "text-muted"}`}>
                        {n ? `${n} class${n === 1 ? "" : "es"}` : "—"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-col gap-2 text-[11px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <Pills
              label="Style"
              items={STYLES.map((s) => ({ value: s, label: s, color: styleColor[s] }))}
              selected={style}
              hrefFor={(v) => href({ style: v })}
            />
            <Pills
              label="Studio"
              items={studios.map((s) => ({ value: s.id, label: s.name }))}
              selected={studioId}
              hrefFor={(v) => href({ studio: v })}
            />
          </div>
        </div>
      </div>

      {/* The list: the only part of the page that scrolls */}
      <main className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-5xl px-6 pb-10 pt-4">
        {/* The day strip already shows the date and count; keep a heading for screen readers */}
        <h1 className="sr-only">
          {longDate(date)}, {classes.length} class{classes.length === 1 ? "" : "es"}
        </h1>

        {groups.length > 0 ? (
          groups.map((g) => (
            <section key={g.name} className="mt-4">
              <h2 className="font-script text-3xl text-forest">{g.name}</h2>
              <ul>
                {g.items.map((c) => (
                  <ClassRow key={c.id} item={c} studio={studioById.get(c.studioId)!} />
                ))}
              </ul>
            </section>
          ))
        ) : (
          <div className="mt-10 border border-forest/20 bg-paper px-6 py-12 text-center">
            <p className="font-script text-4xl text-forest">No classes</p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">
              Nothing matches this day
            </p>
            {nextDate && (
              <Link
                href={href({ date: nextDate })}
                className="mt-6 inline-block rounded-full bg-pink px-5 py-2 text-[11px] uppercase tracking-[0.2em] text-forest-deep"
              >
                See {longDate(nextDate)} →
              </Link>
            )}
          </div>
        )}
        </div>
      </main>

      <div className="stripes-cream h-3 shrink-0" aria-hidden="true" />
    </>
  );
}

function Pills({
  label,
  items,
  selected,
  hrefFor,
}: {
  label: string;
  items: { value: string; label: string; color?: string }[];
  selected?: string;
  hrefFor: (value: string | undefined) => string;
}) {
  return (
    <div className="-mx-6 flex items-center gap-1 overflow-x-auto px-6 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
      <span className="mr-1 shrink-0 font-script text-xl text-forest">{label}</span>
      {[{ value: "", label: "All" }, ...items].map((o) => {
        const active = o.value ? o.value === selected : !selected;
        return (
          <Link
            key={o.label}
            href={hrefFor(o.value || undefined)}
            aria-current={active ? "true" : undefined}
            style={active && "color" in o && o.color ? { background: o.color } : undefined}
            className={`shrink-0 rounded-full border px-2.5 py-1 uppercase tracking-[0.12em] transition-colors ${
              active
                ? "border-forest/40 bg-pink text-forest-deep"
                : "border-transparent text-muted hover:text-forest"
            }`}
          >
            {o.label}
          </Link>
        );
      })}
    </div>
  );
}
