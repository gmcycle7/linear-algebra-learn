import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id: string;
  children: React.ReactNode;
  /** Visible step number, e.g. "1", "2", "Quiz" */
  step?: string;
  className?: string;
};

export function SectionHeading({
  id,
  step,
  children,
  className,
}: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={cn(
        "scroll-mt-20 mt-12 mb-4 flex items-baseline gap-3 text-2xl font-semibold text-fg",
        className,
      )}
    >
      {step ? (
        <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-md bg-accent/15 px-2 text-sm font-mono font-bold text-accent">
          {step}
        </span>
      ) : null}
      <span>{children}</span>
    </h2>
  );
}
