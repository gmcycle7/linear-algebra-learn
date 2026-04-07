import Link from "next/link";
import { cn } from "@/lib/utils";
import { Lang, format, strings } from "@/lib/i18n";

type TocItem = { id: string; label: string };

type ChapterShellProps = {
  lang: Lang;
  number: string;        // e.g. "01"
  title: string;
  subtitle?: string;
  toc: TocItem[];
  prevChapter?: { slug: string; title: string };
  nextChapter?: { slug: string; title: string };
  children: React.ReactNode;
};

export function ChapterShell({
  lang,
  number,
  title,
  subtitle,
  toc,
  prevChapter,
  nextChapter,
  children,
}: ChapterShellProps) {
  const t = strings[lang];
  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="grid gap-12 lg:grid-cols-[1fr_200px]">
        <article className="min-w-0 max-w-[68ch]">
          <header className="mb-8 border-b border-border pb-6">
            <p className="mb-2 text-[0.8rem] font-medium tracking-wider text-fg-muted">
              {format(t.chapter.kicker, { n: number })}
            </p>
            <h1 className="text-[2rem] font-bold leading-tight tracking-tight text-fg sm:text-[2.4rem]">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-3 text-[1.05rem] leading-relaxed text-fg-muted">
                {subtitle}
              </p>
            ) : null}
          </header>

          {children}

          {(prevChapter || nextChapter) && (
            <nav className="mt-20 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
              {prevChapter ? (
                <Link
                  href={`/${lang}/chapters/${prevChapter.slug}/`}
                  className="group rounded-md border border-border bg-bg-elev p-4 hover:border-accent"
                >
                  <p className="text-xs text-fg-muted">{t.chapter.previous}</p>
                  <p className="mt-1 text-[0.95rem] font-medium text-fg group-hover:text-accent">
                    {prevChapter.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
              {nextChapter ? (
                <Link
                  href={`/${lang}/chapters/${nextChapter.slug}/`}
                  className="group rounded-md border border-border bg-bg-elev p-4 text-right hover:border-accent"
                >
                  <p className="text-xs text-fg-muted">{t.chapter.next}</p>
                  <p className="mt-1 text-[0.95rem] font-medium text-fg group-hover:text-accent">
                    {nextChapter.title}
                  </p>
                </Link>
              ) : null}
            </nav>
          )}
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-20">
            <p className="mb-3 text-[0.7rem] font-medium uppercase tracking-wider text-fg-muted">
              {t.chapter.onThisPage}
            </p>
            <ul className="space-y-1 text-[0.85rem]">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={cn(
                      "block border-l border-border py-1 pl-3 text-fg-muted",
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
