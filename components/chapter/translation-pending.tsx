import Link from "next/link";
import { Lang, strings } from "@/lib/i18n";

/**
 * Shown when the user requests a chapter in a language that hasn't
 * been translated yet. Offers a clear link to the language(s) where
 * this chapter does exist.
 */
export function TranslationPending({
  lang,
  slug,
  availableLangs,
}: {
  lang: Lang;
  slug: string;
  availableLangs: Lang[];
}) {
  const t = strings[lang].translationPending;
  const otherLang = availableLangs[0] ?? "zh";

  return (
    <div className="my-12 rounded-md border border-border bg-bg-soft p-8 text-center">
      <p className="mb-2 text-base font-semibold text-fg">{t.heading}</p>
      <p className="mx-auto max-w-md text-sm text-fg-muted">{t.body}</p>
      <Link
        href={`/${otherLang}/chapters/${slug}/`}
        className="mt-5 inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90"
      >
        {t.cta} →
      </Link>
    </div>
  );
}
