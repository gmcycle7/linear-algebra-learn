import { notFound } from "next/navigation";
import type { Metadata } from "next";

import {
  chapters,
  getChapter,
  getNeighbors,
  isChapterTranslated,
} from "@/content/chapters";
import { chapterRegistry } from "@/content/registry";
import { ChapterShell } from "@/components/chapter/chapter-shell";
import { PrereqBar } from "@/components/chapter/prereq-bar";
import { TranslationPending } from "@/components/chapter/translation-pending";
import { isLang, Lang, LANGS } from "@/lib/i18n";

type Params = { lang: string; slug: string };

export function generateStaticParams() {
  const out: Params[] = [];
  for (const lang of LANGS) {
    for (const c of chapters.filter((c) => c.available)) {
      out.push({ lang, slug: c.slug });
    }
  }
  return out;
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  if (!isLang(params.lang)) return {};
  const chapter = getChapter(params.slug);
  if (!chapter) return {};
  return {
    title: `${chapter.title[params.lang]} · ${
      params.lang === "zh" ? "線性代數" : "Linear Algebra"
    }`,
    description: chapter.subtitle[params.lang],
  };
}

export default function ChapterPage({ params }: { params: Params }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const chapter = getChapter(params.slug);
  const moduleSet = chapterRegistry[params.slug];

  if (!chapter || !chapter.available || !moduleSet) {
    notFound();
  }

  const translated = isChapterTranslated(chapter, lang);
  // Use the available language's TOC so the sidebar still has structure.
  const fallbackLang: Lang = (chapter.availableLangs ?? ["zh", "en"])[0];
  const tocSource = translated ? moduleSet[lang] : moduleSet[fallbackLang];
  const Component = translated ? moduleSet[lang].Component : null;

  const { prev, next } = getNeighbors(params.slug);

  const prereqMeta = chapter.prereqs
    .map((slug) => chapters.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => ({ slug: c.slug, title: c.title[lang] }));

  return (
    <ChapterShell
      lang={lang}
      number={chapter.number}
      title={chapter.title[lang]}
      subtitle={chapter.subtitle[lang]}
      toc={translated ? tocSource.toc : []}
      prevChapter={
        prev ? { slug: prev.slug, title: prev.title[lang] } : undefined
      }
      nextChapter={
        next ? { slug: next.slug, title: next.title[lang] } : undefined
      }
    >
      <PrereqBar items={prereqMeta} lang={lang} />
      {translated && Component ? (
        <div className="prose-content">
          <Component />
        </div>
      ) : (
        <TranslationPending
          lang={lang}
          slug={params.slug}
          availableLangs={chapter.availableLangs ?? ["zh", "en"]}
        />
      )}
    </ChapterShell>
  );
}
