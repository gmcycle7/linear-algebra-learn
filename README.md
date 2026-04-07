# Linear Algebra · Learn

A personal interactive textbook for learning linear algebra from geometric
intuition through graduate-level structure. Built with Next.js, TypeScript,
Tailwind, and KaTeX.

This isn't a marketing site or a reference card. Every chapter is written to
*actually teach*: every concept appears in three views simultaneously — a
geometric picture, a formal definition, and the algebra that bridges them.
Every visual is a real interactive demo whose math is computed live, not an
animation or a mock-up.

---

## Phase 1 (built)

- **Chapter 01 — Vectors, Linear Combinations, and Span**
- **Chapter 02 — Linear Transformations: What Matrices Really Do**
- **Chapter 03 — Determinants: Area, Volume, and Invertibility**
- **Chapter 04 — Eigenvalues and Eigenvectors**

Each chapter follows the same 12-section scaffold:

1. Why this matters
2. Intuition first
3. Formal definition
4. Worked examples
5. Interactive visual
6. Theorems
7. Proof sketches
8. Common mistakes
9. Quick recap
10. Practice
11. Quiz with live answer-checking
12. *"You should now actually understand…"* takeaways

### Interactive components

All six are real — drag-with-mouse, math computed live in the browser:

| Component                  | What you tune                 | What you see                                       |
|----------------------------|-------------------------------|----------------------------------------------------|
| **VectorPlayground**       | Two vector tips + scalars a,b | The linear combination *a*v₁ + *b*v₂ + parallelogram |
| **SpanVisualizer**         | Two vector tips               | Span as line / plane + live determinant            |
| **LinearTransform2D**      | Matrix entries                | The whole grid bending under A; transformed basis  |
| **DeterminantVisualizer**  | Matrix entries                | Unit square → parallelogram with signed area = det |
| **EigenExplorer**          | Matrix entries + test vector  | Eigenvector lines highlighted; A·v drawn live      |
| **BasisChange**            | Two basis vectors + a point   | Same point's coordinates in two different bases    |

---

## Getting started

```bash
# Node 18.17+ recommended (developed against Node 20+)
npm install
npm run dev
```

Open `http://localhost:3000`.

Available scripts:

```bash
npm run dev          # local dev server with HMR
npm run build        # production build (static export → ./out)
npm run type-check   # tsc --noEmit
```

The build is configured for **static export** (`output: 'export'` in
`next.config.mjs`), so `npm run build` produces a fully static `out/`
directory that can be served from any static host — Netlify, Vercel, S3,
or GitHub Pages.

## Deploying to GitHub Pages

A ready-to-go workflow lives at `.github/workflows/deploy.yml`. It
auto-deploys to GitHub Pages on every push to `main`.

One-time setup:

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages → Build and deployment** and set
   the **Source** to **GitHub Actions**.
3. Push to `main`. The workflow builds the static site, sets the basePath
   to `/<repo-name>` automatically, and publishes it to
   `https://<your-username>.github.io/<repo-name>/`.

The workflow reads `NEXT_PUBLIC_BASE_PATH` from
`${{ github.event.repository.name }}` so the same code works locally
(no prefix) and on GitHub Pages (with the repo-name prefix). If you ever
rename the repo, no code change is needed.

To build the static export locally with the same path layout:

```bash
NEXT_PUBLIC_BASE_PATH=/<repo-name> npm run build
# then serve ./out with any static file server
```

> If you're on Git Bash on Windows and the leading `/` gets mangled into a
> Windows path, prefix the command with `MSYS_NO_PATHCONV=1`.

---

## Project layout

```
linear_algebra_learn/
├── app/                       # Next.js App-Router pages
│   ├── layout.tsx             # root layout (theme, header, footer, KaTeX CSS)
│   ├── page.tsx               # home
│   ├── chapters/
│   │   ├── page.tsx           # course map
│   │   └── [slug]/page.tsx    # individual chapter (dynamic route)
│   └── about/page.tsx
│
├── components/
│   ├── layout/                # ThemeProvider, Header, Footer
│   ├── ui/                    # Button, Card, Slider, ThemeToggle
│   ├── math/                  # KaTeX wrappers <M>, <MB>
│   ├── chapter/               # Boxes, ChapterShell, KeyTakeaways, PrereqBar
│   ├── interactive/           # The 6 interactives + plot.tsx (SVG mechanics)
│   └── quiz/                  # Quiz component with answer checking
│
├── content/
│   ├── chapters.ts            # chapter metadata (single source of truth)
│   ├── registry.ts            # slug → chapter module map
│   └── chapters/              # one TSX file per chapter
│       ├── vectors-and-spaces.tsx
│       ├── linear-transformations.tsx
│       ├── determinants.tsx
│       └── eigenvalues.tsx
│
├── lib/
│   ├── linalg.ts              # pure-function 2D linear algebra (no React)
│   └── utils.ts               # cn(), fmt()
│
├── tailwind.config.ts         # CSS-variable driven theme
├── tsconfig.json
└── README.md
```

### Where the math actually lives

`lib/linalg.ts` is the heart of the visuals. It defines `Vec2` / `Mat2`, the
basic operations, the determinant, the inverse, and a 2×2 eigen-decomposition
that handles real and complex eigenvalues. Every interactive component imports
from this file — when you drag a vector or move a slider, that file is what
runs.

### Theming

The theme uses CSS variables (`--bg`, `--fg`, `--accent`, etc.) flipped by a
`.dark` class on `<html>`. Tailwind `colors.*` reference those variables, so
every component just uses `bg-bg-elev`, `text-fg-muted`, etc. and gets the
right look in either mode.

The flash-of-wrong-theme is prevented by an inline script in
`app/layout.tsx` that runs before React hydrates and sets the `dark` class
based on `localStorage` (or `prefers-color-scheme` as fallback).

---

## Adding a new chapter

The architecture is intentionally additive — adding chapter N takes three
edits and zero refactors:

1. **Write the content.** Create `content/chapters/<slug>.tsx`. Default-export
   a React component, named-export a `toc` array of `{ id, label }`. Use the
   chapter primitives in `components/chapter/boxes.tsx`, the `<M>` / `<MB>`
   math wrappers, the interactives in `components/interactive/*`, and the
   `<Quiz>` component for the self-check.

2. **Register it.** Add an entry to `chapterRegistry` in
   `content/registry.ts`.

3. **Add metadata.** Add a `ChapterMeta` entry to `chapters` in
   `content/chapters.ts` with `available: true`. Set its prereqs (slugs of
   chapters it depends on) and its `goals`.

The dynamic route at `app/chapters/[slug]/page.tsx` will pick it up
automatically — including prev/next navigation and the prereq bar.

## Adding a new interactive component

Put it in `components/interactive/<Name>.tsx`. Mark the file `"use client"`,
import the helpers from `./plot.tsx` (which gives you `<PlotFrame>`,
`<Grid>`, `<Axes>`, `<DragHandle>`, `<VectorArrow>`, and the `toSvg`/`toMath`
coordinate converters), and import the math from `@/lib/linalg`.

The pattern for an interactive:

```tsx
"use client";
import { useState } from "react";
import { Vec2 } from "@/lib/linalg";
import { PlotFrame, Grid, Axes, DragHandle, VectorArrow, ArrowDefs } from "./plot";

export function MyDemo() {
  const [v, setV] = useState<Vec2>({ x: 1, y: 1 });
  // ...do math from lib/linalg here...
  return (
    <PlotFrame>
      <Grid /><Axes />
      <ArrowDefs id="my-arrow" className="fill-accent" />
      <VectorArrow to={v} colorClass="text-accent" markerId="my-arrow" label="v" />
      <DragHandle position={v} onChange={setV} colorClass="text-accent" />
    </PlotFrame>
  );
}
```

Then import it from a chapter. That's it — you don't have to wire it up
anywhere else.

---

## Roadmap

### Phase 2 (next)

- `linear-systems` — Gaussian elimination via the column-space picture
- `vector-spaces-abstract` — abstract vector spaces, change of basis
- `inner-products` — dot product, projection, Gram-Schmidt, QR
- `transformations-deep` — kernel/image, similarity, invariant subspaces
- A search bar
- Persistent learning-progress tracking (localStorage)
- Dedicated comparison pages (span vs basis, rank vs dimension, etc.)
- A 3D interactive (`react-three-fiber`) for visualizing 3D linear maps,
  SVD geometry, and quadratic forms

### Phase 3 (graduate-level)

- LU / QR / SVD / pseudoinverse — with geometric explanations of each
- Least squares as a projection onto the column space
- Quadratic forms and positive definiteness; Hessian intuition
- Spectral theorem with full proof
- Jordan canonical form: when (and *why*) diagonalization fails
- Numerical linear algebra: condition number, stability, PCA from SVD
- Application case studies (signal processing, ML, control)
