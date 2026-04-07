type KeyTakeawaysProps = {
  items: React.ReactNode[];
};

/**
 * Final block of every chapter — the "you should now actually understand…"
 * checklist that gives the reader closure.
 */
export function KeyTakeaways({ items }: KeyTakeawaysProps) {
  return (
    <section className="mt-16 rounded-2xl border border-accent/40 bg-accent/5 p-6 shadow-sm">
      <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-fg">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-accent"
          aria-hidden
        >
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
        You should now actually understand…
      </h3>
      <ul className="space-y-2 text-fg [&_strong]:text-fg">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
