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
import { EigenExplorer } from "@/components/interactive/EigenExplorer";
import { Quiz } from "@/components/quiz/Quiz";

export const toc = [
  { id: "why", label: "1 · Why this matters" },
  { id: "intuition", label: "2 · Intuition first" },
  { id: "definition", label: "3 · Formal definition" },
  { id: "interactive", label: "4 · See it" },
  { id: "characteristic", label: "5 · Characteristic polynomial" },
  { id: "diagonalization", label: "6 · Diagonalization" },
  { id: "multiplicity", label: "7 · Algebraic vs geometric multiplicity" },
  { id: "spectral", label: "8 · Spectral theorem (a peek)" },
  { id: "applications", label: "9 · Why people care" },
  { id: "mistakes", label: "10 · Common mistakes" },
  { id: "recap", label: "11 · Recap" },
  { id: "quiz", label: "12 · Quiz" },
];

export default function EigenvaluesChapter() {
  return (
    <>
      {/* ───────────────────── 1. Why this matters ───────────────────── */}
      <SectionHeading id="why" step="1">
        Why this matters
      </SectionHeading>

      <p>
        Most linear maps look complicated because the natural basis isn't the{" "}
        <em>right</em> basis to look at them. Find the eigenvectors, change
        basis, and the map suddenly looks like a list of independent stretches
        — one stretch per axis. That's it. That's the entire reason
        eigenvalues exist.
      </p>

      <WhyBox label="Why this matters">
        <strong>Eigenvectors are the directions a linear map doesn't tilt.</strong>{" "}
        Along an eigenvector, A simply scales by the eigenvalue. If you can
        find a basis made of eigenvectors, the map becomes <em>diagonal</em>:
        an independent stretching of each axis. That's what diagonalization is,
        and why it's so powerful.
      </WhyBox>

      <p>
        Eigenvalues control: stability of dynamical systems (will trajectories
        blow up or decay?), the asymptotic behaviour of Markov chains, the
        principal axes of a quadratic form, the spectrum of a quantum
        observable, the principal components in PCA, and an enormous number of
        other things. The reason these all reduce to the same problem is that
        they all boil down to "find the directions where a linear map acts
        like multiplication by a scalar."
      </p>

      {/* ───────────────────── 2. Intuition ───────────────────── */}
      <SectionHeading id="intuition" step="2">
        Intuition first
      </SectionHeading>

      <p>
        Pick a 2×2 matrix and watch what it does to a wheel of unit vectors
        — every direction <M>{String.raw`\mathbf{v}`}</M> on the unit circle gets mapped to{" "}
        <M>{String.raw`A\mathbf{v}`}</M>. For most directions{" "}
        <M>{String.raw`\mathbf{v}`}</M>, the image{" "}
        <M>{String.raw`A\mathbf{v}`}</M> points somewhere different — the
        vector has been <em>tilted</em>. But for a small number of special
        directions, <M>{String.raw`A\mathbf{v}`}</M> points in the <em>same
        line</em> as <M>{String.raw`\mathbf{v}`}</M>: it might be longer, shorter, or even
        flipped, but it lies along the same line through the origin.
      </p>

      <p>
        Those special directions are called <strong>eigenvectors</strong>. The
        scaling factor along each one is its <strong>eigenvalue</strong>.
      </p>

      <IntuitionBox label="Intuition" title="Why this is such a strong constraint">
        <p>
          A generic linear map mixes the dimensions of <M>{String.raw`\mathbf{v}`}</M>{" "}
          together: the <em>x</em>-coordinate of{" "}
          <M>{String.raw`A\mathbf{v}`}</M> depends on both the <em>x</em> and{" "}
          <em>y</em> coordinates of <M>{String.raw`\mathbf{v}`}</M>. Eigenvectors are the
          directions where that mixing magically vanishes — A acts on them
          like multiplication by a single number. In a basis of eigenvectors,
          the matrix becomes diagonal, and what looked like a complicated
          interaction between coordinates separates into{" "}
          <M>n</M> independent one-dimensional problems.
        </p>
      </IntuitionBox>

      {/* ───────────────────── 3. Formal definition ───────────────────── */}
      <SectionHeading id="definition" step="3">
        Formal definition
      </SectionHeading>

      <DefinitionBox label="Definition" title="Eigenvalue and eigenvector">
        Let <M>{String.raw`A : V \to V`}</M> be a linear map on a vector space{" "}
        <M>V</M>. A non-zero vector{" "}
        <M>{String.raw`\mathbf{v} \in V`}</M> is an{" "}
        <strong>eigenvector</strong> of <M>A</M> with{" "}
        <strong>eigenvalue</strong> <M>{String.raw`\lambda \in \mathbb{R}`}</M>{" "}
        (or <M>{String.raw`\mathbb{C}`}</M>) if
        <MB>{String.raw`A\mathbf{v} = \lambda\,\mathbf{v}.`}</MB>
        The set of all eigenvectors with eigenvalue <M>\lambda</M> together
        with <M>{String.raw`\mathbf{0}`}</M> is called the{" "}
        <strong>eigenspace</strong>{" "}
        <M>{String.raw`E_\lambda = \ker(A - \lambda I)`}</M>.
      </DefinitionBox>

      <WarningBox label="Common mistake" title="The non-zero requirement is essential">
        <p>
          We exclude <M>{String.raw`\mathbf{v} = \mathbf{0}`}</M> from the definition because{" "}
          <M>{String.raw`A\mathbf{0} = \lambda\mathbf{0}`}</M> holds trivially
          for every <M>\lambda</M>. Including it would make every scalar an
          eigenvalue of every map, which is useless.
        </p>
      </WarningBox>

      <ExampleBox label="Example" title="A worked example">
        <p>
          Take{" "}
          <M>{String.raw`A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}`}</M>.
          Try <M>{String.raw`\mathbf{v} = (1,0)`}</M>:
          <MB>{String.raw`A\mathbf{v} = (2, 0) = 2 \cdot (1, 0).`}</MB>
          So <M>(1,0)</M> is an eigenvector with eigenvalue 2. Now try{" "}
          <M>{String.raw`\mathbf{v} = (1, 1)`}</M>:
          <MB>{String.raw`A\mathbf{v} = (3, 3) = 3 \cdot (1, 1).`}</MB>
          So <M>(1,1)</M> is an eigenvector with eigenvalue 3.
        </p>
      </ExampleBox>

      {/* ───────────────────── 4. Interactive ───────────────────── */}
      <SectionHeading id="interactive" step="4">
        See it
      </SectionHeading>

      <p>
        The dashed blue lines are the eigenvector directions of A. Drag the
        test vector <em>v</em>: see how A bends almost all directions, but
        when you put <em>v</em> on a dashed line, A·<em>v</em> stays on the
        same line — that's the eigenvector property. Try the presets,
        especially "Defective" (which has only one eigenvector direction) and
        "Rotation" (no real eigenvectors at all).
      </p>

      <EigenExplorer />

      {/* ───────────────────── 5. Characteristic polynomial ───────────────────── */}
      <SectionHeading id="characteristic" step="5">
        How to find them: the characteristic polynomial
      </SectionHeading>

      <p>
        Rewriting the eigen equation:
      </p>

      <MB>{String.raw`A\mathbf{v} = \lambda\mathbf{v} \;\;\Longleftrightarrow\;\; (A - \lambda I)\mathbf{v} = \mathbf{0}.`}</MB>

      <p>
        We want a non-zero <M>{String.raw`\mathbf{v}`}</M> in the kernel of{" "}
        <M>{String.raw`A - \lambda I`}</M>. That kernel is non-trivial exactly
        when <M>{String.raw`A - \lambda I`}</M> is non-invertible — i.e., when
        its determinant is zero. So:
      </p>

      <DefinitionBox label="Definition" title="Characteristic polynomial">
        The <strong>characteristic polynomial</strong> of an <M>n \times n</M>{" "}
        matrix <M>A</M> is
        <MB>{String.raw`p_A(\lambda) \;=\; \det(A - \lambda I).`}</MB>
        Its roots are exactly the eigenvalues of <M>A</M>.
      </DefinitionBox>

      <p>
        For a 2×2 matrix this gives a tidy formula. With{" "}
        <M>{String.raw`A = \begin{pmatrix}a&b\\c&d\end{pmatrix}`}</M>:
      </p>

      <MB>{String.raw`p_A(\lambda) = (a - \lambda)(d - \lambda) - bc = \lambda^2 - (a+d)\lambda + (ad - bc) = \lambda^2 - \operatorname{tr}(A)\lambda + \det A.`}</MB>

      <IntuitionBox label="Intuition">
        For 2×2 you don't even need to expand the determinant — the
        characteristic polynomial is always{" "}
        <M>{String.raw`\lambda^2 - \operatorname{tr}(A)\lambda + \det A`}</M>.
        The trace is the sum of the eigenvalues, and the determinant is their
        product. Both facts generalize to <M>n \times n</M>.
      </IntuitionBox>

      <ExampleBox label="Example" title="Compute eigenvalues by hand">
        <p>
          For{" "}
          <M>{String.raw`A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}`}</M>,
          trace = 7 and determinant = 10. So
          <MB>{String.raw`p_A(\lambda) = \lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2).`}</MB>
          Eigenvalues: <M>\lambda = 5, 2</M>.
        </p>
        <p>
          To find the eigenvector for <M>\lambda = 5</M>, solve{" "}
          <M>{String.raw`(A - 5I)\mathbf{v} = \mathbf{0}`}</M>:
          <MB>{String.raw`\begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix}\mathbf{v} = \mathbf{0}.`}</MB>
          Both rows say <M>{String.raw`v_1 = v_2`}</M>, so the eigenvector
          is (any scalar multiple of) <M>(1,1)</M>.
        </p>
        <p>
          For <M>\lambda = 2</M>, the matrix becomes{" "}
          <M>{String.raw`\begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}`}</M>{" "}
          and rows give <M>{String.raw`2v_1 + v_2 = 0`}</M>, so the
          eigenvector is <M>(1, -2)</M>.
        </p>
      </ExampleBox>

      {/* ───────────────────── 6. Diagonalization ───────────────────── */}
      <SectionHeading id="diagonalization" step="6">
        Diagonalization — the payoff
      </SectionHeading>

      <p>
        Suppose A has <M>n</M> linearly independent eigenvectors{" "}
        <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_n`}</M> with
        eigenvalues <M>{String.raw`\lambda_1, \dots, \lambda_n`}</M>. Form the
        matrix <M>P</M> whose columns are these eigenvectors and the diagonal
        matrix <M>{String.raw`D = \operatorname{diag}(\lambda_i)`}</M>. Then:
      </p>

      <MB>{String.raw`A = PDP^{-1}.`}</MB>

      <DefinitionBox label="Definition" title="Diagonalizable">
        A square matrix <M>A</M> is <strong>diagonalizable</strong> if there
        exists an invertible <M>P</M> and a diagonal <M>D</M> such that{" "}
        <M>{String.raw`A = PDP^{-1}`}</M>. Equivalently:{" "}
        <em>A has a basis of eigenvectors.</em>
      </DefinitionBox>

      <IntuitionBox label="Intuition" title="Reading PDP⁻¹">
        <p>
          Read <M>{String.raw`PDP^{-1}\mathbf{x}`}</M> right-to-left:
        </p>
        <ol className="ml-5 list-decimal">
          <li>
            <M>{String.raw`P^{-1}`}</M> rewrites <M>{String.raw`\mathbf{x}`}</M> in the
            eigenvector basis (it asks "how much of each eigenvector are you?").
          </li>
          <li>
            <M>D</M> scales each coordinate independently by the corresponding
            eigenvalue.
          </li>
          <li>
            <M>P</M> converts back to the standard basis.
          </li>
        </ol>
        <p>
          Diagonalization means: in the right basis, A is just a list of
          per-axis stretches — and the right basis is the eigenvectors.
        </p>
      </IntuitionBox>

      <p>
        With this in hand, problems that seemed hard become trivial. To
        compute <M>{String.raw`A^{100}`}</M>:
      </p>

      <MB>{String.raw`A^{100} = (PDP^{-1})^{100} = PD^{100}P^{-1},`}</MB>

      <p>
        and <M>{String.raw`D^{100}`}</M> is just the diagonal of{" "}
        <M>{String.raw`\lambda_i^{100}`}</M>. The hard problem was hiding a
        trivial computation behind the wrong basis.
      </p>

      {/* ───────────────────── 7. Multiplicities ───────────────────── */}
      <SectionHeading id="multiplicity" step="7">
        Algebraic vs geometric multiplicity
      </SectionHeading>

      <p>
        Two different things can be counted for each eigenvalue, and the
        difference matters.
      </p>

      <DefinitionBox label="Definition" title="Algebraic and geometric multiplicity">
        <ul className="ml-5 list-disc">
          <li>
            <strong>Algebraic multiplicity</strong> of <M>\lambda</M> = the
            multiplicity of <M>\lambda</M> as a root of{" "}
            <M>{String.raw`p_A(\lambda)`}</M>.
          </li>
          <li>
            <strong>Geometric multiplicity</strong> of <M>\lambda</M> ={" "}
            <M>{String.raw`\dim E_\lambda = \dim \ker(A - \lambda I)`}</M> —
            the number of independent eigenvectors associated with that
            eigenvalue.
          </li>
        </ul>
      </DefinitionBox>

      <TheoremBox label="Theorem" title="The fundamental inequality">
        For every eigenvalue,
        <MB>{String.raw`1 \;\le\; \text{geom. mult.}(\lambda) \;\le\; \text{alg. mult.}(\lambda).`}</MB>
        A matrix is diagonalizable iff geometric multiplicity equals algebraic
        multiplicity for <em>every</em> eigenvalue (over the appropriate field).
      </TheoremBox>

      <ExampleBox label="Example" title="A defective matrix">
        <p>
          Consider{" "}
          <M>{String.raw`A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}`}</M>.
          The characteristic polynomial is <M>(1 - \lambda)^2</M>, so{" "}
          <M>\lambda = 1</M> with algebraic multiplicity 2.
        </p>
        <p>
          Solving <M>{String.raw`(A - I)\mathbf{v} = \mathbf{0}`}</M> gives{" "}
          <M>{String.raw`\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\mathbf{v} = \mathbf{0}`}</M>,
          so <M>{String.raw`v_2 = 0`}</M> with <M>{String.raw`v_1`}</M> free.
          The eigenspace is <em>one-dimensional</em>: just{" "}
          <M>{String.raw`\operatorname{span}\{(1,0)\}`}</M>. Geometric
          multiplicity is 1, but algebraic multiplicity is 2.
        </p>
        <p>
          So this matrix is <strong>not diagonalizable</strong>. (It is,
          however, <em>almost</em> diagonal — it's already in Jordan form. We'll
          unpack what that means in Chapter 12.)
        </p>
      </ExampleBox>

      <IntuitionBox label="Intuition" title="Why defective matrices exist">
        <p>
          A repeated eigenvalue forces two of the eigenvector directions to
          collide. If the geometry permits two independent directions for the
          same eigenvalue (an entire <em>eigen-plane</em>) you get diagonalizability;
          if the algebra has a double root but the geometry has only one
          direction, the second one has been "lost in the collision" — and the
          matrix can't be reduced past the Jordan block.
        </p>
      </IntuitionBox>

      {/* ───────────────────── 8. Spectral theorem ───────────────────── */}
      <SectionHeading id="spectral" step="8">
        The spectral theorem (a peek)
      </SectionHeading>

      <p>
        Real symmetric matrices behave especially nicely: they're <em>always</em>{" "}
        diagonalizable, and you can do it with an <em>orthonormal</em> basis of
        eigenvectors. This is one of the most important facts in all of
        applied math.
      </p>

      <TheoremBox label="Theorem" title="Spectral theorem (real, finite dim)">
        Let <M>A</M> be a real symmetric <M>n \times n</M> matrix
        (<M>{String.raw`A^\top = A`}</M>). Then:
        <ul className="ml-5 list-disc">
          <li>All eigenvalues of <M>A</M> are real.</li>
          <li>
            Eigenvectors corresponding to <em>distinct</em> eigenvalues are
            orthogonal.
          </li>
          <li>
            There exists an orthonormal basis of <M>{String.raw`\mathbb{R}^n`}</M>{" "}
            consisting of eigenvectors of <M>A</M>. Equivalently:{" "}
            <M>{String.raw`A = Q D Q^\top`}</M> with <M>Q</M> orthogonal and{" "}
            <M>D</M> diagonal.
          </li>
        </ul>
      </TheoremBox>

      <p>
        This single theorem powers principal component analysis, the singular
        value decomposition, classification of quadratic forms, and almost
        every "diagonalize this nice matrix" technique you'll see in the rest
        of the subject. We'll prove it carefully in Chapter 12.
      </p>

      {/* ───────────────────── 9. Applications ───────────────────── */}
      <SectionHeading id="applications" step="9">
        Why people actually care
      </SectionHeading>

      <ul className="ml-6 list-disc">
        <li>
          <strong>Dynamical systems:</strong> the long-term behavior of{" "}
          <M>{String.raw`\mathbf{x}_{n+1} = A\mathbf{x}_n`}</M> is governed by
          the eigenvalue with the largest magnitude. If <M>|\lambda| &gt; 1</M>{" "}
          things blow up; if <M>|\lambda| &lt; 1</M> they decay.
        </li>
        <li>
          <strong>Differential equations:</strong> the solution to{" "}
          <M>{String.raw`\dot{\mathbf{x}} = A\mathbf{x}`}</M> is{" "}
          <M>{String.raw`e^{At}\mathbf{x}_0`}</M>, and{" "}
          <M>{String.raw`e^{At} = P\,\operatorname{diag}(e^{\lambda_i t})\,P^{-1}`}</M>{" "}
          when A is diagonalizable.
        </li>
        <li>
          <strong>PCA:</strong> the eigenvectors of the covariance matrix are
          the directions of maximum variance — the "principal components" of
          your data. The eigenvalues say how much variance each direction
          accounts for.
        </li>
        <li>
          <strong>Quantum mechanics:</strong> observables are self-adjoint
          operators; their eigenvalues are the possible measurement outcomes;
          their eigenvectors are the corresponding states.
        </li>
        <li>
          <strong>Google PageRank:</strong> rank vector = the dominant
          eigenvector of a (modified) link matrix.
        </li>
      </ul>

      {/* ───────────────────── 10. Common mistakes ───────────────────── */}
      <SectionHeading id="mistakes" step="10">
        Common mistakes
      </SectionHeading>

      <WarningBox label="Common mistake" title="Calling 0 an eigenvector">
        Eigenvectors are non-zero by definition. Eigen<em>values</em> can be
        zero — and a zero eigenvalue is exactly the statement that A has a
        non-trivial kernel.
      </WarningBox>

      <WarningBox label="Common mistake" title="Confusing 'has no real eigenvalues' with 'has no eigenvectors'">
        A real rotation matrix (other than ±I) has no <em>real</em>{" "}
        eigenvalues, but over <M>{String.raw`\mathbb{C}`}</M> it does — they're
        complex conjugates on the unit circle, and the corresponding complex
        eigenvectors live in <M>{String.raw`\mathbb{C}^2`}</M>. Always say which
        field you're working over.
      </WarningBox>

      <WarningBox label="Common mistake" title="Assuming every matrix is diagonalizable">
        <p>
          Defective matrices exist, even with all-real entries. Whenever your
          analysis depends on <M>{String.raw`A = PDP^{-1}`}</M> you need to
          either prove or assume diagonalizability. Symmetric matrices (real)
          and normal matrices (complex) are always safe; general matrices are
          not.
        </p>
      </WarningBox>

      <WarningBox label="Common mistake" title="Confusing eigen-decomposition with SVD">
        Eigen-decomposition needs A square and (usually) diagonalizable; the
        eigenvectors don't have to be orthogonal. SVD works for{" "}
        <em>any</em> rectangular matrix and gives orthonormal vectors on
        both sides. They are different decompositions and they coincide only
        for symmetric positive semi-definite matrices.
      </WarningBox>

      {/* ───────────────────── 11. Recap ───────────────────── */}
      <SectionHeading id="recap" step="11">
        Quick recap
      </SectionHeading>

      <RecapBox label="Recap">
        <ul className="ml-5 list-disc">
          <li>
            <strong>Eigenvector = direction A doesn't tilt</strong>;{" "}
            <strong>eigenvalue = the scaling along that direction</strong>.
            Definition:{" "}
            <M>{String.raw`A\mathbf{v} = \lambda\mathbf{v}`}</M> with{" "}
            <M>{String.raw`\mathbf{v} \ne \mathbf{0}`}</M>.
          </li>
          <li>
            <strong>Find them via the characteristic polynomial:</strong>{" "}
            <M>{String.raw`\det(A - \lambda I) = 0`}</M> gives the
            eigenvalues; for each one, solving{" "}
            <M>{String.raw`(A - \lambda I)\mathbf{v} = 0`}</M> gives the
            eigenvectors.
          </li>
          <li>
            <strong>Diagonalization</strong> rewrites <M>A</M> in a basis of
            eigenvectors so that it becomes a diagonal matrix of eigenvalues.
            That makes powers, exponentials, and many other operations
            trivial.
          </li>
          <li>
            <strong>Algebraic ≥ geometric multiplicity.</strong> When equality
            fails, the matrix is defective and Jordan blocks appear.
          </li>
          <li>
            <strong>Symmetric matrices are extra nice:</strong> they're always
            diagonalizable, with an <em>orthonormal</em> basis of real
            eigenvectors. That's the spectral theorem, the foundation of so
            much of applied math.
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
                Find the eigenvalues of{" "}
                <M>{String.raw`A = \begin{pmatrix} 5 & 4 \\ 1 & 2 \end{pmatrix}`}</M>.
              </>
            ),
            options: [
              { id: "A", label: "1 and 6" },
              { id: "B", label: "2 and 5" },
              { id: "C", label: "−1 and 6" },
              { id: "D", label: "0 and 7" },
            ],
            correctId: "A",
            explanation: (
              <>
                trace = 7, det = 6, so{" "}
                <M>{String.raw`\lambda^2 - 7\lambda + 6 = (\lambda-1)(\lambda-6) = 0`}</M>.
              </>
            ),
          },
          {
            id: "q2",
            prompt: (
              <>
                Which statement is true of every real{" "}
                <em>symmetric</em> matrix?
              </>
            ),
            options: [
              { id: "A", label: "All eigenvalues are positive." },
              { id: "B", label: "It is always invertible." },
              { id: "C", label: "It has an orthonormal basis of real eigenvectors." },
              { id: "D", label: "It always has 2n eigenvectors." },
            ],
            correctId: "C",
            explanation: (
              <>
                That's the spectral theorem. Real symmetric ⇒ all eigenvalues
                real, eigenvectors of distinct eigenvalues orthogonal, full
                orthonormal eigenbasis exists.
              </>
            ),
          },
          {
            id: "q3",
            prompt: (
              <>
                A 3×3 matrix has characteristic polynomial{" "}
                <M>{String.raw`(\lambda - 2)^2(\lambda - 5)`}</M>. Which of the
                following <strong>must</strong> be true?
              </>
            ),
            options: [
              { id: "A", label: "The matrix is diagonalizable." },
              { id: "B", label: "The matrix is not invertible." },
              {
                id: "C",
                label: "The eigenvalue 2 has algebraic multiplicity 2 and geometric multiplicity at most 2.",
              },
              { id: "D", label: "It has at most one eigenvector for λ = 5." },
            ],
            correctId: "C",
            explanation: (
              <>
                The geometric multiplicity is at least 1 and at most the
                algebraic multiplicity (2). Without more information we can't
                say which. Diagonalizability isn't forced; the determinant{" "}
                <M>{String.raw`= 2 \cdot 2 \cdot 5 = 20 \ne 0`}</M>, so the
                matrix is invertible.
              </>
            ),
          },
          {
            id: "q4",
            prompt: (
              <>
                If <M>{String.raw`A = PDP^{-1}`}</M> with{" "}
                <M>{String.raw`D = \operatorname{diag}(2, 3)`}</M>, what is{" "}
                <M>{String.raw`A^{10}`}</M>?
              </>
            ),
            options: [
              { id: "A", label: <><M>{String.raw`P \cdot \operatorname{diag}(20, 30) \cdot P^{-1}`}</M></> },
              { id: "B", label: <><M>{String.raw`P \cdot \operatorname{diag}(1024, 59049) \cdot P^{-1}`}</M></> },
              { id: "C", label: <><M>{String.raw`P^{10} D P^{-10}`}</M></> },
              { id: "D", label: <>It cannot be computed without knowing P.</> },
            ],
            correctId: "B",
            explanation: (
              <>
                <M>{String.raw`A^{10} = PD^{10}P^{-1}`}</M> and{" "}
                <M>{String.raw`D^{10} = \operatorname{diag}(2^{10}, 3^{10}) = \operatorname{diag}(1024, 59049)`}</M>.
              </>
            ),
          },
        ]}
      />

      <KeyTakeaways title="You should now actually understand…"
        items={[
          <>
            <strong>The mental picture:</strong> eigenvectors are the
            directions an operator doesn't tilt; eigenvalues are the
            stretching factors along them.
          </>,
          <>
            <strong>Why diagonalization is magic:</strong> in the right basis,
            a complicated matrix is just a list of one-dimensional stretches.
            Powers, exponentials, and many other questions become trivial.
          </>,
          <>
            <strong>Defective matrices warn you:</strong> not every matrix has
            an eigenbasis. When algebraic multiplicity exceeds geometric
            multiplicity, you need Jordan form instead.
          </>,
          <>
            <strong>Symmetric matrices are the "best case":</strong> always
            diagonalizable, always orthogonal eigenvectors, always real
            eigenvalues. Almost every applied use of eigenvalues is built on
            this.
          </>,
        ]}
      />
    </>
  );
}
