import { P, L, OL, CODE, TB, F, ANS, TIP, WARN, PART, bQuickSort, QS_COMPLEXITY, bStrassen, bBlockMul, MATMUL_COMPLEXITY, bMatrixChain, bLCS, bBinom, bKruskal, bDijkstra, bHuffman, bCoin, bGreedyKnap, bTruck, bStrings, bKSubsets, bQueens, bMaze, bExperiment, BT_TEMPLATE, GRAPH, QUEENS_ARRAY_CODE, TREE, SL_RULES, SL_CASES, SL_ASYM, SL_REC, SL_GREEDY, SL_GREEDY_PROOF, SL_DP, SL_DP_NOTE, SL_DC, SL_BT, bMaxMin, bKaratsuba, bPrim, bFindPath, bKnapBT, bGreedyCriteria, bActivity, bPerm, bKnap01 } from '../lib/build';
import { boundedKnapsack, binaryTree, fmt, bubbleCount, kruskal } from '../lib/algo';
import { G_E1, G_E5, MAZE3, G_PATH, G_PATH_EDGES, G_PRIM } from './graphs';
import { CPP_TIMING } from './knowledge';

// Đề bằng tiếng Anh như đề thật + dòng dịch tiếng Việt.
const EN = (en, vi) => P(`${en}${vi ? `<br/><span class="vi">Dịch: ${vi}</span>` : ''}`);
const T = (n) => n; // giúp đọc
void T;

const log2c = (n) => (n <= 1 ? 0 : Math.ceil(Math.log2(n)));
const flog2 = (n) => Math.floor(Math.log2(n));

// ---------------------------------------------------------------------
// ĐỀ GỐC 1 (ảnh 1, 2, 3)
// ---------------------------------------------------------------------
const PRODUCTS = [
  { name: 'H1', v: 20, w: 200, max: 12 },
  { name: 'H2', v: 50, w: 300, max: 20 },
  { name: 'H3', v: 30, w: 150, max: 18 },
  { name: 'H4', v: 40, w: 150, max: 18 },
  { name: 'H5', v: 60, w: 300, max: 15 },
  { name: 'H6', v: 25, w: 150, max: 15 },
  { name: 'H7', v: 45, w: 250, max: 20 },
];
const CAPITAL = 1900;

const CRITERIA = {
  ratio: (a, b) => b.r - a.r || a.w - b.w, // lãi/vốn giảm dần
  profit: (a, b) => b.v - a.v, // lãi giảm dần
  capital: (a, b) => a.w - b.w, // vốn tăng dần (bằng nhau giữ thứ tự bảng)
};

function productGreedy(crit = 'ratio') {
  const its = PRODUCTS.map((p) => ({ ...p, r: p.v / p.w }));
  const sorted = its.slice().sort(CRITERIA[crit]);
  let cap = CAPITAL;
  let total = 0;
  const picks = [];
  const rows = sorted.map((it) => {
    const q = Math.min(it.max, Math.floor(cap / it.w));
    if (q) picks.push(`${q}×${it.name}`);
    const before = cap;
    cap -= q * it.w;
    total += q * it.v;
    return [it.name, fmt(it.r, 4), String(before), q ? `<b class="ok">${q} lô</b> (${q}×${it.w} = ${q * it.w})` : `<span class="mut">0 (vốn còn ${before} &lt; ${it.w})</span>`, String(cap), String(total)];
  });
  const opt = boundedKnapsack(PRODUCTS, CAPITAL, 50);
  return { sorted, rows, total, cap, opt, pick: picks.join(' + ') };
}

const ORIGINAL1 = {
  id: 'goc1',
  title: 'Đề gốc 1',
  sub: 'Lịch công việc · Sắp xếp lớp độ phức tạp · Tham lam sản phẩm · 4 hậu',
  original: true,
  questions: [
    {
      no: 1,
      points: 2,
      topic: 'Đánh giá độ phức tạp',
      prompt: [
        EN('Given the algorithm as follows:'),
        CODE(`Sort jobs by finish times so that f1 ≤ f2 ≤ ... ≤ fn
A ← ∅
for i = 1 to n
   for j = 1 to |A|
      if {job j compatible with A}
         A ← A ∪ {j}
return A`),
        EN('Compare the complexity of the above algorithm with O(n²log₂n).', 'So sánh độ phức tạp của thuật toán trên với O(n²log₂n).'),
      ],
      solution: () => [
        P('<b>Dòng 1 (Sắp xếp):</b> Sắp xếp n công việc tốn thời gian <b>O(n log₂n)</b>.'),
        P('<b>Dòng 2 (Khởi tạo A ← ∅):</b> Tốn <b>O(1)</b>.'),
        P('<b>Dòng 3 – 6 (Hai vòng lặp lồng nhau):</b>'),
        L([
          'Vòng lặp ngoài chạy <b>n</b> lần (i từ 1 đến n).',
          'Vòng lặp trong chạy tối đa <b>n</b> lần (vì tập A chứa tối đa n công việc).',
          '⇒ Tổng chi phí của hai vòng lặp là n × n = <b>O(n²)</b>.',
        ]),
        P('<b>Kết luận độ phức tạp:</b> Lấy bậc lớn nhất của các bước trên:'),
        F('T(n) = O(n log₂n) + O(n²) = O(n²)'),
        P('<b>So sánh với O(n² log₂n):</b>'),
        P('Ta có n² &lt; n² log₂n với mọi n &gt; 2 (vì log₂n &gt; 1 khi n &gt; 2).'),
        ANS('<b>Kết luận:</b> Độ phức tạp O(n²) của thuật toán <b>nhỏ hơn</b> (tức là thuật toán chạy <b>nhanh hơn</b>) so với O(n² log₂n).'),
      ],
    },
    {
      no: 2,
      points: 2,
      topic: 'Lớp độ phức tạp & tìm kiếm nhị phân',
      prompt: [EN('Arrange the following algorithms in non-decreasing order, after that given the complexity of the binary search algorithm: <i>Linear; logarithmic; linearithmic; factorial; quadratic; exponential; cubic</i>', 'Sắp xếp theo thứ tự không giảm, sau đó cho biết độ phức tạp của tìm kiếm nhị phân.')],
      solution: () => [
        PART('1. Sắp xếp các lớp độ phức tạp', [
          L([
            '<b>Logarithmic</b> (Logarit): O(log n)',
            '<b>Linear</b> (Tuyến tính): O(n)',
            '<b>Linearithmic</b> (Tuyến tính logarit): O(n log n)',
            '<b>Quadratic</b> (Bậc hai): O(n²)',
            '<b>Cubic</b> (Bậc ba): O(n³)',
            '<b>Exponential</b> (Hàm mũ): O(kⁿ) (ví dụ O(2ⁿ))',
            '<b>Factorial</b> (Giai thừa): O(n!)',
          ]),
          P('<b>Thứ tự sắp xếp không giảm (từ nhỏ đến lớn):</b>'),
          F('logarithmic ≤ linear ≤ linearithmic ≤ quadratic ≤ cubic ≤ exponential ≤ factorial'),
        ]),
        PART('2. Độ phức tạp của tìm kiếm nhị phân', [
          ANS('Thuật toán tìm kiếm nhị phân (Binary Search) có độ phức tạp là <b>Logarithmic — O(log n)</b>.'),
        ]),
      ],
    },
    {
      no: 3,
      points: 2,
      topic: 'Tham lam — chọn mặt hàng',
      prompt: [
        EN('Given the products table follows:'),
        TB(
          ['No', 'Items', 'Profit (VND)', 'Investment capital (VND)', 'Sales (time/days)', 'Total capital'],
          PRODUCTS.map((p, i) => [String(i + 1), p.name, String(p.v), String(p.w), String(p.max), i === 0 ? '<b>1,900,000</b>' : '']),
          { center: true },
        ),
        EN('Apply the greedy method, design an algorithm for the problem to get the highest profit.', 'Áp dụng phương pháp tham lam, thiết kế thuật toán để thu lợi nhuận cao nhất.'),
      ],
      solution: () => [
        P('<b>Bước 1 — Xác định</b> tập ứng viên, ràng buộc và mục tiêu:'),
        L([
          '<b>Ứng viên</b>: n = 7 mặt hàng H1, …, H7; mặt hàng i có lợi nhuận p<sub>i</sub>, vốn c<sub>i</sub>, số lượng tối đa q<sub>i</sub> (cột Sales).',
          '<b>Ràng buộc</b>: tổng vốn không vượt W = 1 900 000: Σ x<sub>i</sub>·c<sub>i</sub> ≤ W, với 0 ≤ x<sub>i</sub> ≤ q<sub>i</sub> (x<sub>i</sub> là số lượng nhập mặt hàng i).',
          '<b>Mục tiêu</b>: tổng lợi nhuận Σ x<sub>i</sub>·p<sub>i</sub> lớn nhất.',
        ]),
        P('<b>Bước 2 — Chọn tiêu chí tham lam</b>: ưu tiên mặt hàng có tỉ số p<sub>i</sub>/c<sub>i</sub> (lợi nhuận trên một đồng vốn) <b>lớn nhất</b> ⇒ tính p<sub>i</sub>/c<sub>i</sub> và sắp các mặt hàng theo thứ tự <b>giảm dần</b>. Khởi tạo vốn còn lại w = W, TotalProfit = 0, x<sub>i</sub> = 0.'),
        P('<b>Bước 3 — Lần lượt chọn</b> từng mặt hàng i theo thứ tự đã sắp:'),
        L([
          'Nếu w ≥ q<sub>i</sub>·c<sub>i</sub> (đủ vốn nhập hết): chọn x<sub>i</sub> = q<sub>i</sub>; w = w − q<sub>i</sub>·c<sub>i</sub>; TotalProfit = TotalProfit + q<sub>i</sub>·p<sub>i</sub>.',
          'Ngược lại (không đủ vốn nhập hết): chọn x<sub>i</sub> = ⌊w / c<sub>i</sub>⌋; w = w − x<sub>i</sub>·c<sub>i</sub>; TotalProfit = TotalProfit + x<sub>i</sub>·p<sub>i</sub>.',
        ]),
        P('<b>Bước 4 — Dừng</b> khi hết vốn (w &lt; mọi c<sub>i</sub> còn lại) hoặc đã xét hết mặt hàng; trả về nghiệm (x<sub>1</sub>, …, x<sub>n</sub>) và tổng lợi nhuận TotalProfit.'),
      ],
    },
    {
      no: 4,
      points: 4,
      topic: 'Quay lui — n quân hậu',
      prompt: [EN('Present the backtracking algorithm for the <i>n</i>-queens problem. Draw the state tree with <i>n</i> = 4 queens. (List all the states on the chessboard of (4 × 4))', 'Trình bày thuật toán quay lui cho bài toán n hậu. Vẽ cây trạng thái với n = 4 (liệt kê mọi trạng thái trên bàn cờ 4×4).')],
      solution: () => {
        const full = bQueens(4, { showCode: false });
        const cut = bQueens(4, { withDead: true, firstOnly: true, showCode: false });
        return [
          PART('a) Bốn bước thiết kế (slide 7)', [
            OL([
              '<b>Biểu diễn nghiệm</b>: quân hậu k đặt ở hàng k nên chỉ cần ghi cột của nó ⇒ nghiệm là vector s = (s₁, s₂, …, sₙ), s<sub>k</sub> = cột của hậu k.',
              '<b>Các tập A₁, A₂, …, Aₙ và thứ tự xét</b>: A<sub>k</sub> = {1, …, n} với mọi k; các giá trị được xét tăng dần.',
              '<b>Điều kiện tiếp tục (promising)</b>: nghiệm bộ phận (s₁, …, s<sub>k</sub>) thỏa ràng buộc: mỗi hàng luôn đúng 1 hậu (do cách biểu diễn); cột: s<sub>k</sub> ≠ s<sub>i</sub>; đường chéo: |k − i| ≠ |s<sub>k</sub> − s<sub>i</sub>|, với mọi i ≤ k − 1.',
              '<b>Tiêu chí nghiệm cuối cùng</b>: k = n (đã đặt đủ n hậu; trong thuật toán: gọi tới k = n + 1 thì in).',
            ]),
            P('Vì sao điều kiện đường chéo là |k − i| = |s<sub>k</sub> − s<sub>i</sub>|: hai hậu (i, s<sub>i</sub>) và (k, s<sub>k</sub>) cùng đường chéo khi i − s<sub>i</sub> = k − s<sub>k</sub> hoặc i + s<sub>i</sub> = k + s<sub>k</sub> ⇔ |k − i| = |s<sub>k</sub> − s<sub>i</sub>|.'),
          ]),
          PART('b) Thuật toán', [
            CODE(`N-queens(k)
begin
   if (k = n+1) then
      print(s[1..n])
   else
      for i from 1 to n do
         s[k] = i
         if (promising(s[1..k])) then
            N-queens(k+1)
         endif
      endfor
   endif
end

promising(s[1..k])
begin
   for i from 1 to k-1 do
      if (s[k] = s[i] or |i-k| = |s[i]-s[k]|) then
         return false
      endif
   endfor
   return true
end
// Gọi: N-queens(1)`, 'Thuật toán quay lui n hậu (theo slide 7)'),
          ]),
          PART('c) Cây trạng thái n = 4 và các nghiệm trên bàn cờ 4×4', [...full.blocks, { t: 'boards', items: full.r.sols.map((s, k) => ({ n: 4, cols: s, title: `Nghiệm ${k + 1}: s = (${s.join(', ')})` })) }]),
          PART('d) Cây quay lui chi tiết đến nghiệm đầu tiên (có cả vị trí bị cắt)', cut.blocks),
          TIP('Nhận xét (slide 7): nếu không cắt nhánh mà thử mọi cách đặt 4 hậu vào 16 ô rồi kiểm tra thì có C(16, 4) = 1820 khả năng; quay lui chỉ duyệt vài chục nút ⇒ tiết kiệm rất nhiều thời gian. Độ phức tạp xấu nhất O(n!), mỗi lần promising tốn O(k).'),
        ];
      },
    },
  ],
};

// ---------------------------------------------------------------------
// ĐỀ GỐC 2 (ảnh 4)
// ---------------------------------------------------------------------
const ORIGINAL2 = {
  id: 'goc2',
  title: 'Đề gốc 2',
  sub: 'Best case & Θ · Đệ quy tổng số lẻ · Xe tải chở thùng · Chuỗi abcd',
  original: true,
  questions: [
    {
      no: 1,
      points: 2,
      topic: 'Đánh giá độ phức tạp',
      prompt: [
        EN('Given the following algorithm.'),
        CODE(`List ← {A[1], A[2], ..., A[n]}
for i = 1 to n do
   if A[i] > max then
       max ← A[i]
   for j = 1 to i do
       A[i] ← A[i] + A[j]
return A`),
        EN('a) Calculate the complexity of the algorithm in the best case.<br/>b) Apply notation Theta (Θ) to determine the complexity class of this algorithm.', 'a) Tính độ phức tạp trong trường hợp tốt nhất. b) Dùng ký hiệu Θ xác định lớp độ phức tạp.'),
      ],
      solution: () => [
        PART('a) Trường hợp tốt nhất', [
          L([
            'Định nghĩa (slide 2): độ phức tạp tốt nhất C<sub>min</sub>(n) = min{C(d) | d ∈ D<sub>n</sub>} — dữ liệu được tổ chức để thuật toán chạy hiệu quả nhất.',
            'Quy tắc: P(if C then I) ≤ P(C) + P(I); vòng lặp: cộng P(i) qua mọi lần lặp i.',
            'Đề không khởi tạo <i>max</i>; coi như max ← A[1] trước vòng lặp. <b>Dữ liệu tốt nhất</b>: A[1] là phần tử lớn nhất (vd. mảng giảm dần) ⇒ điều kiện A[i] &gt; max luôn sai, lệnh max ← A[i] không chạy lần nào.',
            'Lưu ý: vòng <b>for j</b> nằm <b>ngoài</b> lệnh if (thẳng cột với if) nên luôn chạy i lần ở mọi trường hợp.',
          ]),
          TB(
            ['Lệnh', 'Số lần thực hiện (tốt nhất)', 'Giải thích'],
            [
              ['if A[i] > max', 'n', 'mỗi vòng i so sánh 1 lần'],
              ['max ← A[i]', '0', 'tốt nhất: điều kiện luôn sai'],
              ['A[i] ← A[i] + A[j]', 'Σ<sub>i=1..n</sub> i = n(n+1)/2', 'vòng j chạy i lần, không phụ thuộc dữ liệu'],
            ],
          ),
          F('T<sub>best</sub>(n) = n + 0 + n(n+1)/2 = n²/2 + 3n/2'),
          ANS('T<sub>best</sub>(n) = n²/2 + 3n/2 ∈ O(n²). (Xấu nhất — mảng tăng dần: thêm n − 1 phép gán max ⇒ n²/2 + 5n/2 − 1, vẫn bậc n².)'),
          bExperiment((n) => n + (n * (n + 1)) / 2, 'T_best(n)', undefined, { label: 'n²/2 + 3n/2', f: (n) => n * n / 2 + 1.5 * n }),
        ], '1'),
        PART('b) Lớp Θ', [
          P('Định nghĩa (slide 2): f(n) = Θ(g(n)) nếu ∃ c₁ &gt; 0, c₂ &gt; 0, n₀ &gt; 0: 0 ≤ c₁g(n) ≤ f(n) ≤ c₂g(n), ∀ n ≥ n₀.'),
          P('Tìm c₁, c₂ &gt; 0 và n₀ sao cho c₁n² ≤ T(n) ≤ c₂n² với mọi n ≥ n₀ (lấy T(n) = n²/2 + 3n/2; trường hợp xấu nhất làm tương tự).'),
          L([
            'T(n) = n²/2 + 3n/2 ≥ n²/2 ⇒ c₁ = 1/2.',
            'Với n ≥ 1: 3n/2 ≤ 3n²/2 ⇒ T(n) ≤ n²/2 + 3n²/2 = 2n² ⇒ c₂ = 2.',
          ]),
          ANS('Với c₁ = 1/2, c₂ = 2, n₀ = 1 ⇒ <b>T(n) = Θ(n²)</b>. Vì tốt nhất và xấu nhất đều Θ(n²) nên thuật toán thuộc lớp Θ(n²) trong mọi trường hợp.'),
        ], '1'),
      ],
    },
    {
      no: 2,
      points: 2,
      topic: 'Đệ quy & độ phức tạp',
      prompt: [EN('Design a recursive algorithm to compute the sum of all odd numbers of an array. Estimate the running time of this algorithm.', 'Thiết kế thuật toán đệ quy tính tổng các số lẻ của mảng. Ước lượng thời gian chạy.')],
      solution: () => [
        PART('Thiết kế', [
          P('Nguyên tắc thiết kế đệ quy (slide 3): cần có <b>trường hợp đơn giản</b> (điểm dừng, lời giải đã biết) và <b>cách chuyển từ trường hợp phức tạp về trường hợp đơn giản</b>; dãy giá trị tham số phải biến đổi đơn điệu và chắc chắn đạt tới điểm dừng.'),
          L([
            'Tham số hóa: SumOdd(A, n) = tổng các số lẻ trong A[1..n].',
            'Phần neo: n = 0 (mảng rỗng) ⇒ 0.',
            'Phần đệ quy: SumOdd(A, n) = SumOdd(A, n − 1) + (A[n] nếu A[n] lẻ, ngược lại 0).',
            'Tính dừng: tham số n, n − 1, n − 2, … giảm đơn điệu và chắc chắn về 0 ⇒ thuật toán luôn dừng.',
          ]),
          CODE(`function SumOdd(A, n)
  if n = 0 then return 0
  if A[n] mod 2 ≠ 0 then
     return A[n] + SumOdd(A, n − 1)
  else
     return SumOdd(A, n − 1)`),
          P('Ví dụ A = [3, 8, 5, 2, 7]: SumOdd(5) = 7 + SumOdd(4) = 7 + SumOdd(3) = 7 + 5 + SumOdd(2) = 12 + SumOdd(1) = 12 + 3 + SumOdd(0) = 15.'),
        ]),
        PART('Ước lượng thời gian chạy', [
          P('Giống ví dụ factorial trong slide 2/3: chọn <b>phép toán cơ bản</b> là phép kiểm tra lẻ (A[n] mod 2 ≠ 0) ⇒ C(0) = 0, C(n) = C(n − 1) + 1 ⇒ <b>C(n) = n</b>. Tính đủ mọi phép toán:'),
          F('T(0) = a;  T(n) = T(n − 1) + b  (b: 1 so sánh, 1 phép mod, ≤ 1 phép cộng)'),
          F('T(n) = T(n−1) + b = T(n−2) + 2b = … = T(0) + n·b = a + b·n'),
          ANS('T(n) = bn + a = <b>Θ(n)</b>; độ sâu đệ quy n ⇒ bộ nhớ ngăn xếp Θ(n).'),
          bExperiment((n) => n + 1, 'Số lời gọi'),
          CODE(`function SumOddLap(A, n)      // khử đệ quy: Θ(n) thời gian, O(1) bộ nhớ
  s ← 0
  for i ← 1 to n do
    if A[i] mod 2 ≠ 0 then s ← s + A[i]
  return s`, 'Khử đệ quy (nếu đề hỏi thêm)'),
        ]),
      ],
    },
    {
      no: 3,
      points: 2,
      topic: 'Tham lam — xe tải chở thùng',
      prompt: [EN('A truck has a capacity of <i>w</i> tons. There are currently <i>m</i> boxes, each weighing <i>w<sub>i</sub></i> (for <i>i</i> = 1 to <i>m</i>). Design a greedy algorithm to find the way to carry the maximum number of boxes.', 'Xe tải chở tối đa w tấn, có m thùng nặng w_i. Thiết kế thuật toán tham lam chở được nhiều thùng nhất.')],
      solution: () => [
        L([
          'Áp dụng cấu trúc tham lam tổng quát (slide 6): <b>tập ứng viên</b> C = m thùng; <b>lời giải</b> S = tập thùng được chở; <b>choose(C)</b> = thùng nhẹ nhất còn lại; <b>S ∪ {x} có thể là lời giải</b> ⇔ tổng trọng lượng ≤ w.',
          '<b>Tiêu chí tham lam</b>: luôn chọn thùng <b>nhẹ nhất</b> còn lại (để dành tải cho nhiều thùng nhất). Thử tiêu chí khác: chọn thùng nặng nhất trước ⇒ ở ví dụ dưới chỉ chở được 8 + 7 = 15 tấn là 2 thùng, trong khi chọn nhẹ nhất trước chở được 4 thùng ⇒ loại.',
          'Sắp các thùng tăng dần theo trọng lượng, lần lượt chất lên đến khi thùng tiếp theo làm vượt tải thì dừng.',
        ]),
        CODE(`greedy(C)                              // cấu trúc tổng quát — slide 6
begin
  S = ∅
  while (C ≠ ∅ and S chưa là lời giải) do
     x = choose(C) ; C = C − {x}        // x = thùng nhẹ nhất còn lại
     if (S ∪ {x} có thể là lời giải) then S = S ∪ {x}
  endwhile
  return S
end`, 'Sơ đồ tham lam của slide'),
        CODE(`function MaxBoxes(w[1..m], W)
  sắp w[1..m] tăng dần                   // O(m log m)
  tong ← 0 ; dem ← 0
  for i ← 1 to m do
    if tong + w[i] <= W then
       tong ← tong + w[i] ; dem ← dem + 1 ; chọn thùng i
    else break                           // các thùng sau còn nặng hơn
  return dem                             // tổng O(m log m)`),
        P('<b>Ví dụ</b>: W = 15 tấn, 6 thùng nặng 5, 3, 8, 2, 7, 4 tấn.'),
        ...bTruck([5, 3, 8, 2, 7, 4], 15),
        PART('Chứng minh tối ưu (2 tính chất — slide 6)', [
          L([
            '<b>Tính chất lựa chọn tham lam</b>: luôn có một phương án tối ưu chứa thùng nhẹ nhất t. Giả sử phương án tối ưu O chở k thùng nhưng không chứa t: thay một thùng bất kỳ trong O bằng t thì tổng tải không tăng, vẫn k thùng ⇒ phương án mới cũng tối ưu và chứa t.',
            '<b>Tính chất cấu trúc con tối ưu</b>: nếu S tối ưu và chứa t thì S − {t} là phương án tối ưu của bài toán con: các thùng còn lại, tải trọng w − w<sub>t</sub>.',
            'Theo slide, thuật toán thỏa 2 tính chất trên thì cho lời giải tối ưu.',
          ]),
        ]),
      ],
    },
    {
      no: 4,
      points: 4,
      topic: 'Quay lui — sinh chuỗi a, b, c, d',
      prompt: [EN('We want to generate all the strings containing four letters <i>a, b, c, d</i>.<br/>a) Analyse 4 steps for a backtracking algorithm to generate all the strings of length <i>n</i> (<i>n</i> &gt; 0).<br/>b) Design that backtracking algorithm.', 'a) Phân tích 4 bước của thuật toán quay lui sinh mọi chuỗi độ dài n từ 4 chữ a, b, c, d. b) Thiết kế thuật toán đó.')],
      solution: () => [
        PART('a) Phân tích 4 bước (các bước thiết kế quay lui — slide 7)', [
          OL([
            '<b>Biểu diễn nghiệm</b>: mỗi chuỗi độ dài n là một vector s = (s₁, s₂, …, sₙ), s<sub>k</sub> là chữ cái ở vị trí k.',
            '<b>Các tập A₁, A₂, …, Aₙ và thứ tự xét</b>: A<sub>k</sub> = {a, b, c, d} với mọi k; các phần tử được xét theo thứ tự a, b, c, d.',
            '<b>Điều kiện tiếp tục</b>: mọi nghiệm bộ phận đều hứa hẹn (promising) — không có ràng buộc, nên không cần hàm promising (giống bài Binary string của slide).',
            '<b>Tiêu chí nghiệm cuối cùng</b>: k = n (đã chọn đủ n chữ cái; trong thuật toán: gọi tới k = n + 1 thì in).',
          ]),
        ], '2'),
        PART('b) Thuật toán', [
          CODE(`string(k)
begin
   if (k = n+1) then print(s[1..n])
   else
      for each c in {a, b, c, d} do     // theo thứ tự a, b, c, d
         s[k] = c
         string(k+1)
      endfor
   endif
end
// Gọi: string(1)`, 'Thuật toán quay lui sinh chuỗi (viết theo mẫu binary-string(k) của slide 7)'),
          P('Minh họa n = 2 (cây không gian trạng thái):'),
          ...bStrings(['a', 'b', 'c', 'd'], 2, { showCode: false }),
          PART('Phân tích thuật toán (làm như slide Binary string)', [
            F('C(n) = c nếu n = 0;  C(n) = 4C(n − 1) + d nếu n &gt; 0'),
            F('C(n) = 4ⁿc + d(4ⁿ − 1)/3 ⇒ C(n) = O(4ⁿ)'),
            P('Thuật toán là tối ưu vì có đúng 4ⁿ chuỗi độ dài n cần sinh ra (nếu tính cả việc in mỗi chuỗi O(n) thì O(n·4ⁿ)).'),
          ]),
        ], '2'),
      ],
    },
  ],
};

// ---------------------------------------------------------------------
// 8 ĐỀ LUYỆN TẬP
// ---------------------------------------------------------------------
const exam = (id, title, sub, questions) => ({ id, title, sub, questions });

const E1 = exam('de1', 'Đề 1', 'Vòng lặp 3 tầng · Tổng chữ số đệ quy · Kruskal · QuickSort', [
  {
    no: 1,
    points: 2,
    topic: 'Đánh giá độ phức tạp',
    prompt: [
      EN('Given the following algorithm:'),
      CODE(`s ← 0
for i = 1 to n do
   for j = i to n do
      for k = 1 to 3 do
         s ← s + 1
return s`),
      EN('a) Count the number of times the statement s ← s + 1 is executed.<br/>b) Prove that the complexity of the algorithm is Θ(n²).', 'a) Đếm số lần thực hiện lệnh s ← s + 1. b) Chứng minh độ phức tạp là Θ(n²).'),
    ],
    solution: () => [
      PART('a) Đếm', [
        L([
          'Vòng k luôn chạy 3 lần.',
          'Với mỗi i, vòng j chạy từ i đến n ⇒ (n − i + 1) lần.',
        ]),
        F('T(n) = Σ<sub>i=1..n</sub> 3(n − i + 1) = 3(n + (n−1) + … + 1) = 3n(n+1)/2'),
        bExperiment((n) => (3 * n * (n + 1)) / 2, 'Giá trị s trả về'),
      ], '1'),
      PART('b) Chứng minh Θ(n²)', [
        L([
          'T(n) = 3n²/2 + 3n/2 ≥ 3n²/2 ⇒ c₁ = 3/2.',
          'Với n ≥ 1: 3n/2 ≤ 3n²/2 ⇒ T(n) ≤ 3n² ⇒ c₂ = 3.',
        ]),
        ANS('(3/2)n² ≤ T(n) ≤ 3n² với mọi n ≥ 1 ⇒ T(n) = Θ(n²).'),
      ], '1'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a recursive algorithm to compute the sum of the digits of a positive integer <i>n</i>. Estimate its running time and remove the recursion.', 'Thiết kế thuật toán đệ quy tính tổng các chữ số của số nguyên dương n. Ước lượng thời gian chạy và khử đệ quy.')],
    solution: () => [
      CODE(`function SumDigits(n)
  if n < 10 then return n                 // phần neo: n có 1 chữ số
  return (n mod 10) + SumDigits(n div 10)`),
      P('Ví dụ: SumDigits(4728) = 8 + SumDigits(472) = 8 + 2 + SumDigits(47) = 10 + 7 + SumDigits(4) = 17 + 4 = 21.'),
      L([
        'Gọi d = số chữ số của n = ⌊log₁₀n⌋ + 1. Mỗi lời gọi làm hằng số phép toán và giảm n còn n div 10 (bớt 1 chữ số).',
        'T(d) = T(d − 1) + c, T(1) = c₀ ⇒ T(d) = c(d − 1) + c₀.',
      ]),
      ANS('T(n) = Θ(d) = <b>Θ(log₁₀n) = Θ(log n)</b>.'),
      CODE(`function SumDigitsLap(n)              // khử đệ quy (đệ quy đuôi → vòng lặp)
  s ← 0
  while n > 0 do
    s ← s + n mod 10
    n ← n div 10
  return s`, 'Khử đệ quy'),
      TB(['n', '7', '47', '472', '4728', '47281', '472815'], [['Số chữ số d', '1', '2', '3', '4', '5', '6'], ['Số lời gọi', '1', '2', '3', '4', '5', '6']], { center: true, caption: 'Thực nghiệm: số lời gọi = số chữ số = ⌊log₁₀n⌋ + 1' }),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — Kruskal',
    prompt: [EN('Apply Kruskal\'s algorithm to find the minimum spanning tree of the following graph. Present each step.', 'Áp dụng Kruskal tìm cây khung nhỏ nhất, trình bày từng bước.'), GRAPH(G_E1)],
    solution: () => bKruskal(G_E1),
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — QuickSort',
    prompt: [EN('a) Present the QuickSort algorithm using the divide and conquer method.<br/>b) Apply it to sort the array A = [5, 9, 2, 7, 4, 8, 1, 6] in ascending order. Show every step.<br/>c) Analyse the complexity in the best and worst cases.', 'a) Trình bày QuickSort theo chia để trị. b) Sắp xếp A = [5, 9, 2, 7, 4, 8, 1, 6]. c) Phân tích độ phức tạp tốt nhất, xấu nhất.')],
    solution: () => [
      PART('a) Ý tưởng chia để trị', [
        L([
          '<b>Chia</b>: chọn chốt x, phân hoạch đoạn a[l..r] thành 2 phần: bên trái ≤ x, bên phải ≥ x.',
          '<b>Trị</b>: sắp xếp đệ quy hai đoạn con.',
          '<b>Kết hợp</b>: không cần làm gì (mảng đã đúng vị trí).',
        ]),
      ], '1'),
      PART('b) Thực hiện', bQuickSort([5, 9, 2, 7, 4, 8, 1, 6]), '2'),
      PART('c) Độ phức tạp', QS_COMPLEXITY, '1'),
    ],
  },
]);

const E2 = exam('de2', 'Đề 2', 'Vòng chia đôi · Lũy thừa nhanh · LCS · Dãy nhị phân không có 2 số 1 liền nhau', [
  {
    no: 1,
    points: 2,
    topic: 'Đánh giá độ phức tạp',
    prompt: [
      EN('Given the algorithm:'),
      CODE(`x ← 0
i ← n
while i >= 1 do
   for j = 1 to n do
      x ← x + 1
   i ← i div 2
return x`),
      EN('Calculate the value of x returned (as a function of <i>n</i>) and determine the complexity using Big-O and Θ.', 'Tính giá trị x trả về theo n và xác định độ phức tạp theo O và Θ.'),
    ],
    solution: () => [
      L([
        'Biến i nhận các giá trị n, ⌊n/2⌋, ⌊n/4⌋, …, 1 ⇒ vòng while chạy ⌊log₂n⌋ + 1 lần.',
        'Mỗi lần while, vòng for chạy đúng n lần.',
      ]),
      F('x = n·(⌊log₂n⌋ + 1)'),
      bExperiment((n) => n * (flog2(n) + 1), 'x', undefined, { label: 'n(⌊log₂n⌋+1)', f: (n) => n * (flog2(n) + 1) }),
      L([
        'Chặn trên: với n ≥ 2: ⌊log₂n⌋ + 1 ≤ 2log₂n ⇒ x ≤ 2n log₂n ⇒ x = O(n log n).',
        'Chặn dưới: ⌊log₂n⌋ + 1 ≥ log₂n ⇒ x ≥ n log₂n ⇒ x = Ω(n log n).',
      ]),
      ANS('T(n) = n(⌊log₂n⌋ + 1) = <b>Θ(n log n)</b> (c₁ = 1, c₂ = 2, n₀ = 2).'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a recursive algorithm to compute xⁿ with fewer than <i>n</i> multiplications. Set up and solve the recurrence for the number of multiplications. Then remove the recursion.', 'Thiết kế thuật toán đệ quy tính xⁿ dùng ít hơn n phép nhân. Lập và giải hệ thức truy hồi số phép nhân. Khử đệ quy.')],
    solution: () => {
      const mul = (n) => (n === 0 ? 0 : mul(Math.floor(n / 2)) + (n % 2 === 0 ? 1 : 2));
      return [
        P('Ý tưởng chia để trị: xⁿ = (x<sup>n/2</sup>)² nếu n chẵn; xⁿ = (x<sup>(n−1)/2</sup>)²·x nếu n lẻ.'),
        CODE(`function Power(x, n)
  if n = 0 then return 1
  y ← Power(x, n div 2)
  if n mod 2 = 0 then return y * y
  else return y * y * x`),
        F('M(0) = 0;  M(n) = M(⌊n/2⌋) + 1 (n chẵn) hoặc + 2 (n lẻ)  ⇒  M(n) ≤ M(n/2) + 2'),
        P('Thế lặp: M(n) ≤ M(n/2) + 2 ≤ M(n/4) + 4 ≤ … ≤ M(1) + 2log₂n = 2 + 2log₂n (M(1) = 2 theo cách đếm trên).'),
        bExperiment(mul, 'Số phép nhân Power', undefined, { label: 'Nhân thường (n − 1)', f: (n) => n - 1 }),
        ANS('Số phép nhân M(n) ≤ 2log₂n + 2 = <b>Θ(log n)</b>, ít hơn nhiều so với n − 1 phép nhân của cách nhân liên tiếp.'),
        CODE(`function PowerLap(x, n)        // khử đệ quy: duyệt các bit của n
  kq ← 1
  while n > 0 do
    if n mod 2 = 1 then kq ← kq * x
    x ← x * x
    n ← n div 2
  return kq                      // Θ(log n)`, 'Khử đệ quy'),
      ];
    },
  },
  {
    no: 3,
    points: 2,
    topic: 'Quy hoạch động — LCS',
    prompt: [EN('Apply dynamic programming to find the longest common subsequence of X = "DYNAMIC" and Y = "DIAGRAM". Show the table and the trace back.', 'Dùng QHĐ tìm dãy con chung dài nhất của X = "DYNAMIC" và Y = "DIAGRAM". Trình bày bảng và truy vết.')],
    solution: () => bLCS('DYNAMIC', 'DIAGRAM'),
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — dãy nhị phân có ràng buộc',
    prompt: [EN('Use backtracking to list all binary strings of length <i>n</i> that contain no two consecutive 1s.<br/>a) Analyse the 4 steps of the algorithm.<br/>b) Write the algorithm.<br/>c) Draw the state space tree for <i>n</i> = 3 and list all results; how many results for <i>n</i> = 4?', 'Liệt kê các dãy nhị phân độ dài n không có 2 số 1 đứng liền nhau: a) phân tích 4 bước, b) viết thuật toán, c) vẽ cây với n = 3; n = 4 có bao nhiêu dãy?')],
    solution: () => {
      const rule = (p) => !(p.length >= 2 && p[p.length - 1] === '1' && p[p.length - 2] === '1');
      const four = binaryTree(4, ['0', '1'], rule).sols;
      return [
        PART('a) Bốn bước', [
          SL_BT(
            'mỗi dãy là vector s = (s₁, s₂, …, sₙ), s<sub>k</sub> ∈ {0, 1}.',
            'A<sub>k</sub> = {0, 1} với mọi k, xét tăng dần (0 trước, 1 sau).',
            'nghiệm bộ phận (s₁, …, s<sub>k</sub>) hứa hẹn nếu <b>không</b> (s<sub>k</sub> = 1 và s<sub>k−1</sub> = 1) — không tạo 2 số 1 liền nhau.',
            'k = n.',
          ),
        ], '1'),
        PART('b) Thuật toán', [
          CODE(`binary-string(k)                       // theo mẫu slide 7, quy ước s[0] = 0
begin
   if (k = n+1) then print(s[1..n])
   else
      for i from 0 to 1 do
         s[k] = i
         if (promising(s[1..k])) then binary-string(k+1) endif
      endfor
   endif
end

promising(s[1..k])
begin
   if (s[k] = 1 and s[k−1] = 1) then return false endif
   return true
end
// Gọi: s[0] = 0 ; binary-string(1)`),
        ], '1'),
        PART('c) Cây trạng thái n = 3', [...bStrings(['0', '1'], 3, { rule, showCode: false }), TIP(`Với n = 4 có <b>${four.length}</b> dãy: ${four.join(', ')}. Số dãy theo n = 1, 2, 3, 4, 5 là 2, 3, 5, 8, 13 (dãy Fibonacci).`)], '2'),
      ];
    },
  },
]);

const E3 = exam('de3', 'Đề 3', 'Sắp xếp chèn tốt/xấu nhất · Đảo mảng đệ quy · Huffman · Strassen', [
  {
    no: 1,
    points: 2,
    topic: 'Đánh giá độ phức tạp',
    prompt: [
      EN('Given the Insertion Sort algorithm:'),
      CODE(`for i = 2 to n do
   x ← a[i] ; j ← i − 1
   while j >= 1 and a[j] > x do
      a[j + 1] ← a[j] ; j ← j − 1
   a[j + 1] ← x`),
      EN('Count the number of comparisons a[j] &gt; x in the best case and the worst case. Give the complexity class of each case using Θ.', 'Đếm số phép so sánh a[j] > x trong trường hợp tốt nhất và xấu nhất, cho lớp Θ của mỗi trường hợp.'),
    ],
    solution: () => {
      const worst = (n) => (n * (n - 1)) / 2;
      return [
        PART('Tốt nhất — mảng đã tăng dần', [
          P('Với mỗi i, phép so sánh a[i−1] &gt; x sai ngay ⇒ đúng 1 phép so sánh.'),
          F('T<sub>best</sub>(n) = Σ<sub>i=2..n</sub> 1 = n − 1 = Θ(n)'),
        ]),
        PART('Xấu nhất — mảng giảm dần', [
          P('x nhỏ hơn mọi phần tử đứng trước ⇒ so sánh với cả i − 1 phần tử (vòng while dừng vì j = 0).'),
          F('T<sub>worst</sub>(n) = Σ<sub>i=2..n</sub> (i − 1) = 1 + 2 + … + (n − 1) = n(n − 1)/2 = Θ(n²)'),
          bExperiment(worst, 'So sánh (mảng giảm dần)', undefined, { label: 'So sánh (mảng tăng dần)', f: (n) => n - 1 }),
        ]),
        ANS('Tốt nhất Θ(n), xấu nhất Θ(n²) (trung bình ≈ n²/4 = Θ(n²)). Kết luận: Insertion Sort là O(n²) và Ω(n).'),
      ];
    },
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a recursive algorithm to reverse an array A[1..n]. Estimate the running time and give a non-recursive version.', 'Thiết kế thuật toán đệ quy đảo ngược mảng A[1..n], ước lượng thời gian chạy và viết bản không đệ quy.')],
    solution: () => [
      CODE(`procedure Reverse(A, l, r)
  if l >= r then return             // 0 hoặc 1 phần tử
  swap(A[l], A[r])
  Reverse(A, l + 1, r − 1)
// Gọi: Reverse(A, 1, n)`),
      P('Ví dụ A = [1, 2, 3, 4, 5]: đổi (1, 5) → [5, 2, 3, 4, 1]; đổi (2, 4) → [5, 4, 3, 2, 1]; l = r = 3 dừng.'),
      F('T(n) = T(n − 2) + c, T(0) = T(1) = c₀ ⇒ T(n) = c·⌊n/2⌋ + c₀'),
      ANS('T(n) = Θ(n) (đúng ⌊n/2⌋ phép đổi chỗ).'),
      CODE(`procedure ReverseLap(A, n)
  l ← 1 ; r ← n
  while l < r do
    swap(A[l], A[r]) ; l ← l + 1 ; r ← r − 1`, 'Khử đệ quy (đệ quy đuôi)'),
      bExperiment((n) => Math.floor(n / 2), 'Số phép đổi chỗ'),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — mã Huffman',
    prompt: [
      EN('A text uses 6 characters with the following frequencies. Build the Huffman code, give the code of each character and compute the total number of bits.', 'Xây dựng mã Huffman cho 6 ký tự sau, cho mã từng ký tự và tổng số bit.'),
      TB(['Character', 'A', 'B', 'C', 'D', 'E', 'F'], [['Frequency', '22', '12', '24', '6', '27', '9']], { center: true }),
    ],
    solution: () => bHuffman([['A', 22], ['B', 12], ['C', 24], ['D', 6], ['E', 27], ['F', 9]]),
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — nhân ma trận Strassen',
    prompt: [EN('a) Present the divide-and-conquer idea for multiplying two n×n matrices and Strassen\'s improvement.<br/>b) Apply Strassen\'s algorithm to compute A·B with A = [[3, 2], [1, 4]], B = [[5, 1], [2, 6]].<br/>c) Set up and solve the recurrences of both methods.', 'a) Trình bày ý tưởng chia để trị nhân 2 ma trận và cải tiến Strassen. b) Tính A·B bằng Strassen. c) Lập và giải hệ thức truy hồi của 2 cách.')],
    solution: () => [
      PART('a) Ý tưởng', [
        L([
          'Chia mỗi ma trận n×n thành 4 khối n/2 × n/2. Cách thường: C11 = A11B11 + A12B21, … ⇒ <b>8 phép nhân khối</b> + 4 phép cộng khối.',
          'Strassen: tính 7 tích M1..M7 (mỗi tích là 1 phép nhân khối), rồi ghép C bằng các phép cộng/trừ ⇒ <b>7 phép nhân khối</b> + 18 phép cộng/trừ.',
        ]),
      ], '1'),
      PART('b) Áp dụng', bStrassen(
        [
          [3, 2],
          [1, 4],
        ],
        [
          [5, 1],
          [2, 6],
        ],
      ), '2'),
      PART('c) Hệ thức truy hồi', MATMUL_COMPLEXITY, '1'),
    ],
  },
]);

const E4 = exam('de4', 'Đề 4', 'Chứng minh Θ & sắp xếp hàm · Đếm x chia đôi · Nhân dãy ma trận · Tập con k phần tử', [
  {
    no: 1,
    points: 2,
    topic: 'Ký hiệu tiệm cận',
    prompt: [EN('a) Prove that f(n) = 2n³ + 10n·log₂n + 5 ∈ Θ(n³).<br/>b) Arrange in increasing order of growth: n log₂n, n², 2ⁿ, log₂n, n!, n³, √n, n.', 'a) Chứng minh f(n) = 2n³ + 10n·log₂n + 5 ∈ Θ(n³). b) Sắp xếp các hàm theo tốc độ tăng.')],
    solution: () => [
      PART('a) Chứng minh', [
        L([
          'Chặn dưới: f(n) ≥ 2n³ với n ≥ 1 ⇒ c₁ = 2.',
          'Chặn trên: với n ≥ 1: log₂n ≤ n ⇒ 10n·log₂n ≤ 10n² ≤ 10n³; 5 ≤ 5n³ ⇒ f(n) ≤ 2n³ + 10n³ + 5n³ = 17n³ ⇒ c₂ = 17.',
        ]),
        ANS('2n³ ≤ f(n) ≤ 17n³ với mọi n ≥ 1 ⇒ f(n) = Θ(n³).'),
      ], '1'),
      PART('b) Sắp xếp', [
        TB(['Hàm', 'n = 4', 'n = 16', 'n = 64'], [
          ['log₂n', '2', '4', '6'],
          ['√n', '2', '4', '8'],
          ['n', '4', '16', '64'],
          ['n log₂n', '8', '64', '384'],
          ['n²', '16', '256', '4 096'],
          ['n³', '64', '4 096', '262 144'],
          ['2ⁿ', '16', '65 536', '≈ 1.8·10¹⁹'],
          ['n!', '24', '≈ 2.1·10¹³', '≈ 1.3·10⁸⁹'],
        ], { center: true }),
        ANS('log₂n &lt; √n &lt; n &lt; n log₂n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n!'),
        TIP('Chứng minh nhanh bằng giới hạn: lim log₂n/√n = 0 (L\'Hôpital), lim n³/2ⁿ = 0, lim 2ⁿ/n! = 0.'),
      ], '1'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a divide-and-conquer recursive algorithm that counts how many times a value <i>x</i> appears in A[l..r]. Write the recurrence and solve it.', 'Thiết kế thuật toán đệ quy chia đôi đếm số lần x xuất hiện trong A[l..r]. Viết và giải hệ thức truy hồi.')],
    solution: () => [
      CODE(`function Count(A, l, r, x)
  if l = r then
     if A[l] = x then return 1 else return 0
  m ← (l + r) div 2
  return Count(A, l, m, x) + Count(A, m + 1, r, x)`),
      F('T(1) = 1 (1 so sánh);  T(n) = 2T(n/2) + 1 (1 phép cộng)'),
      P('Thế lặp với n = 2<sup>k</sup>: T(n) = 2T(n/2) + 1 = 4T(n/4) + 2 + 1 = … = 2<sup>k</sup>T(1) + (2<sup>k−1</sup> + … + 2 + 1) = n + (n − 1) = 2n − 1.'),
      bExperiment((n) => 2 * n - 1, 'Số phép toán (n = 2^k)', [1, 2, 4, 8, 16, 32, 64, 128]),
      ANS('T(n) = 2n − 1 = <b>Θ(n)</b>. Kiểm tra bằng định lý Master: a = 2, b = 2, f(n) = 1 = O(n<sup>1−ε</sup>) ⇒ trường hợp 1 ⇒ Θ(n).'),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Quy hoạch động — nhân dãy ma trận',
    prompt: [EN('Find the optimal parenthesization for the matrix chain A1 (5×10), A2 (10×3), A3 (3×12), A4 (12×5) using dynamic programming.', 'Tìm cách đặt ngoặc tối ưu cho dãy A1 (5×10), A2 (10×3), A3 (3×12), A4 (12×5) bằng QHĐ.')],
    solution: () => bMatrixChain([5, 10, 3, 12, 5]),
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — tập con k phần tử',
    prompt: [EN('Use backtracking to list all subsets of <i>k</i> elements of the set {1, 2, …, <i>n</i>}.<br/>a) Analyse the 4 steps.<br/>b) Write the algorithm.<br/>c) Draw the state space tree for <i>n</i> = 5, <i>k</i> = 3.', 'Liệt kê các tập con k phần tử của {1..n}: a) 4 bước, b) thuật toán, c) cây với n = 5, k = 3.')],
    solution: () => [
      PART('a) Bốn bước', [
        SL_BT(
          'mỗi tập con là vector s = (s₁, …, s<sub>k</sub>) với 1 ≤ s₁ &lt; s₂ &lt; … &lt; s<sub>k</sub> ≤ n (sắp tăng để không trùng tập).',
          'A<sub>i</sub> = {s<sub>i−1</sub> + 1, …, n − k + i} (quy ước s₀ = 0), xét tăng dần. Cận trên n − k + i bảo đảm còn đủ chỗ cho k − i phần tử sau.',
          'mọi giá trị trong A<sub>i</sub> đều hứa hẹn (ràng buộc đã nằm trong cận).',
          'đã chọn đủ k phần tử (i = k).',
        ),
      ], '1'),
      PART('b, c) Thuật toán và cây', bKSubsets(5, 3), '3'),
    ],
  },
]);

const E5 = exam('de5', 'Đề 5', 'Vòng while chia đôi lồng · Euclid đệ quy · Dijkstra · Mê cung', [
  {
    no: 1,
    points: 2,
    topic: 'Đánh giá độ phức tạp',
    prompt: [
      EN('Given the algorithm:'),
      CODE(`dem ← 0
for i = 1 to n do
   j ← i
   while j > 0 do
      j ← j div 2
      dem ← dem + 1
return dem`),
      EN('Compute dem for n = 1..8 and determine the complexity.', 'Tính dem với n = 1..8 và xác định độ phức tạp.'),
    ],
    solution: () => {
      const f = (n) => {
        let s = 0;
        for (let i = 1; i <= n; i++) s += flog2(i) + 1;
        return s;
      };
      return [
        P('Với mỗi i, vòng while chia đôi j đến 0 ⇒ chạy ⌊log₂i⌋ + 1 lần.'),
        F('dem(n) = Σ<sub>i=1..n</sub> (⌊log₂i⌋ + 1)'),
        bExperiment(f, 'dem', undefined, { label: 'n(log₂n + 1)', f: (n) => n * (Math.log2(n) + 1) }),
        L([
          'Chặn trên: ⌊log₂i⌋ + 1 ≤ log₂n + 1 ⇒ dem ≤ n(log₂n + 1) = O(n log n).',
          'Chặn dưới: chỉ xét i từ n/2 đến n (n/2 số hạng), mỗi số hạng ≥ log₂(n/2) = log₂n − 1 ⇒ dem ≥ (n/2)(log₂n − 1) = Ω(n log n).',
        ]),
        ANS('dem(n) = <b>Θ(n log n)</b>.'),
      ];
    },
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Write the recursive Euclidean algorithm gcd(a, b). Trace gcd(252, 105), estimate the running time and remove the recursion.', 'Viết thuật toán Euclid đệ quy tính ƯCLN, thực hiện gcd(252, 105), ước lượng thời gian và khử đệ quy.')],
    solution: () => {
      const rows = [];
      let a = 252;
      let b = 105;
      while (b) {
        rows.push([`gcd(${a}, ${b})`, `${a} mod ${b} = ${a % b}`]);
        [a, b] = [b, a % b];
      }
      rows.push([`gcd(${a}, 0)`, `trả về <b>${a}</b>`]);
      return [
        CODE(`function gcd(a, b)
  if b = 0 then return a
  return gcd(b, a mod b)`),
        TB(['Lời gọi', 'Tính'], rows),
        ANS(`gcd(252, 105) = <b>${a}</b> sau ${rows.length - 1} lần chia lấy dư.`),
        L([
          'Nhận xét: sau 2 bước liên tiếp, a giảm ít nhất một nửa (nếu b ≤ a/2 thì a mod b &lt; b ≤ a/2; nếu b &gt; a/2 thì a mod b = a − b &lt; a/2).',
          'Vậy số lời gọi ≤ 2log₂a ⇒ <b>T = O(log(min(a, b)))</b> (định lý Lamé: số bước ≤ 5 × số chữ số của số nhỏ).',
        ]),
        CODE(`function gcdLap(a, b)          // khử đệ quy đuôi
  while b ≠ 0 do
    r ← a mod b ; a ← b ; b ← r
  return a`, 'Khử đệ quy'),
      ];
    },
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — Dijkstra',
    prompt: [EN('Apply Dijkstra\'s algorithm to find the shortest paths from S to all other vertices.', 'Áp dụng Dijkstra tìm đường đi ngắn nhất từ S đến các đỉnh còn lại.'), GRAPH(G_E5)],
    solution: () => bDijkstra(G_E5, 'S'),
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — mê cung',
    prompt: [EN('A maze is given as a 5×5 matrix (0: free cell, 1: wall). Present a backtracking algorithm to find a path from S (1,1) to E (5,5), moving Down, Right, Up, Left. Trace the algorithm.', 'Mê cung 5×5 (0: đường, 1: tường). Trình bày thuật toán quay lui tìm đường từ S (1,1) đến E (5,5) theo thứ tự Xuống, Phải, Lên, Trái và thực hiện thuật toán.'), { t: 'maze', ...MAZE3 }],
    solution: () => [
      PART('Phân tích 4 bước', [
        SL_BT(
          'đường đi là dãy ô s = (s₁, s₂, …, s<sub>m</sub>) với s₁ = S, s<sub>m</sub> = E, hai ô liên tiếp kề nhau.',
          'A<sub>k</sub> = 4 ô kề của s<sub>k−1</sub>, xét theo thứ tự Xuống, Phải, Lên, Trái.',
          's<sub>k</sub> nằm trong bảng, là ô trống (không phải tường) và chưa đi qua (s<sub>k</sub> ≠ s<sub>i</sub>, i &lt; k).',
          's<sub>k</sub> = E (ô đích). Ngõ cụt ⇒ bỏ ô khỏi đường (quay lui).',
        ),
      ], '1'),
      PART('Thuật toán và thực hiện', bMaze(MAZE3.grid, MAZE3.start, MAZE3.end), '3'),
    ],
  },
]);

const E6 = exam('de6', 'Đề 6', 'Tìm phần tử trùng · Tháp Hà Nội + đo thời gian · Đổi tiền · QuickSort khử đệ quy', [
  {
    no: 1,
    points: 2,
    topic: 'Đánh giá độ phức tạp',
    prompt: [
      EN('Given the algorithm that checks whether an array has duplicates:'),
      CODE(`for i = 1 to n do
   for j = 1 to n do
      if i ≠ j and a[i] = a[j] then return true
return false`),
      EN('a) Analyse the best and worst cases.<br/>b) Compare its complexity with O(n log n) and propose a better algorithm.', 'a) Phân tích tốt nhất, xấu nhất. b) So sánh với O(n log n) và đề xuất thuật toán tốt hơn.'),
    ],
    solution: () => [
      PART('a) Tốt nhất / xấu nhất (đếm phép so sánh a[i] = a[j])', [
        L([
          '<b>Tốt nhất</b>: a[1] = a[2] ⇒ i = 1, j = 2 trả về ngay ⇒ 1 phép so sánh (j = 1 bị loại vì i = j) ⇒ <b>Θ(1)</b>.',
          '<b>Xấu nhất</b>: không có phần tử trùng ⇒ duyệt hết n·n cặp, so sánh n(n − 1) lần ⇒ <b>Θ(n²)</b>.',
        ]),
      ], '1'),
      PART('b) So sánh và cải tiến', [
        P('lim n²/(n log n) = lim n/log n = ∞ ⇒ n² tăng nhanh hơn n log n ⇒ thuật toán (xấu nhất) <b>không thuộc</b> O(n log n).'),
        CODE(`function HasDuplicate(a, n)
  Sort(a)                          // MergeSort/HeapSort: O(n log n)
  for i ← 1 to n − 1 do            // phần tử trùng đứng cạnh nhau
    if a[i] = a[i + 1] then return true
  return false                     // tổng O(n log n)`),
        ANS('Thuật toán mới: O(n log n) + O(n) = <b>O(n log n)</b>, tốt hơn Θ(n²).'),
      ], '1'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & ước lượng thực nghiệm',
    prompt: [EN('Write the recursive Tower of Hanoi algorithm. Estimate the number of moves theoretically, then experimentally (run with <i>n</i> = 1..8) and write a program to measure the running time.', 'Viết thuật toán Tháp Hà Nội đệ quy. Ước lượng số lần chuyển bằng lý thuyết và thực nghiệm (n = 1..8), viết chương trình đo thời gian chạy.')],
    solution: () => [
      CODE(`procedure HaNoi(n, A, B, C)          // chuyển n đĩa A → C, trung gian B
  if n = 0 then return
  HaNoi(n − 1, A, C, B)
  chuyển đĩa n: A → C ; dem ← dem + 1
  HaNoi(n − 1, B, A, C)`),
      PART('Lý thuyết', [
        F('T(0) = 0;  T(n) = 2T(n − 1) + 1'),
        P('T(n) + 1 = 2(T(n − 1) + 1) ⇒ dãy T(n) + 1 là cấp số nhân công bội 2 ⇒ T(n) + 1 = 2ⁿ(T(0) + 1) = 2ⁿ.'),
        ANS('T(n) = 2ⁿ − 1 = <b>Θ(2ⁿ)</b>.'),
      ]),
      PART('Thực nghiệm', [bExperiment((n) => 2 ** n - 1, 'dem (đếm được)', undefined, { label: 'T(n)/T(n−1)', f: (n) => (n === 1 ? 1 : (2 ** n - 1) / (2 ** (n - 1) - 1)) }), P('Tỉ số T(n)/T(n − 1) tiến về 2 ⇒ mỗi lần thêm 1 đĩa thời gian tăng gấp đôi ⇒ khớp Θ(2ⁿ).')]),
      CODE(`#include <bits/stdc++.h>
using namespace std;
long long dem = 0;
void HaNoi(int n, char A, char B, char C) {
    if (n == 0) return;
    HaNoi(n - 1, A, C, B);
    dem++;                                  // chuyển đĩa n từ A sang C
    HaNoi(n - 1, B, A, C);
}
int main() {
    for (int n = 1; n <= 25; n++) {
        dem = 0;
        auto t1 = chrono::high_resolution_clock::now();
        HaNoi(n, 'A', 'B', 'C');
        auto t2 = chrono::high_resolution_clock::now();
        double ms = chrono::duration<double, milli>(t2 - t1).count();
        printf("n=%2d  so lan chuyen=%10lld  thoi gian=%.3f ms\\n", n, dem, ms);
    }
}`, 'Chương trình C++ đo thời gian chạy'),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — đổi tiền',
    prompt: [EN('a) Design a greedy algorithm to pay an amount S using the fewest banknotes with denominations {1, 2, 5, 10, 20, 50, 100, 200, 500} (thousand VND). Apply it for S = 289.<br/>b) Show that the greedy method is not optimal for denominations {1, 5, 6, 9} and S = 11.', 'a) Thiết kế thuật toán tham lam trả S với ít tờ nhất, áp dụng S = 289. b) Chỉ ra tham lam không tối ưu với {1, 5, 6, 9}, S = 11.')],
    solution: () => [PART('a) S = 289', bCoin([1, 2, 5, 10, 20, 50, 100, 200, 500], 289), '1.25'), PART('b) Phản ví dụ', bCoin([1, 5, 6, 9], 11).slice(1), '0.75')],
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — QuickSort & khử đệ quy',
    prompt: [EN('a) Apply QuickSort to sort A = [10, 80, 30, 90, 40, 50, 70].<br/>b) Write a non-recursive version of QuickSort using a stack.<br/>c) Give an input of size 5 that makes QuickSort with the <u>first element</u> as pivot run in the worst case, and explain.', 'a) Sắp xếp A = [10, 80, 30, 90, 40, 50, 70] bằng QuickSort. b) Viết QuickSort không đệ quy dùng stack. c) Cho dữ liệu 5 phần tử làm QuickSort chọn chốt đầu rơi vào xấu nhất.')],
    solution: () => [
      PART('a) Thực hiện', bQuickSort([10, 80, 30, 90, 40, 50, 70]), '2'),
      PART('b) Khử đệ quy bằng ngăn xếp', [
        CODE(`procedure QuickSortStack(a, n)
  S ← ∅ ; Push(S, (1, n))
  while S ≠ ∅ do
    (l, r) ← Pop(S)
    if l < r then
      x ← a[(l + r) div 2] ; i ← l ; j ← r
      while i <= j do
        while a[i] < x do i ← i + 1
        while a[j] > x do j ← j − 1
        if i <= j then swap(a[i], a[j]) ; i ← i + 1 ; j ← j − 1
      Push(S, (l, j)) ; Push(S, (i, r))`),
        TIP('Đẩy đoạn dài hơn vào stack trước (xử lý đoạn ngắn trước) thì stack chỉ cần O(log n) phần tử.'),
      ], '1'),
      PART('c) Trường hợp xấu nhất', [
        P('Với chốt là phần tử <b>đầu</b>, mảng đã sắp tăng dần, ví dụ [1, 2, 3, 4, 5]: mỗi lần phân hoạch, chốt là phần tử nhỏ nhất ⇒ một bên rỗng, bên kia còn n − 1 phần tử.'),
        F('T(n) = T(n − 1) + (n − 1) ⇒ T(n) = (n−1) + (n−2) + … + 1 = n(n − 1)/2 = Θ(n²)'),
        ANS('Với n = 5: 4 + 3 + 2 + 1 = 10 phép so sánh, độ sâu đệ quy 5 ⇒ Θ(n²). Chọn chốt giữa hoặc ngẫu nhiên để tránh.'),
      ], '1'),
    ],
  },
]);

const E7 = exam('de7', 'Đề 7', 'Tìm kiếm tuần tự & O/Ω/Θ · Palindrome đệ quy · Hệ số nhị thức · Nhân ma trận chia khối', [
  {
    no: 1,
    points: 2,
    topic: 'Đánh giá độ phức tạp',
    prompt: [
      EN('Given the sequential search algorithm:'),
      CODE(`function Search(a[1..n], x)
   i ← 1
   while i <= n and a[i] ≠ x do
      i ← i + 1
   if i <= n then return i else return 0`),
      EN('Count the comparisons a[i] ≠ x in the best, worst and average cases (assume x is in the array with equal probability at each position). Which statements are true: T(n) ∈ O(n), T(n) ∈ Ω(1), T(n) ∈ Θ(n)?', 'Đếm số phép so sánh a[i] ≠ x trong trường hợp tốt nhất, xấu nhất, trung bình. Mệnh đề nào đúng: T(n) ∈ O(n), Ω(1), Θ(n)?'),
    ],
    solution: () => [
      L([
        '<b>Tốt nhất</b>: x = a[1] ⇒ 1 phép so sánh ⇒ Θ(1).',
        '<b>Xấu nhất</b>: x = a[n] hoặc không có ⇒ n phép so sánh ⇒ Θ(n).',
        '<b>Trung bình</b> (x ở vị trí k với xác suất 1/n, tốn k phép so sánh):',
      ]),
      F('T<sub>avg</sub>(n) = (1/n)·Σ<sub>k=1..n</sub> k = (1/n)·n(n+1)/2 = (n + 1)/2 = Θ(n)'),
      TB(['Mệnh đề', 'Đúng/Sai', 'Lý do'], [
        ['T(n) ∈ O(n)', '<b class="ok">Đúng</b>', 'mọi trường hợp ≤ n phép so sánh'],
        ['T(n) ∈ Ω(1)', '<b class="ok">Đúng</b>', 'luôn ≥ 1 phép so sánh'],
        ['T(n) ∈ Θ(n)', '<b class="bad">Sai nếu nói chung</b>', 'tốt nhất chỉ Θ(1); chỉ đúng khi nói về xấu nhất/trung bình'],
      ]),
      ANS('T<sub>best</sub> = 1, T<sub>worst</sub> = n, T<sub>avg</sub> = (n + 1)/2. Thuật toán là O(n) và Ω(1).'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a recursive algorithm to check whether a string s[1..n] is a palindrome. Estimate its running time and remove the recursion.', 'Thiết kế thuật toán đệ quy kiểm tra chuỗi s[1..n] đối xứng; ước lượng thời gian chạy và khử đệ quy.')],
    solution: () => [
      CODE(`function Pal(s, l, r)
  if l >= r then return true                 // 0 hoặc 1 ký tự
  if s[l] ≠ s[r] then return false
  return Pal(s, l + 1, r − 1)
// Gọi: Pal(s, 1, n)`),
      P('Ví dụ "RADAR": so R = R, A = A, l = r = 3 ⇒ true. "LEVER": L ≠ R ⇒ false ngay.'),
      F('T(n) = T(n − 2) + c ;  T(0) = T(1) = c₀ ⇒ xấu nhất T(n) = c⌊n/2⌋ + c₀'),
      ANS('Xấu nhất (chuỗi đối xứng) <b>Θ(n)</b>; tốt nhất (khác ngay đầu-cuối) Θ(1).'),
      CODE(`function PalLap(s, n)
  l ← 1 ; r ← n
  while l < r do
    if s[l] ≠ s[r] then return false
    l ← l + 1 ; r ← r − 1
  return true`, 'Khử đệ quy'),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Quy hoạch động — hệ số nhị thức',
    prompt: [EN('Use dynamic programming to compute the binomial coefficient C(7, 3). Present the table and compare with the plain recursive method.', 'Dùng QHĐ tính C(7, 3), trình bày bảng và so sánh với đệ quy thường.')],
    solution: () => bBinom(7, 3),
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — nhân ma trận',
    prompt: [EN('a) Present the divide-and-conquer algorithm that multiplies two n×n matrices by splitting them into four n/2 × n/2 blocks.<br/>b) Apply it to the 4×4 matrices below.<br/>c) Write and solve the recurrence; compare with Strassen.', 'a) Trình bày thuật toán chia khối. b) Áp dụng cho 2 ma trận 4×4. c) Viết và giải hệ thức, so sánh với Strassen.'), { t: 'mats', items: [{ label: 'A', m: [[2, 0, 1, 3], [1, 2, 0, 1], [0, 1, 2, 0], [3, 0, 1, 1]] }, { label: 'B', m: [[1, 2, 0, 1], [0, 1, 3, 0], [2, 0, 1, 1], [1, 1, 0, 2]] }] }],
    solution: () => [
      PART('a) Thuật toán', [
        CODE(`function MatMulDQ(A, B, n)
  if n = 1 then return [A[1][1] · B[1][1]]
  chia A, B thành các khối A11, A12, A21, A22 ; B11, B12, B21, B22
  C11 ← MatMulDQ(A11, B11) + MatMulDQ(A12, B21)
  C12 ← MatMulDQ(A11, B12) + MatMulDQ(A12, B22)
  C21 ← MatMulDQ(A21, B11) + MatMulDQ(A22, B21)
  C22 ← MatMulDQ(A21, B12) + MatMulDQ(A22, B22)
  return ghép 4 khối C`),
      ], '1'),
      PART('b) Áp dụng', bBlockMul([[2, 0, 1, 3], [1, 2, 0, 1], [0, 1, 2, 0], [3, 0, 1, 1]], [[1, 2, 0, 1], [0, 1, 3, 0], [2, 0, 1, 1], [1, 1, 0, 2]]), '2'),
      PART('c) Hệ thức truy hồi', MATMUL_COMPLEXITY, '1'),
    ],
  },
]);

const E8 = exam('de8', 'Đề 8', 'Vòng lặp Σi² · C(n,k) đệ quy → QHĐ · Ba lô từng phần · 5 hậu', [
  {
    no: 1,
    points: 2,
    topic: 'Đánh giá độ phức tạp',
    prompt: [
      EN('Given the algorithm:'),
      CODE(`x ← 0
for i = 1 to n do
   for j = 1 to i * i do
      x ← x + 1
return x`),
      EN('Compute x as a function of n, then determine the complexity class with Θ. Compare it with O(n² log n).', 'Tính x theo n, xác định lớp Θ, so sánh với O(n² log n).'),
    ],
    solution: () => [
      F('x = Σ<sub>i=1..n</sub> i² = n(n + 1)(2n + 1)/6 = n³/3 + n²/2 + n/6'),
      bExperiment((n) => (n * (n + 1) * (2 * n + 1)) / 6, 'x'),
      L([
        'Chặn dưới: x ≥ n³/3 ⇒ c₁ = 1/3.',
        'Chặn trên (n ≥ 1): n²/2 ≤ n³/2, n/6 ≤ n³/6 ⇒ x ≤ n³ ⇒ c₂ = 1.',
      ]),
      ANS('x = Θ(n³). Vì lim n³/(n² log n) = lim n/log n = ∞ nên thuật toán <b>không thuộc</b> O(n² log n) (chậm hơn).'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Write a recursive function computing C(n, k) using C(n, k) = C(n−1, k−1) + C(n−1, k). Count the number of calls for C(n, ⌊n/2⌋) with n = 1..8, estimate the complexity and give a non-recursive version.', 'Viết hàm đệ quy tính C(n, k), đếm số lời gọi C(n, ⌊n/2⌋) với n = 1..8, ước lượng độ phức tạp và viết bản không đệ quy.')],
    solution: () => {
      const calls = (a, b) => (b === 0 || b === a ? 1 : 1 + calls(a - 1, b - 1) + calls(a - 1, b));
      return [
        CODE(`function C(n, k)
  if k = 0 or k = n then return 1
  return C(n − 1, k − 1) + C(n − 1, k)`),
        bExperiment((n) => calls(n, Math.floor(n / 2)), 'Số lời gọi C(n, ⌊n/2⌋)', undefined, { label: 'C(n, ⌊n/2⌋)', f: (n) => { const fact = (x) => (x <= 1 ? 1 : x * fact(x - 1)); return fact(n) / (fact(Math.floor(n / 2)) * fact(n - Math.floor(n / 2))); } }),
        L([
          'Số lời gọi = 2·C(n, k) − 1 (mỗi lá trả về 1, cộng dồn ra C(n, k) nên có C(n, k) lá và C(n, k) − 1 nút trong).',
          'Với k = n/2: C(n, n/2) ≈ 2ⁿ/√(πn/2) ⇒ thời gian <b>Θ(2ⁿ/√n)</b> — hàm mũ vì các bài toán con bị tính lặp.',
        ]),
        CODE(`function CLap(n, k)                    // QHĐ: Θ(n·k)
  for i ← 0 to n do
    for j ← 0 to min(i, k) do
      if j = 0 or j = i then T[i][j] ← 1
      else T[i][j] ← T[i−1][j−1] + T[i−1][j]
  return T[n][k]`, 'Khử đệ quy bằng bảng (quy hoạch động)'),
        ANS('Đệ quy thường: Θ(C(n, k)) (hàm mũ khi k ≈ n/2); bản lập bảng: Θ(n·k).'),
      ];
    },
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — ba lô từng phần',
    prompt: [
      EN('A rented truck can carry at most W = 60 kg. Goods can be divided. Apply the greedy method to choose goods with maximum total value.', 'Xe thuê chở tối đa 60 kg, hàng chia nhỏ được. Áp dụng tham lam chọn hàng có tổng giá trị lớn nhất.'),
      TB(['Goods', 'G1', 'G2', 'G3', 'G4', 'G5'], [['Weight (kg)', '10', '20', '30', '15', '25'], ['Value (thousand)', '50', '140', '120', '90', '100']], { center: true }),
    ],
    solution: () => {
      const items = [
        { name: 'G1', w: 10, v: 50 },
        { name: 'G2', w: 20, v: 140 },
        { name: 'G3', w: 30, v: 120 },
        { name: 'G4', w: 15, v: 90 },
        { name: 'G5', w: 25, v: 100 },
      ];
      return [
        CODE(`procedure FractionalKnapsack(w[1..n], v[1..n], W)
  sắp đồ vật giảm dần theo v[i]/w[i]          // O(n log n)
  tong ← 0
  for i ← 1 to n do
    if w[i] <= W then tong ← tong + v[i] ; W ← W − w[i]
    else tong ← tong + v[i]·W/w[i] ; break     // lấy một phần
  return tong`),
        ...bGreedyKnap(items, 60, { fractional: true, unitW: ' kg', unitV: '' }).blocks,
        TIP('Với hàng chia được, tham lam theo tỉ lệ v/w luôn tối ưu (lập luận hoán đổi: đổi 1 kg hàng tỉ lệ thấp lấy 1 kg hàng tỉ lệ cao không làm giảm tổng giá trị).'),
      ];
    },
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — 8 hậu / 5 hậu',
    prompt: [EN('a) Present the backtracking algorithm for the 8-queens problem using three boolean arrays.<br/>b) Trace the algorithm for <i>n</i> = 5 until the first solution is found, drawing the state tree (including rejected positions).', 'a) Trình bày thuật toán quay lui 8 hậu dùng 3 mảng logic. b) Thực hiện với n = 5 đến nghiệm đầu tiên, vẽ cây trạng thái (cả vị trí bị loại).')],
    solution: () => {
      const q = bQueens(5, { withDead: true, firstOnly: true });
      return [
        PART('a) Thuật toán', [
          OL([
            'x[i] = cột của hậu ở hàng i, i = 1..8.',
            'cot[j] = true nếu cột j còn trống (j = 1..8).',
            'cheo1[i + j] (2..16): đường chéo phụ (i + j không đổi); cheo2[i − j + 8] (1..15): đường chéo chính (i − j không đổi).',
            'Đặt hậu (i, j) khi cả 3 còn trống, đánh dấu false; quay lui trả lại true.',
          ]),
          CODE(QUEENS_ARRAY_CODE, 'Thuật toán quay lui 8 hậu dùng 3 mảng logic (n = 8)'),
          q.blocks[1],
        ], '2'),
        PART('b) Thực hiện với n = 5', [...q.blocks.slice(2), { t: 'board', n: 5, cols: q.r.sols[0], title: `Nghiệm đầu tiên x = (${q.r.sols[0].join(', ')})` }], '2'),
      ];
    },
  },
]);

// ---------------------------------------------------------------------
// LÝ THUYẾT THEO SLIDE — chèn đầu lời giải mỗi câu của Đề 1..8
// ---------------------------------------------------------------------
const BT_IDEA = [
  P('Quay lui (slide 7): xây nghiệm <b>từng thành phần</b>; duyệt theo chiều sâu trên cây không gian trạng thái; nghiệm bộ phận không hứa hẹn thì cắt bỏ; nếu mọi giá trị của thành phần k đều không hứa hẹn thì <b>quay lui</b> về thành phần k − 1.'),
  CODE(BT_TEMPLATE, 'Cấu trúc quay lui tổng quát (slide 7)'),
];
const map = (html) => P(`<b>Áp dụng:</b> ${html}`);
const THEORY = {
  de1: {
    1: [SL_RULES, SL_ASYM],
    2: [SL_REC],
    3: [SL_GREEDY, map('ứng viên = các cạnh; choose = cạnh có trọng số nhỏ nhất còn lại; S ∪ {x} có thể là lời giải ⇔ cạnh x không tạo chu trình; dừng khi đủ |V| − 1 cạnh.')],
    4: [...SL_DC, map('Chia: phân hoạch quanh chốt; Trị: QuickSort 2 đoạn con; Kết hợp: không cần làm gì.')],
  },
  de2: {
    1: [SL_RULES, SL_ASYM],
    2: [SL_REC, P('Chú ý: xⁿ = x·xⁿ⁻¹ là đệ quy đơn (slide 3) cần n phép nhân; chia đôi số mũ giảm còn Θ(log n).')],
    3: [SL_DP_NOTE, SL_DP, map('c[i][j] = độ dài LCS của X[1..i] và Y[1..j]; c[i][j] = c[i−1][j−1] + 1 nếu x<sub>i</sub> = y<sub>j</sub>, ngược lại max(c[i−1][j], c[i][j−1]).')],
    4: BT_IDEA,
  },
  de3: {
    1: [SL_CASES],
    2: [SL_REC],
    3: [SL_GREEDY, map('ứng viên = các cây (ban đầu mỗi ký tự là 1 cây); choose = 2 cây có tần suất nhỏ nhất; ghép thành 1 cây mới.'), WARN('Mã Huffman có trong danh sách ôn tập (ảnh 6) nhưng <b>không có trong slide 6</b> — nên hỏi lại giảng viên.')],
    4: [...SL_DC, map('Chia mỗi ma trận thành 4 khối n/2 × n/2; Trị: nhân các khối đệ quy (7 tích với Strassen); Kết hợp: cộng/trừ các khối.')],
  },
  de4: {
    1: [SL_ASYM],
    2: [SL_REC, SL_DC[0]],
    3: [SL_DP_NOTE, SL_DP, map('m[i][j] = số phép nhân ít nhất để tính A<sub>i</sub>…A<sub>j</sub>; m[i][i] = 0; m[i][j] = min<sub>i≤k&lt;j</sub>(m[i][k] + m[k+1][j] + p<sub>i−1</sub>p<sub>k</sub>p<sub>j</sub>).')],
    4: BT_IDEA,
  },
  de5: {
    1: [SL_RULES],
    2: [SL_REC],
    3: [SL_GREEDY, map('choose = đỉnh chưa xét có nhãn d nhỏ nhất; đưa vào tập S rồi cập nhật nhãn các đỉnh kề.')],
    4: BT_IDEA,
  },
  de6: {
    1: [SL_CASES, SL_ASYM],
    2: [SL_REC, P('Slide 3: số lần chuyển đĩa C(1) = 1, C(n) = 2C(n − 1) + 1 ⇒ C(n) = 2ⁿ − 1.')],
    3: [SL_GREEDY, map('choose = tờ tiền mệnh giá lớn nhất không vượt quá số tiền còn lại.'), SL_GREEDY_PROOF],
    4: SL_DC,
  },
  de7: {
    1: [SL_CASES, P('Slide 2 (tìm kiếm tuần tự): với q là xác suất x có trong danh sách, C<sub>avg</sub>(n) = (1 − q)n + q(n + 1)/2; q = 1 ⇒ (n + 1)/2.')],
    2: [SL_REC],
    3: [SL_DP_NOTE, SL_DP, map('C[i][j] = C(i, j); C[i][0] = C[i][i] = 1; C[i][j] = C[i−1][j−1] + C[i−1][j] — tam giác Pascal, tính từ dưới lên (bottom-up).')],
    4: SL_DC,
  },
  de8: {
    1: [SL_RULES, SL_ASYM],
    2: [SL_REC, P('Slide 5: tính C(k, n) bằng chia để trị thì nhiều C(i, j) bị tính lặp ⇒ độ phức tạp cao ⇒ dùng QHĐ lưu bảng.')],
    3: [
      SL_GREEDY,
      P('Slide 6 thử 3 tiêu chí rồi chọn tiêu chí tốt nhất:'),
      bGreedyCriteria([{ name: 'G1', w: 10, v: 50 }, { name: 'G2', w: 20, v: 140 }, { name: 'G3', w: 30, v: 120 }, { name: 'G4', w: 15, v: 90 }, { name: 'G5', w: 25, v: 100 }], 60, { unitW: ' kg' }),
    ],
    4: BT_IDEA,
  },
};
function withTheory(ex) {
  const th = THEORY[ex.id];
  if (!th) return ex;
  ex.questions.forEach((q) => {
    if (!th[q.no]) return;
    const orig = q.solution;
    q.solution = () => [PART('📘 Lý thuyết theo slide', th[q.no]), ...orig()];
  });
  return ex;
}
[E1, E2, E3, E4, E5, E6, E7, E8].forEach(withTheory);

// ---------------------------------------------------------------------
// ĐỀ 9..13 — CÁC DẠNG CÒN THIẾU (theo slide)
// ---------------------------------------------------------------------
const theory = (...blocks) => PART('📘 Lý thuyết theo slide', blocks);

// Thuê xe: thử 3 tiêu chí tham lam như slide 6
function rentalBy(jobs, key) {
  const order = jobs.slice().sort(key);
  const chosen = [];
  for (const j of order) if (chosen.every((c) => j.s >= c.f || j.f <= c.s)) chosen.push(j);
  return { order, chosen };
}
const RENT = [
  { name: 'K1', s: 0, f: 10 },
  { name: 'K2', s: 1, f: 4 },
  { name: 'K3', s: 4, f: 7 },
  { name: 'K4', s: 6, f: 8 },
  { name: 'K5', s: 7, f: 10 },
  { name: 'K6', s: 10, f: 12 },
  { name: 'K7', s: 11, f: 13 },
];
const NS = [1, 2, 3, 4, 5, 6, 7, 8];

const E9 = exam('de9', 'Đề 9', 'Bubble sort 3 trường hợp · Fibonacci đệ quy · Thuê xe · Max–Min chia để trị', [
  {
    no: 1,
    points: 2,
    topic: 'Độ phức tạp — 3 trường hợp',
    prompt: [
      EN('Given the Bubble sort algorithm:'),
      CODE(`for i = 1 to n − 1 do
   for j = n downto i + 1 do
      if a[j] < a[j − 1] then
         swap(a[j], a[j − 1])`),
      EN('Evaluate the running time of the algorithm in three cases (best, worst, average): count the comparisons and the swaps.', 'Đánh giá thời gian chạy trong 3 trường hợp (tốt nhất, xấu nhất, trung bình): đếm số phép so sánh và số phép đổi chỗ.'),
    ],
    solution: () => [
      theory(SL_RULES, SL_CASES),
      PART('Số phép so sánh', [
        P('Vòng j chạy n − i lần cho mỗi i và luôn so sánh, không phụ thuộc dữ liệu:'),
        F('C(n) = Σ<sub>i=1..n−1</sub> (n − i) = (n − 1) + … + 1 = n(n − 1)/2 — như nhau trong cả 3 trường hợp'),
      ]),
      PART('Số phép đổi chỗ', [
        L([
          '<b>Tốt nhất</b> (mảng đã tăng dần): điều kiện luôn sai ⇒ <b>0</b> phép đổi chỗ.',
          '<b>Xấu nhất</b> (mảng giảm dần): mọi phép so sánh đều dẫn tới đổi chỗ ⇒ <b>n(n − 1)/2</b>.',
          '<b>Trung bình</b> (các hoán vị đồng xác suất): mỗi cặp (i, j) bị nghịch thế với xác suất 1/2, mỗi lần đổi chỗ khử đúng 1 nghịch thế ⇒ <b>n(n − 1)/4</b>.',
        ]),
        TB(
          ['n', ...NS.map(String)],
          [
            ['So sánh', ...NS.map((n) => String(bubbleCount([...Array(n).keys()]).comps))],
            ['Đổi chỗ (mảng tăng)', ...NS.map((n) => String(bubbleCount([...Array(n).keys()]).swaps))],
            ['Đổi chỗ (mảng giảm)', ...NS.map((n) => String(bubbleCount([...Array(n).keys()].reverse()).swaps))],
          ],
          { center: true, caption: 'Đếm thực nghiệm bằng cách chạy thuật toán' },
        ),
      ]),
      ANS('Tốt nhất: n(n−1)/2 so sánh + 0 đổi chỗ; xấu nhất: n(n−1)/2 + n(n−1)/2; trung bình: n(n−1)/2 + n(n−1)/4. Cả 3 trường hợp đều <b>Θ(n²)</b>.'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy nhiều nhánh (multiple recursion)',
    prompt: [EN('The Fibonacci sequence is defined by F₀ = F₁ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂. Write the recursive algorithm, count the number of calls when computing F(n) and evaluate its complexity. Then give a non-recursive algorithm.', 'Dãy Fibonacci F₀ = F₁ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂. Viết thuật toán đệ quy, đếm số lời gọi khi tính F(n), đánh giá độ phức tạp. Viết thuật toán không đệ quy.')],
    solution: () => {
      const calls = (n) => (n <= 1 ? 1 : 1 + calls(n - 1) + calls(n - 2));
      const fib = (n) => (n <= 1 ? 1 : fib(n - 1) + fib(n - 2));
      const N0 = [0, ...NS];
      return [
        theory(SL_REC, P('Slide 3: Fibonacci là ví dụ <b>đệ quy nhiều nhánh</b> — một lời gọi sinh ra 2 lời gọi đệ quy.')),
        CODE(`function fib(n)                       // slide 3
begin
   if ((n = 0) or (n = 1)) then fib = 1
   else fib = fib(n−1) + fib(n−2)
   endif
end`),
        F('Số lời gọi: G(0) = G(1) = 1;  G(n) = 1 + G(n − 1) + G(n − 2)  ⇒  G(n) = 2F(n) − 1'),
        TB(['n', ...N0.map(String)], [['F(n)', ...N0.map((n) => String(fib(n)))], ['Số lời gọi G(n)', ...N0.map((n) => String(calls(n)))]], { center: true }),
        L([
          'Chặn trên: G(n) ≤ 2G(n − 1) + 1 ⇒ G(n) = O(2ⁿ).',
          'Chặn dưới: G(n) ≥ 2G(n − 2) ⇒ G(n) ≥ 2<sup>n/2</sup> = Ω(√2ⁿ).',
          'Chính xác: G(n) = 2F(n) − 1 = Θ(φⁿ), φ = (1 + √5)/2 ≈ 1.618 — <b>hàm mũ</b>, vì các F(i) bị tính lặp lại rất nhiều lần.',
        ]),
        CODE(`function fibLap(n)                    // khử đệ quy: Θ(n)
begin
   a = 1 ; b = 1                       // a = F(i−1), b = F(i)
   for i from 2 to n do
      c = a + b ; a = b ; b = c
   endfor
   return b
end`, 'Thuật toán không đệ quy'),
        ANS('Đệ quy: Θ(φⁿ) lời gọi (hàm mũ); bản lặp: Θ(n) phép cộng, bộ nhớ O(1).'),
      ];
    },
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — thuê xe (Car rental)',
    prompt: [
      EN('There is one car and 7 customers requesting to rent it. Each request has a start time and a finish time (hours). Design a greedy algorithm to serve the largest number of customers. Show that the criteria "shortest rental duration" and "earliest start time" are not optimal.', 'Một xe, 7 khách đặt thuê (giờ bắt đầu, giờ kết thúc). Thiết kế thuật toán tham lam phục vụ nhiều khách nhất. Chỉ ra tiêu chí "thời gian thuê ngắn nhất" và "bắt đầu sớm nhất" không tối ưu.'),
      TB(['Customer', ...RENT.map((j) => j.name)], [['Start s', ...RENT.map((j) => String(j.s))], ['Finish f', ...RENT.map((j) => String(j.f))]], { center: true }),
    ],
    solution: () => {
      const c1 = rentalBy(RENT, (a, b) => a.f - a.s - (b.f - b.s));
      const c2 = rentalBy(RENT, (a, b) => a.s - b.s);
      const c3 = rentalBy(RENT, (a, b) => a.f - b.f);
      const row = (name, r, best) => [name, r.order.map((j) => j.name).join(', '), r.chosen.map((j) => j.name).join(', '), best ? `<b>${r.chosen.length}</b>` : String(r.chosen.length)];
      return [
        theory(SL_GREEDY, map('C = các yêu cầu thuê; S ∪ {x} có thể là lời giải ⇔ x không trùng thời gian với yêu cầu nào trong S (bắt đầu sau khi yêu cầu trước kết thúc).')),
        PART('So sánh 3 tiêu chí (slide 6: Test 1, 2, 3)', [
          TB(['Tiêu chí', 'Thứ tự xét', 'Khách được chọn', 'Số khách'], [row('Test 1: thời gian thuê ngắn nhất', c1), row('Test 2: bắt đầu sớm nhất', c2), row('Test 3: kết thúc sớm nhất', c3, true)]),
          P(`⇒ Test 1 và Test 2 chỉ phục vụ ${c1.chosen.length} và ${c2.chosen.length} khách, trong khi có cách phục vụ ${c3.chosen.length} khách ⇒ hai tiêu chí này <b>không tối ưu</b>. Chọn tiêu chí <b>kết thúc sớm nhất</b>.`),
        ]),
        CODE(`rental-car(C)                          // slide 6
begin
   n = length(C)
   sắp C tăng dần theo giờ kết thúc: f(a1) ≤ f(a2) ≤ ... ≤ f(an)
   S = {a1} ; i = 1
   for j from 2 to n do
      if (f(ai) ≤ s(aj)) then S = S ∪ {aj} ; i = j endif
   endfor
   return S
end`, 'Thuật toán thuê xe'),
        ...bActivity(RENT),
        L([
          'Độ phức tạp: sắp xếp O(n log n) + duyệt O(n) ⇒ <b>O(n log n)</b>.',
          'Tối ưu (slide 6): gọi S = {x₁, …, x<sub>p</sub>} là lời giải tham lam, G = {y₁, …, y<sub>q</sub>} tối ưu (q ≥ p), cả hai sắp theo giờ kết thúc. Tại vị trí k đầu tiên x<sub>k</sub> ≠ y<sub>k</sub>: f(x<sub>k</sub>) ≤ f(y<sub>k</sub>) ≤ s(y<sub>k+1</sub>) nên thay y<sub>k</sub> bằng x<sub>k</sub> vẫn hợp lệ. Lặp lại ⇒ G biến thành S với cùng số phần tử ⇒ p = q.',
        ]),
      ];
    },
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — tìm max và min',
    prompt: [EN('a) Present the divide-and-conquer algorithm to find the maximum and minimum values of a list A[1..n].<br/>b) Apply it to A = [8, 3, 12, 5, 9, 1, 7, 10] and draw the recursion tree.<br/>c) Count the number of comparisons C(n) (n is a power of 2) and compare with the brute force algorithm.', 'a) Trình bày thuật toán chia để trị tìm max, min của A[1..n]. b) Áp dụng cho A = [8, 3, 12, 5, 9, 1, 7, 10], vẽ cây đệ quy. c) Đếm số phép so sánh C(n) (n là lũy thừa của 2), so sánh với thuật toán duyệt thường.')],
    solution: () => [
      theory(...SL_DC),
      PART('a) Thiết kế', [
        L(['<b>Chia</b>: chia mảng thành 2 nửa.', '<b>Trị</b>: tìm (max, min) của mỗi nửa bằng đệ quy; đoạn ≤ 2 phần tử thì so sánh trực tiếp.', '<b>Kết hợp</b>: max = max(max1, max2), min = min(min1, min2) — 2 phép so sánh.']),
        CODE(`maxmin(A, n)                          // thuật toán duyệt thường (slide 4)
begin
   max = A[1] ; min = A[1]
   for i from 2 to n
      if (A[i] > max) then max = A[i] endif
      if (A[i] < min) then min = A[i] endif
   endfor
   return (max, min)                   // 2(n − 1) phép so sánh
end`, 'So sánh: duyệt thường'),
      ], '1'),
      PART('b) Thực hiện', bMaxMin([8, 3, 12, 5, 9, 1, 7, 10]), '1.5'),
      PART('c) Số phép so sánh', [
        F('C(2) = 1;  C(n) = 2C(n/2) + 2'),
        F('C(n) = 2C(n/2) + 2 = 2²C(n/4) + 2² + 2 = … = 2<sup>i</sup>C(n/2<sup>i</sup>) + Σ<sub>k=1..i</sub> 2<sup>k</sup>'),
        F('Với 2<sup>i</sup> = n/2: C(n) = (n/2)·1 + (n − 2) = <b>3n/2 − 2</b>'),
        TB(['n', '2', '4', '8', '16', '32'], [['Chia để trị 3n/2 − 2', '1', '4', '10', '22', '46'], ['Duyệt thường 2(n − 1)', '2', '6', '14', '30', '62']], { center: true }),
        ANS('C(n) = 3n/2 − 2 = Θ(n), chỉ bằng khoảng <b>75%</b> số phép so sánh của thuật toán duyệt thường (slide 4).'),
      ], '1.5'),
    ],
  },
]);

const E10 = exam('de10', 'Đề 10', 'Giải hệ thức truy hồi · Đệ quy tương hỗ chẵn/lẻ · Prim · Hoán vị', [
  {
    no: 1,
    points: 2,
    topic: 'Hệ thức truy hồi',
    prompt: [EN('Solve the following recurrences:<br/>a) T(1) = 0, T(n) = 2T(n/2) + n (merge sort, n = 2<sup>k</sup>).<br/>b) T(0) = 1, T(1) = 4, T(n) = 5T(n − 1) − 6T(n − 2) for n ≥ 2.', 'Giải các hệ thức truy hồi: a) T(1) = 0, T(n) = 2T(n/2) + n (MergeSort, n = 2^k). b) T(0) = 1, T(1) = 4, T(n) = 5T(n−1) − 6T(n−2).')],
    solution: () => {
      const tb = (n) => (n === 0 ? 1 : n === 1 ? 4 : 5 * tb(n - 1) - 6 * tb(n - 2));
      const ta = (n) => (n === 1 ? 0 : 2 * ta(n / 2) + n);
      const P2 = [1, 2, 4, 8, 16, 32];
      const N7 = [0, 1, 2, 3, 4, 5, 6];
      return [
        theory(P('Slide 2: hệ thức truy hồi bậc 1 (thế liên tiếp), hệ thức tuyến tính thuần nhất bậc 2 (phương trình đặc trưng), hệ thức chia để trị (MergeSort).')),
        PART('a) Thế liên tiếp', [
          F('T(n) = 2T(n/2) + n = 2²T(n/4) + 2n = 2³T(n/8) + 3n = … = 2<sup>k</sup>T(n/2<sup>k</sup>) + k·n'),
          F('n = 2<sup>k</sup> ⇒ T(n) = n·T(1) + n·log₂n = <b>n log₂n</b>'),
          TB(['n', ...P2.map(String)], [['T(n) theo hệ thức', ...P2.map((n) => String(ta(n)))], ['n log₂n', ...P2.map((n) => String(n * Math.log2(n)))]], { center: true }),
          ANS('T(n) = n log₂n = Θ(n log n).'),
        ], '1'),
        PART('b) Phương trình đặc trưng', [
          L(['Phương trình đặc trưng: r² − 5r + 6 = 0 ⇒ r₁ = 2, r₂ = 3.', 'Nghiệm tổng quát: T(n) = a·2ⁿ + b·3ⁿ.', 'T(0) = a + b = 1; T(1) = 2a + 3b = 4 ⇒ b = 2, a = −1.']),
          F('T(n) = 2·3ⁿ − 2ⁿ'),
          TB(['n', ...N7.map(String)], [['Theo hệ thức', ...N7.map((n) => String(tb(n)))], ['2·3ⁿ − 2ⁿ', ...N7.map((n) => String(2 * 3 ** n - 2 ** n))]], { center: true }),
          ANS('T(n) = 2·3ⁿ − 2ⁿ = Θ(3ⁿ).'),
        ], '1'),
      ];
    },
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy tương hỗ (mutual recursion)',
    prompt: [EN('Using mutual recursion, write two functions even(n) and odd(n) that check whether a natural number n is even or odd. Trace even(3), evaluate the number of calls and remove the recursion.', 'Dùng đệ quy tương hỗ viết hai hàm even(n), odd(n) kiểm tra n chẵn/lẻ. Thực hiện even(3), đánh giá số lời gọi và khử đệ quy.')],
    solution: () => [
      theory(SL_REC, P('Slide 3: các định nghĩa gọi là <b>đệ quy tương hỗ</b> nếu chúng phụ thuộc lẫn nhau.')),
      F('even(n) = true nếu n = 0, ngược lại odd(n − 1);   odd(n) = false nếu n = 0, ngược lại even(n − 1)'),
      CODE(`function even(n)                   function odd(n)
begin                              begin
   if (n = 0) then even = true        if (n = 0) then odd = false
   else even = odd(n − 1)             else odd = even(n − 1)
   endif                              endif
end                                end`, 'Thuật toán (slide 3)'),
      P('even(3) → odd(2) → even(1) → odd(0) = <b>false</b> ⇒ 3 không chẵn.'),
      L(['Mỗi lời gọi giảm n đi 1 (đơn điệu) tới 0 ⇒ luôn dừng.', 'Số lời gọi: C(0) = 1, C(n) = C(n − 1) + 1 ⇒ C(n) = n + 1 ⇒ <b>Θ(n)</b>, bộ nhớ ngăn xếp Θ(n).']),
      CODE(`function evenLap(n)                // khử đệ quy (đệ quy đuôi)
begin
   kq = true
   while (n > 0) do kq = not kq ; n = n − 1 endwhile
   return kq                       // hoặc gọn nhất: return (n mod 2 = 0) — O(1)
end`, 'Khử đệ quy'),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — Prim',
    prompt: [EN('Apply Prim\'s algorithm starting from vertex A to find the minimum spanning tree of the graph. Present each step and compare the result with Kruskal\'s algorithm.', 'Áp dụng Prim từ đỉnh A tìm cây khung nhỏ nhất, trình bày từng bước và so sánh với Kruskal.'), GRAPH(G_PRIM)],
    solution: () => {
      const pr = bPrim(G_PRIM, 'A');
      const kr = kruskal(G_PRIM.nodes.map((x) => x.id), G_PRIM.edges);
      return [
        theory(SL_GREEDY, map('Prim: tập U các đỉnh đã vào cây; choose = cạnh nhỏ nhất nối U với V − U (cạnh như vậy không bao giờ tạo chu trình).'), WARN('Slide 6 chỉ nhắc tên Prim (cùng Kruskal) — nên ôn kỹ Kruskal hơn.')),
        ...pr.blocks,
        TIP(`So sánh: Kruskal trên cùng đồ thị chọn ${kr.tree.map((e) => `${e.u}${e.v}(${e.w})`).join(', ')}, tổng ${kr.total} — bằng tổng của Prim (${pr.r.total}). Prim O(|V|²) hợp đồ thị dày; Kruskal O(|E| log |E|) hợp đồ thị thưa.`),
      ];
    },
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — hoán vị',
    prompt: [EN('Find all permutations of {1, 2, …, n} using backtracking.<br/>a) Analyse the design steps.<br/>b) Write the algorithm.<br/>c) Draw the state space tree for n = 3.', 'Liệt kê các hoán vị của {1..n} bằng quay lui: a) phân tích các bước thiết kế, b) viết thuật toán, c) vẽ cây trạng thái với n = 3.')],
    solution: () => [
      theory(...BT_IDEA),
      PART('a) Các bước thiết kế (slide 7)', [
        SL_BT('mỗi hoán vị là vector s = (s₁, s₂, …, sₙ), s<sub>i</sub> ≠ s<sub>j</sub> với i ≠ j.', 'A<sub>k</sub> = {1, 2, …, n} với mọi k, xét tăng dần.', 'nghiệm bộ phận (s₁, …, s<sub>k</sub>) có s<sub>i</sub> ≠ s<sub>k</sub> với mọi i &lt; k.', 'k = n.'),
      ], '1'),
      PART('b) Thuật toán', [
        CODE(`permutation(k)                         // slide 7
begin
   if (k = n+1) then print(s[1..n])
   else
      for i from 1 to n do
         s[k] = i
         if (promising(s[1..k])) then permutation(k+1) endif
      endfor
   endif
end

promising(s[1..k])
begin
   for i from 1 to k−1 do
      if (s[k] = s[i]) then return false endif
   endfor
   return true
end
// Gọi: permutation(1)`),
      ], '1'),
      PART('c) Cây trạng thái n = 3', [...bPerm(3, { showCode: false }), TIP('Có n! hoán vị; mỗi lần promising tốn O(n) ⇒ độ phức tạp O(n·n!).')], '2'),
    ],
  },
]);

const E11 = exam('de11', 'Đề 11', 'Nhân ma trận 3 trường hợp · Max đệ quy · Ba lô từng phần (3 tiêu chí) · Tìm đường đi', [
  {
    no: 1,
    points: 2,
    topic: 'Độ phức tạp — 3 trường hợp',
    prompt: [
      EN('Given the matrix product algorithm:'),
      CODE(`matrix_product(A, B, C, n)
begin
 for i from 1 to n
  for j from 1 to n
   C(i,j) = 0
   for k from 1 to n
      C(i,j) = C(i,j) + A(i,k) * B(k,j)
   end for
  end for
 end for
end`),
      EN('Compare C<sub>min</sub>(n), C<sub>avg</sub>(n) and C<sub>max</sub>(n) (basic operation: multiplication). Prove that the complexity is Θ(n³).', 'So sánh độ phức tạp tốt nhất, trung bình, xấu nhất (phép toán cơ bản: phép nhân). Chứng minh độ phức tạp là Θ(n³).'),
    ],
    solution: () => [
      theory(SL_RULES, SL_CASES),
      L(['Phép nhân nằm trong 3 vòng lặp, mỗi vòng chạy đúng n lần, không có lệnh if ⇒ số phép nhân <b>không phụ thuộc dữ liệu</b>.', 'Số phép nhân = Σ<sub>i=1..n</sub> Σ<sub>j=1..n</sub> Σ<sub>k=1..n</sub> 1 = n³.', 'Số phép cộng cũng là n³, số phép gán C(i,j) = 0 là n².']),
      ANS('C<sub>min</sub>(n) = C<sub>avg</sub>(n) = C<sub>max</sub>(n) = n³ (slide 2, ví dụ 1).'),
      P('Chứng minh Θ(n³): f(n) = n³ (chỉ đếm phép nhân) ⇒ chọn c₁ = c₂ = 1, n₀ = 1. Nếu tính mọi phép toán: f(n) = 2n³ + n² ⇒ 2n³ ≤ f(n) ≤ 3n³ với n ≥ 1 ⇒ c₁ = 2, c₂ = 3.'),
      ANS('Độ phức tạp <b>Θ(n³)</b> trong cả 3 trường hợp (đa thức bậc 3).'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a recursive algorithm to find the maximum element of an array A[1..n]. Set up and solve the recurrence for the number of comparisons, then remove the recursion.', 'Thiết kế thuật toán đệ quy tìm phần tử lớn nhất của A[1..n], lập và giải hệ thức số phép so sánh, khử đệ quy.')],
    solution: () => [
      theory(SL_REC),
      L(['Trường hợp đơn giản: n = 1 ⇒ max = A[1].', 'Chuyển về trường hợp đơn giản hơn: Max(A, n) = max(Max(A, n − 1), A[n]); tham số n giảm dần về 1 ⇒ luôn dừng.']),
      CODE(`function Max(A, n)
begin
   if (n = 1) then return A[1]
   else
      m = Max(A, n − 1)
      if (A[n] > m) then return A[n] else return m endif
   endif
end`),
      P('Ví dụ A = [4, 9, 2, 7]: Max(4) = max(Max(3), 7); Max(3) = max(Max(2), 2); Max(2) = max(Max(1), 9) = max(4, 9) = 9 ⇒ Max(3) = 9 ⇒ Max(4) = <b>9</b>.'),
      F('C(1) = 0;  C(n) = C(n − 1) + 1  ⇒  C(n) = C(1) + (n − 1) = n − 1'),
      ANS('C(n) = n − 1 phép so sánh = <b>Θ(n)</b>; độ sâu đệ quy n.'),
      CODE(`function MaxLap(A, n)
begin
   m = A[1]
   for i from 2 to n do if (A[i] > m) then m = A[i] endif endfor
   return m
end`, 'Khử đệ quy'),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — ba lô từng phần',
    prompt: [
      EN('A backpack holds at most W = 8. Objects can be divided. Compare the three greedy criteria (descending value, ascending weight, descending value/weight) and give the greedy algorithm with the best criterion.', 'Ba lô chứa tối đa W = 8, đồ vật chia được. So sánh 3 tiêu chí tham lam và viết thuật toán với tiêu chí tốt nhất.'),
      TB(['Object', 'O1', 'O2', 'O3', 'O4', 'O5'], [['Value', '8', '10', '15', '36', '42'], ['Weight', '2', '5', '3', '4', '6']], { center: true }),
    ],
    solution: () => {
      const items = [{ name: 'O1', v: 8, w: 2 }, { name: 'O2', v: 10, w: 5 }, { name: 'O3', v: 15, w: 3 }, { name: 'O4', v: 36, w: 4 }, { name: 'O5', v: 42, w: 6 }];
      return [
        theory(SL_GREEDY, P('Slide 6 (Backpacking): mỗi bước chọn đồ vật hứa hẹn nhất và cho vào càng nhiều càng tốt; đồ vật cuối cùng có thể chỉ lấy một phần; dừng khi ba lô đầy.')),
        bGreedyCriteria(items, 8),
        P('Kết quả khớp slide 6: 42 + 36·2/4 = 60; 8 + 15 + 36·3/4 = 50; 36 + 42·4/6 = 64 ⇒ chọn tiêu chí <b>v/w giảm dần</b>.'),
        CODE(`backpacking()                          // slide 6
begin
   sắp các đồ vật giảm dần theo v[i]/w[i]
   w = W ; i = 1
   while (w ≥ w[i]) do                 // cho cả đồ vật vào ba lô
      x[i] = 1 ; w = w − w[i] ; i = i + 1
   endwhile
   x[i] = w / w[i]                     // đồ vật cuối: lấy một phần
   for k from i + 1 to n do x[k] = 0 endfor
   return (x1, x2, ..., xn)
end`, 'Thuật toán ba lô từng phần'),
        ...bGreedyKnap(items, 8).blocks,
        L(['Độ phức tạp: sắp xếp O(n log n) + vòng lặp O(n) ⇒ O(n log n).', 'Tối ưu (slide 6, chứng minh trực tiếp): với v₁/w₁ ≥ … ≥ vₙ/wₙ và j là đồ vật lấy một phần, mọi lời giải Y có V(X) − V(Y) = Σ(x<sub>i</sub> − y<sub>i</sub>)w<sub>i</sub>·v<sub>i</sub>/w<sub>i</sub> ≥ (v<sub>j</sub>/w<sub>j</sub>)·Σ(x<sub>i</sub> − y<sub>i</sub>)w<sub>i</sub> ≥ 0.']),
      ];
    },
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — tìm đường đi (Find path)',
    prompt: [EN('Given 6 cities and the transportation network below, find all paths from city 1 to city 4 such that no city is visited more than once.<br/>a) Analyse the design steps.<br/>b) Write the backtracking algorithm.<br/>c) Draw the state space tree and list all paths.', 'Cho 6 thành phố và mạng giao thông như hình. Tìm mọi đường đi từ 1 đến 4, không thành phố nào đi qua 2 lần. a) Phân tích các bước, b) viết thuật toán quay lui, c) vẽ cây trạng thái, liệt kê mọi đường đi.'), GRAPH(G_PATH)],
    solution: () => [
      theory(...BT_IDEA),
      PART('a) Các bước thiết kế (slide 7)', [
        P('Mạng giao thông cho bởi ma trận C[1..n, 1..n]: C[i, j] = 1 nếu có đường trực tiếp giữa i và j, ngược lại 0.'),
        SL_BT('vector s = (s₁, s₂, …, s<sub>m</sub>), s<sub>k</sub> là thành phố đến ở bước k; s₁ = thành phố xuất phát.', 'A<sub>k</sub> = {1, …, n} với mọi k, xét tăng dần.', 's<sub>i</sub> ≠ s<sub>k</sub> với mọi i ∈ {1, …, k − 1} và C[s<sub>k−1</sub>, s<sub>k</sub>] = 1.', 's<sub>k</sub> = thành phố đích.'),
      ], '1'),
      PART('b, c) Thuật toán và cây trạng thái', bFindPath(G_PATH, 6, G_PATH_EDGES, 1, 4), '3'),
    ],
  },
]);

const E12 = exam('de12', 'Đề 12', 'Chứng minh Θ (bài tập slide) · MergeSort đệ quy · Ba lô 0/1 QHĐ · Nhân số nguyên Karatsuba', [
  {
    no: 1,
    points: 2,
    topic: 'Ký hiệu tiệm cận',
    prompt: [EN('a) Show that f(n) = n³ − n²log₂n + 100 = Θ(n³).<br/>b) Let f(n) = log₂(2n + a) with a constant a &gt; 0. Prove that f(n) = Θ(log n).', 'a) Chứng minh f(n) = n³ − n²log₂n + 100 = Θ(n³). b) f(n) = log₂(2n + a), a > 0 hằng số. Chứng minh f(n) = Θ(log n).')],
    solution: () => [
      theory(SL_ASYM),
      PART('a)', [
        L(['Chặn trên: f(n) ≤ n³ + 100 ≤ n³ + 100n³ = 101n³ với n ≥ 1 ⇒ c₂ = 101.', 'Chặn dưới: với n ≥ 4 có log₂n ≤ n/2 ⇒ n²log₂n ≤ n³/2 ⇒ f(n) ≥ n³ − n³/2 = n³/2 ⇒ c₁ = 1/2.']),
        ANS('(1/2)n³ ≤ f(n) ≤ 101n³ với mọi n ≥ n₀ = 4 ⇒ f(n) = Θ(n³).'),
      ], '1'),
      PART('b)', [
        L(['Chặn dưới: 2n + a ≥ n ⇒ f(n) ≥ log₂n ⇒ c₁ = 1.', 'Chặn trên: với n ≥ a: 2n + a ≤ 3n ⇒ f(n) ≤ log₂3 + log₂n ≤ 2log₂n khi n ≥ 3 ⇒ c₂ = 2.']),
        ANS('log₂n ≤ f(n) ≤ 2log₂n với mọi n ≥ n₀ = max(a, 3) ⇒ f(n) = Θ(log n).'),
      ], '1'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy — MergeSort',
    prompt: [EN('Design the recursive Merge sort algorithm. Write the recurrence for the number of comparisons in the worst case and solve it (n = 2<sup>k</sup>).', 'Thiết kế thuật toán MergeSort đệ quy, viết và giải hệ thức số phép so sánh trong trường hợp xấu nhất (n = 2^k).')],
    solution: () => {
      const C = (n) => (n === 1 ? 0 : 2 * C(n / 2) + n - 1);
      const P2 = [1, 2, 4, 8, 16, 32];
      return [
        theory(SL_REC, SL_DC[0]),
        CODE(`MergeSort(A, l, r)
begin
   if (l < r) then                     // đoạn ≥ 2 phần tử
      m = (l + r) div 2
      MergeSort(A, l, m)
      MergeSort(A, m + 1, r)
      Merge(A, l, m, r)                // trộn 2 đoạn đã sắp
   endif
end

Merge(A, l, m, r)
begin
   i = l ; j = m + 1 ; k = 1
   while (i ≤ m and j ≤ r) do          // mỗi vòng 1 phép so sánh
      if (A[i] ≤ A[j]) then B[k] = A[i] ; i = i + 1
      else B[k] = A[j] ; j = j + 1 endif
      k = k + 1
   endwhile
   chép phần còn lại vào B ; chép B về A[l..r]
end`),
        L(['Điểm dừng: đoạn 1 phần tử (l = r) đã sắp. Mỗi lời gọi làm đoạn ngắn đi một nửa ⇒ luôn dừng.', 'Merge 2 đoạn có tổng n phần tử dùng nhiều nhất n − 1 phép so sánh.']),
        F('C(1) = 0;  C(n) = 2C(n/2) + n − 1'),
        F('C(n) = 2<sup>k</sup>C(n/2<sup>k</sup>) + kn − (2<sup>k</sup> − 1) ⇒ với 2<sup>k</sup> = n: C(n) = n log₂n − n + 1'),
        TB(['n', ...P2.map(String)], [['C(n) theo hệ thức', ...P2.map((n) => String(C(n)))], ['n log₂n − n + 1', ...P2.map((n) => String(n * Math.log2(n) - n + 1))]], { center: true }),
        ANS('C(n) = n log₂n − n + 1 = <b>Θ(n log n)</b>.'),
      ];
    },
  },
  {
    no: 3,
    points: 2,
    topic: 'Quy hoạch động — ba lô 0/1',
    prompt: [
      EN('A backpack holds at most W = 5. There are 4 objects with (weight, value): (2, 3), (3, 4), (4, 5), (5, 6). Each object is either taken or not. Apply dynamic programming to find the maximum total value. Show the table v[k, w] and the chosen objects.', 'Ba lô chứa tối đa W = 5; 4 đồ vật (trọng lượng, giá trị): (2,3), (3,4), (4,5), (5,6), mỗi đồ vật lấy hoặc không. Dùng QHĐ tìm tổng giá trị lớn nhất, trình bày bảng v[k, w] và các đồ vật được chọn.'),
    ],
    solution: () => [
      theory(SL_DP_NOTE, SL_DP),
      PART('Công thức (slide 5)', [
        P('v[k, w] = tổng giá trị lớn nhất khi chỉ dùng các đồ vật 1..k và ba lô chứa không quá w:'),
        F('v[0, w] = 0;  v[k, w] = v[k−1, w] nếu w<sub>k</sub> &gt; w;  v[k, w] = max(v[k−1, w], v[k−1, w − w<sub>k</sub>] + b<sub>k</sub>) nếu w<sub>k</sub> ≤ w'),
        P('Chia để trị thuần (gọi đệ quy backpack(k, w)) có C(n) = 2C(n − 1) + d ⇒ O(2ⁿ); QHĐ lưu bảng (n + 1)×(W + 1) ⇒ <b>O(nW)</b>.'),
      ]),
      ...bKnap01([{ name: '1', w: 2, v: 3 }, { name: '2', w: 3, v: 4 }, { name: '3', w: 4, v: 5 }, { name: '4', w: 5, v: 6 }], 5),
    ],
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — nhân 2 số nguyên (Karatsuba)',
    prompt: [EN('a) Present the divide-and-conquer algorithm for multiplying two n-digit integers and Karatsuba\'s improvement.<br/>b) Apply Karatsuba to compute 1234 × 5678.<br/>c) Set up and solve the recurrences of both algorithms.', 'a) Trình bày thuật toán chia để trị nhân 2 số nguyên n chữ số và cải tiến Karatsuba. b) Tính 1234 × 5678 bằng Karatsuba. c) Lập và giải hệ thức truy hồi của 2 thuật toán.')],
    solution: () => [
      theory(...SL_DC),
      PART('a) Ý tưởng (slide 4)', [
        L(['Số chữ số của 2 số phải bằng nhau và là lũy thừa của 2 (thiếu thì thêm 0 bên trái).', 'Chia: a = a<sub>L</sub>·10<sup>n/2</sup> + a<sub>R</sub>, b = b<sub>L</sub>·10<sup>n/2</sup> + b<sub>R</sub>.']),
        F('a·b = a<sub>L</sub>b<sub>L</sub>·10ⁿ + (a<sub>L</sub>b<sub>R</sub> + a<sub>R</sub>b<sub>L</sub>)·10<sup>n/2</sup> + a<sub>R</sub>b<sub>R</sub> — cần <b>4</b> phép nhân số n/2 chữ số'),
        P('Karatsuba: p = a<sub>L</sub>b<sub>L</sub>, q = a<sub>R</sub>b<sub>R</sub>, r = (a<sub>L</sub> + a<sub>R</sub>)(b<sub>L</sub> + b<sub>R</sub>) ⇒ a<sub>L</sub>b<sub>R</sub> + a<sub>R</sub>b<sub>L</sub> = r − p − q:'),
        F('a·b = p·10ⁿ + (r − p − q)·10<sup>n/2</sup> + q — chỉ cần <b>3</b> phép nhân'),
      ], '1'),
      PART('b) Tính 1234 × 5678', bKaratsuba(1234, 5678), '2'),
      PART('c) Hệ thức truy hồi', [
        F('Chia để trị 4 phép nhân: C(1) = c; C(n) = 4C(n/2) + dn ⇒ C(n) = 4<sup>log n</sup>c + dn(2<sup>log n</sup> − 1) = cn² + dn² − dn = <b>O(n²)</b>'),
        F('Karatsuba: C(n) = 3C(n/2) + dn ⇒ C(n) = 3<sup>log n</sup>c + 2dn((3/2)<sup>log n</sup> − 1) = cn<sup>log 3</sup> + 2dn<sup>log 3</sup> − 2dn = <b>O(n<sup>log₂3</sup>) ≈ O(n<sup>1.59</sup>)</b>'),
        ANS('Karatsuba nhanh hơn: O(n^1.59) so với O(n²) của cách chia thành 4 phép nhân (và của cách nhân tay).'),
      ], '1'),
    ],
  },
]);

const E13 = exam('de13', 'Đề 13', 'Tìm kiếm tuần tự trung bình (xác suất q) · Lũy thừa đệ quy & chi phí đệ quy · Ba lô 0/1: tham lam vs QHĐ · Ba lô 0/1 quay lui', [
  {
    no: 1,
    points: 2,
    topic: 'Độ phức tạp trung bình',
    prompt: [
      EN('Given the sequential search algorithm:'),
      CODE(`function lookup(L, X, n)
begin
 i = 1
 while ((i ≤ n) and (L(i) ≠ X))
    i = i + 1
 end while
 if (i > n) then i = 0 end if
 return i
end`),
      EN('Basic operation: comparison L(i) ≠ X. Compute the best, worst and average complexity, where q is the probability that X is in L (equally likely at each position). Give the results for q = 1 and q = 1/2.', 'Phép toán cơ bản: so sánh L(i) ≠ X. Tính độ phức tạp tốt nhất, xấu nhất, trung bình với q là xác suất X thuộc L (đồng khả năng ở mọi vị trí). Cho kết quả với q = 1 và q = 1/2.'),
    ],
    solution: () => [
      theory(SL_CASES),
      L(['<b>Tốt nhất</b>: L(1) = X ⇒ C<sub>min</sub>(n) = 1.', '<b>Xấu nhất</b>: X không có trong L hoặc L(n) = X ⇒ C<sub>max</sub>(n) = n.']),
      PART('Trung bình (slide 2, ví dụ 2)', [
        L(['D<sub>n,i</sub>: X ở vị trí i, xác suất p(D<sub>n,i</sub>) = q/n, chi phí i.', 'D<sub>n,0</sub>: X không có trong L, xác suất 1 − q, chi phí n.']),
        F('C<sub>avg</sub>(n) = (1 − q)n + (q/n)·Σ<sub>i=1..n</sub> i = (1 − q)n + q(n + 1)/2'),
        TB(['q', 'C<sub>avg</sub>(n)', 'Ý nghĩa'], [['1', '(n + 1)/2', 'X chắc chắn có ⇒ trung bình duyệt nửa danh sách'], ['1/2', 'n/2 + (n + 1)/4 = (3n + 1)/4', 'duyệt khoảng 3/4 danh sách'], ['0', 'n', 'X không có ⇒ như xấu nhất']]),
      ]),
      ANS('C<sub>min</sub> = 1 ≤ C<sub>avg</sub> = (1 − q)n + q(n + 1)/2 ≤ C<sub>max</sub> = n. Trung bình và xấu nhất đều Θ(n).'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy đơn & chi phí đệ quy',
    prompt: [EN('Write the recursive function power(x, n) computing xⁿ from the definition x⁰ = 1, xⁿ = x·xⁿ⁻¹. Count the multiplications, explain the cost of a recursive call and compare with the iterative version.', 'Viết hàm đệ quy power(x, n) theo định nghĩa x⁰ = 1, xⁿ = x·xⁿ⁻¹. Đếm số phép nhân, giải thích chi phí của lời gọi đệ quy và so sánh với bản lặp.')],
    solution: () => [
      theory(SL_REC),
      CODE(`function power(x, n)                  // slide 3 — đệ quy đơn
begin
   if (n = 0) then power = 1
   else power = x * power(x, n − 1)
   endif
end`),
      F('C(0) = 0;  C(n) = C(n − 1) + 1  ⇒  C(n) = n phép nhân = Θ(n)'),
      PART('Chi phí một lời gọi hàm (slide 3 — Recursion cost)', [
        OL(['Lưu ngữ cảnh', 'Tạo vùng ngăn xếp chứa tham số, địa chỉ trả về…', 'Nhảy tới hàm', 'Lấy tham số từ ngăn xếp', 'Thực hiện thân hàm', 'Đưa kết quả vào ngăn xếp', 'Trở về nơi gọi', 'Lấy kết quả từ ngăn xếp', 'Khôi phục ngữ cảnh']),
        P('⇒ Cùng Θ(n) phép nhân nhưng bản đệ quy tốn thêm n + 1 lời gọi hàm và Θ(n) bộ nhớ ngăn xếp.'),
      ]),
      CODE(`function powerLap(x, n)
begin
   p = 1
   for i from 1 to n do p = p * x endfor
   return p                            // n phép nhân, bộ nhớ O(1)
end`, 'Khử đệ quy'),
      TIP('Cải tiến (chia đôi số mũ): xⁿ = (x<sup>n/2</sup>)² ⇒ chỉ Θ(log n) phép nhân (xem Đề 2 Câu 2).'),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Ba lô 0/1 — tham lam không tối ưu, dùng QHĐ',
    prompt: [EN('A backpack holds at most W = 5. Objects (weight, value): I1 (1, 6), I2 (2, 10), I3 (3, 12); each object is taken whole or not. a) Apply the greedy method by decreasing value/weight. b) Apply dynamic programming and compare.', 'Ba lô W = 5; đồ vật (trọng lượng, giá trị): I1 (1, 6), I2 (2, 10), I3 (3, 12), lấy cả hoặc không. a) Tham lam theo v/w giảm dần. b) QHĐ và so sánh.')],
    solution: () => {
      const items = [{ name: 'I1', w: 1, v: 6 }, { name: 'I2', w: 2, v: 10 }, { name: 'I3', w: 3, v: 12 }];
      const g = bGreedyKnap(items, 5, { fractional: false });
      return [
        theory(SL_GREEDY, SL_DP),
        PART('a) Tham lam (0/1)', [...g.blocks, WARN('Với ba lô 0/1, tham lam theo v/w <b>không đảm bảo tối ưu</b> (không thỏa tính chất lựa chọn tham lam).')], '0.75'),
        PART('b) Quy hoạch động', bKnap01(items, 5), '1.25'),
        ANS(`Tham lam được ${g.r.total} nhưng QHĐ cho tối ưu 22 (I2 + I3) ⇒ bài ba lô 0/1 phải dùng QHĐ (hoặc quay lui), không dùng tham lam.`),
      ];
    },
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — ba lô 0-1',
    prompt: [
      EN('A backpack holds at most W = 6. Use backtracking to find the set of objects with the largest total value.<br/>a) Analyse the design steps.<br/>b) Write the algorithm.<br/>c) Draw the state space tree.', 'Ba lô W = 6. Dùng quay lui tìm tập đồ vật có tổng giá trị lớn nhất: a) phân tích các bước thiết kế, b) viết thuật toán, c) vẽ cây trạng thái.'),
      TB(['Object', 'A', 'B', 'C', 'D'], [['Weight', '2', '3', '4', '1'], ['Value', '3', '5', '6', '2']], { center: true }),
    ],
    solution: () => [
      theory(...BT_IDEA, P('Slide 7: quay lui liệt kê mọi nghiệm; bài ba lô cần nghiệm <b>tối ưu</b> nên mỗi khi gặp một nghiệm thì so sánh với nghiệm tốt nhất trước đó và giữ lại nghiệm tốt hơn.')),
      PART('a) Các bước thiết kế (slide 7)', [
        SL_BT('s = (s₁, s₂, …, sₙ), s<sub>i</sub> = 1 nếu đồ vật i được chọn, s<sub>i</sub> = 0 nếu không.', 'A<sub>k</sub> = {0, 1} với mọi k (bản cải tiến xét 0 trước rồi 1).', 'Σ<sub>i=1..k</sub> s<sub>i</sub>w<sub>i</sub> ≤ W (cắt nhánh khi vượt sức chứa).', 'k = n; so sánh tổng giá trị với best-value và giữ nghiệm tốt hơn.'),
      ], '1'),
      PART('b, c) Thuật toán và cây trạng thái', bKnapBT([{ name: 'A', w: 2, v: 3 }, { name: 'B', w: 3, v: 5 }, { name: 'C', w: 4, v: 6 }, { name: 'D', w: 1, v: 2 }], 6), '3'),
    ],
  },
]);

export const ORIGINAL_EXAMS = [ORIGINAL1, ORIGINAL2];
export const PRACTICE_EXAMS = [E1, E2, E3, E4, E5, E6, E7, E8, E9, E10, E11, E12, E13];
export const ALL_EXAMS = [...ORIGINAL_EXAMS, ...PRACTICE_EXAMS];

// giữ import để tránh cảnh báo
void log2c;
void BT_TEMPLATE;
void CPP_TIMING;
