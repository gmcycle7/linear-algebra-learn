import { ComponentType } from "react";

import VectorsAndSpaces, {
  toc as vectorsToc,
} from "./chapters/vectors-and-spaces";
import LinearTransformations, {
  toc as linTransToc,
} from "./chapters/linear-transformations";
import Determinants, { toc as detToc } from "./chapters/determinants";
import Eigenvalues, { toc as eigToc } from "./chapters/eigenvalues";

export type ChapterModule = {
  Component: ComponentType;
  toc: { id: string; label: string }[];
};

/**
 * Map of slug → chapter module. Adding a new chapter is purely additive:
 *
 *   1. write content/chapters/<slug>.tsx (default-export a component, named-export `toc`)
 *   2. add an entry here
 *   3. add metadata to content/chapters.ts
 */
export const chapterRegistry: Record<string, ChapterModule> = {
  "vectors-and-spaces": { Component: VectorsAndSpaces, toc: vectorsToc },
  "linear-transformations": {
    Component: LinearTransformations,
    toc: linTransToc,
  },
  determinants: { Component: Determinants, toc: detToc },
  eigenvalues: { Component: Eigenvalues, toc: eigToc },
};
