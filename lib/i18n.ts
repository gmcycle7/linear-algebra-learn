/**
 * Single source of truth for UI strings in both languages.
 *
 * Pages and components import { strings } and pick by current `lang`.
 * The `lang` is determined by the URL segment (`/zh/...` or `/en/...`),
 * so this is a pure lookup table — no React context needed.
 */

export type Lang = "zh" | "en";

export const LANGS: Lang[] = ["zh", "en"];
export const DEFAULT_LANG: Lang = "zh";

export function isLang(value: string): value is Lang {
  return value === "zh" || value === "en";
}

/** Convenience: localize a `{ zh, en }` pair. */
export function L<T>(value: { zh: T; en: T }, lang: Lang): T {
  return value[lang];
}

export const strings = {
  zh: {
    htmlLang: "zh-Hant",
    nav: {
      chapters: "章節",
      about: "關於",
      switchTo: "EN",
      switchAria: "切換到英文",
      themeLight: "切換到淺色模式",
      themeDark: "切換到深色模式",
    },
    home: {
      kicker: "個人互動式教材",
      titleA: "從直覺到研究所程度",
      titleB: "把線性代數真正學會",
      lead:
        "每個概念都用三種視角同時呈現——公式、推導、幾何意義——讓主題的結構變得清晰可見。拖動向量、調整矩陣、看著特徵向量浮現,別再死背結論。",
      ctaStart: "從第 1 章開始 →",
      ctaSeeAll: "查看所有章節",
      featureA: {
        title: "三種視角同時並陳",
        body: "每個概念都同時呈現直覺圖像、嚴謹定義,以及把兩者連起來的代數。任何一個都不會單獨出現。",
      },
      featureB: {
        title: "真正能動的互動",
        body: "拖動向量、滑動矩陣元素、看格線變形、看特徵向量亮起來。不是動畫——是即時計算的數學。",
      },
      featureC: {
        title: "從基礎到研究所",
        body: "涵蓋向量、線性變換、行列式、特徵值;後續章節延伸到 SVD、譜定理、Jordan 形式與應用。",
      },
      availableTitle: "可閱讀的章節",
      seeMap: "查看完整課程地圖 →",
      badge: "可閱讀",
      howTitle: "這個網站是怎麼建的",
      howBody:
        "網站分三個階段成長。Phase 1(上面這四章)涵蓋幾何基礎:向量、span、線性變換、行列式、特徵值。Phase 2 加入內積、投影、基底變換、算子理論。Phase 3 進到研究所教材——SVD、Jordan 形式、譜定理、數值線性代數、PCA。",
    },
    courseMap: {
      title: "課程地圖",
      lead:
        "每章都列出先修知識與學習目標。可以照順序讀,也可以直接跳到你需要的地方。灰色的章節是已規劃但尚未撰寫的。",
      phases: {
        1: {
          title: "Phase 1 — 基礎",
          desc: "線性代數的幾何核心:向量、線性變換、行列式、特徵值。掌握這些之後,後面的內容會變成結構性的延伸,不再是神秘的公式。",
        },
        2: {
          title: "Phase 2 — 向量空間與算子",
          desc: "抽象向量空間、內積、正交、投影,以及用算子的觀點看線性映射。",
        },
        3: {
          title: "Phase 3 — 研究所程度延伸",
          desc: "矩陣分解(LU、QR、SVD)、最小平方法、二次型、Jordan 標準形、譜定理,以及在機器學習與數值分析的應用。",
        },
      } as const,
      requires: "需要先讀:",
      goalsTitle: "學習目標",
      available: "可閱讀",
      planned: "計畫中",
      translatingNotice: "翻譯中",
      chapterLabel: "第 {n} 章",
    },
    translationPending: {
      heading: "這一章還沒翻譯成英文",
      body: "這個章節目前只有中文版。英文翻譯之後會補上。",
      cta: "前往中文版",
    },
    chapter: {
      kicker: "第 {n} 章",
      prereqsTitle: "先修知識:",
      prereqsNone: "無——這章可以直接從這裡開始。",
      onThisPage: "本章目錄",
      previous: "上一章",
      next: "下一章",
      takeawaysTitle: "你現在應該真的懂了什麼",
    },
    quiz: {
      title: "測驗你的理解",
      questionPrefix: "Q",
      check: "檢查答案",
      retry: "再試一次",
      correct: "正確。",
      incorrect: "不太對。",
      mustAnswer: "答完所有題目才能檢查。",
    },
    boxes: {
      why: "為什麼重要",
      intuition: "直覺",
      definition: "定義",
      theorem: "定理",
      example: "例題",
      proof: "證明",
      mistake: "常見錯誤",
      recap: "回顧",
    },
    about: {
      title: "關於這個網站",
      paragraphs: [
        "這是一個個人用的線性代數互動式教材,目標是從幾何直覺一路學到研究所程度。它不是宣傳頁也不是參考卡——每一章都是設計來「真正把你教會」。",
        "每個主題都同時用三種視角呈現:幾何圖像、嚴謹定義、以及把兩者連起來的代數。重點從來不是孤立的公式,而是公式如何反映底下的結構。",
        "每章都遵循同樣的骨架:",
      ],
      scaffold: [
        "為什麼重要(動機)",
        "直覺優先(先看圖像,再看符號)",
        "嚴謹定義",
        "例題",
        "互動視覺化",
        "定理與證明",
        "常見錯誤",
        "回顧與「你現在應該真的懂了什麼」",
        "練習題與自我檢查 quiz",
      ],
      howTitle: "怎麼用",
      howBody: [
        "想要循序漸進就照順序讀;卡在某個地方就直接跳過去。每章開頭都列出先修知識,你可以快速回頭補。",
        "別跳過互動。它們看起來像裝飾,但其實是整個重點——是讓幾何意義真的留在腦袋裡的方法。拖向量、滑矩陣、看著特徵向量隨著 A 出現又消失。當公式記不住時,圖形會留下來。",
      ],
      stackTitle: "技術棧",
      stackBody:
        "Next.js 14 (App Router)、React 18、TypeScript、Tailwind CSS、KaTeX 數學渲染。互動元件是手寫的 SVG,由 React state 驅動——每個視覺都由 lib/linalg.ts 即時計算。",
    },
    notFound: {
      title: "找不到這個章節",
      body: "這個頁面還不存在。有些後續章節已規劃但尚未撰寫。",
      back: "回到課程地圖",
    },
    footer: {
      lineA: "個人互動式線性代數教材。Next.js + TypeScript + Tailwind + KaTeX 製作。",
      lineB: "三種視角永遠並陳——公式、推導、幾何。",
    },
  },
  en: {
    htmlLang: "en",
    nav: {
      chapters: "Chapters",
      about: "About",
      switchTo: "中",
      switchAria: "Switch to Chinese",
      themeLight: "Switch to light mode",
      themeDark: "Switch to dark mode",
    },
    home: {
      kicker: "A personal interactive textbook",
      titleA: "Learn linear algebra",
      titleB: "from intuition to graduate level.",
      lead:
        "Every concept is taught three ways at once — formula, derivation, and geometric picture — so the structure of the subject becomes unmistakable. Drag vectors, tune matrix entries, watch eigenvectors appear, and stop memorising results.",
      ctaStart: "Start chapter 1 →",
      ctaSeeAll: "See all chapters",
      featureA: {
        title: "Three views, always together",
        body: "For every concept: an intuitive picture, a rigorous definition, and the algebra that ties them together. Never one without the others.",
      },
      featureB: {
        title: "Real interactive demos",
        body: "Drag vectors, slide matrix entries, see grids deform, watch eigenvectors light up. Not animations — actual math computed live.",
      },
      featureC: {
        title: "From foundations to grad-level",
        body: "Covers vectors, transformations, determinants, eigenvalues, and (in later phases) SVD, spectral theory, Jordan form, and applications.",
      },
      availableTitle: "Available chapters",
      seeMap: "View full course map →",
      badge: "Available",
      howTitle: "How this site is built",
      howBody:
        "The site grows in three phases. Phase 1 (the four chapters above) covers the geometric foundations: vectors, span, linear transformations, determinants, and eigenvalues. Phase 2 adds inner products, projection, change of basis, and operator theory. Phase 3 reaches graduate material — SVD, Jordan form, spectral theorem, numerical linear algebra, PCA.",
    },
    courseMap: {
      title: "Course map",
      lead:
        "Every chapter lists its prerequisites and its learning goals — so you can read in order, or jump to whatever's next on your map. Greyed-out chapters are planned but not yet built.",
      phases: {
        1: {
          title: "Phase 1 — Foundations",
          desc: "The geometric core of linear algebra: vectors, transformations, determinants, eigenvalues. Master these and the rest of the subject becomes structural rather than mysterious.",
        },
        2: {
          title: "Phase 2 — Vector Spaces & Operators",
          desc: "Abstract vector spaces, inner products, orthogonality, projections, and the operator viewpoint on linear maps.",
        },
        3: {
          title: "Phase 3 — Graduate-level extensions",
          desc: "Matrix factorizations (LU, QR, SVD), least squares, quadratic forms, Jordan canonical form, the spectral theorem, and applications to ML and numerical analysis.",
        },
      } as const,
      requires: "Requires:",
      goalsTitle: "Learning goals",
      available: "Available",
      planned: "Planned",
      translatingNotice: "Translating",
      chapterLabel: "Chapter {n}",
    },
    translationPending: {
      heading: "This chapter isn't translated to English yet",
      body: "This chapter is only available in Chinese for now. The English translation will follow.",
      cta: "Read in Chinese",
    },
    chapter: {
      kicker: "Chapter {n}",
      prereqsTitle: "Prerequisites:",
      prereqsNone: "none — you can start here cold.",
      onThisPage: "On this page",
      previous: "Previous",
      next: "Next",
      takeawaysTitle: "You should now actually understand…",
    },
    quiz: {
      title: "Check your understanding",
      questionPrefix: "Q",
      check: "Check answers",
      retry: "Try again",
      correct: "Correct.",
      incorrect: "Not quite.",
      mustAnswer: "Answer every question to check.",
    },
    boxes: {
      why: "Why this matters",
      intuition: "Intuition",
      definition: "Definition",
      theorem: "Theorem",
      example: "Example",
      proof: "Proof",
      mistake: "Common mistake",
      recap: "Recap",
    },
    about: {
      title: "About this site",
      paragraphs: [
        "This is a personal interactive textbook for learning linear algebra from geometric intuition all the way to graduate-level structure. It's not a marketing page or a reference card — every chapter is designed to actually teach.",
        "Each topic is presented in three views simultaneously: a geometric picture, a formal definition, and the algebra that bridges the two. The point is never the formula in isolation — it's how the formula reflects the structure underneath.",
        "A chapter follows the same scaffold every time:",
      ],
      scaffold: [
        "Why this matters (the motivation)",
        "Intuition first (the picture before the symbols)",
        "Formal definition",
        "Worked examples",
        "Interactive visual",
        "Theorems and proofs",
        "Common mistakes",
        "Recap and \"you should now actually understand…\"",
        "Practice problems and a self-check quiz",
      ],
      howTitle: "How to use it",
      howBody: [
        "Read in order if you want a curriculum, or jump straight to whatever you're stuck on if you don't. Each chapter lists its prerequisites at the top so you can backtrack quickly when something assumes knowledge you haven't covered yet.",
        "Don't skip the interactive demos. They look like ornaments but they are the entire point — they're how the geometric meaning becomes permanent. Drag the vectors. Slide the matrix entries. Watch the eigenvectors appear and disappear as you tune A. The shapes stick when the formulas don't.",
      ],
      stackTitle: "Tech stack",
      stackBody:
        "Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, KaTeX for math rendering. The interactive components are hand-rolled SVG driven by React state — every visual is computed live by the linear algebra functions in lib/linalg.ts.",
    },
    notFound: {
      title: "Chapter not found",
      body: "That page doesn't exist (yet). Some later chapters are planned but haven't been written.",
      back: "Back to the course map",
    },
    footer: {
      lineA:
        "A personal interactive linear algebra textbook. Built with Next.js, TypeScript, Tailwind, and KaTeX.",
      lineB: "Three views always together — formula, derivation, geometry.",
    },
  },
} as const;

export type StringTable = typeof strings.zh;

/** Replace `{n}` placeholders in a template string. */
export function format(tmpl: string, vars: Record<string, string | number>): string {
  return tmpl.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}
