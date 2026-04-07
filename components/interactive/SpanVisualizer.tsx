"use client";

import { useState } from "react";
import { Vec2, det, mat, isCollinear, norm } from "@/lib/linalg";
import { fmt } from "@/lib/utils";
import {
  ArrowDefs,
  Axes,
  DragHandle,
  Grid,
  PlotFrame,
  RANGE,
  SIZE,
  VectorArrow,
  toSvg,
} from "./plot";

/**
 * Visualizes the *span* of two 2D vectors.
 *
 *   det ≠ 0  → linearly independent → span is the whole plane (we shade R²)
 *   det = 0  → linearly dependent   → span is a line through origin
 *   both 0   → span is just {0}
 *
 * The point of this visualization: span isn't an equation. It's "every place
 * a linear combination can take you." When you drag v2 onto the line through
 * v1, you can SEE the span collapse from a plane to a line.
 */
export function SpanVisualizer() {
  const [v1, setV1] = useState<Vec2>({ x: 2, y: 1 });
  const [v2, setV2] = useState<Vec2>({ x: -1, y: 2 });

  const D = det(mat(v1.x, v2.x, v1.y, v2.y));
  const collinear = isCollinear(v1, v2, 0.05);
  const v1Zero = norm(v1) < 0.05;
  const v2Zero = norm(v2) < 0.05;
  const bothZero = v1Zero && v2Zero;

  // Direction of the span line when collinear (use whichever vector is nonzero).
  const lineDir = !v1Zero ? v1 : !v2Zero ? v2 : null;

  let dimension: 0 | 1 | 2 = 2;
  let spanLabel = "ℝ² (the whole plane)";
  let spanColor = "text-accent";
  if (bothZero) {
    dimension = 0;
    spanLabel = "{0} (just the origin)";
    spanColor = "text-fg-muted";
  } else if (collinear) {
    dimension = 1;
    spanLabel = "a line through the origin";
    spanColor = "text-danger";
  }

  // Build a long line in lineDir for the 1D span.
  let lineEnd1 = { x: 0, y: 0 };
  let lineEnd2 = { x: 0, y: 0 };
  if (lineDir) {
    const len = Math.hypot(lineDir.x, lineDir.y);
    const ux = lineDir.x / len;
    const uy = lineDir.y / len;
    const reach = RANGE * 2;
    lineEnd1 = { x: ux * reach, y: uy * reach };
    lineEnd2 = { x: -ux * reach, y: -uy * reach };
  }

  return (
    <div className="my-8 grid items-start gap-6 sm:grid-cols-[auto_1fr]">
      <PlotFrame>
        {/* Plane shading when independent */}
        {dimension === 2 && (
          <rect
            x={0}
            y={0}
            width={SIZE}
            height={SIZE}
            className="fill-accent/10"
          />
        )}

        <Grid />
        <Axes />
        <ArrowDefs id="span-arrow-1" className="fill-accent" />
        <ArrowDefs id="span-arrow-2" className="fill-warn" />

        {/* Span line when collinear */}
        {dimension === 1 && lineDir && (
          <line
            x1={toSvg(lineEnd1).x}
            y1={toSvg(lineEnd1).y}
            x2={toSvg(lineEnd2).x}
            y2={toSvg(lineEnd2).y}
            className="stroke-danger"
            strokeWidth={3}
            strokeDasharray="0"
          />
        )}

        <VectorArrow to={v1} colorClass="text-accent" markerId="span-arrow-1" label="v₁" />
        <VectorArrow to={v2} colorClass="text-warn" markerId="span-arrow-2" label="v₂" />

        <DragHandle position={v1} onChange={setV1} colorClass="text-accent" />
        <DragHandle position={v2} onChange={setV2} colorClass="text-warn" />
      </PlotFrame>

      <div className="space-y-3 text-sm">
        <p className="text-fg-muted">
          Drag the two vectors. Make them point in (almost) the same direction
          and watch the span <em>collapse</em> from a plane to a line.
        </p>

        <div className="rounded-md border border-border bg-bg-elev p-4">
          <p className="text-xs uppercase tracking-wide text-fg-muted">
            span(v₁, v₂)
          </p>
          <p className={`mt-1 text-lg font-semibold ${spanColor}`}>{spanLabel}</p>
          <p className="mt-1 text-xs text-fg-muted">
            dimension = <span className="font-mono text-fg">{dimension}</span>
          </p>
        </div>

        <div className="rounded-md border border-border bg-bg-soft p-3 font-mono text-xs leading-relaxed text-fg-muted">
          <div>v₁ = ({fmt(v1.x)}, {fmt(v1.y)})</div>
          <div>v₂ = ({fmt(v2.x)}, {fmt(v2.y)})</div>
          <div className="mt-1 text-fg">
            det[v₁ | v₂] = {fmt(D, 3)}{" "}
            <span className="text-fg-muted">
              {Math.abs(D) < 0.05 ? "≈ 0  (dependent)" : "  (independent)"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
