import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import ClassCard from "@/components/ClassCard";
import DayStrip from "@/components/DayStrip";
import FilterChips from "@/components/FilterChips";
import { getStudios, listClasses, nextDateWithClasses } from "@/server/classes";
import { STYLES, type Style } from "@/server/types";
import { isDate, longDate, todayInBayArea, weekFrom } from "@/lib/date";

type Search = { date?: string; style?: string; studio?: string };

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10 sm:py-14">
      <header>
        <h1 className="font-display text-6xl leading-none text-forest sm:text-7xl">
          twirl
        </h1>
        <p className="mt-3 text-lg text-muted">
          转圈圈 · Today&apos;s dance classes across Bay Area studios, in one
          place.
        </p>
      </header>

      {/* Reading the URL and today's date makes this part dynamic, so it
          streams in inside Suspense while the header renders right away. */}
      <Suspense fallback={<p className="mt-10 text-muted">Loading classes…</p>}>
        <Schedule searchParams={searchParams as Promise<Search>} />
      </Suspense>
    </main>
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
    <section className="mt-10 space-y-6">
      <DayStrip
        days={weekFrom(today)}
        selected={date}
        today={today}
        hrefFor={(d) => href({ date: d })}
      />

      <div className="space-y-3">
        <FilterChips
          label="Style"
          options={STYLES.map((s) => ({ value: s, label: s }))}
          selected={style}
          hrefFor={(v) => href({ style: v as Style | undefined })}
        />
        <FilterChips
          label="Studio"
          options={studios.map((s) => ({ value: s.id, label: s.name }))}
          selected={studioId}
          hrefFor={(v) => href({ studio: v })}
        />
      </div>

      <div>
        <h2 className="font-mono text-sm text-muted">
          {longDate(date)} · {classes.length}{" "}
          {classes.length === 1 ? "class" : "classes"}
        </h2>

        {classes.length > 0 ? (
          <ul className="mt-3">
            {classes.map((c) => (
              <ClassCard key={c.id} item={c} studio={studioById.get(c.studioId)!} />
            ))}
          </ul>
        ) : (
          <div className="mt-6 rounded-2xl bg-surface px-6 py-8">
            <p className="text-lg">No classes match this day.</p>
            {nextDate ? (
              <Link
                href={href({ date: nextDate })}
                className="mt-2 inline-block underline decoration-berry underline-offset-4"
              >
                See {longDate(nextDate)}
              </Link>
            ) : (
              <p className="mt-2 text-muted">Try another style or studio.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
