import Link from "next/link";

export default function FilterChips({
  label,
  options,
  selected,
  hrefFor,
}: {
  label: string;
  options: { value: string; label: string }[];
  selected?: string;
  hrefFor: (value: string | undefined) => string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="sr-only">{label}</span>
      <Chip href={hrefFor(undefined)} active={!selected}>
        All
      </Chip>
      {options.map((o) => (
        <Chip
          key={o.value}
          href={hrefFor(o.value)}
          active={selected === o.value}
        >
          {o.label}
        </Chip>
      ))}
    </div>
  );
}

function Chip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
        active
          ? "bg-blush text-on-blush"
          : "border border-border text-muted hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}
