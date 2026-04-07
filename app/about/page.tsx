export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight text-fg">
        About this site
      </h1>

      <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed text-fg">
        <p>
          This is a personal interactive textbook for learning linear algebra
          from geometric intuition all the way to graduate-level structure.
          It's not a marketing page or a reference card — every chapter is
          designed to <em>actually teach</em>.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-fg">The teaching philosophy</h2>
        <p>
          Each topic is presented in three views simultaneously: a{" "}
          <strong>geometric picture</strong>, a <strong>formal definition</strong>,
          and the <strong>algebra that bridges the two</strong>. The point is
          never the formula in isolation — it's how the formula reflects the
          structure underneath.
        </p>
        <p>
          A chapter follows the same scaffold every time:
        </p>
        <ol className="ml-6 list-decimal space-y-1">
          <li>Why this matters (the motivation)</li>
          <li>Intuition first (the picture before the symbols)</li>
          <li>Formal definition</li>
          <li>Worked examples</li>
          <li>Interactive visual</li>
          <li>Theorems and proofs</li>
          <li>Common mistakes</li>
          <li>Recap and "you should now actually understand…"</li>
          <li>Practice problems and a self-check quiz</li>
        </ol>

        <h2 className="mt-10 text-2xl font-bold text-fg">How to use it</h2>
        <p>
          Read in order if you want a curriculum, or jump straight to whatever
          you're stuck on if you don't. Each chapter lists its prerequisites
          at the top so you can backtrack quickly when something assumes
          knowledge you haven't covered yet.
        </p>
        <p>
          Don't skip the interactive demos. They look like ornaments but they
          are the entire point — they're how the geometric meaning becomes
          permanent. Drag the vectors. Slide the matrix entries. Watch the
          eigenvectors appear and disappear as you tune A. The shapes stick
          when the formulas don't.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-fg">Tech stack</h2>
        <p>
          Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, KaTeX
          for math rendering. The interactive components are hand-rolled SVG
          driven by React state — every visual is computed live by the linear
          algebra functions in <code className="rounded bg-bg-soft px-1.5 py-0.5 font-mono text-sm">lib/linalg.ts</code>.
        </p>
      </div>
    </div>
  );
}
