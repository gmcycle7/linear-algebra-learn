"use client";

/**
 * PlanesIntersection3D — three planes in ℝ³ rendered with react-three-fiber.
 *
 * Each plane is the level set of  a·x + b·y + c·z = d.
 * The user picks a preset (which configures the three normals) and tunes
 * the offset d of each plane with a slider. The widget computes the rank
 * of the coefficient matrix and the rank of the augmented matrix to
 * decide which of the four geometric cases is happening:
 *
 *   rank A = 3                   →  unique intersection point  (sphere drawn)
 *   rank A = rank [A|d] = 2      →  intersection is a line     (line drawn)
 *   rank A = rank [A|d] = 1      →  three coincident planes
 *   rank A < rank [A|d]          →  no common point
 *
 * Pedagogical value: by sliding any one plane's offset the user can break
 * a "line" intersection into "no solution" or push three parallel planes
 * back together into a single plane.
 */

import { useMemo, useState } from "react";
import { Vector3, Quaternion } from "three";
import { Sphere, Line } from "@react-three/drei";
import { Plot3D } from "./plot3d";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { fmt } from "@/lib/utils";

type Plane = { normal: [number, number, number]; d: number };

type Preset = {
  name: string;
  planes: [Plane, Plane, Plane];
};

const PRESETS: Preset[] = [
  {
    name: "三平面交於一點",
    planes: [
      { normal: [1, 0, 0], d: 1 },
      { normal: [0, 1, 0], d: 1 },
      { normal: [0, 0, 1], d: 1 },
    ],
  },
  {
    name: "交於一條直線",
    planes: [
      { normal: [1, 1, 0], d: 1 },
      { normal: [1, -1, 0], d: 0 },
      { normal: [2, 0, 0], d: 1 }, // dependent: 1·P1 + 1·P2
    ],
  },
  {
    name: "三平面平行(無解)",
    planes: [
      { normal: [0, 0, 1], d: 0 },
      { normal: [0, 0, 1], d: 1 },
      { normal: [0, 0, 1], d: 2 },
    ],
  },
  {
    name: "三角柱(無解)",
    planes: [
      { normal: [1, 0, 0], d: 0 },
      { normal: [0, 1, 0], d: 0 },
      { normal: [1, 1, 0], d: 2 },
    ],
  },
  {
    name: "三平面重合",
    planes: [
      { normal: [1, 1, 1], d: 1 },
      { normal: [2, 2, 2], d: 2 },
      { normal: [-1, -1, -1], d: -1 },
    ],
  },
];

const PLANE_COLORS = ["#ef4444", "#22c55e", "#3b82f6"]; // red / green / blue

/* ----------------------------------------------------------------- */
/* Linear-algebra helpers                                             */
/* ----------------------------------------------------------------- */
const EPS = 1e-9;

function rankOf(rows: number[][]): number {
  const a = rows.map((r) => r.slice());
  const m = a.length;
  const n = a[0].length;
  let p = 0;
  for (let col = 0; col < n && p < m; col++) {
    let best = p;
    for (let r = p + 1; r < m; r++) {
      if (Math.abs(a[r][col]) > Math.abs(a[best][col])) best = r;
    }
    if (Math.abs(a[best][col]) < EPS) continue;
    [a[p], a[best]] = [a[best], a[p]];
    for (let r = p + 1; r < m; r++) {
      const f = a[r][col] / a[p][col];
      for (let c = col; c < n; c++) a[r][c] -= f * a[p][c];
    }
    p++;
  }
  return p;
}

function det3(m: number[][]): number {
  return (
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
    m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
    m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
  );
}

/** Solve a 3x3 system via Cramer's rule. Returns null if singular. */
function solve3(N: number[][], d: number[]): [number, number, number] | null {
  const D = det3(N);
  if (Math.abs(D) < EPS) return null;
  const sub = (col: number) =>
    N.map((row, i) => row.map((v, j) => (j === col ? d[i] : v)));
  return [det3(sub(0)) / D, det3(sub(1)) / D, det3(sub(2)) / D];
}

/* ----------------------------------------------------------------- */
/* Plane rendering helpers                                            */
/* ----------------------------------------------------------------- */
function PlaneMesh({
  plane,
  color,
}: {
  plane: Plane;
  color: string;
}) {
  const { normal, d } = plane;
  const { position, quaternion } = useMemo(() => {
    const n = new Vector3(normal[0], normal[1], normal[2]);
    const len2 = n.lengthSq();
    if (len2 < EPS)
      return { position: new Vector3(), quaternion: new Quaternion() };
    // Foot of perpendicular from origin
    const pos = n.clone().multiplyScalar(d / len2);
    // Three's plane geometry has normal +Z; rotate to match
    const q = new Quaternion().setFromUnitVectors(
      new Vector3(0, 0, 1),
      n.clone().normalize(),
    );
    return { position: pos, quaternion: q };
  }, [normal[0], normal[1], normal[2], d]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <planeGeometry args={[8, 8]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.35}
        side={2 /* THREE.DoubleSide */}
      />
    </mesh>
  );
}

/** Show the intersection geometry (point or line) when it exists. */
function IntersectionGeometry({
  planes,
}: {
  planes: [Plane, Plane, Plane];
}) {
  const N = planes.map((p) => p.normal as number[]);
  const d = planes.map((p) => p.d);
  const rA = rankOf(N);
  const rAug = rankOf(N.map((row, i) => [...row, d[i]]));

  // Unique intersection point
  if (rA === 3) {
    const sol = solve3(N, d);
    if (sol) {
      return (
        <Sphere args={[0.12, 16, 16]} position={sol}>
          <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.5} />
        </Sphere>
      );
    }
  }

  // Intersection is a line: rank(A) = rank([A|d]) = 2
  if (rA === 2 && rAug === 2) {
    // Find the direction of the line: any vector orthogonal to two
    // independent normals → cross product of the first two non-parallel ones.
    const v1 = new Vector3(...(N[0] as [number, number, number]));
    const v2 = new Vector3(...(N[1] as [number, number, number]));
    let dir = new Vector3().crossVectors(v1, v2);
    if (dir.lengthSq() < EPS) {
      const v3 = new Vector3(...(N[2] as [number, number, number]));
      dir = new Vector3().crossVectors(v1, v3);
    }
    if (dir.lengthSq() < EPS) return null;
    dir.normalize();

    // Find a particular point on the line: solve any non-degenerate 2x3
    // by setting one coordinate = 0 and solving the rest.
    const findPoint = (): Vector3 | null => {
      for (let fix = 0; fix < 3; fix++) {
        // free coordinate = fix; solve the other two
        const idx = [0, 1, 2].filter((k) => k !== fix);
        for (const pair of [
          [0, 1],
          [0, 2],
          [1, 2],
        ] as const) {
          const a11 = N[pair[0]][idx[0]];
          const a12 = N[pair[0]][idx[1]];
          const a21 = N[pair[1]][idx[0]];
          const a22 = N[pair[1]][idx[1]];
          const D = a11 * a22 - a12 * a21;
          if (Math.abs(D) < EPS) continue;
          const b1 = d[pair[0]];
          const b2 = d[pair[1]];
          const x = (b1 * a22 - b2 * a12) / D;
          const y = (a11 * b2 - a21 * b1) / D;
          const point = [0, 0, 0];
          point[fix] = 0;
          point[idx[0]] = x;
          point[idx[1]] = y;
          return new Vector3(point[0], point[1], point[2]);
        }
      }
      return null;
    };

    const p0 = findPoint();
    if (!p0) return null;

    const reach = 6;
    const a = p0.clone().addScaledVector(dir, -reach);
    const b = p0.clone().addScaledVector(dir, reach);
    return (
      <Line
        points={[a.toArray() as [number, number, number], b.toArray() as [number, number, number]]}
        color="#fbbf24"
        lineWidth={3}
      />
    );
  }

  return null;
}

/* ----------------------------------------------------------------- */
/* Component                                                          */
/* ----------------------------------------------------------------- */
export function PlanesIntersection3D() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [planes, setPlanes] = useState<[Plane, Plane, Plane]>(() =>
    deepClone(PRESETS[0].planes),
  );

  function reset(idx: number) {
    setPresetIdx(idx);
    setPlanes(deepClone(PRESETS[idx].planes));
  }

  function setD(i: 0 | 1 | 2, value: number) {
    setPlanes((cur) => {
      const next = [...cur] as [Plane, Plane, Plane];
      next[i] = { ...next[i], d: value };
      return next;
    });
  }

  // Live diagnostics
  const N = planes.map((p) => p.normal as number[]);
  const d = planes.map((p) => p.d);
  const rA = rankOf(N);
  const rAug = rankOf(N.map((row, i) => [...row, d[i]]));

  let verdict: { text: string; tone: string };
  if (rA !== rAug) {
    verdict = { text: "無解(三平面沒有共同點)", tone: "text-danger" };
  } else if (rA === 3) {
    verdict = { text: "唯一解(交於一點)", tone: "text-ok" };
  } else if (rA === 2) {
    verdict = { text: "無窮多解(交集是一條直線)", tone: "text-warn" };
  } else {
    verdict = { text: "無窮多解(三平面重合)", tone: "text-warn" };
  }

  return (
    <div className="my-8 grid items-start gap-6 sm:grid-cols-[auto_1fr]">
      <Plot3D>
        {planes.map((plane, i) => (
          <PlaneMesh key={i} plane={plane} color={PLANE_COLORS[i]} />
        ))}
        <IntersectionGeometry planes={planes} />
      </Plot3D>

      <div className="space-y-4 text-sm">
        <p className="text-fg-muted">
          每個平面是一條方程式{" "}
          <span className="font-mono">a·x + b·y + c·z = d</span>。
          選一個預設,再用滑桿微調每個平面的位移 <span className="font-mono">d</span>,
          看它怎麼把交集從一個點 → 一條線 → 一個平面 → 無解之間切換。
        </p>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p, i) => (
            <Button
              key={p.name}
              size="sm"
              variant={i === presetIdx ? "primary" : "outline"}
              onClick={() => reset(i)}
            >
              {p.name}
            </Button>
          ))}
        </div>

        <div className="space-y-2 rounded border border-border bg-bg-soft p-3">
          {planes.map((plane, i) => (
            <div key={i}>
              <div className="mb-0.5 flex items-center justify-between text-[0.78rem]">
                <span style={{ color: PLANE_COLORS[i] }}>
                  平面 {i + 1}: ({fmt(plane.normal[0])},{" "}
                  {fmt(plane.normal[1])}, {fmt(plane.normal[2])}) · (x,y,z) = d
                </span>
              </div>
              <Slider
                label={`d${i + 1}`}
                value={plane.d}
                onChange={(v) => setD(i as 0 | 1 | 2, v)}
                min={-3}
                max={3}
                step={0.05}
              />
            </div>
          ))}
        </div>

        <div className="rounded-md border border-border bg-bg-elev p-3 font-mono text-[0.8rem]">
          <div className="text-fg-muted">
            rank(A) = <span className="text-fg">{rA}</span>{" "}
            · rank([A|d]) = <span className="text-fg">{rAug}</span>
          </div>
          <div className={`mt-1 text-[0.9rem] font-semibold ${verdict.tone}`}>
            {verdict.text}
          </div>
        </div>
      </div>
    </div>
  );
}

function deepClone(planes: readonly Plane[]): [Plane, Plane, Plane] {
  return [
    { normal: [...planes[0].normal] as [number, number, number], d: planes[0].d },
    { normal: [...planes[1].normal] as [number, number, number], d: planes[1].d },
    { normal: [...planes[2].normal] as [number, number, number], d: planes[2].d },
  ];
}
