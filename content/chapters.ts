/**
 * Bilingual chapter metadata.
 *
 * Each text field is a `{ zh, en }` pair. Pages pick the matching one
 * via `meta.title[lang]`. Adding a new chapter is purely additive: add
 * an entry here and a corresponding TSX module under content/chapters/.
 */

import type { Lang } from "@/lib/i18n";

export type Bilingual<T> = { zh: T; en: T };

export type ChapterMeta = {
  slug: string;
  number: string;            // displayed as "01", "02", ...
  title: Bilingual<string>;
  subtitle: Bilingual<string>;
  prereqs: string[];
  goals: Bilingual<string[]>;
  phase: 1 | 2 | 3;
  /** Has any content yet (at least one language) */
  available: boolean;
  /** Which languages have a real translation. Defaults to both. */
  availableLangs?: Lang[];
};

/** Returns whether a chapter has a real translation in the given language. */
export function isChapterTranslated(
  meta: ChapterMeta,
  lang: Lang,
): boolean {
  if (!meta.available) return false;
  const langs = meta.availableLangs ?? ["zh", "en"];
  return langs.includes(lang);
}

export const chapters: ChapterMeta[] = [
  // ==================== PHASE 1 ==================== //
  {
    slug: "vectors-and-spaces",
    number: "01",
    title: {
      zh: "向量、線性組合與 span",
      en: "Vectors, Linear Combinations, and Span",
    },
    subtitle: {
      zh: "建立四個悄悄支撐整個學科的概念:向量、線性組合、span、線性獨立。",
      en: "Build the four ideas that quietly underpin everything else: vector, linear combination, span, and linear independence.",
    },
    prereqs: [],
    goals: {
      zh: [
        "把向量看成「方向 + 大小」,而不只是一串數字",
        "把線性組合讀成「抵達某個點的配方」",
        "判斷一組向量 span 出一條線、一個平面,還是整個 ℝⁿ",
        "分辨一組向量是否線性獨立",
        "精準地說出 basis 是什麼,以及為什麼它是「最小生成集」",
      ],
      en: [
        "Read a vector as a direction-with-magnitude, not just a column of numbers",
        "Recognize a linear combination as a recipe for reaching a point",
        "Decide whether a set of vectors spans a line, a plane, or all of ℝⁿ",
        "Spot whether a set of vectors is linearly independent",
        "State precisely what a basis is and why it's the smallest spanning set",
      ],
    },
    phase: 1,
    available: true,
    availableLangs: ["zh", "en"],
  },
  {
    slug: "linear-transformations",
    number: "02",
    title: {
      zh: "線性變換:矩陣真正在做的事",
      en: "Linear Transformations: What Matrices Really Do",
    },
    subtitle: {
      zh: "別再把矩陣當成一格格的數字,把它看成一個「對空間動手腳」的動作。",
      en: "Stop thinking of a matrix as a grid of numbers and start thinking of it as an action on space.",
    },
    prereqs: ["vectors-and-spaces"],
    goals: {
      zh: [
        "從第一原則檢查一個函數是不是線性映射",
        "把矩陣的每一行讀成「某個 basis 向量被送到哪裡」",
        "把兩個線性映射的組合認出來就是矩陣乘法",
        "用 kernel / image 連結到「方程式有沒有解」",
        "理解為什麼一個線性映射只要知道它在 basis 上做什麼就完全決定了",
      ],
      en: [
        "Define a linear map and check linearity from first principles",
        "Read the columns of a matrix as where the basis vectors land",
        "Compose two linear maps and recognize this is matrix multiplication",
        "Connect kernel/image to ideas of solvability",
        "See why every linear map (in finite dimensions) is fully determined by its action on a basis",
      ],
    },
    phase: 1,
    available: true,
    availableLangs: ["zh", "en"],
  },
  {
    slug: "determinants",
    number: "03",
    title: {
      zh: "行列式:面積、體積與可逆性",
      en: "Determinants: Area, Volume, and Invertibility",
    },
    subtitle: {
      zh: "行列式不是個神奇公式,它是線性映射對體積的有號縮放因子。",
      en: "The determinant isn't a magical formula — it's the signed scaling factor of a linear map.",
    },
    prereqs: ["linear-transformations"],
    goals: {
      zh: [
        "說出 det A 的幾何意義:有號的面積/體積縮放",
        "用 det A = 0 當可逆性的判定,並解釋為什麼",
        "用 cofactor 展開或列運算計算行列式",
        "從 det 的符號預測 orientation 是否被翻轉",
        "從幾何定義推導 det(AB) = det(A)·det(B)",
      ],
      en: [
        "State the geometric meaning of det A as a signed area / volume",
        "Use det A = 0 as the test for invertibility and explain why",
        "Compute determinants by cofactor expansion and by row reduction",
        "Predict orientation flips from the sign of the determinant",
        "Prove det(AB) = det(A)·det(B) from the geometric definition",
      ],
    },
    phase: 1,
    available: true,
    availableLangs: ["zh", "en"],
  },
  {
    slug: "eigenvalues",
    number: "04",
    title: {
      zh: "特徵值與特徵向量",
      en: "Eigenvalues and Eigenvectors",
    },
    subtitle: {
      zh: "找出線性映射「不會轉向」的方向,並了解為什麼線性代數中的許多問題沿著這些方向就坍縮成一維的故事。",
      en: "Find the directions that a linear map doesn't tilt — and discover why so much of linear algebra collapses into a one-dimensional story along those directions.",
    },
    prereqs: ["linear-transformations", "determinants"],
    goals: {
      zh: [
        "定義特徵值與特徵向量,並能在小矩陣上直接讀出來",
        "解特徵多項式並解釋重根與複數根的意義",
        "把對角化理解為「換到一組由特徵向量組成的 basis」",
        "分辨代數重數與幾何重數,並知道何時對角化會失敗",
        "勾勒對稱矩陣的譜定理及它為什麼這麼乾淨",
      ],
      en: [
        "Define eigenvalues and eigenvectors and read them off small matrices",
        "Solve the characteristic polynomial and interpret repeated / complex roots",
        "Understand diagonalization as 'change of basis to a basis of eigenvectors'",
        "Distinguish algebraic vs geometric multiplicity and know when diagonalization fails",
        "Sketch the spectral theorem for symmetric matrices and why it's so clean",
      ],
    },
    phase: 1,
    available: true,
    availableLangs: ["zh", "en"],
  },

  // ==================== PHASE 2 ==================== //
  {
    slug: "linear-systems",
    number: "05",
    title: {
      zh: "線性方程組與高斯消去法",
      en: "Linear Systems & Gaussian Elimination",
    },
    subtitle: {
      zh: "解 Ax = b 其實是把 b 投影到 A 的 column space — 從幾何看,就是找一組超平面的共同點。",
      en: "Solving Ax = b is really projecting b onto the column space of A.",
    },
    prereqs: ["vectors-and-spaces", "linear-transformations"],
    goals: {
      zh: [
        "讀出三種列運算為什麼保留解集",
        "在 REF 與 RREF 之間切換,並知道 RREF 為什麼是唯一的",
        "從 rank(A) 與 rank([A|b]) 直接判定無解 / 唯一解 / 無窮多解",
        "區分 pivot variables 與 free variables,並寫出參數化解",
        "從幾何上看出 ℝ³ 中三平面相交的所有可能",
      ],
      en: [],
    },
    phase: 2,
    available: true,
    availableLangs: ["zh"],
  },
  {
    slug: "vector-spaces-abstract",
    number: "06",
    title: {
      zh: "抽象向量空間與基底變換",
      en: "Abstract Vector Spaces and Change of Basis",
    },
    subtitle: {
      zh: "同一個向量,不同地址:座標如何依賴於 basis。",
      en: "Same vector, different addresses: how coordinates depend on the basis.",
    },
    prereqs: ["vectors-and-spaces"],
    goals: { zh: [], en: [] },
    phase: 2,
    available: false,
  },
  {
    slug: "inner-products",
    number: "07",
    title: {
      zh: "內積、正交與投影",
      en: "Inner Products, Orthogonality, and Projection",
    },
    subtitle: {
      zh: "為向量空間加上角度與長度。",
      en: "Adding angles and lengths to vector spaces.",
    },
    prereqs: ["vector-spaces-abstract"],
    goals: { zh: [], en: [] },
    phase: 2,
    available: false,
  },
  {
    slug: "transformations-deep",
    number: "08",
    title: {
      zh: "線性算子:Kernel、Image、不變子空間",
      en: "Linear Operators: Kernel, Image, Invariant Subspaces",
    },
    subtitle: {
      zh: "用算子的視角看線性映射。",
      en: "The operator viewpoint on linear maps.",
    },
    prereqs: ["linear-transformations"],
    goals: { zh: [], en: [] },
    phase: 2,
    available: false,
  },

  // ==================== PHASE 3 (placeholders) ==================== //
  {
    slug: "matrix-factorizations",
    number: "09",
    title: { zh: "LU、QR、SVD、Pseudoinverse", en: "LU, QR, SVD, Pseudoinverse" },
    subtitle: {
      zh: "把矩陣拆成「能看見幾何意義」的零件。",
      en: "Factoring matrices into pieces that have geometric meaning.",
    },
    prereqs: ["inner-products", "eigenvalues"],
    goals: { zh: [], en: [] },
    phase: 3,
    available: false,
  },
  {
    slug: "least-squares",
    number: "10",
    title: { zh: "最小平方法與投影", en: "Least Squares and Projection" },
    subtitle: {
      zh: "用正確的方式解「沒有解」的方程組。",
      en: "Solving the unsolvable, the right way.",
    },
    prereqs: ["inner-products"],
    goals: { zh: [], en: [] },
    phase: 3,
    available: false,
  },
  {
    slug: "quadratic-forms-pd",
    number: "11",
    title: {
      zh: "二次型與正定矩陣",
      en: "Quadratic Forms and Positive Definite Matrices",
    },
    subtitle: {
      zh: "從線性代數通往最佳化的橋。",
      en: "The bridge from linear algebra to optimization.",
    },
    prereqs: ["eigenvalues"],
    goals: { zh: [], en: [] },
    phase: 3,
    available: false,
  },
  {
    slug: "spectral-jordan",
    number: "12",
    title: { zh: "譜定理與 Jordan 形式", en: "Spectral Theorem and Jordan Form" },
    subtitle: {
      zh: "什麼樣的矩陣可以化成簡單的東西?",
      en: "When can a matrix be turned into something simple?",
    },
    prereqs: ["eigenvalues"],
    goals: { zh: [], en: [] },
    phase: 3,
    available: false,
  },
  {
    slug: "numerical-applications",
    number: "13",
    title: {
      zh: "數值線性代數、PCA、條件數",
      en: "Numerical LA, PCA, and the Condition Number",
    },
    subtitle: {
      zh: "線性代數遇上現實世界。",
      en: "Where linear algebra meets the real world.",
    },
    prereqs: ["matrix-factorizations"],
    goals: { zh: [], en: [] },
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
