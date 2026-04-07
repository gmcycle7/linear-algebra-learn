import { ComponentType } from "react";

import VectorsZh, { toc as vectorsTocZh } from "./chapters/vectors-and-spaces.zh";
import VectorsEn, { toc as vectorsTocEn } from "./chapters/vectors-and-spaces.en";
import LinearTransZh, {
  toc as linTransTocZh,
} from "./chapters/linear-transformations.zh";
import LinearTransEn, {
  toc as linTransTocEn,
} from "./chapters/linear-transformations.en";
import DeterminantsZh, { toc as detTocZh } from "./chapters/determinants.zh";
import DeterminantsEn, { toc as detTocEn } from "./chapters/determinants.en";
import EigenvaluesZh, { toc as eigTocZh } from "./chapters/eigenvalues.zh";
import EigenvaluesEn, { toc as eigTocEn } from "./chapters/eigenvalues.en";
import LinearSystemsZh, {
  toc as linSysTocZh,
} from "./chapters/linear-systems.zh";
import LinearSystemsEn, {
  toc as linSysTocEn,
} from "./chapters/linear-systems.en";

import type { Lang } from "@/lib/i18n";

export type ChapterModule = {
  Component: ComponentType;
  toc: { id: string; label: string }[];
};

export type LocalizedChapter = Record<Lang, ChapterModule>;

/**
 * slug → { zh, en } map.
 *
 * Adding a new chapter:
 *   1. Write content/chapters/<slug>.zh.tsx and <slug>.en.tsx
 *      (default-export Component, named-export `toc`).
 *   2. Add an entry here.
 *   3. Add metadata in content/chapters.ts with available: true.
 */
export const chapterRegistry: Record<string, LocalizedChapter> = {
  "vectors-and-spaces": {
    zh: { Component: VectorsZh, toc: vectorsTocZh },
    en: { Component: VectorsEn, toc: vectorsTocEn },
  },
  "linear-transformations": {
    zh: { Component: LinearTransZh, toc: linTransTocZh },
    en: { Component: LinearTransEn, toc: linTransTocEn },
  },
  determinants: {
    zh: { Component: DeterminantsZh, toc: detTocZh },
    en: { Component: DeterminantsEn, toc: detTocEn },
  },
  eigenvalues: {
    zh: { Component: EigenvaluesZh, toc: eigTocZh },
    en: { Component: EigenvaluesEn, toc: eigTocEn },
  },
  "linear-systems": {
    zh: { Component: LinearSystemsZh, toc: linSysTocZh },
    en: { Component: LinearSystemsEn, toc: linSysTocEn },
  },
};
