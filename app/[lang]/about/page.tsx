import { notFound } from "next/navigation";
import { isLang, LANGS, strings } from "@/lib/i18n";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default function AboutPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const t = strings[lang].about;

  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="text-[2rem] font-bold tracking-tight text-fg sm:text-[2.4rem]">
        {t.title}
      </h1>

      <div className="mt-6 space-y-5 text-[1.02rem] leading-[1.78] text-fg">
        {t.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        <ol className="ml-6 list-decimal space-y-1 text-fg">
          {t.scaffold.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>

        <h2 className="mt-10 text-[1.25rem] font-semibold text-fg">{t.howTitle}</h2>
        {t.howBody.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        <h2 className="mt-10 text-[1.25rem] font-semibold text-fg">{t.stackTitle}</h2>
        <p>{t.stackBody}</p>
      </div>
    </div>
  );
}
