import Link from "next/link";
import { chapters } from "@/content/chapters";
import { cn } from "@/lib/utils";

const PHASE_INFO: Record<
  number,
  { title: string; description: string }
> = {
  1: {
    title: "Phase 1 — Foundations",
    description:
      "The geometric core of linear algebra: vectors, transformations, determinants, eigenvalues. Master these and the rest of the subject becomes structural rather than mysterious.",
  },
  2: {
    title: "Phase 2 — Vector Spaces & Operators",
    description:
      "Abstract vector spaces, inner products, orthogonality, projections, and the operator viewpoint on linear maps.",
  },
  3: {
    title: "Phase 3 — Graduate-level extensions",
    description:
      "Matrix factorizations (LU, QR, SVD), least squares, quadratic forms, Jordan canonical form, the spectral theorem, and applications to ML and numerical analysis.",
  },
};

export default function ChaptersOverviewPage() {
  const grouped = [1, 2, 3].map((phase) => ({
    phase,
    info: PHASE_INFO[phase],
    items: chapters.filter((c) => c.phase === phase),
  }));

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <header className="mb-12 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-fg">
          Course map
        </h1>
        <p className="mt-3 text-lg text-fg-muted">
          Every chapter lists its prerequisites and its learning goals — so you
          can read in order, or jump to whatever's next on your map.
          Greyed-out chapters are planned but not yet built.
        </p>
      </header>

      <div className="space-y-14">
        {grouped.map(({ phase, info, items }) => (
          <section key={phase}>
            <header className="mb-5 border-b border-border pb-3">
              <h2 className="text-2xl font-bold text-fg">{info.title}</h2>
              <p className="mt-1 text-sm text-fg-muted">{info.description}</p>
            </header>
            <ol className="space-y-4">
              {items.map((chapter) => {
                const cardClass = cn(
                  "block rounded-xl border p-5 shadow-sm transition-colors",
                  chapter.available
                    ? "border-border bg-bg-elev hover:border-accent"
                    : "cursor-not-allowed border-dashed border-border bg-bg-soft opacity-60",
                );
                const inner = (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                          Chapter {chapter.number}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold text-fg">
                          {chapter.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                          {chapter.subtitle}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                          chapter.available
                            ? "bg-accent/10 text-accent"
                            : "bg-fg-muted/10 text-fg-muted",
                        )}
                      >
                        {chapter.available ? "Available" : "Planned"}
                      </span>
                    </div>
                    {chapter.goals.length > 0 && (
                      <ul className="mt-4 grid gap-1.5 text-sm text-fg-muted sm:grid-cols-2">
                        {chapter.goals.map((g) => (
                          <li key={g} className="flex gap-2">
                            <span className="mt-1.5 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent/60" />
                            <span>{g}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {chapter.prereqs.length > 0 && (
                      <p className="mt-4 text-xs text-fg-muted">
                        <span className="font-semibold">Requires:</span>{" "}
                        {chapter.prereqs
                          .map((p) => chapters.find((c) => c.slug === p)?.title ?? p)
                          .join(", ")}
                      </p>
                    )}
                  </>
                );
                return (
                  <li key={chapter.slug}>
                    {chapter.available ? (
                      <Link
                        href={`/chapters/${chapter.slug}`}
                        className={cardClass}
                      >
                        {inner}
                      </Link>
                    ) : (
                      <div className={cardClass}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
