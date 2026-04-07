"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Lang, strings } from "@/lib/i18n";

/**
 * The language toggle is just a `<Link>` that swaps the leading `/zh/`
 * for `/en/` (or vice versa) in the current URL. We persist the choice
 * to localStorage so the root `/` redirect remembers it next time.
 */
export function LangSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "/";
  const t = strings[lang];
  const otherLang: Lang = lang === "zh" ? "en" : "zh";

  // Compute the corresponding URL in the other language by swapping the
  // first path segment. Falls back to the other language's home if the
  // current path doesn't start with the expected lang prefix.
  let targetPath = `/${otherLang}/`;
  if (pathname.startsWith(`/${lang}/`) || pathname === `/${lang}`) {
    targetPath = pathname.replace(`/${lang}`, `/${otherLang}`);
    if (!targetPath.endsWith("/")) targetPath += "/";
  }

  // Keep `localStorage.lalearn-lang` in sync with the URL we're currently
  // on, so the root `/` redirect remembers our preference.
  useEffect(() => {
    try {
      window.localStorage.setItem("lalearn-lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  return (
    <Link
      href={targetPath}
      aria-label={t.nav.switchAria}
      className="inline-flex h-9 min-w-9 items-center justify-center rounded-md border border-border bg-bg-elev px-2 text-xs font-semibold text-fg hover:bg-bg-soft"
    >
      {t.nav.switchTo}
    </Link>
  );
}
