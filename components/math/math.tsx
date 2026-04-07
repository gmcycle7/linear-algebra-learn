"use client";

import { InlineMath, BlockMath } from "react-katex";

/**
 * <M> — inline math.   Use as:  <M>{String.raw`A\vec{x} = \vec{b}`}</M>
 * <MB> — block math (display).  Same usage but renders centered, with vertical margin.
 *
 * Always pass the LaTeX through `String.raw` so backslashes survive JSX.
 */

export function M({ children }: { children: string }) {
  return <InlineMath math={children} />;
}

export function MB({ children }: { children: string }) {
  return (
    <div className="my-3 overflow-x-auto">
      <BlockMath math={children} />
    </div>
  );
}
