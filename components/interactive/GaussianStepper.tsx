"use client";

/**
 * GaussianStepper — interactive row-reduction of a 3x4 augmented matrix.
 *
 * Pedagogical points the widget makes:
 *   - the 3 elementary row operations are buttons; the user sees they
 *     produce equivalent systems
 *   - the rank of A and the rank of [A|b] are displayed live, and a
 *     verdict (unique / none / infinitely many) is computed from them
 *   - "Auto step" performs one round of forward elimination so the user
 *     can see the algorithm; "RREF" runs it to completion
 *
 * The matrix is rendered as a small clean grid, not as input cells, to
 * keep the focus on what the operations are doing rather than data entry.
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { fmt } from "@/lib/utils";

type Mat = number[][]; // 3 rows × 4 columns (augmented matrix [A | b])

const ROWS = 3;
const COLS = 4; // 3 unknowns + RHS

type Preset = { name: string; matrix: Mat };

const PRESETS: Preset[] = [
  {
    name: "唯一解",
    matrix: [
      [1, 1, 1, 6],
      [0, 2, 5, -4],
      [2, 5, -1, 27],
    ],
  },
  {
    name: "無窮多解",
    matrix: [
      [1, 2, 3, 4],
      [2, 4, 6, 8],
      [1, 1, 1, 1],
    ],
  },
  {
    name: "無解",
    matrix: [
      [1, 2, 3, 1],
      [2, 4, 6, 5],
      [1, 1, 1, 1],
    ],
  },
];

/* ----------------------------------------------------------------- */
/* Pure helpers                                                       */
/* ----------------------------------------------------------------- */
const EPS = 1e-9;

function clone(m: Mat): Mat {
  return m.map((row) => row.slice());
}

function swapRows(m: Mat, i: number, j: number): Mat {
  const out = clone(m);
  [out[i], out[j]] = [out[j], out[i]];
  return out;
}

function scaleRow(m: Mat, i: number, c: number): Mat {
  const out = clone(m);
  out[i] = out[i].map((v) => v * c);
  return out;
}

function addMul(m: Mat, target: number, source: number, c: number): Mat {
  const out = clone(m);
  out[target] = out[target].map((v, k) => v + c * out[source][k]);
  return out;
}

/** Round near-zero noise so the displayed RREF is clean. */
function clean(m: Mat): Mat {
  return m.map((row) =>
    row.map((v) => (Math.abs(v) < 1e-10 ? 0 : Math.round(v * 1e9) / 1e9)),
  );
}

/** Rank of an arbitrary matrix via Gaussian elimination. */
function computeRank(m: Mat): number {
  const a = clone(m);
  const rows = a.length;
  const cols = a[0].length;
  let pivot = 0;
  for (let col = 0; col < cols && pivot < rows; col++) {
    let best = pivot;
    for (let r = pivot + 1; r < rows; r++) {
      if (Math.abs(a[r][col]) > Math.abs(a[best][col])) best = r;
    }
    if (Math.abs(a[best][col]) < EPS) continue;
    [a[pivot], a[best]] = [a[best], a[pivot]];
    for (let r = pivot + 1; r < rows; r++) {
      const f = a[r][col] / a[pivot][col];
      for (let c = col; c < cols; c++) a[r][c] -= f * a[pivot][c];
    }
    pivot++;
  }
  return pivot;
}

/** Identify which columns of `m` (within the first `nVars` columns) are pivot columns of its RREF. */
function pivotColumns(m: Mat, nVars: number): number[] {
  const a = clone(m);
  const rows = a.length;
  const out: number[] = [];
  let pivot = 0;
  for (let col = 0; col < nVars && pivot < rows; col++) {
    let best = pivot;
    for (let r = pivot + 1; r < rows; r++) {
      if (Math.abs(a[r][col]) > Math.abs(a[best][col])) best = r;
    }
    if (Math.abs(a[best][col]) < EPS) continue;
    [a[pivot], a[best]] = [a[best], a[pivot]];
    for (let r = pivot + 1; r < rows; r++) {
      const f = a[r][col] / a[pivot][col];
      for (let c = col; c < a[0].length; c++) a[r][c] -= f * a[pivot][c];
    }
    out.push(col);
    pivot++;
  }
  return out;
}

/** Run a single sweep of forward elimination on the next pivot. */
function autoStep(m: Mat, currentPivotRow: number): { matrix: Mat; done: boolean; nextPivotRow: number } {
  const a = clone(m);
  const rows = a.length;
  const cols = a[0].length - 1; // ignore RHS for choosing pivot column
  let pivot = currentPivotRow;
  for (let col = 0; col < cols && pivot < rows; col++) {
    // find best pivot in this column at or below `pivot`
    let best = -1;
    let bestVal = EPS;
    for (let r = pivot; r < rows; r++) {
      if (Math.abs(a[r][col]) > bestVal) {
        bestVal = Math.abs(a[r][col]);
        best = r;
      }
    }
    if (best === -1) continue;
    if (best !== pivot) [a[pivot], a[best]] = [a[best], a[pivot]];
    // scale pivot row to make leading 1
    const lead = a[pivot][col];
    a[pivot] = a[pivot].map((v) => v / lead);
    // eliminate ALL other rows (Gauss-Jordan flavor)
    for (let r = 0; r < rows; r++) {
      if (r === pivot) continue;
      const f = a[r][col];
      if (Math.abs(f) < EPS) continue;
      for (let c = 0; c < a[0].length; c++) a[r][c] -= f * a[pivot][c];
    }
    return { matrix: clean(a), done: false, nextPivotRow: pivot + 1 };
  }
  return { matrix: clean(a), done: true, nextPivotRow: pivot };
}

function fullRREF(m: Mat): Mat {
  let a = clone(m);
  let p = 0;
  while (true) {
    const step = autoStep(a, p);
    a = step.matrix;
    p = step.nextPivotRow;
    if (step.done) break;
  }
  return a;
}

/* ----------------------------------------------------------------- */
/* The component                                                      */
/* ----------------------------------------------------------------- */
export function GaussianStepper() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [matrix, setMatrix] = useState<Mat>(() => clone(PRESETS[0].matrix));
  const [history, setHistory] = useState<string[]>([]);
  const [pivotRow, setPivotRow] = useState(0);

  // Row operation form state
  const [opType, setOpType] = useState<"swap" | "scale" | "add">("add");
  const [iIdx, setIIdx] = useState(0);
  const [jIdx, setJIdx] = useState(1);
  const [scalar, setScalar] = useState("-2");

  function reset(idx = presetIdx) {
    setPresetIdx(idx);
    setMatrix(clone(PRESETS[idx].matrix));
    setHistory([]);
    setPivotRow(0);
  }

  function applyOp() {
    let next: Mat = matrix;
    let label = "";
    const c = parseFloat(scalar);
    if (opType === "swap") {
      if (iIdx === jIdx) return;
      next = swapRows(matrix, iIdx, jIdx);
      label = `R${iIdx + 1} ↔ R${jIdx + 1}`;
    } else if (opType === "scale") {
      if (!Number.isFinite(c) || c === 0) return;
      next = scaleRow(matrix, iIdx, c);
      label = `${fmt(c, 3)}·R${iIdx + 1} → R${iIdx + 1}`;
    } else {
      if (iIdx === jIdx || !Number.isFinite(c)) return;
      next = addMul(matrix, iIdx, jIdx, c);
      label = `R${iIdx + 1} + ${fmt(c, 3)}·R${jIdx + 1} → R${iIdx + 1}`;
    }
    setMatrix(clean(next));
    setHistory((h) => [...h, label]);
  }

  function step() {
    const result = autoStep(matrix, pivotRow);
    if (result.done && result.nextPivotRow === pivotRow) return;
    setMatrix(result.matrix);
    setPivotRow(result.nextPivotRow);
    setHistory((h) => [...h, `自動消去:第 ${result.nextPivotRow} 個 pivot`]);
  }

  function runRREF() {
    const r = fullRREF(matrix);
    setMatrix(r);
    setPivotRow(ROWS);
    setHistory((h) => [...h, "化簡到 RREF"]);
  }

  // Diagnostic computations
  const A = matrix.map((row) => row.slice(0, COLS - 1));
  const augmented = matrix;
  const rankA = computeRank(A);
  const rankAug = computeRank(augmented);
  const nVars = COLS - 1;
  const pivots = pivotColumns(matrix, nVars);

  let verdict: { text: string; tone: "ok" | "warn" | "danger" };
  if (rankA !== rankAug) {
    verdict = { text: "無解(rank A ≠ rank [A|b])", tone: "danger" };
  } else if (rankA === nVars) {
    verdict = { text: "唯一解", tone: "ok" };
  } else {
    verdict = {
      text: `無窮多解 · ${nVars - rankA} 個自由變數`,
      tone: "warn",
    };
  }
  const verdictColor =
    verdict.tone === "ok"
      ? "text-ok"
      : verdict.tone === "warn"
        ? "text-warn"
        : "text-danger";

  return (
    <div className="my-8 rounded-md border border-border bg-bg-elev p-5">
      {/* Preset row */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-fg-muted">預設:</span>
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

      {/* Matrix display */}
      <div className="grid items-start gap-6 sm:grid-cols-[auto_1fr]">
        <div>
          <div
            className="inline-grid select-none gap-x-3 gap-y-1 rounded-md border border-border bg-bg-soft px-4 py-3 font-mono text-[0.95rem] tabular-nums"
            style={{ gridTemplateColumns: `repeat(${nVars}, auto) 12px auto` }}
          >
            {matrix.flatMap((row, ri) => {
              const cells: React.ReactNode[] = [];
              for (let ci = 0; ci < nVars; ci++) {
                const isPivot = pivots.includes(ci);
                cells.push(
                  <div
                    key={`${ri}-${ci}`}
                    className={`text-right ${isPivot ? "text-accent" : "text-fg"}`}
                  >
                    {fmt(row[ci], 3)}
                  </div>,
                );
              }
              cells.push(
                <div key={`${ri}-bar`} className="text-fg-muted">
                  │
                </div>,
              );
              cells.push(
                <div
                  key={`${ri}-rhs`}
                  className="text-right text-fg"
                >
                  {fmt(row[COLS - 1], 3)}
                </div>,
              );
              return cells;
            })}
          </div>

          <div className="mt-3 space-y-1 text-[0.78rem] font-mono leading-tight text-fg-muted">
            <div>
              rank(A) = <span className="text-fg">{rankA}</span>{" "}
              · rank([A|b]) = <span className="text-fg">{rankAug}</span>{" "}
              · n = <span className="text-fg">{nVars}</span>
            </div>
            <div className={`text-[0.85rem] font-semibold ${verdictColor}`}>
              {verdict.text}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-3 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={opType}
              onChange={(e) => setOpType(e.target.value as typeof opType)}
              className="rounded border border-border bg-bg-soft px-2 py-1 text-xs"
            >
              <option value="swap">交換 (R↔R)</option>
              <option value="scale">縮放 (cR)</option>
              <option value="add">相加 (R + cR)</option>
            </select>

            <select
              value={iIdx}
              onChange={(e) => setIIdx(parseInt(e.target.value))}
              className="rounded border border-border bg-bg-soft px-2 py-1 text-xs"
            >
              {[0, 1, 2].map((r) => (
                <option key={r} value={r}>
                  R{r + 1}
                </option>
              ))}
            </select>

            {opType !== "scale" && (
              <select
                value={jIdx}
                onChange={(e) => setJIdx(parseInt(e.target.value))}
                className="rounded border border-border bg-bg-soft px-2 py-1 text-xs"
              >
                {[0, 1, 2].map((r) => (
                  <option key={r} value={r}>
                    R{r + 1}
                  </option>
                ))}
              </select>
            )}

            {opType !== "swap" && (
              <input
                type="text"
                value={scalar}
                onChange={(e) => setScalar(e.target.value)}
                className="w-16 rounded border border-border bg-bg-soft px-2 py-1 text-right font-mono text-xs"
                placeholder="c"
              />
            )}

            <Button size="sm" variant="primary" onClick={applyOp}>
              套用
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={step}>
              自動下一步
            </Button>
            <Button size="sm" variant="outline" onClick={runRREF}>
              一路化到 RREF
            </Button>
            <Button size="sm" variant="ghost" onClick={() => reset()}>
              重置
            </Button>
          </div>

          <div className="rounded border border-border bg-bg-soft p-2 text-[0.72rem] font-mono leading-relaxed text-fg-muted">
            <p className="mb-1 font-sans text-[0.7rem] text-fg">操作紀錄</p>
            {history.length === 0 ? (
              <span className="italic">(尚未做任何運算)</span>
            ) : (
              <ol className="list-decimal pl-4">
                {history.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
