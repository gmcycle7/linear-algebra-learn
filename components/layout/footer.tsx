import { Lang, strings } from "@/lib/i18n";

export function Footer({ lang }: { lang: Lang }) {
  const t = strings[lang];
  return (
    <footer className="mt-24 border-t border-border bg-bg-soft">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm leading-relaxed text-fg-muted">
        <p>{t.footer.lineA}</p>
        <p className="mt-1">{t.footer.lineB}</p>
      </div>
    </footer>
  );
}
