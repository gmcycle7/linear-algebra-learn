import * as React from "react";
import { cn } from "@/lib/utils";

/* ----------------------------------------------------------------- */
/* Simple, low-decoration callout boxes for chapter content.          */
/*                                                                    */
/* Design goal: easy reading. Each box has a thin left border, a      */
/* small italic label, an optional title, and the body. No coloured   */
/* badges, no background washes — just enough visual separation.      */
/* ----------------------------------------------------------------- */

type BoxProps = {
  title?: React.ReactNode;
  label: React.ReactNode;       // localized: "定義" / "Definition" etc
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "warn" | "danger" | "ok";
  className?: string;
};

const TONE_BORDER: Record<NonNullable<BoxProps["tone"]>, string> = {
  neutral: "border-l-fg-muted/40",
  accent: "border-l-accent/70",
  warn: "border-l-warn/70",
  danger: "border-l-danger/70",
  ok: "border-l-ok/70",
};

function Box({ title, label, tone = "neutral", className, children }: BoxProps) {
  return (
    <aside
      className={cn(
        "my-6 rounded-r-md border-l-2 bg-bg-soft/40 py-3 pl-5 pr-5",
        TONE_BORDER[tone],
        className,
      )}
    >
      <div className="mb-1.5 flex items-baseline gap-2">
        <span className="text-[0.78rem] font-medium uppercase italic tracking-wide text-fg-muted">
          {label}
        </span>
        {title ? (
          <span className="text-[0.95rem] font-semibold text-fg">— {title}</span>
        ) : null}
      </div>
      <div className="text-[1rem] leading-[1.78] text-fg [&_p]:my-2 [&_ul]:my-2 [&_ol]:my-2">
        {children}
      </div>
    </aside>
  );
}

/* Simple wrapper exports — every chapter file passes its own
 * (already-localized) label string in. No language coupling here. */

export function WhyBox(p: Omit<BoxProps, "tone">) {
  return <Box {...p} tone="warn" />;
}
export function IntuitionBox(p: Omit<BoxProps, "tone">) {
  return <Box {...p} tone="accent" />;
}
export function DefinitionBox(p: Omit<BoxProps, "tone">) {
  return <Box {...p} tone="neutral" />;
}
export function TheoremBox(p: Omit<BoxProps, "tone">) {
  return <Box {...p} tone="ok" />;
}
export function ExampleBox(p: Omit<BoxProps, "tone">) {
  return <Box {...p} tone="neutral" />;
}
export function ProofBox(p: Omit<BoxProps, "tone">) {
  return <Box {...p} tone="neutral" />;
}
export function WarningBox(p: Omit<BoxProps, "tone">) {
  return <Box {...p} tone="danger" />;
}
export function RecapBox(p: Omit<BoxProps, "tone">) {
  return <Box {...p} tone="accent" />;
}
