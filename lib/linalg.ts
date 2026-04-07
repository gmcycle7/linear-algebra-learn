/**
 * 2x2 / 2D linear algebra primitives.
 *
 * Pure functions only — no React, no DOM. Used by every interactive component
 * so the math behind the visualizations is centralized and testable.
 *
 * Matrix layout:
 *   Mat2 = { a, b, c, d }   represents
 *         [ a  b ]
 *         [ c  d ]
 *
 *   so applied to column vector v = (x, y):
 *         A v = (a*x + b*y,  c*x + d*y)
 */

export type Vec2 = { x: number; y: number };

export type Mat2 = { a: number; b: number; c: number; d: number };

export const ZERO: Vec2 = { x: 0, y: 0 };
export const I2: Mat2 = { a: 1, b: 0, c: 0, d: 1 };

/* ----------------------------------------------------------------- */
/* Vector ops                                                         */
/* ----------------------------------------------------------------- */

export const v = (x: number, y: number): Vec2 => ({ x, y });

export const add = (u: Vec2, w: Vec2): Vec2 => ({ x: u.x + w.x, y: u.y + w.y });

export const sub = (u: Vec2, w: Vec2): Vec2 => ({ x: u.x - w.x, y: u.y - w.y });

export const scale = (u: Vec2, s: number): Vec2 => ({ x: u.x * s, y: u.y * s });

export const dot = (u: Vec2, w: Vec2): number => u.x * w.x + u.y * w.y;

export const norm = (u: Vec2): number => Math.hypot(u.x, u.y);

export const normalize = (u: Vec2): Vec2 => {
  const n = norm(u);
  return n === 0 ? { x: 0, y: 0 } : { x: u.x / n, y: u.y / n };
};

/** Signed angle from u to w in radians, in (-π, π]. */
export const angleBetween = (u: Vec2, w: Vec2): number =>
  Math.atan2(u.x * w.y - u.y * w.x, u.x * w.x + u.y * w.y);

/* ----------------------------------------------------------------- */
/* Matrix ops                                                         */
/* ----------------------------------------------------------------- */

export const mat = (a: number, b: number, c: number, d: number): Mat2 => ({
  a,
  b,
  c,
  d,
});

/** Build a 2x2 matrix from its two columns (the geometric way to think). */
export const matFromCols = (col1: Vec2, col2: Vec2): Mat2 => ({
  a: col1.x,
  c: col1.y,
  b: col2.x,
  d: col2.y,
});

export const col1 = (m: Mat2): Vec2 => ({ x: m.a, y: m.c });
export const col2 = (m: Mat2): Vec2 => ({ x: m.b, y: m.d });

/** Apply matrix to a vector. */
export const apply = (m: Mat2, u: Vec2): Vec2 => ({
  x: m.a * u.x + m.b * u.y,
  y: m.c * u.x + m.d * u.y,
});

/** Matrix product M * N. */
export const matMul = (m: Mat2, n: Mat2): Mat2 => ({
  a: m.a * n.a + m.b * n.c,
  b: m.a * n.b + m.b * n.d,
  c: m.c * n.a + m.d * n.c,
  d: m.c * n.b + m.d * n.d,
});

export const det = (m: Mat2): number => m.a * m.d - m.b * m.c;

export const trace = (m: Mat2): number => m.a + m.d;

export const transpose = (m: Mat2): Mat2 => ({
  a: m.a,
  b: m.c,
  c: m.b,
  d: m.d,
});

/** Inverse of a 2x2 matrix. Returns null when det = 0. */
export const inverse = (m: Mat2): Mat2 | null => {
  const D = det(m);
  if (Math.abs(D) < 1e-12) return null;
  return {
    a: m.d / D,
    b: -m.b / D,
    c: -m.c / D,
    d: m.a / D,
  };
};

/* ----------------------------------------------------------------- */
/* Eigen-decomposition for 2x2 (real or complex)                       */
/* ----------------------------------------------------------------- */

export type EigenPair = { value: number; vector: Vec2 };

export type EigenResult =
  | { kind: "real"; pairs: [EigenPair, EigenPair] }
  | { kind: "complex"; real: number; imag: number };

/**
 * Compute eigenvalues / eigenvectors of a 2x2 matrix.
 *
 * Method:
 *   characteristic poly  λ² − tr(A)·λ + det(A) = 0
 *   discriminant  Δ = tr² − 4·det
 *
 *   Δ ≥ 0 → two real eigenvalues. For each λ we find an eigenvector
 *           in the kernel of (A − λI). We pick whichever row of (A − λI)
 *           is more numerically reliable to avoid degenerate cases.
 *
 *   Δ < 0 → complex conjugate pair (we don't visualize eigenvectors in
 *           that case, only report the values).
 */
export function eigen2(m: Mat2): EigenResult {
  const tr = trace(m);
  const D = det(m);
  const disc = tr * tr - 4 * D;

  if (disc < -1e-12) {
    return {
      kind: "complex",
      real: tr / 2,
      imag: Math.sqrt(-disc) / 2,
    };
  }

  const root = Math.sqrt(Math.max(0, disc));
  const lambda1 = (tr + root) / 2;
  const lambda2 = (tr - root) / 2;

  return {
    kind: "real",
    pairs: [
      { value: lambda1, vector: eigenvectorFor(m, lambda1) },
      { value: lambda2, vector: eigenvectorFor(m, lambda2) },
    ],
  };
}

/**
 * Find a (unit) eigenvector of `m` for the given real eigenvalue `λ`.
 *
 * (A − λI) v = 0   ⇒   v lies in the null space of  [a-λ  b ; c  d-λ].
 *
 * If a row is non-degenerate we use it directly. The two rows are
 * proportional in exact arithmetic, so the larger-magnitude row is preferred.
 */
function eigenvectorFor(m: Mat2, lambda: number): Vec2 {
  const r1 = { x: m.a - lambda, y: m.b };
  const r2 = { x: m.c, y: m.d - lambda };

  const pickRow = norm(r1) >= norm(r2) ? r1 : r2;

  // (px) x + (py) y = 0  →  one solution is (-py, px).
  let candidate: Vec2 = { x: -pickRow.y, y: pickRow.x };

  // Edge case: A is a multiple of identity ⇒ any direction works.
  if (norm(candidate) < 1e-10) candidate = { x: 1, y: 0 };

  return normalize(candidate);
}

/* ----------------------------------------------------------------- */
/* Geometric helpers used by visualizations                            */
/* ----------------------------------------------------------------- */

/**
 * Project vector `u` onto vector `onto`. Returns the zero vector if `onto`
 * has zero length.
 */
export const projectOnto = (u: Vec2, onto: Vec2): Vec2 => {
  const denom = dot(onto, onto);
  if (denom === 0) return { x: 0, y: 0 };
  const k = dot(u, onto) / denom;
  return scale(onto, k);
};

/** Equality up to a small epsilon — useful for "is it linearly independent" checks. */
export const nearlyZero = (x: number, eps = 1e-9): boolean => Math.abs(x) < eps;

/** Are two 2D vectors (approximately) linearly dependent? */
export const isCollinear = (u: Vec2, w: Vec2, eps = 1e-9): boolean =>
  Math.abs(u.x * w.y - u.y * w.x) < eps;
