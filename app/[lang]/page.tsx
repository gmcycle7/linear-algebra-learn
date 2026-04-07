import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters } from "@/content/chapters";
import { isLang, LANGS, strings } from "@/lib/i18n";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default function HomePage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const t = strings[lang].home;
  const phase1 = chapters.filter((c) => c.phase === 1);

  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      {/* Hero */}
      <section className="max-w-2xl">
        <p className="mb-3 text-[0.78rem] font-medium tracking-wider text-fg-muted">
          {t.kicker}
        </p>
        <h1 className="text-[2rem] font-bold leading-tight tracking-tight text-fg sm:text-[2.6rem]">
          {t.titleA}
          <br />
          <span className="text-accent">{t.titleB}</span>
        </h1>
        <p className="mt-5 text-[1.05rem] leading-relaxed text-fg-muted">
          {t.lead}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={`/${lang}/chapters/vectors-and-spaces/`}
            className="rounded-md bg-accent px-4 py-2.5 text-[0.95rem] font-medium text-white hover:bg-accent/90"
          >
            {t.ctaStart}
          </Link>
          <Link
            href={`/${lang}/chapters/`}
            className="rounded-md border border-border bg-bg-elev px-4 py-2.5 text-[0.95rem] font-medium text-fg hover:bg-bg-soft"
          >
            {t.ctaSeeAll}
          </Link>
        </div>
      </section>

      {/* Three small feature paragraphs (no boxes) */}
      <section className="mt-20 grid gap-8 sm:grid-cols-3">
        {[t.featureA, t.featureB, t.featureC].map((card) => (
          <div key={card.title}>
            <h3 className="mb-1.5 text-[1rem] font-semibold text-fg">{card.title}</h3>
            <p className="text-[0.92rem] leading-relaxed text-fg-muted">
              {card.body}
            </p>
          </div>
        ))}
      </section>

      {/* Available chapters */}
      <section className="mt-20">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="text-[1.3rem] font-semibold text-fg">
            {t.availableTitle}
          </h2>
          <Link
            href={`/${lang}/chapters/`}
            className="text-sm text-accent hover:underline"
          >
            {t.seeMap}
          </Link>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {phase1.map((chapter) => (
            <li key={chapter.slug}>
              <Link
                href={`/${lang}/chapters/${chapter.slug}/`}
                className="flex items-baseline gap-4 py-4 hover:bg-bg-soft"
              >
                <span className="font-mono text-sm text-fg-muted">
                  {chapter.number}
                </span>
                <span className="flex-1">
                  <span className="block text-[1rem] font-medium text-fg">
                    {chapter.title[lang]}
                  </span>
                  <span className="mt-0.5 block text-[0.88rem] leading-relaxed text-fg-muted">
                    {chapter.subtitle[lang]}
                  </span>
                </span>
                <span className="text-fg-muted">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* How the site is built */}
      <section className="mt-20 border-t border-border pt-8 text-sm leading-relaxed text-fg-muted">
        <h2 className="mb-2 text-base font-semibold text-fg">{t.howTitle}</h2>
        <p>{t.howBody}</p>
      </section>
    </div>
  );
}
