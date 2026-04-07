/**
 * English version pending. The chapter page detects this via
 * `availableLangs` in content/chapters.ts and renders <TranslationPending>
 * instead of importing this component, so this file just needs to exist
 * to satisfy the registry import.
 */
export const toc: { id: string; label: string }[] = [];

export default function LinearSystemsChapterEn() {
  return null;
}
