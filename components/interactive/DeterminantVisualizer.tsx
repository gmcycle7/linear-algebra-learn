"use client";

import { useState } from "react";
import { Mat2, Vec2, apply, det } from "@/lib/linalg";
import { fmt } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";
import {
  Axes,
  Grid,
  PlotFrame,
  toSvg,
} from "./plot";

/**
 * The unit square gets sent to the parallelogram with sides A·î and A·ĵ.
 * Its signed area is exactly det(A).
 *
 *   |det A|  =  area scaling factor
 *   sign A   =  whether orientation is preserved (+) or flipped (−)
 *   det A=0  =  the square is squashed onto a line (or a point)
 *
 * This is the *meaning* of the determinant — the formula is just bookkeeping.
 */
export function DeterminantVisualizer() {
  const [m, setM] = useState<Mat2>({ a: 1.5, b: 0.5, c: 0.4, d: 1.2 });
  const setEntry = (k: keyof Mat2) => (v: number) => setM((cur) => ({ ...cur, [k]: v }));

  const D = det(m);
  const flipped = D < 0;

  // The four corners of the unit square...
  const corners: Vec2[] = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 1, y: 1 },
    { x: 0, y: 1 },
  ];
  // ...and their images under A.
  const transformed = corners.map((c) => apply(m, c));

  const origPoly = corners.map((c) => `${toSvg(c).x},${toSvg(c).y}`).join(" ");
  const newPoly = transformed.map((c) => `${toSvg(c).x},${toSvg(c).y}`).join(" ");

  return (
    <div className="my-8 grid items-start gap-6 sm:grid-cols-[auto_1fr]">
      <PlotFrame>
        <Grid />
        <Axes />

        {/* Original unit square */}
        <polygon
          points={origPoly}
          className="fill-fg/10 stroke-fg-muted"
          strokeWidth={1.2}
          strokeDasharray="4 3"
        />

        {/* Transformed parallelogram */}
        <polygon
          points={newPoly}
          className={
            flipped
              ? "fill-danger/25 stroke-danger"
              : "fill-accent/25 stroke-accent"
          }
          strokeWidth={2}
        />
      </PlotFrame>

      <div className="space-y-4 text-sm">
        <p className="text-fg-muted">
          The dashed gray square is the unit square. The colored shape is what
          A does to it. Watch the area number — that's literally{" "}
          <span className="font-mono">|det A|</span>.
        </p>

        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
          <Slider label="a" value={m.a} onChange={setEntry("a")} resetValue={1} />
          <Slider label="b" value={m.b} onChange={setEntry("b")} resetValue={0} />
          <Slider label="c" value={m.c} onChange={setEntry("c")} resetValue={0} />
          <Slider label="d" value={m.d} onChange={setEntry("d")} resetValue={1} />
        </div>

        <div className="rounded-xl border border-border bg-bg-elev p-4 text-center">
          <p className="text-xs uppercase tracking-wide text-fg-muted">
            signed area · det A
          </p>
          <p
            className={`mt-1 text-3xl font-bold tabular-nums ${
              flipped ? "text-danger" : "text-accent"
            }`}
          >
            {fmt(D, 3)}
          </p>
          <p className="mt-1 text-xs text-fg-muted">
            {Math.abs(D) < 0.02
              ? "≈ 0 — the square has been squashed to a line; A is not invertible"
              : flipped
                ? "negative — orientation has flipped"
                : "positive — orientation preserved"}
          </p>
        </div>
      </div>
    </div>
  );
}
