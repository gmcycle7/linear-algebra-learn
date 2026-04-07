"use client";

/**
 * Shared 2D plotting helpers used by every interactive component.
 *
 * - Math coordinate range:  [-RANGE, +RANGE]² centered on origin
 * - SVG viewBox:            [0, SIZE]² with y-axis flipped
 *
 * Components write their own SVG markup but use these conversion functions
 * and the <Grid /> + <Axes /> primitives so visuals stay consistent.
 */

import { useEffect, useRef, useState } from "react";
import { Vec2 } from "@/lib/linalg";

export const SIZE = 380;
export const RANGE = 5;
export const HALF = SIZE / 2;
const PX_PER_UNIT = HALF / RANGE;

/** Math → SVG pixel space. */
export function toSvg(p: Vec2): { x: number; y: number } {
  return { x: HALF + p.x * PX_PER_UNIT, y: HALF - p.y * PX_PER_UNIT };
}

/** SVG pixel space → math. */
export function toMath(p: { x: number; y: number }): Vec2 {
  return { x: (p.x - HALF) / PX_PER_UNIT, y: (HALF - p.y) / PX_PER_UNIT };
}

/** Convert a screen pointer event to math coordinates inside an SVG. */
export function eventToMath(
  evt: PointerEvent | React.PointerEvent,
  svg: SVGSVGElement,
): Vec2 {
  const rect = svg.getBoundingClientRect();
  const x = ((evt.clientX - rect.left) / rect.width) * SIZE;
  const y = ((evt.clientY - rect.top) / rect.height) * SIZE;
  return toMath({ x, y });
}

/** Subtle background grid drawn at integer math coordinates. */
export function Grid({ step = 1 }: { step?: number }) {
  const lines: React.ReactElement[] = [];
  for (let i = -RANGE; i <= RANGE; i += step) {
    if (i === 0) continue;
    const { x: sx } = toSvg({ x: i, y: 0 });
    const { y: sy } = toSvg({ x: 0, y: i });
    lines.push(
      <line
        key={`v${i}`}
        x1={sx}
        x2={sx}
        y1={0}
        y2={SIZE}
        className="stroke-border"
        strokeWidth={i % 1 === 0 ? 0.6 : 0.3}
      />,
    );
    lines.push(
      <line
        key={`h${i}`}
        x1={0}
        x2={SIZE}
        y1={sy}
        y2={sy}
        className="stroke-border"
        strokeWidth={i % 1 === 0 ? 0.6 : 0.3}
      />,
    );
  }
  return <g>{lines}</g>;
}

/** X- and y-axes through the origin with tick marks. */
export function Axes({ ticks = true }: { ticks?: boolean }) {
  const tickEls: React.ReactElement[] = [];
  if (ticks) {
    for (let i = -RANGE; i <= RANGE; i++) {
      if (i === 0) continue;
      const { x: sx } = toSvg({ x: i, y: 0 });
      const { y: sy } = toSvg({ x: 0, y: i });
      tickEls.push(
        <line
          key={`tx${i}`}
          x1={sx}
          x2={sx}
          y1={HALF - 4}
          y2={HALF + 4}
          className="stroke-fg-muted"
          strokeWidth={1}
        />,
        <line
          key={`ty${i}`}
          x1={HALF - 4}
          x2={HALF + 4}
          y1={sy}
          y2={sy}
          className="stroke-fg-muted"
          strokeWidth={1}
        />,
      );
    }
  }
  return (
    <g>
      <line x1={0} x2={SIZE} y1={HALF} y2={HALF} className="stroke-fg-muted" strokeWidth={1.4} />
      <line x1={HALF} x2={HALF} y1={0} y2={SIZE} className="stroke-fg-muted" strokeWidth={1.4} />
      {tickEls}
    </g>
  );
}

/* ----------------------------------------------------------------- */
/* Arrow marker definition (used by every interactive)                */
/* ----------------------------------------------------------------- */
export function ArrowDefs({ id, className }: { id: string; className?: string }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="5"
        markerHeight="5"
        orient="auto-start-reverse"
        markerUnits="strokeWidth"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" className={className ?? "fill-current"} />
      </marker>
    </defs>
  );
}

/**
 * Draws an arrow from the origin to point `to` in math coordinates.
 * `colorClass` is a Tailwind text-color class (we use currentColor for the marker).
 */
export function VectorArrow({
  to,
  from = { x: 0, y: 0 },
  colorClass,
  width = 2.5,
  markerId,
  label,
}: {
  to: Vec2;
  from?: Vec2;
  colorClass: string; // e.g. "text-accent"
  width?: number;
  markerId: string;
  label?: string;
}) {
  const a = toSvg(from);
  const b = toSvg(to);
  return (
    <g className={colorClass}>
      <line
        x1={a.x}
        y1={a.y}
        x2={b.x}
        y2={b.y}
        stroke="currentColor"
        strokeWidth={width}
        strokeLinecap="round"
        markerEnd={`url(#${markerId})`}
      />
      {label && (
        <text
          x={b.x + 8}
          y={b.y - 8}
          fontSize="14"
          fontFamily="ui-monospace, monospace"
          fontStyle="italic"
          fill="currentColor"
        >
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Draggable point handle. The component is uncontrolled-with-callback:
 * call site owns the position state and we drive it via `onChange`.
 */
export function DragHandle({
  position,
  onChange,
  colorClass,
  radius = 9,
  label,
}: {
  position: Vec2;
  onChange: (next: Vec2) => void;
  colorClass: string;
  radius?: number;
  label?: string;
}) {
  const ref = useRef<SVGCircleElement>(null);
  const [active, setActive] = useState(false);
  const p = toSvg(position);

  useEffect(() => {
    if (!active) return;
    function move(evt: PointerEvent) {
      const svg = ref.current?.ownerSVGElement;
      if (!svg) return;
      const m = eventToMath(evt, svg);
      // clamp inside the visible range so the handle never escapes
      const clamped: Vec2 = {
        x: Math.max(-RANGE, Math.min(RANGE, m.x)),
        y: Math.max(-RANGE, Math.min(RANGE, m.y)),
      };
      onChange(clamped);
    }
    function up() {
      setActive(false);
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [active, onChange]);

  return (
    <g className={colorClass}>
      <circle
        ref={ref}
        cx={p.x}
        cy={p.y}
        r={radius}
        fill="currentColor"
        stroke="white"
        strokeWidth={2}
        style={{ cursor: active ? "grabbing" : "grab" }}
        onPointerDown={(e) => {
          e.preventDefault();
          (e.target as Element).setPointerCapture?.(e.pointerId);
          setActive(true);
        }}
      />
      {label && (
        <text
          x={p.x + 12}
          y={p.y - 10}
          fontSize="13"
          fontFamily="ui-monospace, monospace"
          fontStyle="italic"
          fill="currentColor"
          pointerEvents="none"
        >
          {label}
        </text>
      )}
    </g>
  );
}

/** Wrapper that gives every interactive the same square frame & background. */
export function PlotFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-md">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="interactive-svg w-full rounded-lg border border-border bg-bg-soft"
        role="img"
      >
        {children}
      </svg>
    </div>
  );
}
