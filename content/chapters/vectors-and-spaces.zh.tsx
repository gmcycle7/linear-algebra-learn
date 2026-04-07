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
  { id: "why", label: "1 · 為什麼重要" },
  { id: "intuition", label: "2 · 直覺優先" },
  { id: "definition", label: "3 · 嚴謹定義" },
  { id: "linear-combination", label: "4 · 線性組合" },
  { id: "span", label: "5 · Span" },
  { id: "independence", label: "6 · 線性獨立" },
  { id: "basis", label: "7 · Basis 與維度" },
  { id: "theorems", label: "8 · 重要定理" },
  { id: "mistakes", label: "9 · 常見錯誤" },
  { id: "recap", label: "10 · 回顧" },
  { id: "practice", label: "11 · 練習" },
  { id: "quiz", label: "12 · 測驗" },
];

export default function VectorsAndSpacesChapterZh() {
  return (
    <>
      {/* 1. 為什麼重要 */}
      <SectionHeading id="why" step="1">
        為什麼重要
      </SectionHeading>

      <p>
        線性代數裡幾乎所有進階的主題,其實都是在仔細回答以下兩個問題之一:
      </p>

      <ol>
        <li>
          <strong>給我這幾個箭頭,我能到達哪些點?</strong>(這是 <em>span</em> 的問題)
        </li>
        <li>
          <strong>這些箭頭裡有沒有多餘的?</strong>(這是 <em>線性獨立</em> 的問題)
        </li>
      </ol>

      <p>
        當這兩個問題在你腦中變得清晰之後,rank、維度、basis、kernel、image、rank–nullity 定理、甚至 SVD,就會變成
        <em>結構性的結果</em>,而不是必須背下來的公式。
      </p>

      <WhyBox label="為什麼重要">
        線性代數是「按比例組合東西能達到什麼」的數學。Span 回答<em>能到達什麼</em>,
        線性獨立回答<em>有多有效率</em>。
      </WhyBox>

      {/* 2. 直覺 */}
      <SectionHeading id="intuition" step="2">
        直覺優先
      </SectionHeading>

      <p>
        先暫時忘掉「向量是一串有序的數字」這件事。把向量想成一支
        <strong>箭頭</strong>:尾巴釘在原點,頭指向空間中的某處。它包含兩個資訊:
      </p>

      <ul>
        <li>一個<strong>方向</strong>(箭頭指向哪邊)</li>
        <li>一個<strong>長度</strong>(它有多長)</li>
      </ul>

      <p>
        現在想像你拿到一組這樣的箭頭,而且只能做兩件事:
      </p>

      <ol>
        <li>
          <strong>拉長或縮短</strong>任何一支箭頭(乘上一個實數)——
          可能會把它翻轉(乘上 <M>{String.raw`-1`}</M> 會反向)。
        </li>
        <li>
          <strong>把兩支箭頭加起來</strong>(頭尾相接)。
        </li>
      </ol>

      <p>
        就這樣。整個學科就是這兩個操作的後果。
      </p>

      <IntuitionBox label="直覺">
        <p>
          一個<strong>線性組合</strong>就像「沿 v₁ 走 2 步,再沿 v₂ 倒退 0.5 步」這樣的配方。配方吃進去幾個 scalar,吐出來一支新的箭頭。
        </p>
        <p>
          一組向量的 <strong>span</strong> 是回答「這種配方究竟能到達哪些點?」
        </p>
      </IntuitionBox>

      {/* 3. 定義 */}
      <SectionHeading id="definition" step="3">
        嚴謹定義
      </SectionHeading>

      <p>
        我們先在 <M>{String.raw`\mathbb{R}^n`}</M> 裡講具體的版本,但這裡的每個定義
        都可以推廣到抽象向量空間(第 6 章)。
      </p>

      <DefinitionBox label="定義" title="ℝⁿ 中的向量">
        一個向量是一個有序的元組{" "}
        <M>{String.raw`\mathbf{v} = (v_1, v_2, \dots, v_n)`}</M>,
        每個 <M>{String.raw`v_i \in \mathbb{R}`}</M>。在幾何上我們把它跟「從原點指到該座標點」的箭頭視為同一件事。它有兩個運算:
        <MB>{String.raw`\mathbf{u} + \mathbf{v} = (u_1+v_1,\, \dots,\, u_n+v_n), \qquad c\,\mathbf{v} = (c v_1,\, \dots,\, c v_n).`}</MB>
      </DefinitionBox>

      <p>
        這兩個運算滿足八條公理(交換律、結合律、零元、加法反元素、兩條分配律、純量單位元、相容性)——它們合在一起就定義了
        <strong>向量空間</strong>的結構。第 6 章我們會回來認真看這個結構性的觀點。
      </p>

      {/* 4. 線性組合 */}
      <SectionHeading id="linear-combination" step="4">
        線性組合
      </SectionHeading>

      <DefinitionBox label="定義" title="線性組合">
        給定向量{" "}
        <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_k \in \mathbb{R}^n`}</M>,
        一個<strong>線性組合</strong>就是任何形如下式的向量:
        <MB>{String.raw`c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + \cdots + c_k \mathbf{v}_k, \quad c_i \in \mathbb{R}.`}</MB>
        這些 <M>{String.raw`c_i`}</M> 叫做<strong>係數</strong>。
      </DefinitionBox>

      <p>
        下面這個互動可以讓你拖兩個向量、選兩個 scalar。綠色箭頭就是結果——
        塗色的平行四邊形把「沿 v₁ 走 a 步,再沿 v₂ 走 b 步」的幾何路徑畫了出來。
      </p>

      <VectorPlayground />

      <ExampleBox label="例題" title="手算一個線性組合">
        設 <M>{String.raw`\mathbf{v}_1 = (2,1)`}</M>、
        <M>{String.raw`\mathbf{v}_2 = (-1, 3)`}</M>。係數是{" "}
        <M>{String.raw`3`}</M> 與 <M>{String.raw`2`}</M> 的線性組合是
        <MB>{String.raw`3\mathbf{v}_1 + 2\mathbf{v}_2 = 3(2,1) + 2(-1,3) = (6,3) + (-2,6) = (4, 9).`}</MB>
        我們真的就是「沿 <M>{String.raw`v_1`}</M> 的方向走 3 步,再沿{" "}
        <M>{String.raw`v_2`}</M> 的方向走 2 步」,結果停在 <M>{String.raw`(4,9)`}</M>。
      </ExampleBox>

      {/* 5. Span */}
      <SectionHeading id="span" step="5">
        Span ── 所有可以到達的點
      </SectionHeading>

      <DefinitionBox label="定義" title="Span">
        向量{" "}
        <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_k`}</M> 的{" "}
        <strong>span</strong> 就是所有線性組合的集合:
        <MB>{String.raw`\operatorname{span}(\mathbf{v}_1, \dots, \mathbf{v}_k) = \left\{\, c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k \,\Big|\, c_i \in \mathbb{R}\right\}.`}</MB>
      </DefinitionBox>

      <IntuitionBox label="直覺">
        Span <em>不</em>是一個數字、也不是一條方程式、也不是一個向量。它是一個
        <strong>點的集合</strong>——幾何上通常是一條過原點的線、一個過原點的平面,
        或更高維的「過原點的平面狀物」。
      </IntuitionBox>

      <p>在二維中,兩個向量的 span 只有三種可能:</p>

      <ul>
        <li>兩個向量都是零。Span = <M>{String.raw`\{\mathbf{0}\}`}</M>。</li>
        <li>
          兩個向量非零但平行。Span = 過原點、跟它們同方向的那條直線。
        </li>
        <li>
          兩個向量指向不同方向。Span = 整個{" "}
          <M>{String.raw`\mathbb{R}^2`}</M>。
        </li>
      </ul>

      <p>
        在下面的互動裡,把 <em>v₂</em> 拖到跟 <em>v₁</em> 同一條線上,
        你會看到 span <em>瞬間坍縮</em>——從一個平面變成一條線——
        而行列式同時掉到零。這不是巧合,這就是行列式存在的整個理由。
      </p>

      <SpanVisualizer />

      {/* 6. 線性獨立 */}
      <SectionHeading id="independence" step="6">
        線性獨立 ── 沒有冗餘
      </SectionHeading>

      <DefinitionBox label="定義" title="線性獨立">
        一組向量{" "}
        <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_k`}</M> 叫做{" "}
        <strong>線性獨立</strong>,當且僅當下式
        <MB>{String.raw`c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k = \mathbf{0}`}</MB>
        的唯一解是 <M>{String.raw`c_1 = c_2 = \cdots = c_k = 0`}</M>。否則就叫
        <strong>線性相依</strong>。
      </DefinitionBox>

      <IntuitionBox label="直覺" title="為什麼這個定義對">
        如果存在一個非平凡的關係式{" "}
        <M>{String.raw`c_1\mathbf{v}_1 + \cdots + c_k\mathbf{v}_k = \mathbf{0}`}</M>{" "}
        且某個 <M>{String.raw`c_i \ne 0`}</M>,那就可以重新整理成
        <MB>{String.raw`\mathbf{v}_i = -\frac{1}{c_i}\sum_{j \ne i} c_j \mathbf{v}_j.`}</MB>
        這句話的意思是 <M>{String.raw`\mathbf{v}_i`}</M> 已經是其他向量的線性組合——
        它是<em>多餘的</em>。所以「線性獨立」就是用形式語言說「這組向量裡沒有任何一個可以由其他向量組出來」。
      </IntuitionBox>

      <p>下面三個說法是等價的——你應該能毫不思考地在它們之間切換:</p>

      <TheoremBox label="定理" title="線性獨立的等價形式">
        <p>對 <M>{String.raw`\mathbb{R}^n`}</M> 中的一組向量{" "}
        <M>{String.raw`\mathbf{v}_1, \dots, \mathbf{v}_k`}</M>,以下三件事等價:</p>
        <ol>
          <li>它們線性獨立。</li>
          <li>沒有任何一個落在其餘向量的 span 裡。</li>
          <li>它們的 span 中,每個向量都有<em>唯一</em>的線性組合表達式。</li>
        </ol>
      </TheoremBox>

      <ProofBox label="證明" title="(1) ⇔ (3) 的草證">
        <p>
          假設兩組係數給出同一個向量:
          <MB>{String.raw`\sum c_i \mathbf{v}_i = \sum c'_i \mathbf{v}_i.`}</MB>
          相減得到{" "}
          <M>{String.raw`\sum (c_i - c'_i)\mathbf{v}_i = \mathbf{0}`}</M>。如果這組向量獨立,
          那左邊每個係數必須是 0,於是 <M>{String.raw`c_i = c'_i`}</M>:唯一性。
          反過來,如果存在非平凡的零和關係,你就可以把它加到任何已有的表達式上,
          得到不同的表達——矛盾。
        </p>
      </ProofBox>

      {/* 7. Basis */}
      <SectionHeading id="basis" step="7">
        Basis 與維度
      </SectionHeading>

      <DefinitionBox label="定義" title="Basis">
        一個向量空間 <M>{String.raw`V`}</M> 的 <strong>basis</strong> 是一組向量,滿足:
        <ol>
          <li>線性獨立,而且</li>
          <li>span 出整個 <M>{String.raw`V`}</M>。</li>
        </ol>
        等價地,basis 是<strong>最小的生成集</strong>,也是<strong>最大的線性獨立集</strong>。
      </DefinitionBox>

      <IntuitionBox label="直覺" title="為什麼這兩半要綁在一起">
        <p>
          「Span 出 V」的意思:V 裡的每個向量都可以被組合出來——<em>沒有遺漏</em>。
        </p>
        <p>
          「線性獨立」的意思:V 裡的每個向量都有<em>唯一</em>的組合方式——<em>沒有浪費</em>。
        </p>
        <p>
          所以 basis 就是一組座標系統:它讓 V 的每一個點都有
          且僅有一種方式被一組 scalar 標記。
        </p>
      </IntuitionBox>

      <TheoremBox label="定理" title="維度定理">
        <p>
          一個有限維向量空間 <M>{String.raw`V`}</M> 的所有 basis 元素個數都相同。
          這個共同的個數叫做 <M>{String.raw`V`}</M> 的<strong>維度</strong>,
          記作 <M>{String.raw`\dim V`}</M>。
        </p>
      </TheoremBox>

      <p>
        這是線性代數真正令人意外的結果之一——定義裡完全沒有保證這件事。
        證明會用到 <em>Steinitz 替換引理</em>,我們會在第 6 章處理抽象空間時再來認真看。
      </p>

      <ExampleBox label="例題" title="ℝ³ 的標準 basis">
        向量 <M>{String.raw`\mathbf{e}_1 = (1,0,0)`}</M>、
        <M>{String.raw`\mathbf{e}_2 = (0,1,0)`}</M>、
        <M>{String.raw`\mathbf{e}_3 = (0,0,1)`}</M> 構成一組 basis。任意向量{" "}
        <M>{String.raw`(x,y,z) = x\mathbf{e}_1 + y\mathbf{e}_2 + z\mathbf{e}_3`}</M>,
        而且係數被強制就是 <M>{String.raw`(x,y,z)`}</M>。所以{" "}
        <M>{String.raw`\dim \mathbb{R}^3 = 3`}</M>。
      </ExampleBox>

      <ExampleBox label="例題" title="ℝ² 的非標準 basis">
        向量 <M>{String.raw`\mathbf{b}_1 = (1,1)`}</M> 與{" "}
        <M>{String.raw`\mathbf{b}_2 = (1,-1)`}</M> 線性獨立(它們的行列式是{" "}
        <M>{String.raw`-2 \ne 0`}</M>),而且 span 出{" "}
        <M>{String.raw`\mathbb{R}^2`}</M>。所以它們構成一組 basis。
        點 <M>{String.raw`(3,1)`}</M>——它在標準 basis 下的座標就是{" "}
        <M>{String.raw`(3,1)`}</M>——在 basis{" "}
        <M>{String.raw`\{\mathbf{b}_1, \mathbf{b}_2\}`}</M> 下的座標是{" "}
        <M>{String.raw`(2, 1)`}</M>,因為{" "}
        <M>{String.raw`2\mathbf{b}_1 + 1\cdot\mathbf{b}_2 = (3,1)`}</M>。
      </ExampleBox>

      {/* 8. 定理 */}
      <SectionHeading id="theorems" step="8">
        你會反覆用到的定理
      </SectionHeading>

      <TheoremBox label="定理" title="生成集會縮、獨立集會長">
        <p>在一個 <M>{String.raw`n`}</M> 維空間裡:</p>
        <ul>
          <li>
            任何生成集都至少有 <M>{String.raw`n`}</M> 個元素,而且你可以
            <strong>從中刪掉</strong>多餘的向量,直到剩下一組 basis。
          </li>
          <li>
            任何線性獨立集最多有 <M>{String.raw`n`}</M> 個元素,而且你可以
            <strong>往裡加</strong>向量,直到擴成一組 basis。
          </li>
        </ul>
      </TheoremBox>

      <TheoremBox label="定理" title="替換定理 (Steinitz)">
        <p>
          如果 <M>{String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_m\}`}</M> 線性獨立、
          <M>{String.raw`\{\mathbf{v}_1, \dots, \mathbf{v}_n\}`}</M> span 出{" "}
          <M>{String.raw`V`}</M>,那麼 <M>{String.raw`m \le n`}</M>,而且你可以
          把 <M>{String.raw`m`}</M> 個 <M>{String.raw`\mathbf{v}_j`}</M>{" "}
          換成 <M>{String.raw`\mathbf{u}_i`}</M>,結果仍是一組生成集。
        </p>
      </TheoremBox>

      <p>
        Steinitz 是讓維度定理為真的引擎:它強制所有 basis 都有同樣大小,因為
        同一個空間的兩組 basis 必須同時滿足 <M>{String.raw`m \le n`}</M> 與{" "}
        <M>{String.raw`n \le m`}</M>。
      </p>

      {/* 9. 常見錯誤 */}
      <SectionHeading id="mistakes" step="9">
        常見錯誤
      </SectionHeading>

      <WarningBox label="常見錯誤" title="把 span 當成方程式">
        <p>
          「<em>span 是什麼?</em>」這個問題的答案是一個<strong>集合</strong>——
          通常是一條過原點的線、一個過原點的平面、或整個{" "}
          <M>{String.raw`\mathbb{R}^n`}</M>。說「<em>span 是 7</em>」是沒意義的。
          會給出一個數字的是 span 的<em>維度</em>。
        </p>
      </WarningBox>

      <WarningBox label="常見錯誤" title="把「span 出 ℝⁿ」跟「是 basis」搞混">
        <p>
          一組向量可以 span 出 <M>{String.raw`\mathbb{R}^n`}</M> 但仍然線性相依。
          例:<M>{String.raw`(1,0)`}</M>、<M>{String.raw`(0,1)`}</M>、
          <M>{String.raw`(1,1)`}</M> span 出{" "}
          <M>{String.raw`\mathbb{R}^2`}</M>,但不是 basis——第三個向量是多餘的。
        </p>
      </WarningBox>

      <WarningBox label="常見錯誤" title="忘記零向量永遠是相依的">
        <p>
          任何包含 <M>{String.raw`\mathbf{0}`}</M> 的集合都自動線性相依:關係式{" "}
          <M>{String.raw`1\cdot\mathbf{0} + 0\cdot\mathbf{v}_1 + \cdots = \mathbf{0}`}</M>{" "}
          就是非平凡的。
        </p>
      </WarningBox>

      {/* 10. 回顧 */}
      <SectionHeading id="recap" step="10">
        快速回顧
      </SectionHeading>

      <RecapBox label="回顧">
        <ul>
          <li>
            <strong>線性組合</strong> = 一份「拉長加總」的配方。
            <strong>Span</strong> = 所有能到達的點。
            <strong>線性獨立</strong> = 集合裡沒有冗餘。
          </li>
          <li>
            <strong>Basis</strong> 是完美的平衡:剛好夠多,可以到達一切(span);
            一個都不浪費(獨立)。在 basis 下,座標是唯一的。
          </li>
          <li>
            有限維空間的所有 basis 都有相同大小——這個共同大小就叫
            <strong>維度</strong>。
          </li>
          <li>
            <M>{String.raw`\mathbb{R}^2`}</M> 中兩個向量構成 basis ⇔
            它們不平行 ⇔ 把它們當行的矩陣行列式不為零。同樣的想法在更高維中也成立。
          </li>
        </ul>
      </RecapBox>

      {/* 11. 練習 */}
      <SectionHeading id="practice" step="11">
        練習
      </SectionHeading>

      <ol>
        <li>
          設 <M>{String.raw`\mathbf{v}_1 = (1, 2, 3)`}</M> 與{" "}
          <M>{String.raw`\mathbf{v}_2 = (2, 4, 6)`}</M>。從幾何上描述它們的 span,
          它的維度是多少?
        </li>
        <li>
          判斷 <M>{String.raw`(1,0,1),\, (0,1,1),\, (1,1,2)`}</M> 在{" "}
          <M>{String.raw`\mathbb{R}^3`}</M> 裡是否線性獨立。如果不是,
          寫出一個非平凡的關係式。
        </li>
        <li>
          證明:<M>{String.raw`\mathbb{R}^2`}</M> 中任何兩個不平行的向量都構成 basis。
        </li>
        <li>
          找出 <M>{String.raw`\mathbb{R}^3`}</M> 裡平面 <M>{String.raw`x + y + z = 0`}</M> 的一組 basis。
        </li>
        <li>
          假設{" "}
          <M>{String.raw`\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3`}</M> 線性獨立。那麼{" "}
          <M>{String.raw`\mathbf{v}_1+\mathbf{v}_2,\, \mathbf{v}_2+\mathbf{v}_3,\, \mathbf{v}_3+\mathbf{v}_1`}</M>{" "}
          也線性獨立嗎?那{" "}
          <M>{String.raw`\mathbf{v}_1-\mathbf{v}_2,\, \mathbf{v}_2-\mathbf{v}_3,\, \mathbf{v}_3-\mathbf{v}_1`}</M>{" "}
          呢?
        </li>
      </ol>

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
                <M>{String.raw`\mathbb{R}^2`}</M> 裡兩個非零向量線性相依。
                它們的 span 看起來像什麼?
              </>
            ),
            options: [
              { id: "A", label: "只有一個點:原點。" },
              { id: "B", label: "一條過原點的直線。" },
              { id: "C", label: "整個 ℝ²。" },
              { id: "D", label: "看座標決定。" },
            ],
            correctId: "B",
            explanation: (
              <>
                線性相依 + 非零 ⇒ 兩個向量平行,所以每一個線性組合都落在同一條過原點的直線上。
              </>
            ),
          },
          {
            id: "q2",
            prompt: (
              <>
                集合 <M>{String.raw`\{(1,0),\, (0,1),\, (3,4)\}`}</M> 在{" "}
                <M>{String.raw`\mathbb{R}^2`}</M> 裡:
              </>
            ),
            options: [
              { id: "A", label: "是 ℝ² 的一組 basis。" },
              { id: "B", label: "Span 出 ℝ² 但線性相依。" },
              { id: "C", label: "線性獨立但 span 不出 ℝ²。" },
              { id: "D", label: "既不 span 也不獨立。" },
            ],
            correctId: "B",
            explanation: (
              <>
                前兩個向量已經 span 出 ℝ²,所以第三個是冗餘的——這個集合是相依的。
                它仍然是生成集,只是不是最小的。
              </>
            ),
          },
          {
            id: "q3",
            prompt: <>下列哪一個敘述「永遠成立」?</>,
            options: [
              { id: "A", label: "包含零向量的集合不可能 span 出任何東西。" },
              { id: "B", label: "包含零向量的集合永遠線性相依。" },
              { id: "C", label: "把任何向量加進 basis 還是 basis。" },
              { id: "D", label: "每個線性獨立集都是 basis。" },
            ],
            correctId: "B",
            explanation: (
              <>
                關係式 <M>{String.raw`1\cdot\mathbf{0} = \mathbf{0}`}</M> 是一個非平凡的零和線性組合,
                所以任何含 <M>{String.raw`\mathbf{0}`}</M> 的集合都相依——
                即使只有一個元素也一樣。
              </>
            ),
          },
          {
            id: "q4",
            prompt: <>三個全部躺在同一條過原點直線上的向量,它們的 span 維度是多少?</>,
            options: [
              { id: "A", label: "0" },
              { id: "B", label: "1" },
              { id: "C", label: "2" },
              { id: "D", label: "3" },
            ],
            correctId: "B",
            explanation: (
              <>
                它們的 span 就是那條直線,維度為 1
                (任一非零向量就足以生成整條線)。
              </>
            ),
          },
        ]}
      />

      <KeyTakeaways
        title="你現在應該真的懂了什麼"
        items={[
          <>
            <strong>Span 真正是什麼:</strong>空間的一個幾何子集
            (一條線、一個平面、…)——不是數字、不是方程式。
          </>,
          <>
            <strong>線性獨立真正是什麼:</strong>它保證座標的唯一性——
            集合裡沒有任何向量已經能被其他向量組出來。
          </>,
          <>
            <strong>Basis 真正是什麼:</strong>一組座標系。
            能到達一切的最小集;仍然不冗餘的最大集。
          </>,
          <>
            <strong>維度定理為什麼重要:</strong>「basis 的大小」是
            <em>空間本身</em>的性質,跟你選哪一組無關。這就是「維度」之所以是有意義的不變量的原因。
          </>,
        ]}
      />
    </>
  );
}
