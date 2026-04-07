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
import { GaussianStepper } from "@/components/interactive/GaussianStepper";
import { PlanesIntersection3D } from "@/components/interactive/PlanesIntersection3D";
import { Quiz } from "@/components/quiz/Quiz";

export const toc = [
  { id: "why", label: "1 · 為什麼重要" },
  { id: "intuition", label: "2 · 直覺優先" },
  { id: "definition", label: "3 · 嚴謹定義" },
  { id: "row-ops", label: "4 · 三種列運算" },
  { id: "ref-rref", label: "5 · REF 與 RREF" },
  { id: "algorithm", label: "6 · Gaussian 演算法" },
  { id: "verdict", label: "7 · 解的存在唯一性" },
  { id: "free-vars", label: "8 · Free variables" },
  { id: "geometric", label: "9 · 幾何觀點" },
  { id: "spaces", label: "10 · 跟 column / null space 的關係" },
  { id: "mistakes", label: "11 · 常見錯誤" },
  { id: "recap", label: "12 · 回顧 + 測驗" },
];

export default function LinearSystemsChapterZh() {
  return (
    <>
      {/* 1. 為什麼重要 */}
      <SectionHeading id="why" step="1">
        為什麼重要
      </SectionHeading>

      <p>
        前四章我們建立了向量、線性映射、行列式、特徵值。
        現在輪到「把這些工具<em>用起來</em>」的章節:解一個線性方程組{" "}
        <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M>。這件事看起來很基礎,但兩個面向值得想清楚:
      </p>

      <ul>
        <li>
          <strong>表面層級</strong>:給一個矩陣 A 和一個向量 b,你要找到所有的{" "}
          <M>{String.raw`\mathbf{x}`}</M> 滿足{" "}
          <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M>。
        </li>
        <li>
          <strong>結構層級</strong>:這個問題其實是在問
          「<M>{String.raw`\mathbf{b}`}</M> 在不在 A 的 column space 裡?
          如果在,有多少種方式組出來?」答案分別由 rank(A) 和 nullity(A) 決定。
        </li>
      </ul>

      <WhyBox label="為什麼重要">
        Gaussian elimination 不只是「解方程組的演算法」。它其實在把抽象的線性代數結構
        (rank、column space、null space、可逆性)變成可以用紙筆計算的東西。
        後續每一章——投影、最小平方法、SVD、PCA——都從「Ax=b 何時有解、有幾個解」開始。
      </WhyBox>

      {/* 2. 直覺 */}
      <SectionHeading id="intuition" step="2">
        直覺優先
      </SectionHeading>

      <p>
        看一個方程組你可以從<strong>兩個觀點</strong>讀它,各自給出不同的幾何畫面:
      </p>

      <h4>觀點一:row picture(每條方程式 = 一個超平面)</h4>

      <p>
        在 <M>{String.raw`\mathbb{R}^3`}</M> 裡,一條方程式{" "}
        <M>{String.raw`a_1 x + a_2 y + a_3 z = b`}</M> 描述的是一個平面。
        三條方程式 = 三個平面。它們的<em>共同交集</em>就是這個方程組的解集:
      </p>

      <ul>
        <li>三個平面剛好交於一點 ──「唯一解」</li>
        <li>三個平面交於一條直線 ──「無窮多解,1 個自由度」</li>
        <li>三個平面其實是同一個平面 ──「無窮多解,2 個自由度」</li>
        <li>有兩個平行卻不重合 ──「無解」</li>
        <li>三個平面兩兩相交但沒有共同點(三角柱形狀)──「無解」</li>
      </ul>

      <h4>觀點二:column picture(b 寫成 A 的 column 的線性組合)</h4>

      <p>
        把 <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M> 攤開:
      </p>
      <MB>{String.raw`x_1 \begin{pmatrix} a_{11} \\ a_{21} \\ a_{31} \end{pmatrix} + x_2 \begin{pmatrix} a_{12} \\ a_{22} \\ a_{32} \end{pmatrix} + \cdots + x_n \begin{pmatrix} a_{1n} \\ a_{2n} \\ a_{3n} \end{pmatrix} = \mathbf{b}.`}</MB>
      <p>
        這是在問:「<em>能不能</em>把 b 寫成 A 的 column 的線性組合?如果可以,係數是什麼?」
        答案立刻轉成 column space:
      </p>
      <ul>
        <li>有解 ⇔ <M>{String.raw`\mathbf{b} \in \operatorname{Col}(A)`}</M></li>
        <li>解唯一 ⇔ A 的 column 線性獨立</li>
        <li>有無窮多解 ⇔ A 的 column 線性相依(那麼差別就是 null space 的元素)</li>
      </ul>

      <IntuitionBox label="直覺" title="兩個觀點都要會用">
        <p>
          Row picture 適合用來「想像在解什麼」,column picture 適合用來「想像為什麼會無解或無窮解」。
          老師、教科書和同學在不同情況會切換,你要能跟著切換。
        </p>
      </IntuitionBox>

      {/* 3. 定義 */}
      <SectionHeading id="definition" step="3">
        嚴謹定義
      </SectionHeading>

      <DefinitionBox label="定義" title="線性方程組">
        <p>
          一個 <strong>m 條方程式、n 個未知數</strong>的線性方程組可以寫成
          <MB>{String.raw`A\mathbf{x} = \mathbf{b}, \quad A \in \mathbb{R}^{m \times n},\ \mathbf{x} \in \mathbb{R}^n,\ \mathbf{b} \in \mathbb{R}^m.`}</MB>
        </p>
        <ul>
          <li>
            如果 <M>{String.raw`\mathbf{b} = \mathbf{0}`}</M>,叫做<strong>齊次(homogeneous)</strong>。
            齊次系統的解集是 <M>{String.raw`\ker A`}</M>(也就是 null space),永遠包含 <M>{String.raw`\mathbf{0}`}</M>。
          </li>
          <li>
            如果 <M>{String.raw`\mathbf{b} \ne \mathbf{0}`}</M>,叫做<strong>非齊次</strong>。
          </li>
        </ul>
        <p>
          解非齊次系統時,我們會經常處理<strong>增廣矩陣</strong>{" "}
          <M>{String.raw`[A \mid \mathbf{b}]`}</M>——把 b 黏在 A 後面,方便對整個方程組同步做列運算。
        </p>
      </DefinitionBox>

      <TheoremBox label="定理" title="非齊次解集 = 一個特解 + 齊次解集">
        <p>
          如果 <M>{String.raw`\mathbf{x}_p`}</M> 是{" "}
          <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M> 的任一個解,那麼所有解的集合是
          <MB>{String.raw`\{\mathbf{x}_p + \mathbf{x}_h : A\mathbf{x}_h = \mathbf{0}\}.`}</MB>
          也就是「先找一個特解,再加上齊次系統(null space)的所有元素」。
        </p>
      </TheoremBox>

      <ProofBox label="證明">
        <p>
          設 <M>{String.raw`\mathbf{x}`}</M> 是任一解。考慮{" "}
          <M>{String.raw`\mathbf{x}_h := \mathbf{x} - \mathbf{x}_p`}</M>。則
          <MB>{String.raw`A\mathbf{x}_h = A\mathbf{x} - A\mathbf{x}_p = \mathbf{b} - \mathbf{b} = \mathbf{0},`}</MB>
          所以 <M>{String.raw`\mathbf{x}_h \in \ker A`}</M>,而{" "}
          <M>{String.raw`\mathbf{x} = \mathbf{x}_p + \mathbf{x}_h`}</M>。反方向也顯然成立。∎
        </p>
      </ProofBox>

      {/* 4. 列運算 */}
      <SectionHeading id="row-ops" step="4">
        三種列運算
      </SectionHeading>

      <p>
        Gaussian elimination 只用三種列運算,而且每一種都<strong>不會改變方程組的解集</strong>。
        這是整個演算法為什麼合法的根本原因。
      </p>

      <DefinitionBox label="定義" title="三種基本列運算">
        <ol>
          <li>
            <strong>交換</strong>兩個列:<M>{String.raw`R_i \leftrightarrow R_j`}</M>。
          </li>
          <li>
            <strong>把一列乘以非零常數</strong>:<M>{String.raw`R_i \to c\, R_i`}</M>,
            <M>{String.raw`c \ne 0`}</M>。
          </li>
          <li>
            <strong>把一列加上另一列的倍數</strong>:<M>{String.raw`R_i \to R_i + c\, R_j`}</M>。
          </li>
        </ol>
      </DefinitionBox>

      <TheoremBox label="定理" title="列運算保解">
        對 <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M> 的增廣矩陣做這三種運算後,
        新的方程組跟原本的有<em>完全相同</em>的解集。
      </TheoremBox>

      <ProofBox label="證明" title="關鍵想法">
        <p>
          每種列運算都對應一個<strong>可逆</strong>的「初等矩陣」<M>{String.raw`E`}</M>,
          作用在增廣矩陣的左側等於做一次該運算:
          <MB>{String.raw`[A \mid \mathbf{b}] \;\to\; E[A \mid \mathbf{b}] = [EA \mid E\mathbf{b}].`}</MB>
          所以新的方程組是 <M>{String.raw`(EA)\mathbf{x} = E\mathbf{b}`}</M>。
          因為 E 可逆,
          <M>{String.raw`(EA)\mathbf{x} = E\mathbf{b} \iff A\mathbf{x} = \mathbf{b}`}</M>
          (兩邊同時乘 <M>{String.raw`E^{-1}`}</M>)。所以解集完全相同。∎
        </p>
      </ProofBox>

      <IntuitionBox label="直覺">
        把列運算想成「我在用不同方式寫同一個方程組」。
        交換 = 把方程式上下次序換一下。乘上常數 = 把方程式兩邊一起乘倍。
        加另一列倍數 = 把兩條方程式相加得到一條新的(等價的)方程式。
        這些都不會改變「哪個 x 是解」。
      </IntuitionBox>

      {/* 5. REF / RREF */}
      <SectionHeading id="ref-rref" step="5">
        REF 與 RREF
      </SectionHeading>

      <DefinitionBox label="定義" title="行階梯型 (Row Echelon Form, REF)">
        一個矩陣是 <strong>REF</strong> 如果:
        <ol>
          <li>所有全零列都在最底下。</li>
          <li>
            每一個非零列的<strong>第一個非零元素</strong>(稱為 pivot 或 leading entry)
            都嚴格在上一列 pivot 的<em>右邊</em>。
          </li>
        </ol>
      </DefinitionBox>

      <DefinitionBox label="定義" title="簡化行階梯型 (Reduced Row Echelon Form, RREF)">
        一個矩陣是 <strong>RREF</strong> 如果它是 REF,而且:
        <ol>
          <li>每個 pivot 等於 1。</li>
          <li>每個 pivot 所在的 column 的其他元素都是 0(包括 pivot 上方)。</li>
        </ol>
      </DefinitionBox>

      <TheoremBox label="定理" title="RREF 是唯一的">
        <p>
          給定一個矩陣 A,做到 RREF 的結果<strong>唯一</strong>——
          不論你用哪一條列運算的順序,最終得到的 RREF 都相同。
          (REF 不唯一,但 RREF 是。)
        </p>
        <p>
          這個唯一性讓 RREF 變成矩陣的一個「指紋」。後面我們會看到,
          RREF 同時告訴你 rank、null space 的 basis、以及解的參數化形式。
        </p>
      </TheoremBox>

      {/* 6. 演算法 */}
      <SectionHeading id="algorithm" step="6">
        Gaussian 演算法
      </SectionHeading>

      <p>把矩陣化簡到 RREF 的標準流程(也就是 Gauss-Jordan 消去法):</p>

      <ol>
        <li>
          從第 1 個 column 開始,找一個非零的 pivot(在當前列或更下面找最大的,
          交換到當前列以保持數值穩定)。
        </li>
        <li>把 pivot 列除以 pivot 值,讓 pivot = 1。</li>
        <li>用 pivot 列消去<em>所有其他列</em>在 pivot column 的值。</li>
        <li>移到下一列、下一個 column,重複。</li>
        <li>當你掃完所有 column 或所有列都成為 pivot 後,結束。</li>
      </ol>

      <p>
        下面這個互動演示完整流程。試試三個預設(唯一解、無窮多解、無解),
        手動套用列運算,或按「自動下一步」、「一路化到 RREF」看完整過程。
      </p>

      <GaussianStepper />

      {/* 7. 解的判定 */}
      <SectionHeading id="verdict" step="7">
        從 rank 讀解的存在唯一性
      </SectionHeading>

      <p>
        把方程組化簡到 RREF 之後,只要看一下 rank,你立刻就能知道解的所有資訊。
        以下是<strong>整章最重要的定理</strong>:
      </p>

      <TheoremBox label="定理" title="解集判定 (Rouché–Capelli)">
        <p>對 <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M>,n 個未知數,m 條方程式:</p>
        <ul>
          <li>
            <strong>無解</strong> ⇔{" "}
            <M>{String.raw`\operatorname{rank}(A) < \operatorname{rank}([A \mid \mathbf{b}])`}</M>。
            (在 RREF 裡會看到一條「<M>{String.raw`0 = c`}</M>,<M>{String.raw`c \ne 0`}</M>」的列。)
          </li>
          <li>
            <strong>恰好一解</strong> ⇔{" "}
            <M>{String.raw`\operatorname{rank}(A) = \operatorname{rank}([A \mid \mathbf{b}]) = n`}</M>。
            (每個未知數都對應一個 pivot column。)
          </li>
          <li>
            <strong>無窮多解</strong> ⇔{" "}
            <M>{String.raw`\operatorname{rank}(A) = \operatorname{rank}([A \mid \mathbf{b}]) < n`}</M>。
            (有 <M>{String.raw`n - \operatorname{rank}(A)`}</M> 個自由變數。)
          </li>
        </ul>
      </TheoremBox>

      <IntuitionBox label="直覺" title="為什麼是這樣">
        <p>
          <M>{String.raw`\operatorname{rank}(A) = \operatorname{rank}([A \mid b])`}</M>{" "}
          的意思是:加進 b 這一行<em>沒</em>讓矩陣的「資訊量」變多——
          也就是說 b 已經住在 A 的 column space 裡。
          如果不等,b 帶進新的方向,column space 沒辦法到達它,當然無解。
        </p>
        <p>
          至於 <M>{String.raw`\operatorname{rank}(A) = n`}</M>:
          A 的 column 線性獨立,所以「把 b 寫成 column 的線性組合」
          至多只有一種寫法(獨立性 ⇒ 唯一性)。
          如果 <M>{String.raw`\operatorname{rank}(A) < n`}</M>,
          column 之間有冗餘,於是同一個 b 有多種組合方式,你可以加上任何 null space 的元素仍是解。
        </p>
      </IntuitionBox>

      {/* 8. Free vars */}
      <SectionHeading id="free-vars" step="8">
        Pivot variables 與 free variables
      </SectionHeading>

      <p>
        當化簡到 RREF 後:
      </p>

      <ul>
        <li>
          <strong>Pivot variables</strong>:對應 pivot column 的未知數。
          這些變數的值會被其他變數的值「決定」。
        </li>
        <li>
          <strong>Free variables</strong>:對應沒有 pivot 的 column 的未知數。
          這些變數可以取任何實數,參數化整個解集。
        </li>
      </ul>

      <p>
        <strong>Free variables 的數量</strong> = <M>{String.raw`n - \operatorname{rank}(A)`}</M>{" "}
        ── 這正是 <M>{String.raw`\dim(\ker A)`}</M>(也就是 <em>nullity</em>)。
        Rank-nullity 定理在這裡得到一個很具體的詮釋。
      </p>

      <ExampleBox label="例題" title="參數化解集">
        <p>
          假設化簡後的 RREF 是:
          <MB>{String.raw`\left[\begin{array}{ccc|c} 1 & 0 & 2 & 5 \\ 0 & 1 & -1 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]`}</MB>
        </p>
        <p>
          Pivots 在 column 1, 2;column 3 沒有 pivot,所以 <M>{String.raw`x_3`}</M> 是 free。
          設 <M>{String.raw`x_3 = t`}</M>,讀出來:
          <MB>{String.raw`\begin{cases} x_1 = 5 - 2t \\ x_2 = 3 + t \\ x_3 = t \end{cases} \quad \Longleftrightarrow \quad \mathbf{x} = \begin{pmatrix} 5 \\ 3 \\ 0 \end{pmatrix} + t \begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}.`}</MB>
        </p>
        <p>
          這正是「特解 + null space」的形式。第一個向量是 <M>{String.raw`\mathbf{x}_p`}</M>,
          第二個向量是 <M>{String.raw`\ker A`}</M> 的 basis。
        </p>
      </ExampleBox>

      {/* 9. 幾何 */}
      <SectionHeading id="geometric" step="9">
        幾何觀點:三平面相交的所有可能
      </SectionHeading>

      <p>
        在 <M>{String.raw`\mathbb{R}^3`}</M> 裡,一條方程式描述一個平面;
        三條方程式 = 三個平面。它們的交集只有四種拓樸:
        一個點、一條線、一個平面、空集合。下面這個 3D 互動把這四種情況全部演示給你看。
      </p>

      <PlanesIntersection3D />

      <p>
        每個情況對應到 rank 的判定:
      </p>
      <ul>
        <li>
          交於一點 ⇔ <M>{String.raw`\operatorname{rank}(A) = 3`}</M> ⇔
          三個法向量線性獨立。
        </li>
        <li>
          交於一條直線 ⇔ <M>{String.raw`\operatorname{rank}(A) = \operatorname{rank}([A|d]) = 2`}</M> ⇔
          三個法向量 span 一個平面,而 b 又恰好相容。
        </li>
        <li>
          三平面重合 ⇔ <M>{String.raw`\operatorname{rank}(A) = \operatorname{rank}([A|d]) = 1`}</M>。
        </li>
        <li>
          無解 ⇔ <M>{String.raw`\operatorname{rank}(A) < \operatorname{rank}([A|d])`}</M>。
          這還可以細分為「平行不重合」(rank A = 1, rank Aug = 2)
          與「三角柱」(rank A = 2, rank Aug = 3)。
        </li>
      </ul>

      {/* 10. 連結 */}
      <SectionHeading id="spaces" step="10">
        跟 column space / null space 的連結
      </SectionHeading>

      <p>
        把整章用兩個子空間總結:
      </p>

      <TheoremBox label="定理" title="兩個子空間,兩個問題">
        <ul>
          <li>
            <strong>「有沒有解」由 column space 決定。</strong>
            <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M> 有解 ⇔{" "}
            <M>{String.raw`\mathbf{b} \in \operatorname{Col}(A)`}</M>。
          </li>
          <li>
            <strong>「有幾個解」由 null space 決定。</strong>
            如果有解,所有解的集合是「任一個特解 + <M>{String.raw`\ker A`}</M>」。
            解的「自由度」就是 <M>{String.raw`\dim \ker A`}</M>。
          </li>
        </ul>
      </TheoremBox>

      <p>
        Rank-nullity 定理(第 2 章我們證過)在這裡變成兩個量的等式:
      </p>

      <MB>{String.raw`\underbrace{\dim \operatorname{Col}(A)}_{\operatorname{rank}(A)} + \underbrace{\dim \ker A}_{\text{nullity}} = n.`}</MB>

      <p>
        左邊是「<em>有用的</em>未知數」(會被 b 確定的數),右邊是「<em>自由的</em>未知數」(可以亂取的數)。
        加總正好是 n。每一個未知數要嘛被 b 限制,要嘛自由——沒有第三種選擇。
      </p>

      {/* 11. 常見錯誤 */}
      <SectionHeading id="mistakes" step="11">
        常見錯誤
      </SectionHeading>

      <WarningBox label="常見錯誤" title="把 REF 跟 RREF 混為一談">
        REF 不唯一(同一個矩陣可以化成不同的 REF)。RREF 是唯一的。
        所以「rank」可以從任何一個 REF 讀(計算 pivot 的個數),
        但要看「解的參數化形式」就一定要做到 RREF 才方便。
      </WarningBox>

      <WarningBox label="常見錯誤" title="忘記檢查 rank([A|b])">
        只看 A 的 RREF 沒辦法判斷有沒有解。你必須對<em>增廣矩陣</em>做列運算,
        然後看最後一列是否出現「<M>{String.raw`0 = c`}</M>,<M>{String.raw`c \ne 0`}</M>」的矛盾。
        這就是 rank(A) 與 rank([A|b]) 不相等的具體呈現。
      </WarningBox>

      <WarningBox label="常見錯誤" title="把列運算當成矩陣的等式">
        列運算後得到的<em>不</em>是同一個矩陣。是「同一個方程組」,但不是同一個矩陣!
        所以不要寫 <M>{String.raw`A = \text{(化簡後的 RREF)}`}</M>。
        要寫「<M>{String.raw`A`}</M> 列等價於 (RREF)」或用箭頭 →。
      </WarningBox>

      <WarningBox label="常見錯誤" title="忘記列運算只能對「列」做">
        Gaussian elimination 只能對<em>列</em>(rows)做。對 column 做操作會改變
        column space,因此會改變方程組。雖然 column 操作有它自己的用處,但不能用來解 Ax=b。
      </WarningBox>

      {/* 12. 回顧 + Quiz */}
      <SectionHeading id="recap" step="12">
        快速回顧 + 測驗
      </SectionHeading>

      <RecapBox label="回顧">
        <ul>
          <li>
            <strong>三種列運算</strong>(交換、縮放、加倍)都對應可逆的初等矩陣,因此保解。
          </li>
          <li>
            <strong>RREF</strong> 是矩陣的唯一指紋。化到 RREF 後,rank 就是 pivot 的數量,
            null space 的 basis 可以從 free variable 直接讀出來。
          </li>
          <li>
            <strong>解的判定(Rouché–Capelli)</strong>:
            無解 ⇔ rank A &lt; rank [A|b]。
            唯一解 ⇔ rank A = rank [A|b] = n。
            無窮多解 ⇔ rank A = rank [A|b] &lt; n,自由度 = n − rank A。
          </li>
          <li>
            <strong>非齊次解集 = 特解 + 齊次解集</strong>。「有沒有解」由 column space 決定;
            「有幾個解」由 null space 決定。
          </li>
          <li>
            幾何上,在 <M>{String.raw`\mathbb{R}^3`}</M> 裡,三條方程式的解集就是
            三個平面的交集。它的形狀和 rank 直接對應。
          </li>
        </ul>
      </RecapBox>

      <Quiz
        lang="zh"
        questions={[
          {
            id: "q1",
            prompt: (
              <>
                一個 3 條方程式、4 個未知數的線性方程組。如果 <M>{String.raw`\operatorname{rank}(A) = \operatorname{rank}([A|b]) = 3`}</M>,那麼:
              </>
            ),
            options: [
              { id: "A", label: "唯一解。" },
              { id: "B", label: "無解。" },
              { id: "C", label: "有 1 個自由變數的無窮多解。" },
              { id: "D", label: "有 4 個自由變數的無窮多解。" },
            ],
            correctId: "C",
            explanation: (
              <>
                rank A = rank [A|b] ⇒ 有解。但 rank = 3 &lt; n = 4,
                所以有 <M>{String.raw`4 - 3 = 1`}</M> 個自由變數。
              </>
            ),
          },
          {
            id: "q2",
            prompt: <>下列哪一個列運算<strong>會</strong>改變方程組的解集?</>,
            options: [
              { id: "A", label: "交換 R₁ 和 R₂。" },
              { id: "B", label: "把 R₂ 乘以 0。" },
              { id: "C", label: "把 R₁ 加上 3·R₂。" },
              { id: "D", label: "把 R₃ 乘以 2。" },
            ],
            correctId: "B",
            explanation: (
              <>
                第二個運算「把列乘以非零常數」要求係數不為零。
                乘 0 會把整列變零,等於把那條方程式刪掉,當然會改變解集。
              </>
            ),
          },
          {
            id: "q3",
            prompt: (
              <>
                方程組 <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M> 有解,
                而且 A 是 5×5 矩陣。如果 <M>{String.raw`\dim(\ker A) = 2`}</M>,
                那麼解集的「自由度」是多少?
              </>
            ),
            options: [
              { id: "A", label: "0(唯一解)" },
              { id: "B", label: "2" },
              { id: "C", label: "3" },
              { id: "D", label: "5" },
            ],
            correctId: "B",
            explanation: (
              <>
                解集 = 一個特解 + null space,所以自由度 = <M>{String.raw`\dim \ker A = 2`}</M>。
              </>
            ),
          },
          {
            id: "q4",
            prompt: (
              <>
                下面哪個說法<strong>不對</strong>?
              </>
            ),
            options: [
              { id: "A", label: "REF 不唯一,RREF 是唯一的。" },
              { id: "B", label: "齊次系統 Ax = 0 的解集永遠包含零向量。" },
              { id: "C", label: "如果 A 是方陣,Ax = b 有唯一解 ⇔ A 可逆。" },
              { id: "D", label: "如果 rank(A) < n,則 Ax = b 永遠無解。" },
            ],
            correctId: "D",
            explanation: (
              <>
                D 不對。<M>{String.raw`\operatorname{rank}(A) < n`}</M> 只是排除「唯一解」,
                方程組仍然可能有無窮多解(只要 rank A = rank [A|b])。
                也可能無解,要看 b。
              </>
            ),
          },
        ]}
      />

      <KeyTakeaways
        title="你現在應該真的懂了什麼"
        items={[
          <>
            <strong>解 Ax = b 不是「找 x」這麼單純,而是在問兩個結構性的問題:</strong>
            「b 在 Col(A) 裡嗎?」(有沒有解)和「Col(A) 有冗餘嗎?」(有幾個解)。
          </>,
          <>
            <strong>三種列運算都對應可逆的初等矩陣</strong>,因此每次列運算後得到的方程組
            跟原本是<em>等價</em>的——這就是 Gaussian elimination 為什麼合法。
          </>,
          <>
            <strong>RREF 是矩陣的唯一指紋。</strong>從它你可以一眼讀出 rank、
            null space 的 basis、以及解的參數化形式。
          </>,
          <>
            <strong>解的判定只要看兩個 rank。</strong>
            rank A vs rank [A|b] 告訴你「有沒有解」,
            rank A vs n 告訴你「有幾個解」。
          </>,
          <>
            <strong>幾何上,</strong>方程組的解集是一個 affine 子空間
            (一個點、一條線、一個平面、…或空集)。它的維度就是 free variables 的數量。
          </>,
        ]}
      />
    </>
  );
}
