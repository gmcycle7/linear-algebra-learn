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
import { LinearTransform2D } from "@/components/interactive/LinearTransform2D";
import { BasisChange } from "@/components/interactive/BasisChange";
import { Quiz } from "@/components/quiz/Quiz";

export const toc = [
  { id: "why", label: "1 · Why this matters" },
  { id: "intuition", label: "2 · Intuition first" },
  { id: "definition", label: "3 · Formal definition" },
  { id: "matrix", label: "4 · Matrix of a linear map" },
  { id: "interactive", label: "5 · See it move" },
  { id: "composition", label: "6 · Composition = product" },
  { id: "kernel-image", label: "7 · Kernel and image" },
  { id: "basis-determined", label: "8 · Determined by a basis" },
  { id: "change-of-basis", label: "9 · Change of basis" },
  { id: "mistakes", label: "10 · Common mistakes" },
  { id: "recap", label: "11 · Recap" },
  { id: "quiz", label: "12 · Quiz" },
];

export default function LinearTransformationsChapter() {
  return (
    <>
      {/* ───────────────────── 1. Why this matters ───────────────────── */}
      <SectionHeading id="why" step="1">
        Why this matters
      </SectionHeading>

      <p>
        Until you've internalized linear maps, a matrix looks like an arbitrary
        grid of numbers and matrix multiplication looks like an arbitrary
        ritual. After you've internalized them, both become <em>obvious</em>:
        a matrix is a description of an action, and the product is what
        happens when you do two actions in a row.
      </p>

      <WhyBox label="Why this matters">
        Almost every concept in the rest of the course — rank, kernel, image,
        eigenvectors, similarity, diagonalization, SVD — is a property of a{" "}
        <em>linear map</em> first and a property of a matrix only after you
        choose a basis.
      </WhyBox>

      {/* ───────────────────── 2. Intuition ───────────────────── */}
      <SectionHeading id="intuition" step="2">
        Intuition first
      </SectionHeading>

      <p>
        Imagine taking the entire plane, drawn on a stretchy sheet, and
        deforming it according to two rules:
      </p>

      <ol className="ml-6 list-decimal">
        <li>The origin stays put.</li>
        <li>
          Straight lines stay straight, and parallel lines stay parallel —
          equally spaced lines stay equally spaced.
        </li>
      </ol>

      <p>
        That's it. Anything you can do to the plane that obeys those two rules
        is a <strong>linear transformation</strong>. Anything else (translating
        the origin away, bending lines, squishing them non-uniformly) is{" "}
        <em>not</em> linear.
      </p>

      <IntuitionBox label="Intuition" title="The grid metaphor">
        <p>
          A 2D linear map is completely captured by a single picture:{" "}
          <em>where the unit grid lands</em>. Once you know where the two
          basis vectors <M>{String.raw`\hat{\imath}`}</M> and{" "}
          <M>{String.raw`\hat{\jmath}`}</M> go, the whole grid is forced —
          because every point of the plane is a linear combination of those
          two vectors, and the linear map respects linear combinations.
        </p>
      </IntuitionBox>

      {/* ───────────────────── 3. Formal definition ───────────────────── */}
      <SectionHeading id="definition" step="3">
        Formal definition
      </SectionHeading>

      <DefinitionBox label="Definition" title="Linear map">
        Let <M>V</M> and <M>W</M> be vector spaces over{" "}
        <M>{String.raw`\mathbb{R}`}</M> (or any field). A function{" "}
        <M>{String.raw`T : V \to W`}</M> is a <strong>linear map</strong> (or
        linear transformation) if for all{" "}
        <M>{String.raw`\mathbf{u}, \mathbf{v} \in V`}</M> and{" "}
        <M>{String.raw`c \in \mathbb{R}`}</M>:
        <MB>{String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\,\mathbf{u}) = c\,T(\mathbf{u}).`}</MB>
        These two conditions can be packaged as{" "}
        <M>{String.raw`T(c\mathbf{u} + d\mathbf{v}) = cT(\mathbf{u}) + dT(\mathbf{v})`}</M>{" "}
        — "T respects linear combinations".
      </DefinitionBox>

      <p>
        From the definition, a few facts drop out immediately:
      </p>

      <ul className="ml-6 list-disc">
        <li>
          <M>{String.raw`T(\mathbf{0}) = \mathbf{0}`}</M> (set <M>c=0</M> in the
          second axiom).
        </li>
        <li>
          <M>{String.raw`T(-\mathbf{v}) = -T(\mathbf{v})`}</M>.
        </li>
        <li>
          <M>{String.raw`T\!\left(\sum c_i \mathbf{v}_i\right) = \sum c_i T(\mathbf{v}_i)`}</M>{" "}
          for any finite linear combination.
        </li>
      </ul>

      <ExampleBox label="Example" title="Linear or not?">
        <ul className="ml-5 list-disc">
          <li>
            <M>{String.raw`T(x,y) = (3x - y,\ 2y)`}</M> &nbsp; <strong>Linear.</strong>
          </li>
          <li>
            <M>{String.raw`T(x,y) = (x+1,\ y)`}</M> &nbsp; <strong>Not linear</strong>{" "}
            — it sends <M>{String.raw`\mathbf{0}`}</M> to <M>(1,0)</M>. (It's an{" "}
            <em>affine</em> map: linear plus a translation.)
          </li>
          <li>
            <M>{String.raw`T(x,y) = (x^2,\ y)`}</M> &nbsp; <strong>Not linear</strong>{" "}
            — squaring breaks <M>T(c x) = c\, T(x)</M>.
          </li>
          <li>
            <M>{String.raw`T(\mathbf{v}) = \mathbf{0}`}</M> for all{" "}
            <M>{String.raw`\mathbf{v}`}</M> &nbsp; <strong>Linear</strong>{" "}
            (the zero map).
          </li>
        </ul>
      </ExampleBox>

      {/* ───────────────────── 4. Matrix representation ───────────────────── */}
      <SectionHeading id="matrix" step="4">
        The matrix of a linear map
      </SectionHeading>

      <p>
        Pick a basis{" "}
        <M>{String.raw`\{\mathbf{v}_1, \dots, \mathbf{v}_n\}`}</M> of <M>V</M>{" "}
        and a basis{" "}
        <M>{String.raw`\{\mathbf{w}_1, \dots, \mathbf{w}_m\}`}</M> of <M>W</M>.
        Linearity says <M>T</M> is fully determined by what it does to the basis
        vectors. Each <M>{String.raw`T(\mathbf{v}_j)`}</M> is itself a vector in{" "}
        <M>W</M>, so we can write
      </p>

      <MB>{String.raw`T(\mathbf{v}_j) = a_{1j}\mathbf{w}_1 + a_{2j}\mathbf{w}_2 + \cdots + a_{mj}\mathbf{w}_m.`}</MB>

      <p>
        Stack those coefficients into the columns of an{" "}
        <M>m \times n</M> matrix:
      </p>

      <MB>{String.raw`A \;=\; \begin{bmatrix} \,| & | & & |\, \\ T(\mathbf{v}_1) & T(\mathbf{v}_2) & \cdots & T(\mathbf{v}_n) \\ \,| & | & & |\, \end{bmatrix}.`}</MB>

      <DefinitionBox label="Definition" title="Matrix of a linear map">
        With those bases fixed, the matrix <M>A</M> above is called the{" "}
        <strong>matrix of <M>T</M></strong>. Its <em>j</em>-th column is the
        coordinate vector of <M>{String.raw`T(\mathbf{v}_j)`}</M> in the basis
        of <M>W</M>.
      </DefinitionBox>

      <IntuitionBox label="Intuition" title="The mantra">
        <p className="text-lg font-semibold">
          The columns of a matrix are where the basis vectors land.
        </p>
        <p>
          Once you can read a matrix this way, "matrix–vector multiplication"
          stops being a sum-of-products ritual and becomes "decompose the
          vector into basis vectors, send each basis vector to its column,
          recombine."
        </p>
      </IntuitionBox>

      <ExampleBox label="Example" title="Reading off the matrix">
        Let <M>{String.raw`T : \mathbb{R}^2 \to \mathbb{R}^2`}</M> rotate by
        90° counter-clockwise.
        <ul className="ml-5 list-disc">
          <li>
            <M>{String.raw`T(\hat{\imath}) = T(1,0) = (0, 1)`}</M> — that's the
            first column.
          </li>
          <li>
            <M>{String.raw`T(\hat{\jmath}) = T(0,1) = (-1, 0)`}</M> — second
            column.
          </li>
        </ul>
        So
        <MB>{String.raw`A = \begin{pmatrix} 0 & -1 \\ 1 & \phantom{-}0 \end{pmatrix}.`}</MB>
        No memorisation needed: just send the basis vectors and look at where
        they go.
      </ExampleBox>

      {/* ───────────────────── 5. Interactive ───────────────────── */}
      <SectionHeading id="interactive" step="5">
        See it move
      </SectionHeading>

      <p>
        Tune the four entries of A and watch the entire grid bend with them.
        The faint gray arrows are the original{" "}
        <M>{String.raw`\hat{\imath},\hat{\jmath}`}</M>; the colored arrows are
        their images <M>{String.raw`A\hat{\imath} = `}</M> column 1 and{" "}
        <M>{String.raw`A\hat{\jmath} = `}</M> column 2. Try the presets — feel
        what each canonical transformation does to the plane.
      </p>

      <LinearTransform2D />

      <p>
        Some things worth noticing in the interactive:
      </p>

      <ul className="ml-6 list-disc">
        <li>
          When the columns of A become parallel, the entire grid collapses
          onto a line — the map's image is one-dimensional, and{" "}
          <M>\det A = 0</M>.
        </li>
        <li>
          A negative determinant means the colored grid has been{" "}
          <em>flipped</em>: orientation is reversed.
        </li>
        <li>
          With a <em>shear</em> matrix one of the basis vectors barely moves
          while the other slides parallel to it — an excellent example of an
          eigen direction (the unmoved one).
        </li>
      </ul>

      {/* ───────────────────── 6. Composition ───────────────────── */}
      <SectionHeading id="composition" step="6">
        Composition equals matrix product
      </SectionHeading>

      <p>
        Suppose <M>{String.raw`T : \mathbb{R}^n \to \mathbb{R}^m`}</M> has
        matrix <M>A</M> and{" "}
        <M>{String.raw`S : \mathbb{R}^m \to \mathbb{R}^p`}</M> has matrix{" "}
        <M>B</M>. The composition{" "}
        <M>{String.raw`S \circ T : \mathbb{R}^n \to \mathbb{R}^p`}</M> is again
        linear (compositions of linear maps are linear — easy check). Its
        matrix is the product <M>BA</M>.
      </p>

      <TheoremBox label="Theorem" title="Matrix product = composition">
        For linear maps <M>S, T</M>:
        <MB>{String.raw`[\,S \circ T\,] \;=\; [S]\,[T]`}</MB>
        where <M>[\cdot]</M> denotes the matrix in fixed bases. The order is
        the same as function composition: do <M>T</M> first, then <M>S</M>.
      </TheoremBox>

      <ProofBox label="Proof">
        <p>
          The <em>j</em>-th column of <M>[S \circ T]</M> is the image of
          <M>{String.raw`\,\mathbf{v}_j`}</M> under <M>S \circ T</M>. We have
          <MB>{String.raw`(S \circ T)(\mathbf{v}_j) = S\!\left(T(\mathbf{v}_j)\right) = S\!\left(\sum_i A_{ij}\mathbf{w}_i\right) = \sum_i A_{ij}\, S(\mathbf{w}_i) = \sum_i A_{ij}\sum_k B_{ki}\mathbf{x}_k = \sum_k\!\left(\sum_i B_{ki}A_{ij}\right)\mathbf{x}_k.`}</MB>
          The coefficient of <M>{String.raw`\mathbf{x}_k`}</M> is exactly{" "}
          <M>{String.raw`(BA)_{kj}`}</M>. ∎
        </p>
      </ProofBox>

      <IntuitionBox label="Intuition">
        Matrix multiplication looks weird only if you've forgotten what the
        matrices stand for. Once you've internalized "matrix = action,"{" "}
        <M>BA</M> means "do A then do B" — and the awkward "row-times-column"
        rule is just bookkeeping for "where does each basis vector ultimately
        land?"
      </IntuitionBox>

      {/* ───────────────────── 7. Kernel and image ───────────────────── */}
      <SectionHeading id="kernel-image" step="7">
        Kernel and image
      </SectionHeading>

      <DefinitionBox label="Definition" title="Kernel and image">
        Let <M>T : V \to W</M> be linear.
        <ul className="ml-5 list-disc">
          <li>
            <strong>Kernel (null space):</strong>{" "}
            <M>{String.raw`\ker T = \{\mathbf{v} \in V : T(\mathbf{v}) = \mathbf{0}\}`}</M>.
          </li>
          <li>
            <strong>Image (column space when written as matrix):</strong>{" "}
            <M>{String.raw`\operatorname{im} T = \{T(\mathbf{v}) : \mathbf{v} \in V\}`}</M>.
          </li>
        </ul>
        Both are subspaces — of <M>V</M> and <M>W</M> respectively.
      </DefinitionBox>

      <IntuitionBox label="Intuition">
        <p>
          The <strong>kernel</strong> answers "what gets squashed to zero?".
          The <strong>image</strong> answers "what's actually reachable?". A
          map is <em>injective</em> iff its kernel is just{" "}
          <M>{String.raw`\{\mathbf{0}\}`}</M> — nothing collapses. It's{" "}
          <em>surjective</em> iff its image is all of <M>W</M>.
        </p>
      </IntuitionBox>

      <TheoremBox label="Theorem" title="Rank-nullity theorem">
        For a linear map <M>T : V \to W</M> with{" "}
        <M>{String.raw`\dim V < \infty`}</M>:
        <MB>{String.raw`\dim(\ker T) + \dim(\operatorname{im} T) = \dim V.`}</MB>
      </TheoremBox>

      <p>
        The intuition: every dimension of <M>V</M> either gets <em>killed</em>{" "}
        by <M>T</M> (counted by <M>\ker T</M>) or <em>survives</em> as part of
        the image. There are no other options. We'll prove this rigorously in
        Chapter 8.
      </p>

      {/* ───────────────────── 8. Basis-determined ───────────────────── */}
      <SectionHeading id="basis-determined" step="8">
        A linear map is determined by what it does to a basis
      </SectionHeading>

      <TheoremBox label="Theorem">
        Given a basis{" "}
        <M>{String.raw`\{\mathbf{v}_1, \dots, \mathbf{v}_n\}`}</M> of <M>V</M>{" "}
        and any choice of vectors{" "}
        <M>{String.raw`\mathbf{w}_1, \dots, \mathbf{w}_n \in W`}</M>{" "}
        (no constraints on the <M>{String.raw`\mathbf{w}_i`}</M> at all), there
        is exactly <em>one</em> linear map <M>T : V \to W</M> with{" "}
        <M>{String.raw`T(\mathbf{v}_i) = \mathbf{w}_i`}</M> for every <M>i</M>.
      </TheoremBox>

      <ProofBox label="Proof" title="Why">
        <p>
          <strong>Existence.</strong> Define{" "}
          <M>{String.raw`T(c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n) := c_1\mathbf{w}_1 + \cdots + c_n\mathbf{w}_n`}</M>.
          Because the basis representation is unique, this is well-defined,
          and one checks immediately that it's linear.
        </p>
        <p>
          <strong>Uniqueness.</strong> Suppose <M>T'</M> is another linear map
          with the same action on the basis. Then for any vector{" "}
          <M>{String.raw`\mathbf{v} = \sum c_i \mathbf{v}_i`}</M>,
          <MB>{String.raw`T'(\mathbf{v}) = \sum c_i T'(\mathbf{v}_i) = \sum c_i \mathbf{w}_i = T(\mathbf{v}).`}</MB>
        </p>
      </ProofBox>

      <p>
        This is a structural fact you'll lean on constantly: to define a linear
        map you only need to say what it does on a basis. And to <em>check</em>{" "}
        whether two linear maps are equal, you only need to check them on a
        basis.
      </p>

      {/* ───────────────────── 9. Change of basis ───────────────────── */}
      <SectionHeading id="change-of-basis" step="9">
        Same point, different addresses
      </SectionHeading>

      <p>
        Coordinates depend on a basis. The point itself doesn't move — only the
        labels do. The interactive below makes this concrete: you can drag a
        basis and a point and watch the two coordinate readouts disagree about
        the same physical location.
      </p>

      <BasisChange />

      <p>
        Algebraically, if{" "}
        <M>{String.raw`B = [\mathbf{b}_1\ \mathbf{b}_2]`}</M> is the matrix whose columns are
        a new basis (written in the standard coordinates), then a vector{" "}
        <M>P</M> in standard coordinates has new coordinates
      </p>

      <MB>{String.raw`[P]_B \;=\; B^{-1}\,P.`}</MB>

      <p>
        We'll devote the entirety of Chapter 6 to the algebra and meaning of
        change of basis — including <em>similarity transformations</em>, which
        are the basis-change story for <em>linear maps</em> rather than for
        single points. For now the point is: a matrix is always implicitly
        "the matrix in some basis," and changing basis can dramatically
        simplify things (it's exactly what diagonalization is doing).
      </p>

      {/* ───────────────────── 10. Common mistakes ───────────────────── */}
      <SectionHeading id="mistakes" step="10">
        Common mistakes
      </SectionHeading>

      <WarningBox label="Common mistake" title="Treating affine maps as linear">
        Translation by a non-zero vector,{" "}
        <M>{String.raw`T(\mathbf{x}) = \mathbf{x} + \mathbf{b}`}</M>, is not
        linear: it sends <M>{String.raw`\mathbf{0}`}</M> to <M>{String.raw`\mathbf{b}`}</M>. Linear maps
        always fix the origin.
      </WarningBox>

      <WarningBox label="Common mistake" title="Forgetting that 'matrix' means 'matrix in a basis'">
        Two completely different-looking matrices can describe the <em>same</em>{" "}
        linear map in different bases (this is similarity:{" "}
        <M>{String.raw`B = P^{-1}AP`}</M>). Don't confuse "the map" with "this particular
        grid of numbers."
      </WarningBox>

      <WarningBox label="Common mistake" title="Reading the columns as inputs">
        Columns of the matrix are <strong>outputs</strong> — they're images of
        basis vectors under the map. If you accidentally read them as inputs,
        every geometric intuition reverses.
      </WarningBox>

      {/* ───────────────────── 11. Recap ───────────────────── */}
      <SectionHeading id="recap" step="11">
        Quick recap
      </SectionHeading>

      <RecapBox label="Recap">
        <ul className="ml-5 list-disc">
          <li>
            A <strong>linear map</strong> respects linear combinations:{" "}
            <M>{String.raw`T(c\mathbf{u} + d\mathbf{v}) = cT\mathbf{u} + dT\mathbf{v}`}</M>.
            That single property has enormous structural consequences.
          </li>
          <li>
            Once a basis is fixed, every linear map becomes a matrix; the{" "}
            <em>columns</em> of that matrix are where the basis vectors land.
          </li>
          <li>
            Composition of linear maps becomes matrix product. That's the only
            real reason matrix multiplication is defined the way it is.
          </li>
          <li>
            <strong>Rank-nullity:</strong> every dimension of the domain
            either dies in the kernel or survives in the image.
          </li>
          <li>
            Changing basis changes the matrix but not the underlying map. The
            "right" matrix for a job is often just "the matrix in the right
            basis" — that's the entire idea of diagonalization.
          </li>
        </ul>
      </RecapBox>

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
                Which of the following maps from{" "}
                <M>{String.raw`\mathbb{R}^2`}</M> to{" "}
                <M>{String.raw`\mathbb{R}^2`}</M> is <strong>not</strong>{" "}
                linear?
              </>
            ),
            options: [
              { id: "A", label: <><M>{String.raw`T(x,y) = (2x - y,\ x + 5y)`}</M></> },
              { id: "B", label: <><M>{String.raw`T(x,y) = (0,\ 0)`}</M></> },
              { id: "C", label: <><M>{String.raw`T(x,y) = (x + 1,\ y)`}</M></> },
              { id: "D", label: <><M>{String.raw`T(x,y) = (-y,\ x)`}</M></> },
            ],
            correctId: "C",
            explanation: (
              <>
                Option C sends <M>{String.raw`(0,0)`}</M> to{" "}
                <M>{String.raw`(1,0)`}</M>, but every linear map must fix the
                origin. (It's an affine map: linear plus a translation.)
              </>
            ),
          },
          {
            id: "q2",
            prompt: (
              <>
                If the matrix of a linear map is{" "}
                <M>{String.raw`A = \begin{pmatrix} 3 & 0 \\ 0 & -1 \end{pmatrix}`}</M>,
                what does it do geometrically?
              </>
            ),
            options: [
              {
                id: "A",
                label: "Stretches along the x-axis by 3 and reflects across the x-axis.",
              },
              {
                id: "B",
                label: "Rotates the plane by 90°.",
              },
              {
                id: "C",
                label: "Squashes the entire plane onto a line.",
              },
              {
                id: "D",
                label: "Translates the plane by (3, -1).",
              },
            ],
            correctId: "A",
            explanation: (
              <>
                The first column tells us where{" "}
                <M>{String.raw`\hat{\imath}`}</M> goes: to <M>(3,0)</M>. The
                second column sends <M>{String.raw`\hat{\jmath}`}</M> to{" "}
                <M>(0,-1)</M>. So x is stretched by 3, and y is flipped.
              </>
            ),
          },
          {
            id: "q3",
            prompt: (
              <>
                The columns of a matrix represent…
              </>
            ),
            options: [
              { id: "A", label: "the inputs of the linear map." },
              { id: "B", label: "the images of the basis vectors under the linear map." },
              { id: "C", label: "the rows of the inverse matrix." },
              { id: "D", label: "the eigenvalues of the linear map." },
            ],
            correctId: "B",
            explanation: (
              <>
                Each column j of the matrix is{" "}
                <M>{String.raw`T(\mathbf{e}_j)`}</M> — the image of the j-th
                basis vector.
              </>
            ),
          },
          {
            id: "q4",
            prompt: (
              <>
                If <M>T : V \to W</M> is linear,{" "}
                <M>{String.raw`\dim V = 5`}</M>, and{" "}
                <M>{String.raw`\dim(\operatorname{im} T) = 3`}</M>, then{" "}
                <M>{String.raw`\dim(\ker T) = ?`}</M>
              </>
            ),
            options: [
              { id: "A", label: "0" },
              { id: "B", label: "2" },
              { id: "C", label: "3" },
              { id: "D", label: "5" },
            ],
            correctId: "B",
            explanation: (
              <>
                Rank-nullity:{" "}
                <M>{String.raw`\dim\ker T + \dim\operatorname{im} T = \dim V = 5`}</M>,
                so <M>{String.raw`\dim\ker T = 5 - 3 = 2`}</M>.
              </>
            ),
          },
        ]}
      />

      <KeyTakeaways title="You should now actually understand…"
        items={[
          <>
            <strong>The mantra:</strong> the columns of a matrix are where the
            basis vectors land. This single sentence makes most of linear
            algebra geometric.
          </>,
          <>
            <strong>Why matrix multiplication is what it is:</strong> it's the
            algebra of composing two linear maps. Everything else about the
            "row-times-column" rule is bookkeeping.
          </>,
          <>
            <strong>Rank-nullity as dimension accounting:</strong> dimensions
            of the domain are either killed (kernel) or preserved (image).
            They cannot be created from nothing.
          </>,
          <>
            <strong>Maps live above their matrices:</strong> a matrix is
            always "the matrix in some basis." Switching basis is a tool, not
            a change of subject.
          </>,
        ]}
      />
    </>
  );
}
