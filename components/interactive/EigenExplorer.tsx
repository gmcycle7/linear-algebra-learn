"use client";

import { useState } from "react";
import { Mat2, Vec2, apply, eigen2, scale, normalize, norm } from "@/lib/linalg";
import { fmt } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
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
 * Eigenvector intuition: an eigenvector of A is a direction that A doesn't
 * tilt — it can stretch (eigenvalue > 1), shrink (|λ| < 1), or flip (λ < 0),
 * but the *line* it lies on is left invariant.
 *
 * In this widget the user:
 *   - tunes a 2×2 matrix A
 *   - sees the two eigenvector LINES through the origin (when real)
 *   - drags a test vector v and sees A·v
 *
 * When you drag v onto an eigenvector line, A·v lies on the same line and
 * is exactly λ times v. That's the *definition* in motion.
 */

const PRESETS: Array<{ name: string; m: Mat2 }> = [
  { name: "Diagonal", m: { a: 2, b: 0, c: 0, d: 0.5 } },
  { name: "Shear", m: { a: 1, b: 1, c: 0, d: 1 } },
  { name: "Symmetric", m: { a: 2, b: 1, c: 1, d: 2 } },
  { name: "Rotation", m: { a: 0, b: -1, c: 1, d: 0 } },
  { name: "Defective", m: { a: 1, b: 1, c: 0, d: 1 } },
];

export function EigenExplorer() {
  const [m, setM] = useState<Mat2>({ a: 2, b: 1, c: 1, d: 2 });
  const [v, setV] = useState<Vec2>({ x: 1.5, y: 0.5 });
  const setEntry = (k: keyof Mat2) => (val: number) => setM((cur) => ({ ...cur, [k]: val }));

  const eig = eigen2(m);
  const Av = apply(m, v);

  // Stretch the eigenvector unit vectors into long lines through the origin.
  function eigLine(dir: Vec2) {
    const u = normalize(dir);
    const reach = RANGE * 1.8;
    return {
      from: scale(u, -reach),
      to: scale(u, reach),
    };
  }

  return (
    <div className="my-8 grid items-start gap-6 sm:grid-cols-[auto_1fr]">
      <PlotFrame>
        <Grid />
        <Axes />
        <ArrowDefs id="ee-test" className="fill-fg" />
        <ArrowDefs id="ee-img" className="fill-ok" />
        <ArrowDefs id="ee-eig" className="fill-accent" />

        {/* Eigenvector lines (only when real) */}
        {eig.kind === "real" && (
          <g>
            {eig.pairs.map((p, idx) => {
              if (norm(p.vector) < 1e-6) return null;
              const line = eigLine(p.vector);
              const a = toSvg(line.from);
              const b = toSvg(line.to);
              return (
                <line
                  key={idx}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className="stroke-accent"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  opacity={0.65}
                />
              );
            })}
          </g>
        )}

        {/* Test vector and its image under A */}
        <VectorArrow to={v} colorClass="text-fg" markerId="ee-test" label="v" />
        <VectorArrow to={Av} colorClass="text-ok" markerId="ee-img" width={2.8} label="A·v" />

        <DragHandle position={v} onChange={setV} colorClass="text-fg" />
      </PlotFrame>

      <div className="space-y-4 text-sm">
        <p className="text-fg-muted">
          The dashed blue lines are the eigenvector directions. Drag{" "}
          <span className="font-semibold">v</span> onto one of them — you'll see
          A·v lie on the <em>same</em> line, scaled by λ.
        </p>

        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
          <Slider label="a" value={m.a} onChange={setEntry("a")} resetValue={1} />
          <Slider label="b" value={m.b} onChange={setEntry("b")} resetValue={0} />
          <Slider label="c" value={m.c} onChange={setEntry("c")} resetValue={0} />
          <Slider label="d" value={m.d} onChange={setEntry("d")} resetValue={1} />
        </div>

        <div className="rounded-md border border-border bg-bg-elev p-3 text-xs">
          <p className="font-semibold text-fg">Eigenvalues</p>
          {eig.kind === "real" ? (
            <ul className="mt-1 space-y-1 font-mono text-fg-muted">
              <li>
                λ₁ = <span className="text-fg">{fmt(eig.pairs[0].value, 3)}</span>{" "}
                · v₁ ≈ ({fmt(eig.pairs[0].vector.x, 2)}, {fmt(eig.pairs[0].vector.y, 2)})
              </li>
              <li>
                λ₂ = <span className="text-fg">{fmt(eig.pairs[1].value, 3)}</span>{" "}
                · v₂ ≈ ({fmt(eig.pairs[1].vector.x, 2)}, {fmt(eig.pairs[1].vector.y, 2)})
              </li>
            </ul>
          ) : (
            <p className="mt-1 font-mono text-warn">
              complex: {fmt(eig.real, 3)} ± {fmt(eig.imag, 3)} i
              <span className="block text-fg-muted not-italic">
                no real invariant lines — A is acting like a rotation
              </span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <Button key={p.name} variant="outline" size="sm" onClick={() => setM(p.m)}>
              {p.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
