"use client";

import { useState } from "react";
import { Vec2, add, scale } from "@/lib/linalg";
import { fmt } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";
import {
  ArrowDefs,
  Axes,
  DragHandle,
  Grid,
  PlotFrame,
  VectorArrow,
  toSvg,
} from "./plot";

/**
 * Drag two vectors v1, v2. Adjust scalars a, b with sliders.
 * The result a·v1 + b·v2 is drawn live, along with the parallelogram
 * formed by a·v1 and b·v2 to make the linear-combination geometry obvious.
 *
 * Teaching purpose:
 *   - shows that a "linear combination" really is a *recipe* for reaching
 *     a point — a units in the v1-direction, then b units in the v2-direction
 *   - makes the concept of `span` operational: which points can you hit?
 */
export function VectorPlayground() {
  const [v1, setV1] = useState<Vec2>({ x: 2, y: 0.5 });
  const [v2, setV2] = useState<Vec2>({ x: -0.5, y: 1.8 });
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);

  const av1 = scale(v1, a);
  const bv2 = scale(v2, b);
  const result = add(av1, bv2);

  // For the parallelogram fill we need its 4 corners:
  // (0,0), a·v1, a·v1 + b·v2, b·v2.
  const corners = [{ x: 0, y: 0 }, av1, result, bv2].map(toSvg);
  const polyPoints = corners.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="my-8 grid items-start gap-6 sm:grid-cols-[auto_1fr]">
      <PlotFrame>
        <Grid />
        <Axes />
        <ArrowDefs id="vp-arrow-accent" className="fill-accent" />
        <ArrowDefs id="vp-arrow-warn" className="fill-warn" />
        <ArrowDefs id="vp-arrow-ok" className="fill-ok" />

        {/* Parallelogram of the combination */}
        <polygon
          points={polyPoints}
          className="fill-accent/15 stroke-accent/40"
          strokeWidth={1.2}
        />

        {/* The two scaled basis arrows */}
        <VectorArrow to={av1} colorClass="text-accent/60" markerId="vp-arrow-accent" />
        <VectorArrow to={bv2} colorClass="text-warn/60" markerId="vp-arrow-warn" />

        {/* The two original (unscaled) draggable vectors */}
        <VectorArrow to={v1} colorClass="text-accent" markerId="vp-arrow-accent" label="v₁" />
        <VectorArrow to={v2} colorClass="text-warn" markerId="vp-arrow-warn" label="v₂" />

        {/* The resulting linear combination */}
        <VectorArrow
          to={result}
          colorClass="text-ok"
          markerId="vp-arrow-ok"
          width={3}
          label="a·v₁ + b·v₂"
        />

        {/* Drag handles */}
        <DragHandle position={v1} onChange={setV1} colorClass="text-accent" />
        <DragHandle position={v2} onChange={setV2} colorClass="text-warn" />
      </PlotFrame>

      <div className="space-y-4 text-sm">
        <p className="text-fg-muted">
          Drag <span className="font-semibold text-accent">v₁</span> and{" "}
          <span className="font-semibold text-warn">v₂</span>; slide{" "}
          <span className="font-mono">a</span> and <span className="font-mono">b</span>{" "}
          to scale them. The green arrow is the linear combination.
        </p>

        <Slider label="a" value={a} onChange={setA} min={-3} max={3} step={0.05} resetValue={1} />
        <Slider label="b" value={b} onChange={setB} min={-3} max={3} step={0.05} resetValue={1} />

        <div className="rounded-md border border-border bg-bg-soft p-3 font-mono text-xs leading-relaxed text-fg-muted">
          <div>
            v₁ = ({fmt(v1.x)}, {fmt(v1.y)})
          </div>
          <div>
            v₂ = ({fmt(v2.x)}, {fmt(v2.y)})
          </div>
          <div className="mt-1 text-fg">
            a·v₁ + b·v₂ = ({fmt(result.x)}, {fmt(result.y)})
          </div>
        </div>
      </div>
    </div>
  );
}
