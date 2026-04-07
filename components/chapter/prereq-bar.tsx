import Link from "next/link";

type Prereq = { slug: string; title: string };

export function PrereqBar({ items }: { items: Prereq[] }) {
  if (items.length === 0) {
    return (
      <div className="mb-8 rounded-lg border border-border bg-bg-soft px-4 py-3 text-sm text-fg-muted">
        <span className="font-semibold text-fg">Prerequisites:</span> none — you can
        start here cold.
      </div>
    );
  }
  return (
    <div className="mb-8 rounded-lg border border-border bg-bg-soft px-4 py-3 text-sm">
      <span className="font-semibold text-fg">Prerequisites:</span>{" "}
      <span className="text-fg-muted">
        {items.map((p, i) => (
          <span key={p.slug}>
            <Link
              href={`/chapters/${p.slug}`}
              className="text-accent hover:underline"
            >
              {p.title}
            </Link>
            {i < items.length - 1 ? ", " : ""}
          </span>
        ))}
      </span>
    </div>
  );
}
