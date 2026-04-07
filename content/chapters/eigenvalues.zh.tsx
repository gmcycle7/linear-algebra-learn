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
  { id: "why", label: "1 · 為什麼重要" },
  { id: "intuition", label: "2 · 直覺優先" },
  { id: "definition", label: "3 · 嚴謹定義" },
  { id: "interactive", label: "4 · 看它出現" },
  { id: "characteristic", label: "5 · 特徵多項式" },
  { id: "diagonalization", label: "6 · 對角化" },
  { id: "multiplicity", label: "7 · 代數重數 vs 幾何重數" },
  { id: "spectral", label: "8 · 譜定理(預覽)" },
  { id: "applications", label: "9 · 為什麼大家在乎" },
  { id: "mistakes", label: "10 · 常見錯誤" },
  { id: "recap", label: "11 · 回顧" },
  { id: "quiz", label: "12 · 測驗" },
];

export default function EigenvaluesChapterZh() {
  return (
    <>
      {/* 1. 為什麼重要 */}
      <SectionHeading id="why" step="1">
        為什麼重要
      </SectionHeading>

      <p>
        大多數線性映射看起來複雜,只是因為「自然的 basis」剛好不是<em>看它</em>的對的 basis。
        把特徵向量找出來、換 basis,映射突然變成一張「各方向獨立拉伸」的清單——
        每個軸一個拉伸倍數。就這樣。這就是特徵值存在的全部原因。
      </p>

      <WhyBox label="為什麼重要">
        <strong>特徵向量是線性映射不會「轉向」的方向。</strong>{" "}
        在特徵向量上,A 只是用特徵值縮放它。如果你能找到一組由特徵向量組成的 basis,
        那映射就變成<em>對角的</em>:對每個軸獨立地拉伸。這就是對角化在做的事,以及它為什麼這麼強大。
      </WhyBox>

      <p>
        特徵值控制著:動力系統的穩定性(軌跡會炸掉還是衰減?)、Markov 鏈的長期行為、
        二次型的主軸、量子可觀測量的譜、PCA 的主成分,以及非常多其他東西。
        它們之所以可以被歸結為同一個問題,是因為它們都歸結到
        「找出線性映射在哪些方向上的作用就像乘以一個 scalar」這件事。
      </p>

      {/* 2. 直覺 */}
      <SectionHeading id="intuition" step="2">
        直覺優先
      </SectionHeading>

      <p>
        挑一個 2×2 矩陣,看它對單位圓上每一個方向做了什麼——
        每個方向 <M>{String.raw`\mathbf{v}`}</M> 都被送到 <M>{String.raw`A\mathbf{v}`}</M>。
        對大多數方向 <M>{String.raw`\mathbf{v}`}</M>,像{" "}
        <M>{String.raw`A\mathbf{v}`}</M> 指向不同的地方——向量被<em>傾斜</em>了。
        但對一小撮特殊方向,<M>{String.raw`A\mathbf{v}`}</M> 跟 <M>{String.raw`\mathbf{v}`}</M>{" "}
        在<em>同一條線上</em>:它可能比較長、比較短,甚至被翻轉,但仍然落在同一條過原點的直線上。
      </p>

      <p>
        這些特殊方向就叫做<strong>特徵向量</strong>,各自的縮放倍數叫做<strong>特徵值</strong>。
      </p>

      <IntuitionBox label="直覺" title="這是個多強的限制">
        <p>
          一個一般的線性映射會把 <M>{String.raw`\mathbf{v}`}</M> 的各個維度混在一起:
          <M>{String.raw`A\mathbf{v}`}</M> 的 x 座標既依賴於 <M>{String.raw`\mathbf{v}`}</M> 的 x,
          又依賴於 y。特徵向量是這種「混合」奇蹟般消失的方向——
          A 在它們上面就像乘以一個單一的數字。在特徵向量 basis 下,矩陣變成對角的,
          原本看起來像座標之間的複雜互動,被分解成 <M>{String.raw`n`}</M> 個獨立的一維問題。
        </p>
      </IntuitionBox>

      {/* 3. 定義 */}
      <SectionHeading id="definition" step="3">
        嚴謹定義
      </SectionHeading>

      <DefinitionBox label="定義" title="特徵值與特徵向量">
        設 <M>{String.raw`A : V \to V`}</M> 是向量空間 <M>{String.raw`V`}</M> 上的線性映射。
        一個非零向量 <M>{String.raw`\mathbf{v} \in V`}</M> 是 <M>{String.raw`A`}</M> 的
        <strong>特徵向量</strong>,對應<strong>特徵值</strong>{" "}
        <M>{String.raw`\lambda \in \mathbb{R}`}</M>(或 <M>{String.raw`\mathbb{C}`}</M>),
        如果
        <MB>{String.raw`A\mathbf{v} = \lambda\,\mathbf{v}.`}</MB>
        所有特徵值為 <M>{String.raw`\lambda`}</M> 的特徵向量,加上 <M>{String.raw`\mathbf{0}`}</M>,
        合起來叫做<strong>特徵空間</strong>{" "}
        <M>{String.raw`E_\lambda = \ker(A - \lambda I)`}</M>。
      </DefinitionBox>

      <WarningBox label="常見錯誤" title="排除零向量是必要的">
        <p>
          我們在定義裡排除 <M>{String.raw`\mathbf{v} = \mathbf{0}`}</M>,因為{" "}
          <M>{String.raw`A\mathbf{0} = \lambda\mathbf{0}`}</M> 對所有{" "}
          <M>{String.raw`\lambda`}</M> 都自動成立。如果把它包進來,每個 scalar 都會是
          每個映射的特徵值,完全沒有用。
        </p>
      </WarningBox>

      <ExampleBox label="例題" title="一個範例">
        <p>
          取 <M>{String.raw`A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}`}</M>。
          試 <M>{String.raw`\mathbf{v} = (1,0)`}</M>:
          <MB>{String.raw`A\mathbf{v} = (2, 0) = 2 \cdot (1, 0).`}</MB>
          所以 <M>{String.raw`(1,0)`}</M> 是特徵值 2 的特徵向量。
          再試 <M>{String.raw`\mathbf{v} = (1, 1)`}</M>:
          <MB>{String.raw`A\mathbf{v} = (3, 3) = 3 \cdot (1, 1).`}</MB>
          所以 <M>{String.raw`(1,1)`}</M> 是特徵值 3 的特徵向量。
        </p>
      </ExampleBox>

      {/* 4. 互動 */}
      <SectionHeading id="interactive" step="4">
        看它出現
      </SectionHeading>

      <p>
        虛線藍色的那兩條線是 A 的特徵向量方向。拖動測試向量 <em>v</em>:
        看 A 怎麼把幾乎所有方向都掰彎,但當你把 <em>v</em> 放到一條虛線上,
        A·<em>v</em> 會落在<em>同一條</em>線上——這就是特徵向量的性質在運作。
        試試各個預設,特別是 "Defective"(只有一個特徵向量方向)和 "Rotation"
        (沒有任何實的特徵向量)。
      </p>

      <EigenExplorer />

      {/* 5. 特徵多項式 */}
      <SectionHeading id="characteristic" step="5">
        怎麼找:特徵多項式
      </SectionHeading>

      <p>把特徵值方程改寫:</p>

      <MB>{String.raw`A\mathbf{v} = \lambda\mathbf{v} \;\;\Longleftrightarrow\;\; (A - \lambda I)\mathbf{v} = \mathbf{0}.`}</MB>

      <p>
        我們要的是 <M>{String.raw`A - \lambda I`}</M> 的 kernel 中的非零{" "}
        <M>{String.raw`\mathbf{v}`}</M>。kernel 非平凡,當且僅當{" "}
        <M>{String.raw`A - \lambda I`}</M> 不可逆——也就是它的行列式為零。所以:
      </p>

      <DefinitionBox label="定義" title="特徵多項式">
        一個 <M>{String.raw`n \times n`}</M> 矩陣 <M>{String.raw`A`}</M> 的{" "}
        <strong>特徵多項式</strong>是
        <MB>{String.raw`p_A(\lambda) \;=\; \det(A - \lambda I).`}</MB>
        它的根就是 <M>{String.raw`A`}</M> 的特徵值。
      </DefinitionBox>

      <p>
        對 2×2 矩陣這給出一個整齊的公式。對{" "}
        <M>{String.raw`A = \begin{pmatrix}a&b\\c&d\end{pmatrix}`}</M>:
      </p>

      <MB>{String.raw`p_A(\lambda) = (a - \lambda)(d - \lambda) - bc = \lambda^2 - (a+d)\lambda + (ad - bc) = \lambda^2 - \operatorname{tr}(A)\lambda + \det A.`}</MB>

      <IntuitionBox label="直覺">
        對 2×2 你連把行列式展開都不必——特徵多項式永遠是{" "}
        <M>{String.raw`\lambda^2 - \operatorname{tr}(A)\lambda + \det A`}</M>。
        Trace 是特徵值的和,行列式是特徵值的乘積。這兩個事實都會推廣到 <M>{String.raw`n \times n`}</M>。
      </IntuitionBox>

      <ExampleBox label="例題" title="手算特徵值">
        <p>
          對 <M>{String.raw`A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}`}</M>,
          trace = 7、行列式 = 10。所以
          <MB>{String.raw`p_A(\lambda) = \lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2).`}</MB>
          特徵值:<M>{String.raw`\lambda = 5, 2`}</M>。
        </p>
        <p>
          要找 <M>{String.raw`\lambda = 5`}</M> 的特徵向量,解{" "}
          <M>{String.raw`(A - 5I)\mathbf{v} = \mathbf{0}`}</M>:
          <MB>{String.raw`\begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix}\mathbf{v} = \mathbf{0}.`}</MB>
          兩個 row 都說 <M>{String.raw`v_1 = v_2`}</M>,所以特徵向量是
          (任何純量倍數的)<M>{String.raw`(1,1)`}</M>。
        </p>
        <p>
          對 <M>{String.raw`\lambda = 2`}</M>,矩陣變成{" "}
          <M>{String.raw`\begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix}`}</M>,
          給出 <M>{String.raw`2v_1 + v_2 = 0`}</M>,所以特徵向量是 <M>{String.raw`(1, -2)`}</M>。
        </p>
      </ExampleBox>

      {/* 6. 對角化 */}
      <SectionHeading id="diagonalization" step="6">
        對角化 ── 紅利
      </SectionHeading>

      <p>
        假設 A 有 <M>{String.raw`n`}</M> 個線性獨立的特徵向量{" "}
        <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_n`}</M>,
        對應特徵值 <M>{String.raw`\lambda_1, \dots, \lambda_n`}</M>。
        把這些特徵向量當 column 組成矩陣 <M>{String.raw`P`}</M>,把特徵值放到對角矩陣{" "}
        <M>{String.raw`D = \operatorname{diag}(\lambda_i)`}</M> 裡。那麼:
      </p>

      <MB>{String.raw`A = PDP^{-1}.`}</MB>

      <DefinitionBox label="定義" title="可對角化">
        方陣 <M>{String.raw`A`}</M> 是<strong>可對角化</strong>的,
        如果存在可逆的 <M>{String.raw`P`}</M> 與對角的 <M>{String.raw`D`}</M> 使得{" "}
        <M>{String.raw`A = PDP^{-1}`}</M>。等價地:<em>A 有一組由特徵向量組成的 basis。</em>
      </DefinitionBox>

      <IntuitionBox label="直覺" title="讀 PDP⁻¹">
        <p>
          從右往左讀 <M>{String.raw`PDP^{-1}\mathbf{x}`}</M>:
        </p>
        <ol>
          <li>
            <M>{String.raw`P^{-1}`}</M> 把 <M>{String.raw`\mathbf{x}`}</M> 改寫成
            特徵向量 basis 下的座標(它在問:「你身上每個特徵向量各佔多少?」)。
          </li>
          <li>
            <M>{String.raw`D`}</M> 對每個座標獨立地用對應的特徵值縮放。
          </li>
          <li>
            <M>{String.raw`P`}</M> 把它換回標準 basis。
          </li>
        </ol>
        <p>
          對角化的意思是:在對的 basis 下,A 只是一張各軸獨立的拉伸清單——
          而那組對的 basis 就是特徵向量。
        </p>
      </IntuitionBox>

      <p>
        有了這個之後,本來看起來很難的問題會變成顯然的。例如要算{" "}
        <M>{String.raw`A^{100}`}</M>:
      </p>

      <MB>{String.raw`A^{100} = (PDP^{-1})^{100} = PD^{100}P^{-1},`}</MB>

      <p>
        而 <M>{String.raw`D^{100}`}</M> 就是對角元為{" "}
        <M>{String.raw`\lambda_i^{100}`}</M> 的對角矩陣。原本困難的問題只是把
        一個顯然的計算藏在錯誤的 basis 後面。
      </p>

      {/* 7. 重數 */}
      <SectionHeading id="multiplicity" step="7">
        代數重數 vs 幾何重數
      </SectionHeading>

      <p>對每個特徵值,有兩個不同的東西可以數,而且差別很重要。</p>

      <DefinitionBox label="定義" title="代數重數與幾何重數">
        <ul>
          <li>
            <strong>代數重數(algebraic multiplicity):</strong>{" "}
            <M>{String.raw`\lambda`}</M> 作為 <M>{String.raw`p_A(\lambda)`}</M> 的根的重數。
          </li>
          <li>
            <strong>幾何重數(geometric multiplicity):</strong>{" "}
            <M>{String.raw`\dim E_\lambda = \dim \ker(A - \lambda I)`}</M>——
            該特徵值對應的獨立特徵向量數。
          </li>
        </ul>
      </DefinitionBox>

      <TheoremBox label="定理" title="基本不等式">
        對每個特徵值:
        <MB>{String.raw`1 \;\le\; \text{geom. mult.}(\lambda) \;\le\; \text{alg. mult.}(\lambda).`}</MB>
        一個矩陣可對角化,當且僅當<em>每個</em>特徵值的幾何重數都等於它的代數重數
        (在適當的 field 上)。
      </TheoremBox>

      <ExampleBox label="例題" title="一個 defective 矩陣">
        <p>
          考慮 <M>{String.raw`A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}`}</M>。
          特徵多項式是 <M>{String.raw`(1 - \lambda)^2`}</M>,所以{" "}
          <M>{String.raw`\lambda = 1`}</M> 的代數重數是 2。
        </p>
        <p>
          解 <M>{String.raw`(A - I)\mathbf{v} = \mathbf{0}`}</M> 會得到{" "}
          <M>{String.raw`\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\mathbf{v} = \mathbf{0}`}</M>,
          也就是 <M>{String.raw`v_2 = 0`}</M> 而 <M>{String.raw`v_1`}</M> 自由。
          特徵空間是<em>一維</em>的:只有 <M>{String.raw`\operatorname{span}\{(1,0)\}`}</M>。
          幾何重數是 1,但代數重數是 2。
        </p>
        <p>
          所以這個矩陣<strong>不可對角化</strong>。(不過它已經<em>幾乎</em>是對角的——
          它已經是 Jordan form。我們會在第 12 章解開這個概念。)
        </p>
      </ExampleBox>

      <IntuitionBox label="直覺" title="為什麼會有 defective 矩陣">
        <p>
          重複的特徵值會強迫兩個特徵向量方向「相撞」。
          如果幾何允許同一個特徵值有兩個獨立方向(整個<em>特徵平面</em>),你就得到可對角化;
          如果代數有重根但幾何只剩一個方向,第二個就在碰撞中「丟失」了——
          矩陣超不過 Jordan block 的形式。
        </p>
      </IntuitionBox>

      {/* 8. 譜定理 */}
      <SectionHeading id="spectral" step="8">
        譜定理(預覽)
      </SectionHeading>

      <p>
        實對稱矩陣表現得特別好:它們<em>永遠</em>可對角化,而且可以用一組<em>正交歸一</em>的
        特徵向量 basis 做到。這是整個應用數學中最重要的事實之一。
      </p>

      <TheoremBox label="定理" title="譜定理(實、有限維)">
        設 <M>{String.raw`A`}</M> 是一個實對稱 <M>{String.raw`n \times n`}</M> 矩陣
        (<M>{String.raw`A^\top = A`}</M>)。那麼:
        <ul>
          <li><M>{String.raw`A`}</M> 的所有特徵值都是實數。</li>
          <li>對應到<em>不同</em>特徵值的特徵向量彼此正交。</li>
          <li>
            <M>{String.raw`\mathbb{R}^n`}</M> 存在一組由 <M>{String.raw`A`}</M> 的特徵向量組成的
            正交歸一 basis。等價地:<M>{String.raw`A = Q D Q^\top`}</M>,
            其中 <M>{String.raw`Q`}</M> 是正交矩陣、<M>{String.raw`D`}</M> 是對角矩陣。
          </li>
        </ul>
      </TheoremBox>

      <p>
        這個定理是 PCA、SVD、二次型分類,以及課程後段幾乎所有「對好矩陣對角化」技巧的基礎。
        我們會在第 12 章仔細證明。
      </p>

      {/* 9. 應用 */}
      <SectionHeading id="applications" step="9">
        為什麼大家在乎
      </SectionHeading>

      <ul>
        <li>
          <strong>動力系統:</strong>{" "}
          <M>{String.raw`\mathbf{x}_{n+1} = A\mathbf{x}_n`}</M> 的長期行為由
          模長最大的特徵值控制。如果 <M>{String.raw`|\lambda| > 1`}</M> 就會炸開,
          <M>{String.raw`|\lambda| < 1`}</M> 就會衰減。
        </li>
        <li>
          <strong>微分方程:</strong>{" "}
          <M>{String.raw`\dot{\mathbf{x}} = A\mathbf{x}`}</M> 的解是{" "}
          <M>{String.raw`e^{At}\mathbf{x}_0`}</M>,而當 A 可對角化時,
          <M>{String.raw`e^{At} = P\,\operatorname{diag}(e^{\lambda_i t})\,P^{-1}`}</M>。
        </li>
        <li>
          <strong>PCA:</strong>共變異矩陣的特徵向量正是「最大變異方向」——
          資料的「主成分」。特徵值告訴你每個方向占了多少變異量。
        </li>
        <li>
          <strong>量子力學:</strong>可觀測量是自伴算子;它們的特徵值是可能的測量結果;
          特徵向量是對應的狀態。
        </li>
        <li>
          <strong>Google PageRank:</strong>排名向量 = (修改過的)連結矩陣的主導特徵向量。
        </li>
      </ul>

      {/* 10. 常見錯誤 */}
      <SectionHeading id="mistakes" step="10">
        常見錯誤
      </SectionHeading>

      <WarningBox label="常見錯誤" title="把 0 當成特徵向量">
        定義上特徵向量必須非零。特徵<em>值</em>可以是 0——而 0 是特徵值的意思,
        正是「A 有非平凡的 kernel」。
      </WarningBox>

      <WarningBox label="常見錯誤" title="把「沒有實特徵值」跟「沒有特徵向量」搞混">
        實旋轉矩陣(除了 ±I)沒有<em>實</em>特徵值,但在 <M>{String.raw`\mathbb{C}`}</M> 上有——
        它們是單位圓上的共軛複數,對應的複特徵向量住在 <M>{String.raw`\mathbb{C}^2`}</M> 裡。
        永遠要說清楚你在哪個 field 上工作。
      </WarningBox>

      <WarningBox label="常見錯誤" title="假設每個矩陣都可對角化">
        <p>
          Defective 矩陣是存在的,即使所有元素都是實數。任何時候你的論證依賴於{" "}
          <M>{String.raw`A = PDP^{-1}`}</M>,你都需要證明或假設可對角化。
          對稱矩陣(實)和正規矩陣(複)永遠安全;一般矩陣不一定。
        </p>
      </WarningBox>

      <WarningBox label="常見錯誤" title="把特徵分解跟 SVD 搞混">
        特徵分解需要 A 是方陣而且(通常)可對角化;特徵向量不一定正交。
        SVD 對任何矩形矩陣都成立,而且兩邊都會給正交歸一向量。
        它們是不同的分解,只在對稱半正定矩陣上重合。
      </WarningBox>

      {/* 11. 回顧 */}
      <SectionHeading id="recap" step="11">
        快速回顧
      </SectionHeading>

      <RecapBox label="回顧">
        <ul>
          <li>
            <strong>特徵向量 = A 不會傾斜的方向</strong>;
            <strong>特徵值 = 在那個方向上的縮放倍數</strong>。定義:{" "}
            <M>{String.raw`A\mathbf{v} = \lambda\mathbf{v}`}</M> 且{" "}
            <M>{String.raw`\mathbf{v} \ne \mathbf{0}`}</M>。
          </li>
          <li>
            <strong>用特徵多項式找:</strong>{" "}
            <M>{String.raw`\det(A - \lambda I) = 0`}</M> 給出特徵值;
            對每個特徵值,解 <M>{String.raw`(A - \lambda I)\mathbf{v} = 0`}</M> 給出特徵向量。
          </li>
          <li>
            <strong>對角化</strong>把 A 改寫成在特徵向量 basis 下的矩陣,
            它變成一個對角矩陣裡的特徵值。這讓矩陣的次方、指數和其他許多運算變得 trivial。
          </li>
          <li>
            <strong>代數重數 ≥ 幾何重數。</strong>當等號失敗時,矩陣是 defective,Jordan block 出現。
          </li>
          <li>
            <strong>對稱矩陣特別好:</strong>永遠可對角化、永遠有<em>正交歸一</em>的實特徵向量。
            這就是譜定理,也是應用數學中許多東西的基礎。
          </li>
        </ul>
      </RecapBox>

      {/* 12. 測驗 */}
      <SectionHeading id="quiz" step="12">
        測驗
      </SectionHeading>

      <Quiz
        lang="zh"
        questions={[
          {
            id: "q1",
            prompt: (
              <>
                找出 <M>{String.raw`A = \begin{pmatrix} 5 & 4 \\ 1 & 2 \end{pmatrix}`}</M> 的特徵值。
              </>
            ),
            options: [
              { id: "A", label: "1 與 6" },
              { id: "B", label: "2 與 5" },
              { id: "C", label: "−1 與 6" },
              { id: "D", label: "0 與 7" },
            ],
            correctId: "A",
            explanation: (
              <>
                trace = 7、det = 6,所以{" "}
                <M>{String.raw`\lambda^2 - 7\lambda + 6 = (\lambda-1)(\lambda-6) = 0`}</M>。
              </>
            ),
          },
          {
            id: "q2",
            prompt: <>對任何實<em>對稱</em>矩陣,下列哪個說法為真?</>,
            options: [
              { id: "A", label: "所有特徵值都是正的。" },
              { id: "B", label: "永遠可逆。" },
              { id: "C", label: "存在一組正交歸一的實特徵向量 basis。" },
              { id: "D", label: "永遠有 2n 個特徵向量。" },
            ],
            correctId: "C",
            explanation: (
              <>
                這是譜定理。實對稱 ⇒ 所有特徵值都是實的、不同特徵值的特徵向量正交、
                存在完整的正交歸一特徵 basis。
              </>
            ),
          },
          {
            id: "q3",
            prompt: (
              <>
                一個 3×3 矩陣的特徵多項式是{" "}
                <M>{String.raw`(\lambda - 2)^2(\lambda - 5)`}</M>。
                以下哪個說法<strong>必定</strong>為真?
              </>
            ),
            options: [
              { id: "A", label: "矩陣可對角化。" },
              { id: "B", label: "矩陣不可逆。" },
              { id: "C", label: "特徵值 2 的代數重數是 2,幾何重數最多是 2。" },
              { id: "D", label: "λ = 5 至多有一個特徵向量。" },
            ],
            correctId: "C",
            explanation: (
              <>
                幾何重數至少 1、最多等於代數重數(2)。沒有更多資訊我們無法確定。
                可對角化不被強制;行列式 = <M>{String.raw`2 \cdot 2 \cdot 5 = 20 \ne 0`}</M>,
                所以矩陣可逆。
              </>
            ),
          },
          {
            id: "q4",
            prompt: (
              <>
                如果 <M>{String.raw`A = PDP^{-1}`}</M> 且{" "}
                <M>{String.raw`D = \operatorname{diag}(2, 3)`}</M>,那{" "}
                <M>{String.raw`A^{10}`}</M> 是多少?
              </>
            ),
            options: [
              { id: "A", label: <><M>{String.raw`P \cdot \operatorname{diag}(20, 30) \cdot P^{-1}`}</M></> },
              { id: "B", label: <><M>{String.raw`P \cdot \operatorname{diag}(1024, 59049) \cdot P^{-1}`}</M></> },
              { id: "C", label: <><M>{String.raw`P^{10} D P^{-10}`}</M></> },
              { id: "D", label: <>沒有 P 無法計算。</> },
            ],
            correctId: "B",
            explanation: (
              <>
                <M>{String.raw`A^{10} = PD^{10}P^{-1}`}</M>,而且{" "}
                <M>{String.raw`D^{10} = \operatorname{diag}(2^{10}, 3^{10}) = \operatorname{diag}(1024, 59049)`}</M>。
              </>
            ),
          },
        ]}
      />

      <KeyTakeaways
        title="你現在應該真的懂了什麼"
        items={[
          <>
            <strong>心像:</strong>特徵向量是算子不會傾斜的方向;
            特徵值是沿著它的伸縮倍數。
          </>,
          <>
            <strong>對角化為什麼神奇:</strong>在對的 basis 下,
            複雜的矩陣只是一張一維拉伸的清單。次方、指數和許多其他問題立刻變 trivial。
          </>,
          <>
            <strong>Defective 矩陣是警告:</strong>不是每個矩陣都有特徵 basis。
            當代數重數超過幾何重數時,你得改用 Jordan form。
          </>,
          <>
            <strong>對稱矩陣是「最佳情況」:</strong>永遠可對角化、永遠有正交特徵向量、
            永遠有實特徵值。應用上幾乎所有特徵值的使用都建立在這個性質上。
          </>,
        ]}
      />
    </>
  );
}
