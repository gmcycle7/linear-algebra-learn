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
import { DeterminantVisualizer } from "@/components/interactive/DeterminantVisualizer";
import { Quiz } from "@/components/quiz/Quiz";

export const toc = [
  { id: "why", label: "1 · Why this matters" },
  { id: "intuition", label: "2 · Intuition first" },
  { id: "definition", label: "3 · Three equivalent definitions" },
  { id: "interactive", label: "4 · Watch the area" },
  { id: "properties", label: "5 · Properties from geometry" },
  { id: "compute", label: "6 · How to compute" },
  { id: "invertibility", label: "7 · The invertibility test" },
  { id: "product-rule", label: "8 · det(AB) = det(A)·det(B)" },
  { id: "higher-d", label: "9 · Higher dimensions" },
  { id: "mistakes", label: "10 · Common mistakes" },
  { id: "recap", label: "11 · Recap" },
  { id: "quiz", label: "12 · Quiz" },
];

export default function DeterminantsChapter() {
  return (
    <>
      {/* ───────────────────── 1. Why this matters ───────────────────── */}
      <SectionHeading id="why" step="1">
        Why this matters
      </SectionHeading>

      <p>
        The determinant gets a bad reputation: in school it's introduced as a
        bewildering alternating sum, and you compute it without ever being
        told <em>what it means</em>. So let's fix that first, before any
        formula.
      </p>

      <WhyBox label="Why this matters">
        <strong>The determinant is a single number that tells you how much
        a linear map stretches volumes — and whether it flips orientation.</strong>{" "}
        Every algebraic property you'll ever prove about determinants is a
        consequence of that geometric fact.
      </WhyBox>

      <p>
        Once you read the determinant geometrically, you understand instantly
        why <M>\det A = 0</M> means "not invertible" (you've crushed a
        positive volume to zero), why <M>\det(AB) = \det A \cdot \det B</M>{" "}
        (apply two scaling factors in a row), and why a triangular matrix's
        determinant is the product of its diagonal entries (the diagonal{" "}
        <em>are</em> the per-axis stretches).
      </p>

      {/* ───────────────────── 2. Intuition ───────────────────── */}
      <SectionHeading id="intuition" step="2">
        Intuition first
      </SectionHeading>

      <p>
        Picture the unit square in the plane: corners at <M>(0,0)</M>,{" "}
        <M>(1,0)</M>, <M>(1,1)</M>, <M>(0,1)</M>. Its area is 1. Apply a
        2×2 matrix <M>A</M> to all of its points, and that square becomes a{" "}
        <em>parallelogram</em> — the corners go to <M>{String.raw`A\hat{\imath}`}</M>{" "}
        and <M>{String.raw`A\hat{\jmath}`}</M>, which are the columns of A.
      </p>

      <p>
        Question: <strong>what's the area of that parallelogram?</strong>
      </p>

      <p className="text-lg font-semibold">
        Answer: <M>{String.raw`|\det A|`}</M>.
      </p>

      <IntuitionBox label="Intuition" title="The full geometric meaning">
        <ul className="ml-5 list-disc">
          <li>
            <strong>Magnitude</strong> of <M>\det A</M> = the factor by which
            areas (in 2D) or volumes (in <M>n</M>D) get scaled.
          </li>
          <li>
            <strong>Sign</strong> of <M>\det A</M>: positive if orientation is
            preserved (the parallelogram has the "same handedness" as the
            original square), negative if it's been flipped (mirror-imaged).
          </li>
          <li>
            <strong>Zero</strong> <M>\det A</M>: the entire space has been
            collapsed onto something lower-dimensional — a line (in 2D), a
            plane (in 3D). At least one dimension has been killed.
          </li>
        </ul>
      </IntuitionBox>

      {/* ───────────────────── 3. Three definitions ───────────────────── */}
      <SectionHeading id="definition" step="3">
        Three equivalent definitions
      </SectionHeading>

      <p>
        The determinant can be defined three different ways, each useful in
        different situations. They all give the same number.
      </p>

      <DefinitionBox label="Definition" title="Definition 1 — geometric (the meaning)">
        For a linear map{" "}
        <M>{String.raw`A : \mathbb{R}^n \to \mathbb{R}^n`}</M>, the
        determinant <M>\det A</M> is the unique real number such that for
        every measurable region <M>S</M>,
        <MB>{String.raw`\operatorname{vol}(A(S)) = |\det A| \cdot \operatorname{vol}(S),`}</MB>
        with the sign of <M>\det A</M> recording whether <M>A</M> preserves
        orientation.
      </DefinitionBox>

      <DefinitionBox label="Definition" title="Definition 2 — axiomatic (Leibniz / Weyl)">
        <M>\det</M> is the unique function on <M>n \times n</M> matrices that is
        <ol className="ml-6 list-decimal">
          <li>
            <strong>multilinear</strong> in each column (linear if you fix all
            other columns),
          </li>
          <li>
            <strong>alternating</strong> — swapping two columns flips the
            sign,
          </li>
          <li>
            <strong>normalized</strong>: <M>\det I = 1</M>.
          </li>
        </ol>
      </DefinitionBox>

      <DefinitionBox label="Definition" title="Definition 3 — explicit formula (Leibniz)">
        For an <M>n \times n</M> matrix <M>{String.raw`A = (a_{ij})`}</M>:
        <MB>{String.raw`\det A = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^n a_{i,\sigma(i)}.`}</MB>
        For 2×2 this collapses to <M>{String.raw`a_{11}a_{22} - a_{12}a_{21}`}</M>;
        for 3×3 it gives the familiar 6-term sum.
      </DefinitionBox>

      <p>
        The first definition is the meaning. The second is the cleanest tool
        for proofs (every property of determinants follows from those three
        axioms). The third is what you'd actually compute by hand for very
        small matrices.
      </p>

      {/* ───────────────────── 4. Interactive ───────────────────── */}
      <SectionHeading id="interactive" step="4">
        Watch the area
      </SectionHeading>

      <p>
        Tweak the four entries of A. The dashed gray square is the unit square;
        the colored shape is its image under A. The number underneath is{" "}
        <M>\det A</M> — and it really is the signed area of that
        parallelogram.
      </p>

      <DeterminantVisualizer />

      <p>Things to try:</p>

      <ul className="ml-6 list-disc">
        <li>
          Set <M>A</M> to the identity. Verify the area is 1 — the square
          hasn't moved.
        </li>
        <li>
          Make <M>A</M> a pure scaling{" "}
          <M>{String.raw`A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}`}</M>:
          area becomes 6 (= <M>2 \cdot 3</M>), and the parallelogram is just a
          rectangle.
        </li>
        <li>
          Make a shear (set <M>b = 1</M>): the determinant stays at 1, even
          though the square has visibly moved! A shear preserves area.
        </li>
        <li>
          Now collapse the columns by making them parallel: the area drops to
          0 and the parallelogram degenerates to a segment.
        </li>
      </ul>

      {/* ───────────────────── 5. Properties from geometry ───────────────────── */}
      <SectionHeading id="properties" step="5">
        Algebraic properties — straight from the geometry
      </SectionHeading>

      <p>
        Once you've accepted that <M>|\det A|</M> is "the area scaling
        factor," you can re-derive every standard fact about determinants
        without ever opening a textbook.
      </p>

      <TheoremBox label="Theorem" title="Properties of det">
        <ol className="ml-6 list-decimal">
          <li>
            <strong>Identity:</strong> <M>\det I = 1</M> — the unit square
            doesn't move, so its area scales by 1.
          </li>
          <li>
            <strong>Multiplicativity:</strong>{" "}
            <M>\det(AB) = \det A \cdot \det B</M> — apply <M>B</M> first
            (scales by <M>\det B</M>), then <M>A</M> (scales by{" "}
            <M>\det A</M>); total is the product.
          </li>
          <li>
            <strong>Inverse:</strong>{" "}
            <M>{String.raw`\det(A^{-1}) = (\det A)^{-1}`}</M> — undoing a
            scaling factor of <M>k</M> requires scaling by <M>1/k</M>.
          </li>
          <li>
            <strong>Triangular shortcut:</strong> for an upper- or
            lower-triangular matrix, <M>\det A</M> is the product of the
            diagonal — the off-diagonal entries are shears, which don't
            change area.
          </li>
          <li>
            <strong>Row swap flips sign:</strong> swapping two rows reflects
            the parallelogram, reversing orientation.
          </li>
          <li>
            <strong>Scaling a row scales det:</strong> multiplying one row by{" "}
            <M>c</M> multiplies <M>\det A</M> by <M>c</M> — you've stretched
            one direction by an extra factor of <M>c</M>.
          </li>
          <li>
            <strong>Adding a multiple of one row to another:</strong>{" "}
            unchanged. A row operation of this kind is a shear, and shears
            preserve area.
          </li>
          <li>
            <strong>Transpose:</strong> <M>{String.raw`\det A^\top = \det A`}</M>{" "}
            — surprising at first; deserves a separate proof.
          </li>
        </ol>
      </TheoremBox>

      {/* ───────────────────── 6. Computation ───────────────────── */}
      <SectionHeading id="compute" step="6">
        Three ways to compute det
      </SectionHeading>

      <p>
        For a 2×2 matrix you just memorize{" "}
        <M>{String.raw`\det\begin{pmatrix}a&b\\c&d\end{pmatrix} = ad - bc`}</M>{" "}
        and you're done. For larger matrices there are three sane strategies:
      </p>

      <h4 className="mt-6 font-semibold text-fg">A. Cofactor expansion</h4>
      <p>
        Expand along any row or column. For the <em>i</em>-th row:
      </p>
      <MB>{String.raw`\det A \;=\; \sum_{j=1}^{n} (-1)^{i+j}\, a_{ij}\, \det M_{ij},`}</MB>
      <p>
        where <M>{String.raw`M_{ij}`}</M> is the <M>(n-1)\times(n-1)</M> matrix
        obtained by deleting row <M>i</M> and column <M>j</M>. Use this when
        the matrix has a row or column with several zeros (the zero terms
        vanish entirely).
      </p>

      <h4 className="mt-6 font-semibold text-fg">B. Row reduction</h4>
      <p>
        Apply Gaussian elimination, tracking row operations:
      </p>
      <ul className="ml-6 list-disc">
        <li>Adding a multiple of one row to another doesn't change <M>\det</M>.</li>
        <li>Swapping rows flips the sign.</li>
        <li>Scaling a row by <M>c</M> multiplies <M>\det</M> by <M>c</M>.</li>
      </ul>
      <p>
        Reduce to upper-triangular form, take the product of the diagonal, and
        adjust for any row swaps and scalings you did. This is the only
        practical way to compute determinants of large matrices.
      </p>

      <h4 className="mt-6 font-semibold text-fg">C. The 2×2 / 3×3 formulas</h4>
      <p>
        For the smallest cases, the closed-form expressions are fastest:
      </p>
      <MB>{String.raw`\det\begin{pmatrix}a&b\\c&d\end{pmatrix} = ad - bc.`}</MB>
      <MB>{String.raw`\det\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg).`}</MB>

      <ExampleBox label="Example" title="Worked computation">
        <p>
          Compute{" "}
          <M>{String.raw`\det\begin{pmatrix} 2 & 1 & 3 \\ 0 & 4 & -1 \\ 0 & 0 & 5 \end{pmatrix}`}</M>.
        </p>
        <p>
          The matrix is upper-triangular, so the determinant is the product
          of the diagonal: <M>{String.raw`2 \cdot 4 \cdot 5 = 40`}</M>. No
          cofactor expansion needed.
        </p>
      </ExampleBox>

      {/* ───────────────────── 7. Invertibility ───────────────────── */}
      <SectionHeading id="invertibility" step="7">
        det A = 0 ⇔ A is not invertible
      </SectionHeading>

      <TheoremBox label="Theorem" title="The invertibility test">
        For a square matrix <M>A</M>, the following are equivalent:
        <ol className="ml-6 list-decimal">
          <li><M>A</M> is invertible.</li>
          <li><M>\det A \ne 0</M>.</li>
          <li>The columns of <M>A</M> are linearly independent.</li>
          <li>The rows of <M>A</M> are linearly independent.</li>
          <li><M>{String.raw`A\mathbf{x} = \mathbf{0}`}</M> has only the trivial solution.</li>
          <li><M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M> has a unique solution for every <M>{String.raw`\mathbf{b}`}</M>.</li>
          <li><M>{String.raw`\ker A = \{\mathbf{0}\}`}</M>.</li>
          <li><M>{String.raw`\operatorname{rank}(A) = n`}</M>.</li>
        </ol>
      </TheoremBox>

      <ProofBox label="Proof" title="Why det A = 0 ⇒ not invertible (geometric)">
        <p>
          If <M>\det A = 0</M>, then <M>A</M> sends the unit cube to a region
          of zero volume — it's collapsed onto a lower-dimensional flat. Two
          distinct points of the cube must therefore land on the same image
          point (otherwise the image would be a full <M>n</M>-dimensional
          shape with positive volume). So <M>A</M> isn't injective, hence not
          invertible.
        </p>
      </ProofBox>

      {/* ───────────────────── 8. Product rule ───────────────────── */}
      <SectionHeading id="product-rule" step="8">
        det(AB) = det(A)·det(B)
      </SectionHeading>

      <p>
        Algebraically this is a slog to prove. Geometrically it's almost
        trivial.
      </p>

      <ProofBox label="Proof" title="The geometric proof">
        <p>
          Take any region <M>S</M>. Apply <M>B</M>; volume becomes{" "}
          <M>{String.raw`|\det B| \cdot \operatorname{vol}(S)`}</M>. Then apply <M>A</M>;
          volume becomes{" "}
          <M>{String.raw`|\det A| \cdot |\det B| \cdot \operatorname{vol}(S)`}</M>.
          But the composition <M>AB</M> applied directly to <M>S</M> gives a
          region of volume{" "}
          <M>{String.raw`|\det(AB)| \cdot \operatorname{vol}(S)`}</M>. Equating,
          <MB>{String.raw`|\det(AB)| = |\det A| \cdot |\det B|.`}</MB>
          For the sign, note that orientation gets flipped exactly when one
          of <M>A, B</M> reverses orientation (or both — and two flips cancel).
          That is exactly the sign rule. So{" "}
          <M>{String.raw`\det(AB) = \det A \cdot \det B`}</M> with sign and all.
        </p>
      </ProofBox>

      <p>
        This is a pattern you should aim for in linear algebra: <em>read</em>{" "}
        an algebraic identity geometrically and the proof is no longer a
        labour of grinding through indices.
      </p>

      {/* ───────────────────── 9. Higher dimensions ───────────────────── */}
      <SectionHeading id="higher-d" step="9">
        Higher dimensions
      </SectionHeading>

      <p>
        Everything we've said in 2D works the same in 3D and beyond. In{" "}
        <M>{String.raw`\mathbb{R}^3`}</M>, the unit cube becomes a{" "}
        <em>parallelepiped</em> with sides equal to the columns of <M>A</M>.
        Its <em>signed volume</em> is <M>\det A</M>. In{" "}
        <M>{String.raw`\mathbb{R}^n`}</M>, it's the signed{" "}
        <M>n</M>-dimensional volume of an <M>n</M>-parallelotope.
      </p>

      <p>
        The sign convention says: an <em>orientation</em> on{" "}
        <M>{String.raw`\mathbb{R}^n`}</M> is a choice of "right-handed" basis.
        Linear maps that preserve right-handedness have positive determinant;
        those that swap to left-handed have negative determinant.
      </p>

      {/* ───────────────────── 10. Common mistakes ───────────────────── */}
      <SectionHeading id="mistakes" step="10">
        Common mistakes
      </SectionHeading>

      <WarningBox label="Common mistake" title="Thinking det is linear">
        <M>{String.raw`\det(A + B) \ne \det A + \det B`}</M> in general. The
        determinant is multilinear (linear in <em>each column when the others
        are fixed</em>), but it is most certainly not linear as a function of
        the whole matrix.
      </WarningBox>

      <WarningBox label="Common mistake" title="Forgetting the sign of swaps">
        Computing by row reduction without tracking sign flips is the most
        common arithmetic error in determinant problems. Each swap flips the
        sign — write it down as you go.
      </WarningBox>

      <WarningBox label="Common mistake" title="Confusing |det A| with det A">
        <p>
          The <em>area scaling factor</em> is <M>|\det A|</M>. The determinant
          itself can be negative — that information about orientation is lost
          if you take absolute values too early.
        </p>
      </WarningBox>

      {/* ───────────────────── 11. Recap ───────────────────── */}
      <SectionHeading id="recap" step="11">
        Quick recap
      </SectionHeading>

      <RecapBox label="Recap">
        <ul className="ml-5 list-disc">
          <li>
            <strong>Geometric meaning:</strong> <M>\det A</M> is the signed
            volume of the parallelepiped spanned by the columns of A — i.e.,
            the signed scaling factor that A applies to volume.
          </li>
          <li>
            <strong>The invertibility test:</strong> <M>\det A = 0</M> exactly
            when A collapses dimension. Equivalently, exactly when columns are
            dependent / null space is non-trivial / rank is deficient.
          </li>
          <li>
            <strong>Multiplicativity:</strong>{" "}
            <M>\det(AB) = \det A \cdot \det B</M> because volumes scale by the
            product of two consecutive scalings.
          </li>
          <li>
            <strong>Computation:</strong> 2×2 has a closed form, larger sizes
            are best done by row reduction. Cofactor expansion is for
            sparse-row situations or proofs.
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
            prompt: <>What does <M>\det A = -3</M> tell you about the linear map A?</>,
            options: [
              { id: "A", label: "A scales areas by 3 and reverses orientation." },
              { id: "B", label: "A is not invertible." },
              { id: "C", label: "A is a rotation by 180°." },
              { id: "D", label: "Three eigenvalues of A are negative." },
            ],
            correctId: "A",
            explanation: (
              <>
                <M>{String.raw`|\det A| = 3`}</M> ⇒ areas multiply by 3. The
                negative sign ⇒ orientation flips.
              </>
            ),
          },
          {
            id: "q2",
            prompt: (
              <>
                Compute{" "}
                <M>{String.raw`\det\begin{pmatrix} 1 & 2 & 0 \\ 0 & 3 & 0 \\ 5 & 6 & 4 \end{pmatrix}`}</M>.
              </>
            ),
            options: [
              { id: "A", label: "0" },
              { id: "B", label: "12" },
              { id: "C", label: "−12" },
              { id: "D", label: "24" },
            ],
            correctId: "B",
            explanation: (
              <>
                Expand along the third column: only the (3,3) entry survives.
                The cofactor is{" "}
                <M>{String.raw`(-1)^{3+3}\,\det\begin{pmatrix}1&2\\0&3\end{pmatrix} = 3`}</M>,
                so the answer is <M>{String.raw`4 \cdot 3 = 12`}</M>.
              </>
            ),
          },
          {
            id: "q3",
            prompt: (
              <>
                Which of these row operations does <strong>not</strong> change
                the determinant?
              </>
            ),
            options: [
              { id: "A", label: "Swap two rows." },
              { id: "B", label: "Multiply a row by 2." },
              { id: "C", label: "Add 5 times row 1 to row 3." },
              { id: "D", label: "Multiply the whole matrix by 2." },
            ],
            correctId: "C",
            explanation: (
              <>
                Adding a multiple of one row to another is a shear, which
                preserves volume. Swapping flips the sign. Scaling a row by
                2 doubles det. Scaling the entire <M>n \times n</M> matrix by
                2 multiplies det by <M>2^n</M>.
              </>
            ),
          },
          {
            id: "q4",
            prompt: <>If A is a 4×4 matrix with <M>\det A = 5</M>, what is <M>{String.raw`\det(2A)`}</M>?</>,
            options: [
              { id: "A", label: "10" },
              { id: "B", label: "40" },
              { id: "C", label: "80" },
              { id: "D", label: "Can't be determined." },
            ],
            correctId: "C",
            explanation: (
              <>
                Multiplying <em>each</em> of the 4 columns by 2 multiplies the
                determinant by <M>{String.raw`2^4 = 16`}</M>: so{" "}
                <M>{String.raw`\det(2A) = 16 \cdot 5 = 80`}</M>.
              </>
            ),
          },
        ]}
      />

      <KeyTakeaways title="You should now actually understand…"
        items={[
          <>
            <strong>Determinant = signed volume scaling.</strong> Forget the
            formula; this is the meaning, and every property follows from it.
          </>,
          <>
            <strong>det A = 0 means dimension was killed.</strong> That's why
            it's the universal test for non-invertibility — and why it shows
            up everywhere a "degeneracy" condition is needed.
          </>,
          <>
            <strong>The product rule is obvious geometrically:</strong> two
            consecutive scalings multiply. Algebra catches up later.
          </>,
          <>
            <strong>Why row operations behave the way they do:</strong> swap
            = reflection, scale = stretch, addition = shear. Volume reacts to
            each accordingly.
          </>,
        ]}
      />
    </>
  );
}
