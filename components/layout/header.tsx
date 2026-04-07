import Link from "next/link";
import { Lang, strings } from "@/lib/i18n";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LangSwitch } from "@/components/ui/lang-switch";

export function Header({ lang }: { lang: Lang }) {
  const t = strings[lang];
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/65">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
        <Link
          href={`/${lang}/`}
          className="text-[15px] font-semibold tracking-tight text-fg hover:text-accent"
        >
          {lang === "zh" ? "線性代數 · 學" : "Linear Algebra · Learn"}
        </Link>

        <nav className="flex items-center gap-1 text-sm">
          <Link
            href={`/${lang}/chapters/`}
            className="rounded px-3 py-1.5 text-fg-muted hover:bg-bg-soft hover:text-fg"
          >
            {t.nav.chapters}
          </Link>
          <Link
            href={`/${lang}/about/`}
            className="rounded px-3 py-1.5 text-fg-muted hover:bg-bg-soft hover:text-fg"
          >
            {t.nav.about}
          </Link>
          <div className="ml-1 flex items-center gap-1">
            <LangSwitch lang={lang} />
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
