import Link from "next/link";

type Option = { value: string; label: string; color?: string };

// Filters as links (no client JS). "chips" wraps small pills;
// "list" stacks compact rows on wide screens, for longer names.
export default function FilterChips({
  label,
  options,
  selected,
  hrefFor,
  variant = "chips",
}: {
  label: string;
  options: Option[];
  selected?: string;
  hrefFor: (value: string | undefined) => string;
  variant?: "chips" | "list";
}) {
  const all: Option = { value: "", label: "all" };
  const items = [all, ...options];

  return (
    <div className="-mx-6 overflow-x-auto px-6 lg:mx-0 lg:overflow-visible lg:px-0">
      <p className="mb-2 hidden text-xs text-muted lg:block">{label}</p>
      <ul
        aria-label={label}
        className={`flex w-max gap-1.5 lg:w-auto ${
          variant === "list" ? "lg:flex-col lg:gap-0.5" : "lg:flex-wrap"
        }`}
      >
        {items.map((o) => {
          const active = o.value ? selected === o.value : !selected;
          const href = hrefFor(o.value || undefined);
          return (
            <li key={o.label}>
              {variant === "list" ? (
                <ListRow href={href} active={active}>
                  {o.label}
                </ListRow>
              ) : (
                <Chip href={href} active={active} color={o.color}>
                  {o.label}
                </Chip>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Chip({
  href,
  active,
  color,
  children,
}: {
  href: string;
  active: boolean;
  color?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      style={active ? { background: color ?? "var(--blush)" } : undefined}
      className={`block whitespace-nowrap rounded-full border px-3 py-1 text-[13px] transition-colors ${
        active
          ? "border-transparent font-medium text-foreground"
          : "border-border bg-card text-muted hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}

function ListRow({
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
      className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1 text-[13px] transition-colors lg:border-transparent lg:px-2 ${
        active
          ? "border-transparent bg-blush font-medium text-foreground lg:bg-blush"
          : "border-border bg-card text-muted hover:text-foreground lg:bg-transparent"
      }`}
    >
      <span
        aria-hidden="true"
        className={`hidden size-2 shrink-0 rounded-full lg:block ${
          active ? "bg-forest" : "border border-muted/50"
        }`}
      />
      {children}
    </Link>
  );
}
