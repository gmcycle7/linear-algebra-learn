"use client";

import { useState } from "react";
import { Vec2, mat, inverse, apply, det } from "@/lib/linalg";
import { fmt } from "@/lib/utils";
import {
  ArrowDefs,
  Axes,
  DragHandle,
  Grid,
  PlotFrame,
  RANGE,
  VectorArrow,
  toSvg,
} from "./plot";

/**
 * Change of basis, made tactile.
 *
 * On screen we keep the standard basis (the gray axes) plus an alternative
 * basis B = (b₁, b₂) that the user can drag. We also have a draggable point P.
 *
 * P has TWO sets of coordinates:
 *   - in the standard basis: just the screen position (x, y)
 *   - in the B basis:        [B]⁻¹ · P
 *
 * The geometric meaning: "coordinates" describe how to *reach* P using the
 * basis arrows. Same point — different recipe.
 */
export function BasisChange() {
  const [b1, setB1] = useState<Vec2>({ x: 2, y: 0.5 });
  const [b2, setB2] = useState<Vec2>({ x: -0.5, y: 1.5 });
  const [p, setP] = useState<Vec2>({ x: 1.5, y: 1.7 });

  const B = mat(b1.x, b2.x, b1.y, b2.y);
  const Binv = inverse(B);
  const D = det(B);

  // Coordinates of p in basis B.
  const pInB = Binv ? apply(Binv, p) : null;

  // Reconstruct p as a linear combination using pInB to draw the parallelogram path.
  const stage = pInB
    ? {
        zero: { x: 0, y: 0 } as Vec2,
        first: { x: b1.x * pInB.x, y: b1.y * pInB.x } as Vec2,
      }
    : null;

  return (
    <div className="my-8 grid items-start gap-6 sm:grid-cols-[auto_1fr]">
      <PlotFrame>
        <Grid />
        <Axes />
        <ArrowDefs id="bc-1" className="fill-accent" />
        <ArrowDefs id="bc-2" className="fill-warn" />
        <ArrowDefs id="bc-p" className="fill-ok" />

        {/* Decomposition path: 0 → c1·b1 → c1·b1 + c2·b2 = P */}
        {stage && pInB && (
          <g>
            <line
              x1={toSvg(stage.zero).x}
              y1={toSvg(stage.zero).y}
              x2={toSvg(stage.first).x}
              y2={toSvg(stage.first).y}
              className="stroke-accent"
              strokeWidth={2}
              strokeDasharray="5 4"
            />
            <line
              x1={toSvg(stage.first).x}
              y1={toSvg(stage.first).y}
              x2={toSvg(p).x}
              y2={toSvg(p).y}
              className="stroke-warn"
              strokeWidth={2}
              strokeDasharray="5 4"
            />
          </g>
        )}

        <VectorArrow to={b1} colorClass="text-accent" markerId="bc-1" label="b₁" />
        <VectorArrow to={b2} colorClass="text-warn" markerId="bc-2" label="b₂" />
        <VectorArrow to={p} colorClass="text-ok" markerId="bc-p" label="P" width={3} />

        <DragHandle position={b1} onChange={setB1} colorClass="text-accent" />
        <DragHandle position={b2} onChange={setB2} colorClass="text-warn" />
        <DragHandle position={p} onChange={setP} colorClass="text-ok" />
      </PlotFrame>

      <div className="space-y-3 text-sm">
        <p className="text-fg-muted">
          Drag the basis vectors{" "}
          <span className="text-accent font-semibold">b₁</span>,{" "}
          <span className="text-warn font-semibold">b₂</span> and the point{" "}
          <span className="text-ok font-semibold">P</span>. The dashed segments
          show "go c₁ steps along b₁, then c₂ along b₂".
        </p>

        <div className="rounded-md border border-border bg-bg-elev p-3 font-mono text-xs leading-relaxed">
          <div className="text-fg-muted">P in standard basis</div>
          <div className="text-fg">[P]<sub>std</sub> = ({fmt(p.x)}, {fmt(p.y)})</div>
          <div className="mt-2 text-fg-muted">P in basis B</div>
          {pInB ? (
            <div className="text-fg">
              [P]<sub>B</sub> = ({fmt(pInB.x)}, {fmt(pInB.y)})
            </div>
          ) : (
            <div className="text-danger">
              B is singular (det = {fmt(D, 3)}) — not a valid basis
            </div>
          )}
        </div>

        <p className="text-xs text-fg-muted leading-relaxed">
          <strong className="text-fg">Insight.</strong> The point P doesn't
          move when you change basis — only its <em>address</em> changes.
          The standard coordinates are just the address in the standard basis.
        </p>
      </div>
    </div>
  );
}
