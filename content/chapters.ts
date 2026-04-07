/**
 * Single source of truth for chapter metadata.
 *
 * The page renderer at app/chapters/[slug] uses this list to build the
 * sidebar, prev/next links, and the course-overview page. Adding a new
 * chapter is a two-step process:
 *
 *   1. add an entry here
 *   2. add a corresponding TSX module under content/chapters/<slug>.tsx
 *      whose default export is a React component
 *
 * The "phase" field is informational only — it lets the overview page
 * grey out chapters that aren't built yet.
 */

export type ChapterMeta = {
  slug: string;
  number: string;            // displayed as "01", "02", ...
  title: string;
  subtitle: string;
  prereqs: string[];         // slugs of prerequisite chapters
  goals: string[];           // "you should be able to..."
  phase: 1 | 2 | 3;
  available: boolean;        // true if there's a content module yet
};

export const chapters: ChapterMeta[] = [
  // ==================== PHASE 1 ==================== //
  {
    slug: "vectors-and-spaces",
    number: "01",
    title: "Vectors, Linear Combinations, and Span",
    subtitle:
      "Build the four ideas that quietly underpin everything else: vector, linear combination, span, and linear independence.",
    prereqs: [],
    goals: [
      "Read a vector as a direction-with-magnitude, not just a column of numbers",
      "Recognize a linear combination as a recipe for reaching a point",
      "Decide whether a set of vectors spans a line, a plane, or all of ℝⁿ",
      "Spot whether a set of vectors is linearly independent",
      "State precisely what a basis is and why it's the smallest spanning set",
    ],
    phase: 1,
    available: true,
  },
  {
    slug: "linear-transformations",
    number: "02",
    title: "Linear Transformations: What Matrices Really Do",
    subtitle:
      "Stop thinking of a matrix as a grid of numbers and start thinking of it as an action on space.",
    prereqs: ["vectors-and-spaces"],
    goals: [
      "Define a linear map and check linearity from first principles",
      "Read the columns of a matrix as where the basis vectors land",
      "Compose two linear maps and recognize this is matrix multiplication",
      "Connect kernel/image to ideas of solvability",
      "See why every linear map (in finite dimensions) is fully determined by its action on a basis",
    ],
    phase: 1,
    available: true,
  },
  {
    slug: "determinants",
    number: "03",
    title: "Determinants: Area, Volume, and Invertibility",
    subtitle:
      "The determinant isn't a magical formula — it's the signed scaling factor of a linear map.",
    prereqs: ["linear-transformations"],
    goals: [
      "State the geometric meaning of det A as a signed area / volume",
      "Use det A = 0 as the test for invertibility and explain why",
      "Compute determinants by cofactor expansion and by row reduction",
      "Predict orientation flips from the sign of the determinant",
      "Prove det(AB) = det(A)·det(B) from the geometric definition",
    ],
    phase: 1,
    available: true,
  },
  {
    slug: "eigenvalues",
    number: "04",
    title: "Eigenvalues and Eigenvectors",
    subtitle:
      "Find the directions that a linear map doesn't tilt — and discover why so much of linear algebra collapses into a one-dimensional story along those directions.",
    prereqs: ["linear-transformations", "determinants"],
    goals: [
      "Define eigenvalues and eigenvectors and read them off small matrices",
      "Solve the characteristic polynomial and interpret repeated / complex roots",
      "Understand diagonalization as 'change of basis to a basis of eigenvectors'",
      "Distinguish algebraic vs geometric multiplicity and know when diagonalization fails",
      "Sketch the spectral theorem for symmetric matrices and why it's so clean",
    ],
    phase: 1,
    available: true,
  },

  // ==================== PHASE 2 (placeholders) ==================== //
  {
    slug: "linear-systems",
    number: "05",
    title: "Linear Systems & Gaussian Elimination",
    subtitle:
      "Solving Ax = b is really projecting b onto the column space of A.",
    prereqs: ["vectors-and-spaces"],
    goals: [],
    phase: 2,
    available: false,
  },
  {
    slug: "vector-spaces-abstract",
    number: "06",
    title: "Abstract Vector Spaces and Change of Basis",
    subtitle:
      "Same vector, different addresses: how coordinates depend on the basis.",
    prereqs: ["vectors-and-spaces"],
    goals: [],
    phase: 2,
    available: false,
  },
  {
    slug: "inner-products",
    number: "07",
    title: "Inner Products, Orthogonality, and Projection",
    subtitle: "Adding angles and lengths to vector spaces.",
    prereqs: ["vector-spaces-abstract"],
    goals: [],
    phase: 2,
    available: false,
  },
  {
    slug: "transformations-deep",
    number: "08",
    title: "Linear Operators: Kernel, Image, Invariant Subspaces",
    subtitle: "The operator viewpoint on linear maps.",
    prereqs: ["linear-transformations"],
    goals: [],
    phase: 2,
    available: false,
  },

  // ==================== PHASE 3 (placeholders) ==================== //
  {
    slug: "matrix-factorizations",
    number: "09",
    title: "LU, QR, SVD, Pseudoinverse",
    subtitle: "Factoring matrices into pieces that have geometric meaning.",
    prereqs: ["inner-products", "eigenvalues"],
    goals: [],
    phase: 3,
    available: false,
  },
  {
    slug: "least-squares",
    number: "10",
    title: "Least Squares and Projection",
    subtitle: "Solving the unsolvable, the right way.",
    prereqs: ["inner-products"],
    goals: [],
    phase: 3,
    available: false,
  },
  {
    slug: "quadratic-forms-pd",
    number: "11",
    title: "Quadratic Forms and Positive Definite Matrices",
    subtitle: "The bridge from linear algebra to optimization.",
    prereqs: ["eigenvalues"],
    goals: [],
    phase: 3,
    available: false,
  },
  {
    slug: "spectral-jordan",
    number: "12",
    title: "Spectral Theorem and Jordan Form",
    subtitle: "When can a matrix be turned into something simple?",
    prereqs: ["eigenvalues"],
    goals: [],
    phase: 3,
    available: false,
  },
  {
    slug: "numerical-applications",
    number: "13",
    title: "Numerical LA, PCA, and the Condition Number",
    subtitle: "Where linear algebra meets the real world.",
    prereqs: ["matrix-factorizations"],
    goals: [],
    phase: 3,
    available: false,
  },
];

export function getChapter(slug: string): ChapterMeta | undefined {
  return chapters.find((c) => c.slug === slug);
}

export function getNeighbors(slug: string): {
  prev?: ChapterMeta;
  next?: ChapterMeta;
} {
  const available = chapters.filter((c) => c.available);
  const idx = available.findIndex((c) => c.slug === slug);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? available[idx - 1] : undefined,
    next: idx < available.length - 1 ? available[idx + 1] : undefined,
  };
}
