import Link from "next/link";
import { cn } from "@/lib/utils";

type TocItem = { id: string; label: string };

type ChapterShellProps = {
  number: string;        // e.g. "01"
  title: string;
  subtitle?: string;
  toc: TocItem[];
  prevChapter?: { slug: string; title: string };
  nextChapter?: { slug: string; title: string };
  children: React.ReactNode;
};

export function ChapterShell({
  number,
  title,
  subtitle,
  toc,
  prevChapter,
  nextChapter,
  children,
}: ChapterShellProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-12 lg:grid-cols-[1fr_220px]">
        <article className="min-w-0">
          <header className="mb-10 border-b border-border pb-8">
            <p className="mb-2 font-mono text-sm tracking-wider text-accent">
              CHAPTER {number}
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-fg sm:text-5xl">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-4 max-w-prose text-lg text-fg-muted">{subtitle}</p>
            ) : null}
          </header>

          <div className="prose-content text-[1.05rem] leading-relaxed text-fg [&_p]:my-4 [&_ul]:my-4 [&_ol]:my-4 [&_li]:my-1">
            {children}
          </div>

          {(prevChapter || nextChapter) && (
            <nav className="mt-20 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
              {prevChapter ? (
                <Link
                  href={`/chapters/${prevChapter.slug}`}
                  className="group rounded-xl border border-border bg-bg-elev p-4 hover:border-accent transition-colors"
                >
                  <p className="text-xs uppercase tracking-wider text-fg-muted">
                    ← Previous
                  </p>
                  <p className="mt-1 font-semibold text-fg group-hover:text-accent">
                    {prevChapter.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
              {nextChapter ? (
                <Link
                  href={`/chapters/${nextChapter.slug}`}
                  className="group rounded-xl border border-border bg-bg-elev p-4 text-right hover:border-accent transition-colors"
                >
                  <p className="text-xs uppercase tracking-wider text-fg-muted">
                    Next →
                  </p>
                  <p className="mt-1 font-semibold text-fg group-hover:text-accent">
                    {nextChapter.title}
                  </p>
                </Link>
              ) : null}
            </nav>
          )}
        </article>

        {/* Sticky table of contents */}
        <aside className="hidden lg:block">
          <div className="sticky top-20">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-fg-muted">
              On this page
            </p>
            <ul className="space-y-1 text-sm">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={cn(
                      "block border-l-2 border-border py-1 pl-3 text-fg-muted transition-colors",
                      "hover:border-accent hover:text-fg",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
