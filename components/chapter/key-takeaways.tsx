type KeyTakeawaysProps = {
  title: React.ReactNode;
  items: React.ReactNode[];
};

/**
 * Plain final-section block: a heading and a bulleted list of takeaways.
 * No card, no gradient — just a quiet, readable summary at the chapter end.
 */
export function KeyTakeaways({ title, items }: KeyTakeawaysProps) {
  return (
    <section className="mt-16 border-t border-border pt-8">
      <h3 className="mb-4 text-xl font-semibold text-fg">{title}</h3>
      <ul className="space-y-2 text-fg [&_strong]:font-semibold">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-[0.7em] inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
            <span className="leading-[1.78]">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
