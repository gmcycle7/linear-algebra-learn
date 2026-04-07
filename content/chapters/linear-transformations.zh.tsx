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
  { id: "why", label: "1 · 為什麼重要" },
  { id: "intuition", label: "2 · 直覺優先" },
  { id: "definition", label: "3 · 嚴謹定義" },
  { id: "matrix", label: "4 · 線性映射的矩陣" },
  { id: "interactive", label: "5 · 看它動" },
  { id: "composition", label: "6 · 合成 = 矩陣乘法" },
  { id: "kernel-image", label: "7 · Kernel 與 image" },
  { id: "basis-determined", label: "8 · 由 basis 決定" },
  { id: "change-of-basis", label: "9 · 基底變換" },
  { id: "mistakes", label: "10 · 常見錯誤" },
  { id: "recap", label: "11 · 回顧" },
  { id: "quiz", label: "12 · 測驗" },
];

export default function LinearTransformationsChapterZh() {
  return (
    <>
      {/* 1. 為什麼重要 */}
      <SectionHeading id="why" step="1">
        為什麼重要
      </SectionHeading>

      <p>
        在你還沒「內化」線性映射之前,矩陣看起來就像一格格隨機的數字,矩陣乘法也像個莫名其妙的儀式。
        當你內化它們之後,兩者就會變得<em>顯而易見</em>:
        矩陣是某個動作的描述,矩陣乘法則是「先做一個動作,再做另一個動作」的代數版本。
      </p>

      <WhyBox label="為什麼重要">
        後續課程裡幾乎所有概念——rank、kernel、image、特徵向量、相似、對角化、SVD——
        都先是<em>線性映射</em>的性質,只有當你選定一組 basis 之後才順帶變成矩陣的性質。
      </WhyBox>

      {/* 2. 直覺 */}
      <SectionHeading id="intuition" step="2">
        直覺優先
      </SectionHeading>

      <p>
        想像你把整個平面畫在一張可伸縮的薄紙上,然後依下列兩條規則去變形:
      </p>

      <ol>
        <li>原點不動。</li>
        <li>直線變形後仍然是直線、平行線仍然平行、等距的線變形後仍然等距。</li>
      </ol>

      <p>
        就這樣。任何符合這兩條規則的「對平面動手腳」就是一個
        <strong>線性變換</strong>。其他的(把原點搬走、把線弄彎、不均勻地壓縮)都
        <em>不是</em>線性。
      </p>

      <IntuitionBox label="直覺" title="網格的譬喻">
        <p>
          一個 2D 線性映射其實只需要一張圖就完整描述:
          <em>單位網格被送到哪裡</em>。
          一旦你知道兩個 basis 向量{" "}
          <M>{String.raw`\hat{\imath}`}</M> 和 <M>{String.raw`\hat{\jmath}`}</M>{" "}
          被送到哪,整個網格就被決定了——因為平面上每個點都是這兩個向量的線性組合,而
          線性映射會保留線性組合。
        </p>
      </IntuitionBox>

      {/* 3. 定義 */}
      <SectionHeading id="definition" step="3">
        嚴謹定義
      </SectionHeading>

      <DefinitionBox label="定義" title="線性映射">
        設 <M>{String.raw`V`}</M> 與 <M>{String.raw`W`}</M> 是定義在{" "}
        <M>{String.raw`\mathbb{R}`}</M>(或任意 field)上的向量空間。
        函數 <M>{String.raw`T : V \to W`}</M> 稱為<strong>線性映射</strong>
        (或線性變換),如果對所有{" "}
        <M>{String.raw`\mathbf{u}, \mathbf{v} \in V`}</M> 與{" "}
        <M>{String.raw`c \in \mathbb{R}`}</M> 都有:
        <MB>{String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\,\mathbf{u}) = c\,T(\mathbf{u}).`}</MB>
        這兩個條件可以打包成{" "}
        <M>{String.raw`T(c\mathbf{u} + d\mathbf{v}) = cT(\mathbf{u}) + dT(\mathbf{v})`}</M>——
        「T 保留線性組合」。
      </DefinitionBox>

      <p>從定義會立刻掉出幾個事實:</p>

      <ul>
        <li>
          <M>{String.raw`T(\mathbf{0}) = \mathbf{0}`}</M>(在第二個公理裡令{" "}
          <M>{String.raw`c=0`}</M>)。
        </li>
        <li>
          <M>{String.raw`T(-\mathbf{v}) = -T(\mathbf{v})`}</M>。
        </li>
        <li>
          <M>{String.raw`T\!\left(\sum c_i \mathbf{v}_i\right) = \sum c_i T(\mathbf{v}_i)`}</M>{" "}
          對任何有限的線性組合都成立。
        </li>
      </ul>

      <ExampleBox label="例題" title="是線性還是不是?">
        <ul>
          <li>
            <M>{String.raw`T(x,y) = (3x - y,\ 2y)`}</M> &nbsp; <strong>是線性。</strong>
          </li>
          <li>
            <M>{String.raw`T(x,y) = (x+1,\ y)`}</M> &nbsp; <strong>不是線性</strong>——
            它把 <M>{String.raw`\mathbf{0}`}</M> 送到 <M>{String.raw`(1,0)`}</M>。
            (這是個 <em>affine</em> 映射:線性 + 平移。)
          </li>
          <li>
            <M>{String.raw`T(x,y) = (x^2,\ y)`}</M> &nbsp; <strong>不是線性</strong>——
            平方破壞 <M>{String.raw`T(c x) = c\, T(x)`}</M>。
          </li>
          <li>
            對所有 <M>{String.raw`\mathbf{v}`}</M> 都有{" "}
            <M>{String.raw`T(\mathbf{v}) = \mathbf{0}`}</M> &nbsp; <strong>是線性</strong>(零映射)。
          </li>
        </ul>
      </ExampleBox>

      {/* 4. 矩陣 */}
      <SectionHeading id="matrix" step="4">
        線性映射的矩陣
      </SectionHeading>

      <p>
        選一組 <M>{String.raw`V`}</M> 的 basis{" "}
        <M>{String.raw`\{\mathbf{v}_1, \dots, \mathbf{v}_n\}`}</M>,以及一組{" "}
        <M>{String.raw`W`}</M> 的 basis{" "}
        <M>{String.raw`\{\mathbf{w}_1, \dots, \mathbf{w}_m\}`}</M>。
        線性說 <M>{String.raw`T`}</M> 完全由它在 basis 上的作用所決定。每個{" "}
        <M>{String.raw`T(\mathbf{v}_j)`}</M> 本身就是 <M>{String.raw`W`}</M> 中的向量,所以可以寫成
      </p>

      <MB>{String.raw`T(\mathbf{v}_j) = a_{1j}\mathbf{w}_1 + a_{2j}\mathbf{w}_2 + \cdots + a_{mj}\mathbf{w}_m.`}</MB>

      <p>
        把這些係數疊成一個 <M>{String.raw`m \times n`}</M> 矩陣的<em>各行(column)</em>:
      </p>

      <MB>{String.raw`A \;=\; \begin{bmatrix} \,| & | & & |\, \\ T(\mathbf{v}_1) & T(\mathbf{v}_2) & \cdots & T(\mathbf{v}_n) \\ \,| & | & & |\, \end{bmatrix}.`}</MB>

      <DefinitionBox label="定義" title="線性映射的矩陣">
        在那兩組 basis 固定的情況下,上面那個 <M>{String.raw`A`}</M> 就叫做{" "}
        <strong><M>{String.raw`T`}</M> 的矩陣</strong>。
        它的第 <em>j</em> 行就是 <M>{String.raw`T(\mathbf{v}_j)`}</M> 在 W 的 basis 下的座標向量。
      </DefinitionBox>

      <IntuitionBox label="直覺" title="一句口訣">
        <p className="text-lg font-semibold">
          矩陣的每一行,就是 basis 向量被送到的地方。
        </p>
        <p>
          一旦你能這樣讀矩陣,「矩陣乘向量」就不再是「對應位置乘起來再加總」的儀式,
          而是「把向量拆成 basis 向量、把每個 basis 向量送到對應的行、再把它們組起來」。
        </p>
      </IntuitionBox>

      <ExampleBox label="例題" title="把矩陣讀出來">
        設 <M>{String.raw`T : \mathbb{R}^2 \to \mathbb{R}^2`}</M> 是逆時針旋轉 90°。
        <ul>
          <li>
            <M>{String.raw`T(\hat{\imath}) = T(1,0) = (0, 1)`}</M> ——這是第一行。
          </li>
          <li>
            <M>{String.raw`T(\hat{\jmath}) = T(0,1) = (-1, 0)`}</M> ——這是第二行。
          </li>
        </ul>
        所以
        <MB>{String.raw`A = \begin{pmatrix} 0 & -1 \\ 1 & \phantom{-}0 \end{pmatrix}.`}</MB>
        不需要背任何東西:把 basis 向量送出去,看它們落在哪。
      </ExampleBox>

      {/* 5. 互動 */}
      <SectionHeading id="interactive" step="5">
        看它動
      </SectionHeading>

      <p>
        調整 <M>{String.raw`A`}</M> 的四個元素,看著整片網格隨之扭曲。
        淡灰色的箭頭是原本的{" "}
        <M>{String.raw`\hat{\imath},\hat{\jmath}`}</M>;有顏色的箭頭是它們的像{" "}
        <M>{String.raw`A\hat{\imath}`}</M> 也就是第 1 行,以及{" "}
        <M>{String.raw`A\hat{\jmath}`}</M> 也就是第 2 行。試試各個預設,
        感受每個典型變換對平面做了什麼。
      </p>

      <LinearTransform2D />

      <p>互動裡值得注意的幾件事:</p>

      <ul>
        <li>
          當 A 的兩行變成平行時,整片網格塌成一條直線——映射的 image 變成一維的,
          而 <M>{String.raw`\det A = 0`}</M>。
        </li>
        <li>
          負的行列式表示著色的網格被<em>翻轉</em>了:orientation 反向。
        </li>
        <li>
          用一個<em>剪切(shear)</em>矩陣時,其中一個 basis 向量幾乎沒動,
          另一個沿著它滑動——這正是一個特徵向量方向(沒動的那個)的好例子。
        </li>
      </ul>

      {/* 6. 合成 */}
      <SectionHeading id="composition" step="6">
        合成 = 矩陣乘法
      </SectionHeading>

      <p>
        假設 <M>{String.raw`T : \mathbb{R}^n \to \mathbb{R}^m`}</M> 的矩陣是{" "}
        <M>{String.raw`A`}</M>,而 <M>{String.raw`S : \mathbb{R}^m \to \mathbb{R}^p`}</M>{" "}
        的矩陣是 <M>{String.raw`B`}</M>。合成{" "}
        <M>{String.raw`S \circ T : \mathbb{R}^n \to \mathbb{R}^p`}</M> 還是線性
        (線性映射的合成還是線性,簡單檢驗即可)。它的矩陣就是 <M>{String.raw`BA`}</M>。
      </p>

      <TheoremBox label="定理" title="矩陣乘法 = 合成">
        對線性映射 <M>{String.raw`S, T`}</M>:
        <MB>{String.raw`[\,S \circ T\,] \;=\; [S]\,[T]`}</MB>
        其中 <M>{String.raw`[\cdot]`}</M> 表示在固定 basis 下的矩陣。
        順序跟函數合成相同:先做 <M>{String.raw`T`}</M>,再做 <M>{String.raw`S`}</M>。
      </TheoremBox>

      <ProofBox label="證明">
        <p>
          <M>{String.raw`[S \circ T]`}</M> 的第 <em>j</em> 行是{" "}
          <M>{String.raw`\mathbf{v}_j`}</M> 在 <M>{String.raw`S \circ T`}</M> 下的像。我們有
          <MB>{String.raw`(S \circ T)(\mathbf{v}_j) = S\!\left(T(\mathbf{v}_j)\right) = S\!\left(\sum_i A_{ij}\mathbf{w}_i\right) = \sum_i A_{ij}\, S(\mathbf{w}_i) = \sum_i A_{ij}\sum_k B_{ki}\mathbf{x}_k = \sum_k\!\left(\sum_i B_{ki}A_{ij}\right)\mathbf{x}_k.`}</MB>
          <M>{String.raw`\mathbf{x}_k`}</M> 的係數正好就是{" "}
          <M>{String.raw`(BA)_{kj}`}</M>。∎
        </p>
      </ProofBox>

      <IntuitionBox label="直覺">
        矩陣乘法看起來奇怪,只是因為你忘了矩陣代表什麼。
        一旦把「矩陣 = 動作」內化,<M>{String.raw`BA`}</M> 的意思就是「先做 A,再做 B」——
        而那個彆扭的「列乘行」規則只是在做帳:
        「每個 basis 向量最後落在哪裡?」
      </IntuitionBox>

      {/* 7. Kernel & image */}
      <SectionHeading id="kernel-image" step="7">
        Kernel 與 image
      </SectionHeading>

      <DefinitionBox label="定義" title="Kernel 與 image">
        設 <M>{String.raw`T : V \to W`}</M> 是線性映射。
        <ul>
          <li>
            <strong>Kernel(零空間):</strong>{" "}
            <M>{String.raw`\ker T = \{\mathbf{v} \in V : T(\mathbf{v}) = \mathbf{0}\}`}</M>。
          </li>
          <li>
            <strong>Image(寫成矩陣時就是 column space):</strong>{" "}
            <M>{String.raw`\operatorname{im} T = \{T(\mathbf{v}) : \mathbf{v} \in V\}`}</M>。
          </li>
        </ul>
        兩者分別是 <M>{String.raw`V`}</M> 與 <M>{String.raw`W`}</M> 的子空間。
      </DefinitionBox>

      <IntuitionBox label="直覺">
        <p>
          <strong>Kernel</strong> 回答「什麼東西被壓到零?」
          <strong>Image</strong> 回答「什麼點實際上能被到達?」
          一個映射是<em>單射(injective)</em>當且僅當它的 kernel 只有{" "}
          <M>{String.raw`\{\mathbf{0}\}`}</M>——沒有東西塌掉。
          它是<em>滿射(surjective)</em>當且僅當它的 image 是整個 W。
        </p>
      </IntuitionBox>

      <TheoremBox label="定理" title="Rank-nullity 定理">
        對線性映射 <M>{String.raw`T : V \to W`}</M>,假設{" "}
        <M>{String.raw`\dim V < \infty`}</M>:
        <MB>{String.raw`\dim(\ker T) + \dim(\operatorname{im} T) = \dim V.`}</MB>
      </TheoremBox>

      <p>
        直覺:V 的每個維度,要麼被 T <em>殺掉</em>(計入 <M>{String.raw`\ker T`}</M>),
        要麼<em>倖存</em>進入 image。沒有第三種命運。我們會在第 8 章嚴謹證明。
      </p>

      {/* 8. 由 basis 決定 */}
      <SectionHeading id="basis-determined" step="8">
        線性映射由它在 basis 上的作用完全決定
      </SectionHeading>

      <TheoremBox label="定理">
        給定一組 <M>{String.raw`V`}</M> 的 basis{" "}
        <M>{String.raw`\{\mathbf{v}_1, \dots, \mathbf{v}_n\}`}</M> 與
        任意的 <M>{String.raw`W`}</M> 中向量{" "}
        <M>{String.raw`\mathbf{w}_1, \dots, \mathbf{w}_n \in W`}</M>(對{" "}
        <M>{String.raw`\mathbf{w}_i`}</M> 沒有任何限制),恰好存在<em>一個</em>線性映射{" "}
        <M>{String.raw`T : V \to W`}</M> 滿足 <M>{String.raw`T(\mathbf{v}_i) = \mathbf{w}_i`}</M>。
      </TheoremBox>

      <ProofBox label="證明" title="為什麼">
        <p>
          <strong>存在性。</strong>定義{" "}
          <M>{String.raw`T(c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n) := c_1\mathbf{w}_1 + \cdots + c_n\mathbf{w}_n`}</M>。
          因為 basis 表示是唯一的,這個定義是 well-defined,而且馬上可以驗證它是線性的。
        </p>
        <p>
          <strong>唯一性。</strong>假設另一個線性映射 <M>{String.raw`T'`}</M> 在 basis 上的作用相同。
          那麼對任何 <M>{String.raw`\mathbf{v} = \sum c_i \mathbf{v}_i`}</M>,
          <MB>{String.raw`T'(\mathbf{v}) = \sum c_i T'(\mathbf{v}_i) = \sum c_i \mathbf{w}_i = T(\mathbf{v}).`}</MB>
        </p>
      </ProofBox>

      <p>
        這是一個你會反覆倚賴的結構性事實:要定義一個線性映射,你只需要說它在 basis 上做什麼;
        要<em>檢驗</em>兩個線性映射是否相等,你也只需要在 basis 上檢驗。
      </p>

      {/* 9. 基底變換 */}
      <SectionHeading id="change-of-basis" step="9">
        同一個點,不同的地址
      </SectionHeading>

      <p>
        座標依賴於 basis。點本身沒有移動——只是它的標籤變了。下面的互動把這件事變得具體:
        你可以拖曳一組 basis 與一個點,看著兩個座標讀數對「同一個物理位置」給出不同的數值。
      </p>

      <BasisChange />

      <p>
        從代數上看:如果 <M>{String.raw`B = [\mathbf{b}_1\ \mathbf{b}_2]`}</M> 是把
        新 basis(用標準座標寫的)當行的矩陣,那麼一個在標準座標下是 <M>{String.raw`P`}</M> 的向量
        在新座標下就是
      </p>

      <MB>{String.raw`[P]_B \;=\; B^{-1}\,P.`}</MB>

      <p>
        我們會在第 6 章整章專門講基底變換的代數與意義——包含<em>相似變換</em>,
        那是基底變換對<em>線性映射</em>(而不只是單一個點)的版本。
        現在你只要記得:矩陣永遠隱含「在某組 basis 下的矩陣」這件事,
        而換 basis 可能會讓事情大幅簡化(這就是對角化在做的事)。
      </p>

      {/* 10. 常見錯誤 */}
      <SectionHeading id="mistakes" step="10">
        常見錯誤
      </SectionHeading>

      <WarningBox label="常見錯誤" title="把 affine 映射當成線性">
        以非零向量平移的{" "}
        <M>{String.raw`T(\mathbf{x}) = \mathbf{x} + \mathbf{b}`}</M> 不是線性:
        它把 <M>{String.raw`\mathbf{0}`}</M> 送到 <M>{String.raw`\mathbf{b}`}</M>。
        線性映射永遠固定原點。
      </WarningBox>

      <WarningBox label="常見錯誤" title="忘記「矩陣」其實是「在某組 basis 下的矩陣」">
        兩個外觀完全不同的矩陣可能描述<em>同一個</em>線性映射,只是 basis 不同
        (這就是相似:<M>{String.raw`B = P^{-1}AP`}</M>)。別把「映射」跟「這格特定的數字格」搞混。
      </WarningBox>

      <WarningBox label="常見錯誤" title="把行讀成輸入">
        矩陣的每一行是<strong>輸出</strong>——是 basis 向量在這個映射下的像。
        如果你不小心把它讀成輸入,所有幾何直覺就全部反過來了。
      </WarningBox>

      {/* 11. 回顧 */}
      <SectionHeading id="recap" step="11">
        快速回顧
      </SectionHeading>

      <RecapBox label="回顧">
        <ul>
          <li>
            <strong>線性映射</strong>保留線性組合:{" "}
            <M>{String.raw`T(c\mathbf{u} + d\mathbf{v}) = cT\mathbf{u} + dT\mathbf{v}`}</M>。
            這個簡單的性質有巨大的結構性後果。
          </li>
          <li>
            一旦選定 basis,每個線性映射就變成一個矩陣;矩陣的<em>每一行</em>就是 basis 向量被送到的地方。
          </li>
          <li>
            線性映射的合成變成矩陣乘法。這就是矩陣乘法為什麼這樣定義的唯一真正理由。
          </li>
          <li>
            <strong>Rank-nullity:</strong>定義域的每個維度,要麼死在 kernel,要麼倖存進入 image。
          </li>
          <li>
            換 basis 會換矩陣,但不會換底下的映射。處理一個問題的「對的矩陣」往往就是
            「在對的 basis 下的矩陣」——這正是對角化的精神。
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
                以下從 <M>{String.raw`\mathbb{R}^2`}</M> 到{" "}
                <M>{String.raw`\mathbb{R}^2`}</M> 的映射,哪一個<strong>不是</strong>線性?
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
                C 把 <M>{String.raw`(0,0)`}</M> 送到 <M>{String.raw`(1,0)`}</M>,
                但任何線性映射都必須固定原點。(它是 affine:線性 + 平移。)
              </>
            ),
          },
          {
            id: "q2",
            prompt: (
              <>
                如果一個線性映射的矩陣是{" "}
                <M>{String.raw`A = \begin{pmatrix} 3 & 0 \\ 0 & -1 \end{pmatrix}`}</M>,
                它在幾何上做什麼?
              </>
            ),
            options: [
              { id: "A", label: "沿 x 軸拉長 3 倍,並把 x 軸反射。" },
              { id: "B", label: "把平面旋轉 90°。" },
              { id: "C", label: "把整個平面壓到一條線上。" },
              { id: "D", label: "把平面平移 (3, -1)。" },
            ],
            correctId: "A",
            explanation: (
              <>
                第一行告訴我們 <M>{String.raw`\hat{\imath}`}</M> 被送到{" "}
                <M>{String.raw`(3,0)`}</M>;第二行把{" "}
                <M>{String.raw`\hat{\jmath}`}</M> 送到 <M>{String.raw`(0,-1)`}</M>。
                所以 x 被拉長 3 倍,y 被翻轉。
              </>
            ),
          },
          {
            id: "q3",
            prompt: <>矩陣的每一行代表的是…</>,
            options: [
              { id: "A", label: "線性映射的輸入。" },
              { id: "B", label: "Basis 向量在這個線性映射下的像。" },
              { id: "C", label: "反矩陣的列(row)。" },
              { id: "D", label: "線性映射的特徵值。" },
            ],
            correctId: "B",
            explanation: (
              <>
                每個第 j 行就是 <M>{String.raw`T(\mathbf{e}_j)`}</M>——
                第 j 個 basis 向量的像。
              </>
            ),
          },
          {
            id: "q4",
            prompt: (
              <>
                如果 <M>{String.raw`T : V \to W`}</M> 是線性、{" "}
                <M>{String.raw`\dim V = 5`}</M> 而{" "}
                <M>{String.raw`\dim(\operatorname{im} T) = 3`}</M>,
                那麼 <M>{String.raw`\dim(\ker T) = ?`}</M>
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
                所以 <M>{String.raw`\dim\ker T = 5 - 3 = 2`}</M>。
              </>
            ),
          },
        ]}
      />

      <KeyTakeaways
        title="你現在應該真的懂了什麼"
        items={[
          <>
            <strong>那句口訣:</strong>矩陣的每一行,就是 basis 向量被送到的地方。
            這一句話讓線性代數的大半部分都變得幾何化。
          </>,
          <>
            <strong>矩陣乘法為什麼長那樣:</strong>它就是兩個線性映射合成的代數。
            「列乘行」這個規則只是在做帳。
          </>,
          <>
            <strong>把 rank-nullity 看成維度記帳:</strong>定義域的維度要麼被殺掉(kernel),
            要麼被保留(image)。它們不會憑空生出來。
          </>,
          <>
            <strong>映射活在矩陣之上:</strong>矩陣永遠是「在某組 basis 下的矩陣」。
            換 basis 是工具,不是換主題。
          </>,
        ]}
      />
    </>
  );
}
