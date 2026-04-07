"use client";

import { useState } from "react";
import { Mat2, Vec2, apply, det, mat } from "@/lib/linalg";
import { fmt } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import {
  ArrowDefs,
  Axes,
  Grid,
  PlotFrame,
  RANGE,
  VectorArrow,
  toSvg,
} from "./plot";

/**
 * The "matrix as a transformation" interactive.
 *
 * The user controls the four entries of a 2×2 matrix A. We render:
 *   - the original integer grid (faint)
 *   - the same grid lines AFTER applying A (colored)
 *   - the original basis vectors î, ĵ (gray)
 *   - their images A·î (the first column) and A·ĵ (the second column)
 *
 * The big idea this teaches:  the columns of a matrix ARE where the basis
 * vectors land. Once you internalize that, "matrix multiplication" stops
 * being a numeric ritual and becomes geometric.
 */

const PRESETS: Array<{ name: string; m: Mat2 }> = [
  { name: "Identity", m: { a: 1, b: 0, c: 0, d: 1 } },
  { name: "Rotate 90°", m: { a: 0, b: -1, c: 1, d: 0 } },
  { name: "Shear x", m: { a: 1, b: 1, c: 0, d: 1 } },
  { name: "Scale 2×", m: { a: 2, b: 0, c: 0, d: 2 } },
  { name: "Reflect y=x", m: { a: 0, b: 1, c: 1, d: 0 } },
  { name: "Project onto x", m: { a: 1, b: 0, c: 0, d: 0 } },
];

export function LinearTransform2D() {
  const [m, setM] = useState<Mat2>({ a: 1, b: 0.5, c: -0.5, d: 1 });

  const setEntry = (k: keyof Mat2) => (v: number) => setM((cur) => ({ ...cur, [k]: v }));

  const D = det(m);
  const iHat: Vec2 = { x: 1, y: 0 };
  const jHat: Vec2 = { x: 0, y: 1 };
  const Ai = apply(m, iHat); // = first column
  const Aj = apply(m, jHat); // = second column

  // Build transformed grid lines: each integer line in the source becomes a
  // line segment after the transformation. We sample 11 lines in each axis.
  const linesX: Array<{ from: Vec2; to: Vec2 }> = [];
  const linesY: Array<{ from: Vec2; to: Vec2 }> = [];
  for (let i = -RANGE; i <= RANGE; i++) {
    // vertical (x = i)
    linesX.push({
      from: apply(m, { x: i, y: -RANGE }),
      to: apply(m, { x: i, y: RANGE }),
    });
    // horizontal (y = i)
    linesY.push({
      from: apply(m, { x: -RANGE, y: i }),
      to: apply(m, { x: RANGE, y: i }),
    });
  }

  return (
    <div className="my-8 grid items-start gap-6 sm:grid-cols-[auto_1fr]">
      <PlotFrame>
        <Grid />
        <Axes />
        <ArrowDefs id="lt-i" className="fill-accent" />
        <ArrowDefs id="lt-j" className="fill-warn" />

        {/* Transformed grid */}
        <g>
          {linesX.map((l, idx) => {
            const a = toSvg(l.from);
            const b = toSvg(l.to);
            return (
              <line
                key={`tx${idx}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className="stroke-accent/40"
                strokeWidth={idx + RANGE === RANGE ? 1.6 : 0.9}
              />
            );
          })}
          {linesY.map((l, idx) => {
            const a = toSvg(l.from);
            const b = toSvg(l.to);
            return (
              <line
                key={`ty${idx}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                className="stroke-warn/40"
                strokeWidth={idx + RANGE === RANGE ? 1.6 : 0.9}
              />
            );
          })}
        </g>

        {/* Faint original basis */}
        <VectorArrow to={iHat} colorClass="text-fg-muted" markerId="lt-i" width={1.5} />
        <VectorArrow to={jHat} colorClass="text-fg-muted" markerId="lt-j" width={1.5} />

        {/* Transformed basis */}
        <VectorArrow to={Ai} colorClass="text-accent" markerId="lt-i" label="A·î" />
        <VectorArrow to={Aj} colorClass="text-warn" markerId="lt-j" label="A·ĵ" />
      </PlotFrame>

      <div className="space-y-4 text-sm">
        <p className="text-fg-muted">
          Adjust the four entries of <span className="font-mono">A</span>. The
          colored grid is what the standard grid becomes after the
          transformation. The columns of A are exactly where{" "}
          <span className="text-accent font-mono">î</span> and{" "}
          <span className="text-warn font-mono">ĵ</span> land.
        </p>

        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
          <Slider label="a (1,1)" value={m.a} onChange={setEntry("a")} resetValue={1} />
          <Slider label="b (1,2)" value={m.b} onChange={setEntry("b")} resetValue={0} />
          <Slider label="c (2,1)" value={m.c} onChange={setEntry("c")} resetValue={0} />
          <Slider label="d (2,2)" value={m.d} onChange={setEntry("d")} resetValue={1} />
        </div>

        <div className="rounded-md border border-border bg-bg-soft p-3 font-mono text-xs text-fg-muted">
          A = [{fmt(m.a)}, {fmt(m.b)} ; {fmt(m.c)}, {fmt(m.d)}]
          <div className="mt-1 text-fg">
            det A = {fmt(D, 3)}{" "}
            {D < 0 && <span className="text-danger">(orientation flipped)</span>}
            {Math.abs(D) < 0.02 && <span className="text-danger">(area collapsed)</span>}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <Button
              key={p.name}
              variant="outline"
              size="sm"
              onClick={() => setM(p.m)}
            >
              {p.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
