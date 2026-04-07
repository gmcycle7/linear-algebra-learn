import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { chapters, getChapter, getNeighbors } from "@/content/chapters";
import { chapterRegistry } from "@/content/registry";
import { ChapterShell } from "@/components/chapter/chapter-shell";
import { PrereqBar } from "@/components/chapter/prereq-bar";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return chapters.filter((c) => c.available).map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const chapter = getChapter(params.slug);
  if (!chapter) return {};
  return {
    title: `${chapter.title} · Linear Algebra · Learn`,
    description: chapter.subtitle,
  };
}

export default function ChapterPage({ params }: { params: Params }) {
  const chapter = getChapter(params.slug);
  const module = chapterRegistry[params.slug];

  if (!chapter || !chapter.available || !module) {
    notFound();
  }

  const { Component, toc } = module;
  const { prev, next } = getNeighbors(params.slug);
  const prereqMeta = chapter.prereqs
    .map((slug) => chapters.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => ({ slug: c.slug, title: c.title }));

  return (
    <ChapterShell
      number={chapter.number}
      title={chapter.title}
      subtitle={chapter.subtitle}
      toc={toc}
      prevChapter={prev ? { slug: prev.slug, title: prev.title } : undefined}
      nextChapter={next ? { slug: next.slug, title: next.title } : undefined}
    >
      <PrereqBar items={prereqMeta} />
      <Component />
    </ChapterShell>
  );
}
