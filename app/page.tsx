import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import CardRail from "@/components/CardRail";
import ClassCard from "@/components/ClassCard";
import DayStrip from "@/components/DayStrip";
import FilterChips from "@/components/FilterChips";
import {
  countByDate,
  getNextClass,
  getStudios,
  listClasses,
  nextDateWithClasses,
} from "@/server/classes";
import { STYLES, type Style } from "@/server/types";
import {
  isDate,
  longDate,
  nowTimeInBayArea,
  to12h,
  todayInBayArea,
  weekFrom,
} from "@/lib/date";
import { styleColor } from "@/lib/style-colors";

type Search = { date?: string; style?: string; studio?: string };

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8 sm:py-10">
      <header className="flex shrink-0 flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h1 className="font-display text-6xl leading-none text-forest sm:text-7xl">
          twirl
          <span aria-hidden="true" className="ml-1 inline-block align-top text-3xl">
            ꩜
          </span>
        </h1>
        <Suspense fallback={null}>
          <UpNext />
        </Suspense>
      </header>

      {/* Reading the URL and today's date makes this part dynamic, so it
          streams in inside Suspense while the header renders right away. */}
      <Suspense fallback={<p className="mt-10 text-muted">loading classes…</p>}>
        <Schedule searchParams={searchParams as Promise<Search>} />
      </Suspense>
    </main>
  );
}

// "Up next" depends on the current time, so it renders per request.
async function UpNext() {
  await io();
  const today = todayInBayArea();
  const next = await getNextClass(today, nowTimeInBayArea());
  if (!next) return null;
  const studio = getStudios().find((s) => s.id === next.studioId)!;
  const tint = next.styles[0] ? styleColor[next.styles[0]] : "var(--blush)";
  const [time, ampm] = to12h(next.startTime).split(" ");
  const when =
    next.date === today ? "today" : longDate(next.date).split(",")[0].toLowerCase();

  return (
    <Link
      href={`/?date=${next.date}`}
      className="group flex items-center gap-4 rounded-[28px] bg-card py-3 pl-3 pr-5 transition-transform hover:-rotate-1"
    >
      <span
        className="grid size-16 shrink-0 place-items-center rounded-full font-display text-xl leading-none"
        style={{ background: tint }}
      >
        {time}
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-muted">
          up next · {when} {ampm.toLowerCase()}
        </span>
        <span className="block truncate font-medium">{next.title}</span>
        <span className="block truncate text-sm text-muted">
          {next.instructor ? `${next.instructor} · ` : ""}
          {studio.name}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="ml-auto text-xl text-forest transition-transform group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}

async function Schedule({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  // "Today" changes over time, so it must be read at request time,
  // not baked in when the page is prerendered at build.
  await io();
  const today = todayInBayArea();
  const date = isDate(params.date) ? params.date : today;
  const style = STYLES.includes(params.style as Style)
    ? (params.style as Style)
    : undefined;
  const studios = getStudios();
  const studioId = studios.some((s) => s.id === params.studio)
    ? params.studio
    : undefined;

  const classes = await listClasses({ date, style, studioId });
  const week = weekFrom(today);
  const counts = await countByDate(week, { style, studioId });
  const nextDate = classes.length ? null : await nextDateWithClasses(date);

  const href = (next: Partial<Search>) => {
    const merged = { date, style, studio: studioId, ...next };
    const qs = new URLSearchParams(
      Object.entries(merged).filter(([, v]) => v) as [string, string][],
    );
    return `/?${qs}`;
  };

  const studioById = new Map(studios.map((s) => [s.id, s]));

  return (
    <section className="mt-8 grid gap-6 lg:grid-cols-[200px_1fr] lg:gap-10">
      <aside className="space-y-3 lg:space-y-5 lg:rounded-[28px] lg:bg-card lg:p-4">
        <FilterChips
          label="style"
          options={STYLES.map((s) => ({ value: s, label: s, color: styleColor[s] }))}
          selected={style}
          hrefFor={(v) => href({ style: v as Style | undefined })}
        />
        <FilterChips
          label="studio"
          options={studios.map((s) => ({ value: s.id, label: s.name }))}
          selected={studioId}
          hrefFor={(v) => href({ studio: v })}
          variant="list"
        />
      </aside>

      <div className="min-w-0 space-y-6">
      <DayStrip
        days={week}
        selected={date}
        today={today}
        counts={counts}
        hrefFor={(d) => href({ date: d })}
      />

      <div>
        {classes.length > 0 ? (
          <CardRail
            heading={
              <h2 className="text-sm text-muted">
                {longDate(date).toLowerCase()} · {classes.length}{" "}
                {classes.length === 1 ? "class" : "classes"}
              </h2>
            }
          >
            {classes.map((c) => (
              <ClassCard key={c.id} item={c} studio={studioById.get(c.studioId)!} />
            ))}
          </CardRail>
        ) : (
          <div className="rounded-[28px] bg-card px-6 py-10 text-center lg:flex lg:flex-1 lg:flex-col lg:items-center lg:justify-center">
            <p className="font-display text-3xl text-forest">no classes</p>
            <p className="mt-2 text-muted">nothing matches this day yet.</p>
            {nextDate ? (
              <Link
                href={href({ date: nextDate })}
                className="mt-5 inline-block rounded-full bg-blush px-5 py-2.5 text-sm font-medium"
              >
                see {longDate(nextDate).toLowerCase()} →
              </Link>
            ) : (
              <p className="mt-2 text-muted">try another style or studio.</p>
            )}
          </div>
        )}
      </div>
      </div>
    </section>
  );
}
