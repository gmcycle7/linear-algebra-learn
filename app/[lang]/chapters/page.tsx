import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters, isChapterTranslated } from "@/content/chapters";
import { isLang, LANGS, strings, format } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default function CourseMapPage({
  params,
}: {
  params: { lang: string };
}) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const t = strings[lang].courseMap;

  const grouped = ([1, 2, 3] as const).map((phase) => ({
    phase,
    info: t.phases[phase],
    items: chapters.filter((c) => c.phase === phase),
  }));

  return (
    <div className="mx-auto max-w-4xl px-5 py-12">
      <header className="mb-12 max-w-2xl">
        <h1 className="text-[2rem] font-bold tracking-tight text-fg sm:text-[2.4rem]">
          {t.title}
        </h1>
        <p className="mt-3 text-[1.02rem] leading-relaxed text-fg-muted">
          {t.lead}
        </p>
      </header>

      <div className="space-y-14">
        {grouped.map(({ phase, info, items }) => (
          <section key={phase}>
            <header className="mb-5 border-b border-border pb-3">
              <h2 className="text-[1.25rem] font-semibold text-fg">
                {info.title}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                {info.desc}
              </p>
            </header>
            <ol className="space-y-3">
              {items.map((chapter) => {
                const translated = isChapterTranslated(chapter, lang);
                const cardClass = cn(
                  "block rounded-md border p-5 transition-colors",
                  chapter.available
                    ? "border-border bg-bg-elev hover:border-accent"
                    : "cursor-not-allowed border-dashed border-border bg-bg-soft opacity-60",
                );
                let badgeText: string = t.planned;
                let badgeColor = "text-fg-muted";
                if (chapter.available && translated) {
                  badgeText = t.available;
                  badgeColor = "text-accent";
                } else if (chapter.available && !translated) {
                  badgeText = t.translatingNotice;
                  badgeColor = "text-warn";
                }
                const inner = (
                  <>
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-[0.78rem] tracking-wider text-fg-muted">
                          {format(t.chapterLabel, { n: chapter.number })}
                        </p>
                        <h3 className="mt-0.5 text-[1.05rem] font-semibold text-fg">
                          {chapter.title[lang]}
                        </h3>
                        <p className="mt-1 text-[0.92rem] leading-relaxed text-fg-muted">
                          {chapter.subtitle[lang]}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 text-[0.72rem] font-medium",
                          badgeColor,
                        )}
                      >
                        {badgeText}
                      </span>
                    </div>
                    {chapter.goals[lang].length > 0 && (
                      <ul className="mt-4 grid gap-1.5 text-[0.88rem] leading-relaxed text-fg-muted sm:grid-cols-2">
                        {chapter.goals[lang].map((g) => (
                          <li key={g} className="flex gap-2">
                            <span className="mt-[0.55em] inline-block h-1 w-1 flex-shrink-0 rounded-full bg-accent/60" />
                            <span>{g}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {chapter.prereqs.length > 0 && (
                      <p className="mt-4 text-xs text-fg-muted">
                        <span className="font-medium">{t.requires}</span>{" "}
                        {chapter.prereqs
                          .map(
                            (p) =>
                              chapters.find((c) => c.slug === p)?.title[lang] ?? p,
                          )
                          .join("、")}
                      </p>
                    )}
                  </>
                );
                return (
                  <li key={chapter.slug}>
                    {chapter.available ? (
                      <Link
                        href={`/${lang}/chapters/${chapter.slug}/`}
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
