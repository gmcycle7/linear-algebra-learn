import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id: string;
  children: React.ReactNode;
  /** Visible step number, e.g. "1", "2". Optional. */
  step?: string;
  className?: string;
};

/**
 * Plain numbered section heading. No coloured chip, no background.
 * The number sits inline before the title in a muted monospace style.
 */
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
        "scroll-mt-20 mt-14 mb-3 text-[1.55rem] font-semibold leading-snug text-fg",
        className,
      )}
    >
      {step && (
        <span className="mr-2 font-mono text-[1.05rem] text-fg-muted">{step}.</span>
      )}
      {children}
    </h2>
  );
}
