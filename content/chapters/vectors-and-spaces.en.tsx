import { M, MB } from "@/components/math/math";
import {
  DefinitionBox,
  ExampleBox,
  IntuitionBox,
  ProofBox,
  RecapBox,
  TheoremBox,
  WarningBox,
  WhyBox,
} from "@/components/chapter/boxes";
import { SectionHeading } from "@/components/chapter/section-heading";
import { KeyTakeaways } from "@/components/chapter/key-takeaways";
import { VectorPlayground } from "@/components/interactive/VectorPlayground";
import { SpanVisualizer } from "@/components/interactive/SpanVisualizer";
import { Quiz } from "@/components/quiz/Quiz";

export const toc = [
  { id: "why", label: "1 · Why this matters" },
  { id: "intuition", label: "2 · Intuition first" },
  { id: "definition", label: "3 · Formal definition" },
  { id: "linear-combination", label: "4 · Linear combinations" },
  { id: "span", label: "5 · Span" },
  { id: "independence", label: "6 · Linear independence" },
  { id: "basis", label: "7 · Basis & dimension" },
  { id: "theorems", label: "8 · Key theorems" },
  { id: "mistakes", label: "9 · Common mistakes" },
  { id: "recap", label: "10 · Recap" },
  { id: "practice", label: "11 · Practice" },
  { id: "quiz", label: "12 · Quiz" },
];

export default function VectorsAndSpacesChapter() {
  return (
    <>
      {/* ───────────────────── 1. Why this matters ───────────────────── */}
      <SectionHeading id="why" step="1">
        Why this matters
      </SectionHeading>

      <p>
        Almost every advanced topic in linear algebra is a careful answer to one
        of two questions:
      </p>

      <ol className="ml-6 list-decimal">
        <li>
          <strong>Which points can I reach from a given set of arrows?</strong>{" "}
          (the question of <em>span</em>)
        </li>
        <li>
          <strong>Are any of these arrows redundant?</strong> (the question of{" "}
          <em>linear independence</em>)
        </li>
      </ol>

      <p>
        Once those two questions are sharp in your head, ideas like rank,
        dimension, basis, kernel, image, eigenvectors, the rank–nullity theorem,
        and even the SVD all become <em>structural consequences</em> rather than
        formulas to memorize.
      </p>

      <WhyBox label="Why this matters">
        Linear algebra is the math of "what's reachable by combining things
        proportionally." Span answers <em>what</em> is reachable. Linear
        independence answers <em>how efficiently</em>.
      </WhyBox>

      {/* ───────────────────── 2. Intuition first ───────────────────── */}
      <SectionHeading id="intuition" step="2">
        Intuition first
      </SectionHeading>

      <p>
        Forget for a moment that a vector is "an ordered tuple of numbers."
        Picture a vector as an <strong>arrow</strong> with a tail at the origin
        and a head somewhere out in space. Two pieces of information:
      </p>

      <ul className="ml-6 list-disc">
        <li>a <strong>direction</strong> (which way the arrow points)</li>
        <li>a <strong>magnitude</strong> (how long it is)</li>
      </ul>

      <p>
        Now imagine you're given a fixed collection of these arrows, and
        you're allowed to do exactly two things:
      </p>

      <ol className="ml-6 list-decimal">
        <li>
          <strong>Stretch or shrink</strong> any arrow by a real number — possibly
          flipping it (<M>-1</M> reverses direction).
        </li>
        <li>
          <strong>Add</strong> any two arrows tip-to-tail.
        </li>
      </ol>

      <p>
        That's it. Those are the only moves. The whole subject is the
        consequences of those two operations.
      </p>

      <IntuitionBox label="Intuition">
        <p>
          A <strong>linear combination</strong> is a recipe like "go 2 units
          along v₁, then back 0.5 units along v₂." The recipe takes scalars in
          and gives a single new arrow out.
        </p>
        <p>
          The <strong>span</strong> of a set of vectors is the answer to
          "which points can such a recipe possibly reach?"
        </p>
      </IntuitionBox>

      {/* ───────────────────── 3. Formal definition ───────────────────── */}
      <SectionHeading id="definition" step="3">
        Formal definition
      </SectionHeading>

      <p>
        We start in <M>{String.raw`\mathbb{R}^n`}</M> for concreteness, but
        every definition here lifts to abstract vector spaces (Chapter 6).
      </p>

      <DefinitionBox label="Definition" title="Vector in ℝⁿ">
        A vector is an ordered tuple{" "}
        <M>{String.raw`\mathbf{v} = (v_1, v_2, \dots, v_n)`}</M> with each{" "}
        <M>{String.raw`v_i \in \mathbb{R}`}</M>. Geometrically we identify it
        with the arrow from the origin to the point with those coordinates.
        Two operations are defined:
        <MB>{String.raw`\mathbf{u} + \mathbf{v} = (u_1+v_1,\, \dots,\, u_n+v_n), \qquad c\,\mathbf{v} = (c v_1,\, \dots,\, c v_n).`}</MB>
      </DefinitionBox>

      <p>
        These two operations satisfy eight axioms (commutativity, associativity,
        zero element, additive inverse, distributivity ×2, identity for scalar,
        compatibility) — together they define the structure of a{" "}
        <strong>vector space</strong>. We'll come back to that structural
        viewpoint in Chapter 6.
      </p>

      {/* ───────────────────── 4. Linear combinations ───────────────────── */}
      <SectionHeading id="linear-combination" step="4">
        Linear combinations
      </SectionHeading>

      <DefinitionBox label="Definition" title="Linear combination">
        Given vectors{" "}
        <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_k \in \mathbb{R}^n`}</M>
        , a <strong>linear combination</strong> is any vector of the form
        <MB>{String.raw`c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + \cdots + c_k \mathbf{v}_k, \quad c_i \in \mathbb{R}.`}</MB>
        The numbers <M>c_i</M> are called the <strong>coefficients</strong>.
      </DefinitionBox>

      <p>
        The interactive below lets you drag two vectors and choose two
        scalars. The green arrow is the resulting linear combination — the
        shaded parallelogram traces out the geometry of "go a along v₁, then b
        along v₂".
      </p>

      <VectorPlayground />

      <ExampleBox label="Example" title="A linear combination by hand">
        Let{" "}
        <M>{String.raw`\mathbf{v}_1 = (2,1)`}</M> and{" "}
        <M>{String.raw`\mathbf{v}_2 = (-1, 3)`}</M>. The linear combination with
        coefficients <M>3</M> and <M>2</M> is
        <MB>{String.raw`3\mathbf{v}_1 + 2\mathbf{v}_2 = 3(2,1) + 2(-1,3) = (6,3) + (-2,6) = (4, 9).`}</MB>
        We've literally walked 3 steps in the direction of <M>v_1</M>, then 2
        steps in the direction of <M>v_2</M>, and ended up at the point{" "}
        <M>(4,9)</M>.
      </ExampleBox>

      {/* ───────────────────── 5. Span ───────────────────── */}
      <SectionHeading id="span" step="5">
        Span — the set of every reachable point
      </SectionHeading>

      <DefinitionBox label="Definition" title="Span">
        The <strong>span</strong> of vectors{" "}
        <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_k`}</M> is the set of all
        linear combinations:
        <MB>{String.raw`\operatorname{span}(\mathbf{v}_1, \dots, \mathbf{v}_k) = \left\{\, c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k \,\Big|\, c_i \in \mathbb{R}\right\}.`}</MB>
      </DefinitionBox>

      <IntuitionBox label="Intuition">
        Span is <em>not</em> a number, not an equation, not a vector. It's a{" "}
        <strong>set of points</strong> — geometrically a line, a plane, or
        higher-dimensional flat through the origin.
      </IntuitionBox>

      <p>
        In two dimensions there are exactly three possibilities for the span of
        two vectors:
      </p>

      <ul className="ml-6 list-disc">
        <li>
          Both vectors are zero. Span = <M>{String.raw`\{\mathbf{0}\}`}</M>.
        </li>
        <li>
          The vectors are non-zero but parallel. Span = the line through the
          origin in their shared direction.
        </li>
        <li>
          The vectors point in different directions. Span = all of{" "}
          <M>{String.raw`\mathbb{R}^2`}</M>.
        </li>
      </ul>

      <p>
        In the interactive below, drag <em>v₂</em> until it lines up with{" "}
        <em>v₁</em>. Notice the moment the span <em>collapses</em> from a plane
        to a line — and the determinant simultaneously hits zero. That's not a
        coincidence; it's the entire reason determinants exist.
      </p>

      <SpanVisualizer />

      {/* ───────────────────── 6. Linear independence ───────────────────── */}
      <SectionHeading id="independence" step="6">
        Linear independence — no redundancy
      </SectionHeading>

      <DefinitionBox label="Definition" title="Linear independence">
        Vectors <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_k`}</M> are{" "}
        <strong>linearly independent</strong> iff the only solution to
        <MB>{String.raw`c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k = \mathbf{0}`}</MB>
        is <M>{String.raw`c_1 = c_2 = \cdots = c_k = 0`}</M>. Otherwise they
        are <strong>linearly dependent</strong>.
      </DefinitionBox>

      <IntuitionBox label="Intuition" title="Why this is the right definition">
        A non-trivial relation{" "}
        <M>{String.raw`c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}`}</M>{" "}
        with some <M>c_i \ne 0</M> can be rearranged to
        <MB>{String.raw`\mathbf{v}_i = -\frac{1}{c_i}\sum_{j \ne i} c_j \mathbf{v}_j.`}</MB>
        That says <M>{String.raw`\mathbf{v}_i`}</M> is already a linear
        combination of the others — it's <em>redundant</em>. So "linearly
        independent" is just the formal way of saying "no vector in the set is
        already buildable from the rest."
      </IntuitionBox>

      <p>
        Three useful equivalent characterizations (you should be able to switch
        between these without thinking):
      </p>

      <TheoremBox label="Theorem" title="Equivalent forms of independence">
        <p>For vectors <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_k`}</M> in <M>{String.raw`\mathbb{R}^n`}</M>, the following are equivalent:</p>
        <ol className="ml-6 list-decimal">
          <li>They are linearly independent.</li>
          <li>
            None of them lies in the span of the others.
          </li>
          <li>
            Every vector in their span has a <em>unique</em> expression as a
            linear combination of them.
          </li>
        </ol>
      </TheoremBox>

      <ProofBox label="Proof" title="Sketch of (1) ⇔ (3)">
        <p>
          Suppose two coefficient sets give the same vector:
          <MB>{String.raw`\sum c_i \mathbf{v}_i = \sum c'_i \mathbf{v}_i.`}</MB>
          Subtracting gives{" "}
          <M>{String.raw`\sum (c_i - c'_i)\mathbf{v}_i = \mathbf{0}`}</M>. If
          the vectors are independent, every coefficient on the left must be
          zero, so <M>c_i = c'_i</M>: uniqueness. Conversely, if you ever had a
          non-trivial relation summing to zero, you could add it to any
          existing representation to get a different one — contradiction.
        </p>
      </ProofBox>

      {/* ───────────────────── 7. Basis ───────────────────── */}
      <SectionHeading id="basis" step="7">
        Basis and dimension
      </SectionHeading>

      <DefinitionBox label="Definition" title="Basis">
        A <strong>basis</strong> of a vector space <M>V</M> is a set of vectors
        that is
        <ol className="ml-6 list-decimal">
          <li>linearly independent, and</li>
          <li>spans <M>V</M>.</li>
        </ol>
        Equivalently, a basis is a <strong>minimal spanning set</strong>, and
        also a <strong>maximal linearly independent set</strong>.
      </DefinitionBox>

      <IntuitionBox label="Intuition" title="Why these two halves go together">
        <p>
          "Spans" means: every vector in <M>V</M> can be written as some
          combination — <em>nothing is missing</em>.
        </p>
        <p>
          "Linearly independent" means: each vector in <M>V</M> has a{" "}
          <em>unique</em> such combination — <em>nothing is wasted</em>.
        </p>
        <p>
          A basis is a coordinate system: it lets you label every point of{" "}
          <M>V</M> with a tuple of scalars in exactly one way.
        </p>
      </IntuitionBox>

      <TheoremBox label="Theorem" title="The dimension theorem">
        <p>
          Every basis of a finite-dimensional vector space <M>V</M> has the
          same number of elements. That number is the{" "}
          <strong>dimension</strong> of <M>V</M>, written <M>\dim V</M>.
        </p>
      </TheoremBox>

      <p>
        This is one of the genuinely surprising results of the subject —
        nothing in the definitions guarantees it. The proof goes through the{" "}
        <em>Steinitz exchange lemma</em>, which we'll meet when we tackle
        abstract spaces in Chapter 6.
      </p>

      <ExampleBox label="Example" title="The standard basis of ℝ³">
        The vectors{" "}
        <M>{String.raw`\mathbf{e}_1 = (1,0,0)`}</M>,{" "}
        <M>{String.raw`\mathbf{e}_2 = (0,1,0)`}</M>,{" "}
        <M>{String.raw`\mathbf{e}_3 = (0,0,1)`}</M>{" "}
        form a basis. Any vector{" "}
        <M>{String.raw`(x,y,z) = x\mathbf{e}_1 + y\mathbf{e}_2 + z\mathbf{e}_3`}</M>{" "}
        — and the coefficients are forced to be exactly{" "}
        <M>(x,y,z)</M>. So <M>{String.raw`\dim \mathbb{R}^3 = 3`}</M>.
      </ExampleBox>

      <ExampleBox label="Example" title="A non-standard basis of ℝ²">
        The vectors{" "}
        <M>{String.raw`\mathbf{b}_1 = (1,1)`}</M> and{" "}
        <M>{String.raw`\mathbf{b}_2 = (1,-1)`}</M> are linearly independent
        (their determinant is <M>-2 \ne 0</M>) and they span{" "}
        <M>{String.raw`\mathbb{R}^2`}</M>. So they form a basis. The point{" "}
        <M>(3,1)</M> — which has coordinates <M>(3,1)</M> in the standard
        basis — has coordinates <M>(2, 1)</M> in the basis{" "}
        <M>{String.raw`\{\mathbf{b}_1, \mathbf{b}_2\}`}</M>, because{" "}
        <M>{String.raw`2\mathbf{b}_1 + 1\cdot\mathbf{b}_2 = (3,1)`}</M>.
      </ExampleBox>

      {/* ───────────────────── 8. Key theorems ───────────────────── */}
      <SectionHeading id="theorems" step="8">
        Key theorems you'll keep using
      </SectionHeading>

      <TheoremBox label="Theorem" title="Spanning shrinks; independent extends">
        <p>
          In an <M>n</M>-dimensional space:
        </p>
        <ul className="ml-6 list-disc">
          <li>
            Any spanning set has <M>\ge n</M> elements, and you can{" "}
            <strong>delete vectors</strong> from it until you're left with a
            basis.
          </li>
          <li>
            Any linearly independent set has <M>\le n</M> elements, and you
            can <strong>add vectors</strong> to it until you reach a basis.
          </li>
        </ul>
      </TheoremBox>

      <TheoremBox label="Theorem" title="Replacement (Steinitz)">
        <p>
          If <M>{String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_m\}`}</M> is
          linearly independent and{" "}
          <M>{String.raw`\{\mathbf{v}_1, \dots, \mathbf{v}_n\}`}</M> spans{" "}
          <M>V</M>, then <M>m \le n</M>, and you can replace <M>m</M> of the
          <M>{String.raw`\,\mathbf{v}_j`}</M>'s with the{" "}
          <M>{String.raw`\mathbf{u}_i`}</M>'s and still have a spanning set.
        </p>
      </TheoremBox>

      <p>
        Steinitz is the engine that makes the dimension theorem true: it
        forces every basis to have the same size, because two bases of the
        same space must satisfy <M>m \le n</M> and <M>n \le m</M>{" "}
        simultaneously.
      </p>

      {/* ───────────────────── 9. Common mistakes ───────────────────── */}
      <SectionHeading id="mistakes" step="9">
        Common mistakes
      </SectionHeading>

      <WarningBox label="Common mistake" title="Treating span like an equation">
        <p>
          "<em>What's the span?</em>" is a question whose answer is a{" "}
          <strong>set</strong> — usually a line through the origin, a plane
          through the origin, or all of <M>{String.raw`\mathbb{R}^n`}</M>. Saying
          "<em>the span is 7</em>" makes no sense. The thing that gives a number
          is the <em>dimension</em> of the span.
        </p>
      </WarningBox>

      <WarningBox label="Common mistake" title="Confusing 'spans ℝⁿ' with 'is a basis'">
        <p>
          A set can span <M>{String.raw`\mathbb{R}^n`}</M> while still being
          linearly dependent. Example: <M>(1,0)</M>, <M>(0,1)</M>, <M>(1,1)</M>{" "}
          spans <M>{String.raw`\mathbb{R}^2`}</M>, but it's not a basis — the
          third vector is redundant.
        </p>
      </WarningBox>

      <WarningBox label="Common mistake" title="Forgetting that the zero vector is always dependent">
        <p>
          Any set containing <M>{String.raw`\mathbf{0}`}</M> is automatically linearly
          dependent: the relation{" "}
          <M>{String.raw`1\cdot\mathbf{0} + 0\cdot\mathbf{v}_1 + \cdots = \mathbf{0}`}</M>{" "}
          is non-trivial.
        </p>
      </WarningBox>

      {/* ───────────────────── 10. Recap ───────────────────── */}
      <SectionHeading id="recap" step="10">
        Quick recap
      </SectionHeading>

      <RecapBox label="Recap">
        <ul className="ml-5 list-disc">
          <li>
            <strong>Linear combination</strong> = a recipe of stretches and
            additions. <strong>Span</strong> = the set of every reachable
            point. <strong>Linearly independent</strong> = no redundancy in the
            set.
          </li>
          <li>
            A <strong>basis</strong> is the perfect balance: just enough vectors
            to reach everything (spans), with nothing wasted (independent).
            Coordinates in a basis are unique.
          </li>
          <li>
            All bases of a finite-dimensional space have the same size — that
            common size is the <strong>dimension</strong>.
          </li>
          <li>
            Two vectors in <M>{String.raw`\mathbb{R}^2`}</M> form a basis ⇔
            they are not parallel ⇔ the determinant of the matrix with them as
            columns is non-zero. The same idea generalises in higher
            dimensions.
          </li>
        </ul>
      </RecapBox>

      {/* ───────────────────── 11. Practice ───────────────────── */}
      <SectionHeading id="practice" step="11">
        Practice
      </SectionHeading>

      <ol className="ml-6 list-decimal space-y-3">
        <li>
          Let <M>{String.raw`\mathbf{v}_1 = (1, 2, 3)`}</M> and{" "}
          <M>{String.raw`\mathbf{v}_2 = (2, 4, 6)`}</M>. Describe their span
          geometrically. What's its dimension?
        </li>
        <li>
          Decide whether{" "}
          <M>{String.raw`(1,0,1),\, (0,1,1),\, (1,1,2)`}</M> are linearly
          independent in <M>{String.raw`\mathbb{R}^3`}</M>. If not, exhibit a
          non-trivial relation.
        </li>
        <li>
          Show that any two non-parallel vectors in{" "}
          <M>{String.raw`\mathbb{R}^2`}</M> form a basis.
        </li>
        <li>
          Find a basis of the plane in <M>{String.raw`\mathbb{R}^3`}</M> given
          by <M>x + y + z = 0</M>.
        </li>
        <li>
          Suppose <M>{String.raw`\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3`}</M>{" "}
          are linearly independent. Are{" "}
          <M>{String.raw`\mathbf{v}_1+\mathbf{v}_2,\, \mathbf{v}_2+\mathbf{v}_3,\, \mathbf{v}_3+\mathbf{v}_1`}</M>{" "}
          also independent? What about{" "}
          <M>{String.raw`\mathbf{v}_1-\mathbf{v}_2,\, \mathbf{v}_2-\mathbf{v}_3,\, \mathbf{v}_3-\mathbf{v}_1`}</M>?
        </li>
      </ol>

      {/* ───────────────────── 12. Quiz ───────────────────── */}
      <SectionHeading id="quiz" step="12">
        Quiz
      </SectionHeading>

      <Quiz lang="en"
        questions={[
          {
            id: "q1",
            prompt: (
              <>
                Two non-zero vectors in{" "}
                <M>{String.raw`\mathbb{R}^2`}</M> are linearly dependent. What
                does their span look like?
              </>
            ),
            options: [
              { id: "A", label: "A single point — the origin." },
              { id: "B", label: "A line through the origin." },
              { id: "C", label: "All of ℝ²." },
              { id: "D", label: "It depends on the coordinates." },
            ],
            correctId: "B",
            explanation: (
              <>
                Linearly dependent + non-zero ⇒ they're parallel, so every
                linear combination lies on the same line through the origin.
              </>
            ),
          },
          {
            id: "q2",
            prompt: (
              <>
                The set{" "}
                <M>{String.raw`\{(1,0),\, (0,1),\, (3,4)\}`}</M> in{" "}
                <M>{String.raw`\mathbb{R}^2`}</M>:
              </>
            ),
            options: [
              { id: "A", label: "Is a basis of ℝ²." },
              { id: "B", label: "Spans ℝ² but is linearly dependent." },
              { id: "C", label: "Is linearly independent but does not span ℝ²." },
              { id: "D", label: "Neither spans ℝ² nor is independent." },
            ],
            correctId: "B",
            explanation: (
              <>
                Two of the three vectors already span ℝ², so the third one is
                redundant — the set is dependent. It still spans, just not
                minimally.
              </>
            ),
          },
          {
            id: "q3",
            prompt: <>Which statement is always true?</>,
            options: [
              {
                id: "A",
                label:
                  "If a set contains the zero vector it cannot span anything.",
              },
              {
                id: "B",
                label:
                  "If a set contains the zero vector it is always linearly dependent.",
              },
              {
                id: "C",
                label: "Adding any vector to a basis still gives a basis.",
              },
              {
                id: "D",
                label: "Every linearly independent set is a basis.",
              },
            ],
            correctId: "B",
            explanation: (
              <>
                The relation <M>{String.raw`1\cdot\mathbf{0} = \mathbf{0}`}</M>{" "}
                is a non-trivial linear combination summing to zero, so any set
                that includes <M>{String.raw`\mathbf{0}`}</M> is dependent — even if it has
                only one element.
              </>
            ),
          },
          {
            id: "q4",
            prompt: <>What is the dimension of the span of three vectors that all lie on a single line through the origin?</>,
            options: [
              { id: "A", label: "0" },
              { id: "B", label: "1" },
              { id: "C", label: "2" },
              { id: "D", label: "3" },
            ],
            correctId: "B",
            explanation: (
              <>
                Their span is the line itself, which is one-dimensional (a
                single basis vector — any non-zero one of them — already
                generates everything).
              </>
            ),
          },
        ]}
      />

      <KeyTakeaways title="You should now actually understand…"
        items={[
          <>
            <strong>What span really is:</strong> a geometric subset of space
            (a line, a plane, …) — not a number, not an equation.
          </>,
          <>
            <strong>What independence really is:</strong> the guarantee that
            coordinates are unique — no vector in the set is already buildable
            from the others.
          </>,
          <>
            <strong>What a basis really is:</strong> a coordinate system. The
            smallest set that still reaches everything; the largest that's
            still non-redundant.
          </>,
          <>
            <strong>Why the dimension theorem matters:</strong> "the size of a
            basis" is a property of the <em>space</em>, not of any particular
            choice. That's what makes "dimension" a meaningful invariant.
          </>,
        ]}
      />
    </>
  );
}
