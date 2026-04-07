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
  { id: "why", label: "1 · 為什麼重要" },
  { id: "intuition", label: "2 · 直覺優先" },
  { id: "definition", label: "3 · 三個等價定義" },
  { id: "interactive", label: "4 · 看面積" },
  { id: "properties", label: "5 · 從幾何讀出性質" },
  { id: "compute", label: "6 · 怎麼算" },
  { id: "invertibility", label: "7 · 可逆性的判定" },
  { id: "product-rule", label: "8 · det(AB) = det(A)·det(B)" },
  { id: "higher-d", label: "9 · 更高維" },
  { id: "mistakes", label: "10 · 常見錯誤" },
  { id: "recap", label: "11 · 回顧" },
  { id: "quiz", label: "12 · 測驗" },
];

export default function DeterminantsChapterZh() {
  return (
    <>
      {/* 1. 為什麼重要 */}
      <SectionHeading id="why" step="1">
        為什麼重要
      </SectionHeading>

      <p>
        行列式名聲不太好:在學校裡它常常被當成一個莫名其妙的「正負交替的求和」介紹給你,
        而你只是照樣計算,沒人跟你說<em>它代表什麼意思</em>。所以我們先把這件事修好——
        在任何公式之前。
      </p>

      <WhyBox label="為什麼重要">
        <strong>行列式是一個數,告訴你一個線性映射把體積拉伸了多少倍——
        以及它有沒有把方向(orientation)翻轉。</strong>{" "}
        你之後對行列式證明的每一個代數性質,都是這個幾何事實的結果。
      </WhyBox>

      <p>
        當你會用幾何讀行列式之後,你會立刻理解:
        為什麼 <M>{String.raw`\det A = 0`}</M> 表示「不可逆」(因為你把一個正體積壓成 0),
        為什麼 <M>{String.raw`\det(AB) = \det A \cdot \det B`}</M>(連續做兩次縮放),
        為什麼三角矩陣的行列式是對角線的乘積(對角線<em>就是</em>各軸的拉伸倍數)。
      </p>

      {/* 2. 直覺 */}
      <SectionHeading id="intuition" step="2">
        直覺優先
      </SectionHeading>

      <p>
        想像平面上的單位正方形:四個角在 <M>{String.raw`(0,0)`}</M>、
        <M>{String.raw`(1,0)`}</M>、<M>{String.raw`(1,1)`}</M>、
        <M>{String.raw`(0,1)`}</M>。它的面積是 1。對它的每個點作用一個 2×2 矩陣 A,
        正方形就變成一個<em>平行四邊形</em>——四個角分別跑到{" "}
        <M>{String.raw`A\hat{\imath}`}</M> 與 <M>{String.raw`A\hat{\jmath}`}</M>,
        也就是 A 的兩個 column。
      </p>

      <p>問題:<strong>那個平行四邊形的面積是多少?</strong></p>

      <p className="text-lg font-semibold">
        答案:<M>{String.raw`|\det A|`}</M>。
      </p>

      <IntuitionBox label="直覺" title="完整的幾何意義">
        <ul>
          <li>
            <strong>大小</strong>:<M>{String.raw`\det A`}</M> 的絕對值
            就是面積(2D)或體積(nD)被縮放的倍數。
          </li>
          <li>
            <strong>正負號</strong>:正號表示 orientation 被保留(平行四邊形跟原本正方形「同手性」),
            負號表示被翻轉(像鏡像)。
          </li>
          <li>
            <strong>零</strong>:整個空間被壓扁到更低維的東西上——一條線(2D)、一個平面(3D)。
            至少有一個維度被殺掉了。
          </li>
        </ul>
      </IntuitionBox>

      {/* 3. 三個定義 */}
      <SectionHeading id="definition" step="3">
        三個等價定義
      </SectionHeading>

      <p>
        行列式可以用三種不同的方式定義,各有用途。它們都給出同一個數。
      </p>

      <DefinitionBox label="定義" title="定義 1 — 幾何定義(意義所在)">
        對線性映射 <M>{String.raw`A : \mathbb{R}^n \to \mathbb{R}^n`}</M>,
        行列式 <M>{String.raw`\det A`}</M> 是唯一的實數,
        使得對任何可測量的區域 <M>{String.raw`S`}</M>:
        <MB>{String.raw`\operatorname{vol}(A(S)) = |\det A| \cdot \operatorname{vol}(S),`}</MB>
        並且 <M>{String.raw`\det A`}</M> 的正負號記錄 A 是否保留 orientation。
      </DefinitionBox>

      <DefinitionBox label="定義" title="定義 2 — 公理化(Leibniz / Weyl)">
        <M>{String.raw`\det`}</M> 是 <M>{String.raw`n \times n`}</M> 矩陣上的唯一一個函數,滿足:
        <ol>
          <li>
            對每個 column 是<strong>多重線性</strong>的(固定其他 column 時對該 column 為線性),
          </li>
          <li>
            <strong>交替</strong>——交換兩個 column 會變號,
          </li>
          <li>
            <strong>正規化</strong>:<M>{String.raw`\det I = 1`}</M>。
          </li>
        </ol>
      </DefinitionBox>

      <DefinitionBox label="定義" title="定義 3 — 顯式公式(Leibniz)">
        對 <M>{String.raw`n \times n`}</M> 矩陣 <M>{String.raw`A = (a_{ij})`}</M>:
        <MB>{String.raw`\det A = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^n a_{i,\sigma(i)}.`}</MB>
        在 2×2 縮成 <M>{String.raw`a_{11}a_{22} - a_{12}a_{21}`}</M>;
        在 3×3 給出我們熟悉的 6 項和。
      </DefinitionBox>

      <p>
        第一個定義是「意義」。第二個是證明上最乾淨的工具(每個性質都從這三條公理導出)。
        第三個是你會真的拿筆算的版本——但只在矩陣很小的時候。
      </p>

      {/* 4. 互動 */}
      <SectionHeading id="interactive" step="4">
        看面積
      </SectionHeading>

      <p>
        調 A 的四個元素。灰色虛線是單位正方形,有顏色的形狀是 A 對它的作用。
        下面那個數字就是 <M>{String.raw`\det A`}</M>——它真的就是那個平行四邊形的有號面積。
      </p>

      <DeterminantVisualizer />

      <p>可以試試:</p>

      <ul>
        <li>
          把 A 設成 identity。確認面積是 1——正方形沒動。
        </li>
        <li>
          把 A 設成純量縮放{" "}
          <M>{String.raw`A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}`}</M>:
          面積變成 6 (= <M>{String.raw`2 \cdot 3`}</M>),平行四邊形變成長方形。
        </li>
        <li>
          做一個剪切(把 b 設成 1):行列式保持 1,
          雖然正方形外觀明顯動了!剪切保面積。
        </li>
        <li>
          現在把兩個 column 弄到平行:面積掉到 0,平行四邊形退化成一條線段。
        </li>
      </ul>

      {/* 5. 性質 */}
      <SectionHeading id="properties" step="5">
        從幾何直接讀出代數性質
      </SectionHeading>

      <p>
        一旦你接受 <M>{String.raw`|\det A|`}</M> 是「面積縮放倍數」,
        你就可以重新導出每一條教科書裡的行列式性質,根本不用打開課本。
      </p>

      <TheoremBox label="定理" title="行列式的性質">
        <ol>
          <li>
            <strong>單位:</strong> <M>{String.raw`\det I = 1`}</M>——
            單位正方形不動,面積以 1 倍縮放。
          </li>
          <li>
            <strong>乘法:</strong>{" "}
            <M>{String.raw`\det(AB) = \det A \cdot \det B`}</M>——
            先作用 B(縮放 <M>{String.raw`\det B`}</M>),再作用 A
            (再縮放 <M>{String.raw`\det A`}</M>);總共就是兩個的乘積。
          </li>
          <li>
            <strong>反矩陣:</strong>{" "}
            <M>{String.raw`\det(A^{-1}) = (\det A)^{-1}`}</M>——
            要把 k 倍縮放反過來,就得縮放 1/k。
          </li>
          <li>
            <strong>三角矩陣捷徑:</strong>對上(下)三角矩陣,
            <M>{String.raw`\det A`}</M> 就是對角線元素的乘積——
            非對角元素都是 shears,不會改變面積。
          </li>
          <li>
            <strong>交換 row 變號:</strong>交換兩個 row 等於把平行四邊形作鏡像翻轉,
            orientation 反向。
          </li>
          <li>
            <strong>把一個 row 乘 c,det 就乘 c:</strong>把某個 row 乘 c 等於把該方向多拉長 c 倍。
          </li>
          <li>
            <strong>把某 row 加上另一 row 的倍數:</strong>不變。這種列運算是 shear,而 shear 保面積。
          </li>
          <li>
            <strong>轉置:</strong> <M>{String.raw`\det A^\top = \det A`}</M>——
            乍看意外;值得另寫一個證明。
          </li>
        </ol>
      </TheoremBox>

      {/* 6. 計算 */}
      <SectionHeading id="compute" step="6">
        計算 det 的三種方式
      </SectionHeading>

      <p>
        對 2×2 矩陣只要記得{" "}
        <M>{String.raw`\det\begin{pmatrix}a&b\\c&d\end{pmatrix} = ad - bc`}</M>{" "}
        就好。對更大的矩陣,有三個合理的策略:
      </p>

      <h4>A. Cofactor 展開</h4>
      <p>沿任一 row 或 column 展開。沿第 <em>i</em> row:</p>
      <MB>{String.raw`\det A \;=\; \sum_{j=1}^{n} (-1)^{i+j}\, a_{ij}\, \det M_{ij},`}</MB>
      <p>
        其中 <M>{String.raw`M_{ij}`}</M> 是把第 i row、第 j column 刪掉之後的{" "}
        <M>{String.raw`(n-1)\times(n-1)`}</M> 矩陣。當矩陣有某個 row 或 column 包含許多 0 時最有用
        (那些 0 對應的項直接消失)。
      </p>

      <h4>B. 列運算化簡</h4>
      <p>用高斯消去法,但要追蹤每一步的影響:</p>
      <ul>
        <li>把某 row 加上另一 row 的倍數:不變。</li>
        <li>交換兩個 row:變號。</li>
        <li>把某 row 乘 c:det 乘 c。</li>
      </ul>
      <p>
        把矩陣化成上三角,取對角線的乘積,再對你做過的列交換和列縮放做修正。
        這是計算大型矩陣行列式的唯一實際方法。
      </p>

      <h4>C. 2×2 / 3×3 公式</h4>
      <p>對最小的情況,直接套公式最快:</p>
      <MB>{String.raw`\det\begin{pmatrix}a&b\\c&d\end{pmatrix} = ad - bc.`}</MB>
      <MB>{String.raw`\det\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg).`}</MB>

      <ExampleBox label="例題" title="一個範例">
        <p>
          計算{" "}
          <M>{String.raw`\det\begin{pmatrix} 2 & 1 & 3 \\ 0 & 4 & -1 \\ 0 & 0 & 5 \end{pmatrix}`}</M>。
        </p>
        <p>
          這是上三角矩陣,所以行列式就是對角線的乘積:
          <M>{String.raw`2 \cdot 4 \cdot 5 = 40`}</M>。不需要 cofactor 展開。
        </p>
      </ExampleBox>

      {/* 7. 可逆性 */}
      <SectionHeading id="invertibility" step="7">
        det A = 0 ⇔ A 不可逆
      </SectionHeading>

      <TheoremBox label="定理" title="可逆性的判定">
        對方陣 <M>{String.raw`A`}</M>,以下幾件事等價:
        <ol>
          <li><M>{String.raw`A`}</M> 可逆。</li>
          <li><M>{String.raw`\det A \ne 0`}</M>。</li>
          <li><M>{String.raw`A`}</M> 的 column 線性獨立。</li>
          <li><M>{String.raw`A`}</M> 的 row 線性獨立。</li>
          <li>
            <M>{String.raw`A\mathbf{x} = \mathbf{0}`}</M> 只有平凡解。
          </li>
          <li>
            <M>{String.raw`A\mathbf{x} = \mathbf{b}`}</M> 對每個{" "}
            <M>{String.raw`\mathbf{b}`}</M> 都有唯一解。
          </li>
          <li><M>{String.raw`\ker A = \{\mathbf{0}\}`}</M>。</li>
          <li><M>{String.raw`\operatorname{rank}(A) = n`}</M>。</li>
        </ol>
      </TheoremBox>

      <ProofBox label="證明" title="為什麼 det A = 0 ⇒ 不可逆(幾何)">
        <p>
          如果 <M>{String.raw`\det A = 0`}</M>,A 把單位立方體送到體積為 0 的區域——
          它已經被壓到更低維的東西上。所以立方體裡必有兩個不同的點被送到同一個像點
          (否則 image 會是有正體積的完整 n 維形狀)。所以 A 不是單射,因此不可逆。
        </p>
      </ProofBox>

      {/* 8. 乘法律 */}
      <SectionHeading id="product-rule" step="8">
        det(AB) = det(A)·det(B)
      </SectionHeading>

      <p>從代數證會很苦。從幾何看幾乎是顯然的。</p>

      <ProofBox label="證明" title="幾何證明">
        <p>
          取任何區域 <M>{String.raw`S`}</M>。先作用 B,體積變成{" "}
          <M>{String.raw`|\det B| \cdot \operatorname{vol}(S)`}</M>。
          再作用 A,體積變成{" "}
          <M>{String.raw`|\det A| \cdot |\det B| \cdot \operatorname{vol}(S)`}</M>。
          但「直接對 S 作用 AB」會給出體積{" "}
          <M>{String.raw`|\det(AB)| \cdot \operatorname{vol}(S)`}</M> 的區域。等式相等:
          <MB>{String.raw`|\det(AB)| = |\det A| \cdot |\det B|.`}</MB>
          至於正負號:orientation 翻轉 ⇔ A 與 B 中恰好一個翻轉(兩個都翻轉的話會抵消)。
          這正是符號規則。所以 <M>{String.raw`\det(AB) = \det A \cdot \det B`}</M>(連符號都對)。
        </p>
      </ProofBox>

      <p>
        這是線性代數裡你應該追求的模式:用幾何<em>讀</em>一條代數恆等式,
        證明就不再是埋頭算下標的苦差事。
      </p>

      {/* 9. 高維 */}
      <SectionHeading id="higher-d" step="9">
        更高維
      </SectionHeading>

      <p>
        2D 講的所有事情在 3D 與更高維都一樣成立。在{" "}
        <M>{String.raw`\mathbb{R}^3`}</M> 中,單位立方體變成一個<em>平行六面體</em>,
        各邊就是 A 的 column。它的<em>有號體積</em>就是 <M>{String.raw`\det A`}</M>。
        在 <M>{String.raw`\mathbb{R}^n`}</M> 中,它是一個 n 維平行多面體的有號 n 維體積。
      </p>

      <p>
        正負號的約定:<M>{String.raw`\mathbb{R}^n`}</M> 上的一個 <em>orientation</em> 是
        「右手系 basis」的選擇。保留右手性的線性映射有正的行列式;
        把它換成左手系的有負的行列式。
      </p>

      {/* 10. 常見錯誤 */}
      <SectionHeading id="mistakes" step="10">
        常見錯誤
      </SectionHeading>

      <WarningBox label="常見錯誤" title="以為 det 是線性的">
        通常 <M>{String.raw`\det(A + B) \ne \det A + \det B`}</M>。
        行列式是<em>對每個 column 線性</em>(其他 column 固定時),
        但對「整個矩陣」的函數絕對不是線性的。
      </WarningBox>

      <WarningBox label="常見錯誤" title="忘記交換的符號">
        用列運算化簡計算行列式時不追蹤變號,是這類題目最常見的算術錯誤。
        每次交換要變號——邊算邊記下來。
      </WarningBox>

      <WarningBox label="常見錯誤" title="把 |det A| 跟 det A 搞混">
        <p>
          <em>面積縮放倍數</em>是 <M>{String.raw`|\det A|`}</M>。
          行列式本身可以是負的——這個關於 orientation 的資訊一旦你太早取絕對值就遺失了。
        </p>
      </WarningBox>

      {/* 11. 回顧 */}
      <SectionHeading id="recap" step="11">
        快速回顧
      </SectionHeading>

      <RecapBox label="回顧">
        <ul>
          <li>
            <strong>幾何意義:</strong><M>{String.raw`\det A`}</M> 是 A 的 column 所張成的平行多面體的
            有號體積——也就是 A 對體積的有號縮放因子。
          </li>
          <li>
            <strong>可逆性的判定:</strong><M>{String.raw`\det A = 0`}</M> 恰好就是
            「A 把維度壓垮」的時刻。等價於 column 相依、null space 非平凡、rank 不足。
          </li>
          <li>
            <strong>乘法律:</strong><M>{String.raw`\det(AB) = \det A \cdot \det B`}</M>,
            因為連續兩次體積縮放會相乘。
          </li>
          <li>
            <strong>計算:</strong>2×2 有閉式;更大的矩陣最好用列運算。
            Cofactor 展開適用於某 row/column 稀疏的情況或證明。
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
            prompt: <><M>{String.raw`\det A = -3`}</M> 告訴你關於線性映射 A 什麼事?</>,
            options: [
              { id: "A", label: "A 把面積放大 3 倍,並且翻轉 orientation。" },
              { id: "B", label: "A 不可逆。" },
              { id: "C", label: "A 是 180° 旋轉。" },
              { id: "D", label: "A 有三個負的特徵值。" },
            ],
            correctId: "A",
            explanation: (
              <>
                <M>{String.raw`|\det A| = 3`}</M> ⇒ 面積 ×3。負號 ⇒ orientation 翻轉。
              </>
            ),
          },
          {
            id: "q2",
            prompt: (
              <>
                計算{" "}
                <M>{String.raw`\det\begin{pmatrix} 1 & 2 & 0 \\ 0 & 3 & 0 \\ 5 & 6 & 4 \end{pmatrix}`}</M>。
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
                沿第三 column 展開:只有 (3,3) 那一項存活。
                它的 cofactor 是{" "}
                <M>{String.raw`(-1)^{3+3}\,\det\begin{pmatrix}1&2\\0&3\end{pmatrix} = 3`}</M>,
                所以答案是 <M>{String.raw`4 \cdot 3 = 12`}</M>。
              </>
            ),
          },
          {
            id: "q3",
            prompt: <>下列哪一個列運算<strong>不會</strong>改變行列式?</>,
            options: [
              { id: "A", label: "交換兩個 row。" },
              { id: "B", label: "把某 row 乘 2。" },
              { id: "C", label: "把第 1 row 的 5 倍加到第 3 row。" },
              { id: "D", label: "把整個矩陣乘 2。" },
            ],
            correctId: "C",
            explanation: (
              <>
                把某 row 加上另一 row 的倍數是 shear,保體積。
                交換變號;單獨把某 row 乘 2 會讓 det 變兩倍;
                把整個 <M>{String.raw`n \times n`}</M> 矩陣乘 2 會讓 det 變{" "}
                <M>{String.raw`2^n`}</M> 倍。
              </>
            ),
          },
          {
            id: "q4",
            prompt: (
              <>
                如果 A 是 4×4 矩陣、<M>{String.raw`\det A = 5`}</M>,
                那 <M>{String.raw`\det(2A) = ?`}</M>
              </>
            ),
            options: [
              { id: "A", label: "10" },
              { id: "B", label: "40" },
              { id: "C", label: "80" },
              { id: "D", label: "無法決定。" },
            ],
            correctId: "C",
            explanation: (
              <>
                把 4 個 column 各自乘 2,行列式被乘了{" "}
                <M>{String.raw`2^4 = 16`}</M> 倍:所以{" "}
                <M>{String.raw`\det(2A) = 16 \cdot 5 = 80`}</M>。
              </>
            ),
          },
        ]}
      />

      <KeyTakeaways
        title="你現在應該真的懂了什麼"
        items={[
          <>
            <strong>行列式 = 有號的體積縮放。</strong>忘掉公式;這就是意義,
            所有性質都從這裡長出來。
          </>,
          <>
            <strong>det A = 0 表示維度被殺掉。</strong>這就是它為什麼是
            「不可逆」的萬用判定——也是它出現在所有「退化條件」場合的原因。
          </>,
          <>
            <strong>乘法律從幾何上幾乎是顯然的:</strong>連續兩次縮放就是乘起來。代數後來才追上。
          </>,
          <>
            <strong>列運算為什麼那樣表現:</strong>交換 = 反射、縮放 = 拉伸、加法 = shear。
            體積對應地反應。
          </>,
        ]}
      />
    </>
  );
}
