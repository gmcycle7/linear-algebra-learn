import Link from "next/link";
import { chapters } from "@/content/chapters";

export default function HomePage() {
  const phase1 = chapters.filter((c) => c.phase === 1);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="mb-3 inline-block rounded-full border border-border bg-bg-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-fg-muted">
          A personal interactive textbook
        </p>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-fg sm:text-5xl md:text-6xl">
          Learn linear algebra
          <br />
          <span className="text-accent">from intuition to graduate level.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-fg-muted">
          Every concept is taught three ways at once — formula, derivation,
          and geometric picture — so the structure of the subject becomes
          unmistakable. Drag vectors, tune matrix entries, watch eigenvectors
          appear, and stop memorising results.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/chapters/vectors-and-spaces"
            className="rounded-lg bg-accent px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-accent/90"
          >
            Start chapter 1 →
          </Link>
          <Link
            href="/chapters"
            className="rounded-lg border border-border bg-bg-elev px-5 py-3 font-semibold text-fg transition-colors hover:bg-bg-soft"
          >
            See all chapters
          </Link>
        </div>
      </section>

      {/* The teaching approach */}
      <section className="mt-24 grid gap-6 sm:grid-cols-3">
        {[
          {
            title: "Three views, always together",
            body: "For every concept: an intuitive picture, a rigorous definition, and the algebra that ties them together. Never one without the others.",
          },
          {
            title: "Real interactive demos",
            body: "Drag vectors, slide matrix entries, see grids deform, watch eigenvectors light up. Not animations — actual math computed live.",
          },
          {
            title: "From foundations to grad-level",
            body: "Covers vectors, transformations, determinants, eigenvalues, and (in later phases) SVD, spectral theory, Jordan form, and applications.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-border bg-bg-elev p-5 shadow-sm"
          >
            <h3 className="mb-2 font-semibold text-fg">{card.title}</h3>
            <p className="text-sm leading-relaxed text-fg-muted">{card.body}</p>
          </div>
        ))}
      </section>

      {/* Phase 1 chapter list */}
      <section className="mt-24">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-2xl font-bold text-fg">Available chapters</h2>
          <Link
            href="/chapters"
            className="text-sm font-medium text-accent hover:underline"
          >
            View full course map →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {phase1.map((chapter) => (
            <Link
              key={chapter.slug}
              href={`/chapters/${chapter.slug}`}
              className="group block rounded-xl border border-border bg-bg-elev p-5 shadow-sm transition-colors hover:border-accent"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Chapter {chapter.number}
                </p>
                <span className="rounded bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                  Available
                </span>
              </div>
              <h3 className="mt-1 text-lg font-semibold text-fg group-hover:text-accent">
                {chapter.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                {chapter.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Phase guide */}
      <section className="mt-24 rounded-2xl border border-border bg-bg-soft p-6 text-sm leading-relaxed text-fg-muted sm:p-8">
        <h2 className="mb-3 text-xl font-bold text-fg">How this site is built</h2>
        <p>
          The site grows in three phases. <strong className="text-fg">Phase 1</strong>{" "}
          (the four chapters above) covers the geometric foundations:
          vectors, span, linear transformations, determinants, and
          eigenvalues. <strong className="text-fg">Phase 2</strong> adds inner
          products, projection, change of basis, and operator theory.{" "}
          <strong className="text-fg">Phase 3</strong> reaches graduate
          material — SVD, Jordan form, spectral theorem, numerical linear
          algebra, PCA. Each phase is fully buildable from the previous
          chapters.
        </p>
      </section>
    </div>
  );
}
