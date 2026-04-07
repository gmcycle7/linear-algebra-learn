import * as React from "react";
import { cn } from "@/lib/utils";

/* ----------------------------------------------------------------- */
/* Reusable "callout" boxes for chapter content                       */
/* ----------------------------------------------------------------- */

type BoxProps = {
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

function BoxBase({
  title,
  children,
  accentClass,
  badgeClass,
  badgeLabel,
  className,
}: BoxProps & {
  accentClass: string;
  badgeClass: string;
  badgeLabel: string;
}) {
  return (
    <aside
      className={cn(
        "my-6 rounded-xl border bg-bg-elev p-5 shadow-sm",
        accentClass,
        className,
      )}
    >
      <div className="mb-2 flex items-center gap-2">
        <span
          className={cn(
            "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold uppercase tracking-wide",
            badgeClass,
          )}
        >
          {badgeLabel}
        </span>
        {title ? (
          <h4 className="text-base font-semibold text-fg">{title}</h4>
        ) : null}
      </div>
      <div className="text-[0.95rem] leading-relaxed text-fg [&_p]:my-2 [&_ul]:my-2 [&_ol]:my-2">
        {children}
      </div>
    </aside>
  );
}

export function IntuitionBox(props: BoxProps) {
  return (
    <BoxBase
      {...props}
      accentClass="border-l-4 border-l-accent border-border"
      badgeClass="bg-accent/15 text-accent"
      badgeLabel="Intuition"
    />
  );
}

export function DefinitionBox(props: BoxProps) {
  return (
    <BoxBase
      {...props}
      accentClass="border-l-4 border-l-fg border-border"
      badgeClass="bg-fg/10 text-fg"
      badgeLabel="Definition"
    />
  );
}

export function TheoremBox(props: BoxProps) {
  return (
    <BoxBase
      {...props}
      accentClass="border-l-4 border-l-ok border-border"
      badgeClass="bg-ok/15 text-ok"
      badgeLabel="Theorem"
    />
  );
}

export function ExampleBox(props: BoxProps) {
  return (
    <BoxBase
      {...props}
      accentClass="border-l-4 border-l-warn border-border"
      badgeClass="bg-warn/15 text-warn"
      badgeLabel="Example"
    />
  );
}

export function WarningBox(props: BoxProps) {
  return (
    <BoxBase
      {...props}
      accentClass="border-l-4 border-l-danger border-border"
      badgeClass="bg-danger/15 text-danger"
      badgeLabel="Common mistake"
    />
  );
}

export function ProofBox(props: BoxProps) {
  return (
    <BoxBase
      {...props}
      accentClass="border-l-4 border-l-fg-muted border-border"
      badgeClass="bg-fg-muted/15 text-fg-muted"
      badgeLabel="Proof"
    />
  );
}

export function RecapBox(props: BoxProps) {
  return (
    <BoxBase
      {...props}
      accentClass="border-l-4 border-l-accent border-border bg-accent/5"
      badgeClass="bg-accent text-white"
      badgeLabel="Recap"
    />
  );
}

export function WhyBox(props: BoxProps) {
  return (
    <BoxBase
      {...props}
      accentClass="border-l-4 border-l-warn border-border bg-warn/5"
      badgeClass="bg-warn text-bg"
      badgeLabel="Why this matters"
    />
  );
}
