import Link from "next/link";
import { Lang, strings } from "@/lib/i18n";

type Prereq = { slug: string; title: string };

export function PrereqBar({
  items,
  lang,
}: {
  items: Prereq[];
  lang: Lang;
}) {
  const t = strings[lang];
  if (items.length === 0) {
    return (
      <p className="mb-8 text-sm text-fg-muted">
        <span className="font-medium text-fg">{t.chapter.prereqsTitle}</span>{" "}
        {t.chapter.prereqsNone}
      </p>
    );
  }
  return (
    <p className="mb-8 text-sm text-fg-muted">
      <span className="font-medium text-fg">{t.chapter.prereqsTitle}</span>{" "}
      {items.map((p, i) => (
        <span key={p.slug}>
          <Link
            href={`/${lang}/chapters/${p.slug}/`}
            className="text-accent hover:underline"
          >
            {p.title}
          </Link>
          {i < items.length - 1 ? "、" : ""}
        </span>
      ))}
    </p>
  );
}
