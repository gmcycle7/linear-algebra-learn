/**
 * Tiny `cn` helper for conditional Tailwind class strings.
 * Avoids the clsx + tailwind-merge dependency for Phase 1.
 */
export function cn(
  ...args: Array<string | number | false | null | undefined>
): string {
  return args.filter(Boolean).join(" ");
}

/** Round to a fixed number of decimals, returning a string with no trailing zeros. */
export function fmt(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "—";
  const fixed = value.toFixed(digits);
  // strip trailing zeros: 1.20 -> 1.2 ; -0.00 -> 0
  return fixed
    .replace(/\.?0+$/, "")
    .replace(/^-0$/, "0");
}
