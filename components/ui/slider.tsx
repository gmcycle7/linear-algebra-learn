"use client";

import { cn, fmt } from "@/lib/utils";

type SliderProps = {
  label: React.ReactNode;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Number of decimals to display next to the label */
  digits?: number;
  className?: string;
  /** Optional click-to-reset value */
  resetValue?: number;
};

/**
 * Accessible labelled slider with live numeric readout.
 * Used in interactive components to drive matrix entries, vector coords, etc.
 */
export function Slider({
  label,
  value,
  onChange,
  min = -3,
  max = 3,
  step = 0.01,
  digits = 2,
  className,
  resetValue,
}: SliderProps) {
  return (
    <label className={cn("flex flex-col gap-1 text-sm select-none", className)}>
      <span className="flex items-baseline justify-between gap-2">
        <span className="text-fg">{label}</span>
        <span className="font-mono text-fg-muted tabular-nums">
          {fmt(value, digits)}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        onDoubleClick={() => resetValue !== undefined && onChange(resetValue)}
        className="accent-accent h-1.5 cursor-pointer"
      />
    </label>
  );
}
