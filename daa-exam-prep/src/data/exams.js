import { P, L, OL, CODE, TB, F, ANS, TIP, WARN, PART, bQuickSort, QS_COMPLEXITY, bStrassen, bBlockMul, MATMUL_COMPLEXITY, bMatrixChain, bLCS, bBinom, bKruskal, bDijkstra, bHuffman, bCoin, bGreedyKnap, bTruck, bStrings, bKSubsets, bQueens, bMaze, bExperiment, BT_TEMPLATE, GRAPH } from '../lib/build';
import { boundedKnapsack, binaryTree, fmt } from '../lib/algo';
import { G_E1, G_E5, MAZE3 } from './graphs';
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

function productGreedy() {
  const its = PRODUCTS.map((p) => ({ ...p, r: p.v / p.w }));
  const sorted = its.slice().sort((a, b) => b.r - a.r || a.w - b.w);
  let cap = CAPITAL;
  let total = 0;
  const rows = sorted.map((it) => {
    const q = Math.min(it.max, Math.floor(cap / it.w));
    const before = cap;
    cap -= q * it.w;
    total += q * it.v;
    return [it.name, fmt(it.r, 4), String(before), q ? `<b class="ok">${q} lô</b> (${q}×${it.w} = ${q * it.w})` : `<span class="mut">0 (vốn còn ${before} &lt; ${it.w})</span>`, String(cap), String(total)];
  });
  const opt = boundedKnapsack(PRODUCTS, CAPITAL, 50);
  return { sorted, rows, total, cap, opt };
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
        P('Ý nghĩa: thuật toán tham lam xếp lịch công việc — duyệt công việc theo thời điểm kết thúc, kiểm tra với các việc đã chọn trong A, nếu tương thích thì thêm vào A.'),
        L([
          '<b>Sắp xếp</b> n công việc theo f<sub>i</sub> (MergeSort/HeapSort): <b>O(n log₂n)</b>.',
          'Vòng <b>i</b> chạy n lần. Vòng <b>j</b> chạy |A| lần; vì A chỉ chứa các việc đã xét nên |A| ≤ i − 1.',
          'Số lần kiểm tra tương thích ≤ Σ<sub>i=1..n</sub> (i − 1) = 0 + 1 + … + (n − 1) = n(n − 1)/2 = <b>O(n²)</b> (xấu nhất khi mọi việc đều được chọn, |A| = i − 1).',
        ]),
        F('T(n) = O(n log₂n) + O(n²) = O(n²)'),
        P('So sánh với g(n) = n²log₂n bằng giới hạn:'),
        F('lim<sub>n→∞</sub> n² / (n² log₂n) = lim<sub>n→∞</sub> 1 / log₂n = 0'),
        ANS('T(n) = O(n²) và n² tăng chậm hơn hẳn n²log₂n ⇒ thuật toán <b>thuộc O(n²log₂n)</b> (vì O(n²) ⊂ O(n²log₂n)) nhưng <b>nhanh hơn</b>, tức T(n) ≠ Θ(n²log₂n).'),
        TIP('Cải tiến: vì công việc đã sắp theo f, chỉ cần so s<sub>i</sub> với thời điểm kết thúc của việc chọn cuối cùng ⇒ vòng j còn O(1) ⇒ toàn thuật toán O(n log n) (do bước sắp xếp).'),
      ],
    },
    {
      no: 2,
      points: 2,
      topic: 'Lớp độ phức tạp & tìm kiếm nhị phân',
      prompt: [EN('Arrange the following algorithms in non-decreasing order, after that given the complexity of the binary search algorithm: <i>Linear; logarithmic; linearithmic; factorial; quadratic; exponential; cubic</i>', 'Sắp xếp theo thứ tự không giảm, sau đó cho biết độ phức tạp của tìm kiếm nhị phân.')],
      solution: () => [
        TB(
          ['Thứ tự', 'Tên', 'Ký hiệu', 'n = 8', 'n = 16'],
          [
            ['1', 'logarithmic', 'O(log n)', '3', '4'],
            ['2', 'linear', 'O(n)', '8', '16'],
            ['3', 'linearithmic', 'O(n log n)', '24', '64'],
            ['4', 'quadratic', 'O(n²)', '64', '256'],
            ['5', 'cubic', 'O(n³)', '512', '4 096'],
            ['6', 'exponential', 'O(2ⁿ)', '256', '65 536'],
            ['7', 'factorial', 'O(n!)', '40 320', '≈ 2.09·10¹³'],
          ],
        ),
        ANS('logarithmic &lt; linear &lt; linearithmic &lt; quadratic &lt; cubic &lt; exponential &lt; factorial.'),
        CODE(`function BinarySearch(a[1..n], x)       // a đã sắp tăng dần
  l ← 1 ; r ← n
  while l <= r do
    m ← (l + r) div 2
    if a[m] = x then return m
    else if x < a[m] then r ← m − 1
    else l ← m + 1
  return 0                               // không tìm thấy`),
        L([
          'Mỗi lần so sánh, đoạn tìm kiếm còn một nửa: n → n/2 → n/4 → … → 1.',
          'Hệ thức: T(1) = 1, T(n) = T(n/2) + 1 ⇒ T(n) = T(n/2<sup>k</sup>) + k; với 2<sup>k</sup> = n ⇒ T(n) = 1 + log₂n.',
          'Tốt nhất: <b>O(1)</b> (x ở chính giữa). Xấu nhất: <b>O(log₂n)</b> (⌊log₂n⌋ + 1 lần so sánh). Trung bình: <b>O(log₂n)</b>.',
        ]),
        ANS('Tìm kiếm nhị phân thuộc lớp <b>logarithmic O(log n)</b> — lớp nhỏ nhất trong dãy trên.'),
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
      solution: () => {
        const r = productGreedy();
        const opt = r.opt.pick.map(([i, q]) => `${q}×${PRODUCTS[i].name}`).join(' + ');
        return [
          WARN('Đề không ghi rõ đơn vị. Nếu mỗi mặt hàng chỉ nhập 1 lần thì tổng vốn 7 mặt hàng là 1 500 &lt; 1 900 nên lấy hết, không cần tham lam. Vì vậy hiểu theo cách hợp lý: <b>đơn vị nghìn đồng</b> (tổng vốn 1 900 nghìn), mỗi mặt hàng nhập được nhiều lô, mỗi lô tốn vốn = Investment và lãi = Profit, cột Sales là <b>số lô tối đa bán được</b>.'),
          PART('Mô hình hóa', [
            L([
              'Mặt hàng i: lãi p<sub>i</sub>, vốn c<sub>i</sub> mỗi lô, tối đa s<sub>i</sub> lô. Tổng vốn C = 1 900.',
              'Tìm số lô x<sub>i</sub> (0 ≤ x<sub>i</sub> ≤ s<sub>i</sub>) sao cho Σ c<sub>i</sub>x<sub>i</sub> ≤ C và Σ p<sub>i</sub>x<sub>i</sub> lớn nhất.',
              '<b>Tiêu chí tham lam</b>: ưu tiên mặt hàng có <b>hiệu suất lãi/vốn</b> r<sub>i</sub> = p<sub>i</sub>/c<sub>i</sub> lớn nhất (mỗi đồng vốn sinh lãi nhiều nhất); bằng nhau thì ưu tiên vốn nhỏ.',
            ]),
          ]),
          CODE(`procedure GreedyProfit(p[1..n], c[1..n], s[1..n], C)
  for i ← 1 to n do r[i] ← p[i] / c[i]
  sắp các mặt hàng giảm dần theo r[i]           // O(n log n)
  tongLai ← 0
  for mỗi mặt hàng i theo thứ tự đã sắp do
    x[i] ← min(s[i], C div c[i])                 // nhập nhiều lô nhất có thể
    C ← C − x[i]·c[i]
    tongLai ← tongLai + x[i]·p[i]
  return x, tongLai                              // tổng O(n log n)`, 'Thuật toán tham lam'),
          TB(['Mặt hàng', 'r = p/c', 'Vốn trước', 'Số lô nhập', 'Vốn còn', 'Tổng lãi'], r.rows),
          ANS(`Tham lam: nhập <b>12 lô H4</b> (vốn 1 800), còn dư ${r.cap} không đủ nhập lô nào khác ⇒ lợi nhuận <b>${r.total}</b> (nghìn đồng).`),
          TIP(`Tham lam cho lời giải tốt và nhanh nhưng không chắc tối ưu: dùng QHĐ (ba lô có giới hạn số lượng) thì tối ưu là ${opt} với lãi ${r.opt.best} &gt; ${r.total}. Khi đề yêu cầu "greedy" thì trình bày như trên và nêu nhận xét này để được trọn điểm.`),
        ];
      },
    },
    {
      no: 4,
      points: 4,
      topic: 'Quay lui — n quân hậu',
      prompt: [EN('Present the backtracking algorithm for the <i>n</i>-queens problem. Draw the state tree with <i>n</i> = 4 queens. (List all the states on the chessboard of (4 × 4))', 'Trình bày thuật toán quay lui cho bài toán n hậu. Vẽ cây trạng thái với n = 4 (liệt kê mọi trạng thái trên bàn cờ 4×4).')],
      solution: () => {
        const full = bQueens(4);
        const cut = bQueens(4, { withDead: true, firstOnly: true, showCode: false });
        return [
          PART('a) Phân tích bài toán', [
            OL([
              '<b>Nghiệm</b>: x = (x₁, x₂, …, xₙ), x<sub>i</sub> = cột đặt hậu ở hàng i (mỗi hàng đúng 1 hậu).',
              '<b>Ứng cử viên</b>: x<sub>i</sub> ∈ {1, 2, …, n}.',
              '<b>Chấp nhận</b> x<sub>i</sub> = j nếu không bị hậu nào ở hàng 1..i−1 tấn công: cột j trống (cot[j]), đường chéo chính i − j trống (cheo2[i − j + n]), đường chéo phụ i + j trống (cheo1[i + j]).',
              '<b>Ghi nhận</b>: i = n ⇒ in nghiệm; ngược lại Try(i + 1); quay lui: trả lại 3 mảng về true.',
            ]),
          ]),
          PART('b) Thuật toán và cây trạng thái n = 4', [...full.blocks, { t: 'boards', items: full.r.sols.map((s, k) => ({ n: 4, cols: s, title: `Nghiệm ${k + 1}: x = (${s.join(', ')})` })) }]),
          PART('c) Cây quay lui chi tiết đến nghiệm đầu tiên (có cả vị trí bị cắt)', cut.blocks),
          TIP('Độ phức tạp: số nút của cây trong xấu nhất O(n!) (mỗi hàng ít hơn hàng trước ít nhất 1 lựa chọn), kiểm tra an toàn O(1) nhờ 3 mảng logic.'),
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
          TB(
            ['Lệnh', 'Số lần thực hiện (tốt nhất)', 'Giải thích'],
            [
              ['if A[i] > max', 'n', 'mỗi vòng i so sánh 1 lần'],
              ['max ← A[i]', '0', 'tốt nhất: điều kiện luôn sai'],
              ['A[i] ← A[i] + A[j]', 'Σ<sub>i=1..n</sub> i = n(n+1)/2', 'vòng j chạy i lần, không phụ thuộc dữ liệu'],
            ],
          ),
          F('T<sub>best</sub>(n) = n + 0 + n(n+1)/2 = n²/2 + 3n/2'),
          ANS('T<sub>best</sub>(n) = n²/2 + 3n/2 ∈ O(n²). (Xấu nhất: thêm n phép gán ⇒ n²/2 + 5n/2, vẫn bậc n².)'),
          bExperiment((n) => n + (n * (n + 1)) / 2, 'T_best(n)', undefined, { label: 'n²/2 + 3n/2', f: (n) => n * n / 2 + 1.5 * n }),
        ], '1'),
        PART('b) Lớp Θ', [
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
          L([
            'Tham số hóa: SumOdd(A, n) = tổng các số lẻ trong A[1..n].',
            'Phần neo: n = 0 (mảng rỗng) ⇒ 0.',
            'Phần đệ quy: SumOdd(A, n) = SumOdd(A, n − 1) + (A[n] nếu A[n] lẻ, ngược lại 0).',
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
          '<b>Tiêu chí tham lam</b>: luôn chọn thùng <b>nhẹ nhất</b> còn lại (để dành tải cho nhiều thùng nhất).',
          'Sắp các thùng tăng dần theo trọng lượng, lần lượt chất lên đến khi thùng tiếp theo làm vượt tải thì dừng.',
        ]),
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
        TIP('Tính đúng (lập luận hoán đổi): giả sử phương án tối ưu O chở k thùng nhưng không chứa thùng nhẹ nhất t. Thay một thùng bất kỳ trong O bằng t thì tổng tải không tăng, vẫn k thùng ⇒ có phương án tối ưu chứa t. Lặp lại cho bài toán còn lại ⇒ tham lam cho số thùng lớn nhất.'),
      ],
    },
    {
      no: 4,
      points: 4,
      topic: 'Quay lui — sinh chuỗi a, b, c, d',
      prompt: [EN('We want to generate all the strings containing four letters <i>a, b, c, d</i>.<br/>a) Analyse 4 steps for a backtracking algorithm to generate all the strings of length <i>n</i> (<i>n</i> &gt; 0).<br/>b) Design that backtracking algorithm.', 'a) Phân tích 4 bước của thuật toán quay lui sinh mọi chuỗi độ dài n từ 4 chữ a, b, c, d. b) Thiết kế thuật toán đó.')],
      solution: () => [
        PART('a) Phân tích 4 bước', [
          OL([
            '<b>Biểu diễn nghiệm</b>: chuỗi độ dài n là vector x = (x₁, x₂, …, xₙ), x<sub>i</sub> là ký tự ở vị trí i.',
            '<b>Tập ứng cử viên</b>: S<sub>i</sub> = {a, b, c, d} cho mọi vị trí i = 1..n.',
            '<b>Điều kiện chấp nhận</b>: không có ràng buộc ⇒ mọi ký tự c ∈ S<sub>i</sub> đều được nhận cho x<sub>i</sub>.',
            '<b>Ghi nhận nghiệm / quay lui</b>: nếu i = n thì in chuỗi x₁x₂…xₙ; ngược lại gọi Try(i + 1). Sau khi thử xong một ký tự, vòng for chuyển sang ký tự kế tiếp (quay lui tự nhiên, không có mảng trạng thái cần khôi phục).',
          ]),
        ], '2'),
        PART('b) Thuật toán', [
          CODE(`char T[4] = {'a', 'b', 'c', 'd'};
procedure Try(i)
  for k ← 0 to 3 do
    x[i] ← T[k]
    if i = n then Print(x[1..n])
    else Try(i + 1)

// Chương trình chính
read(n) ; Try(1)`),
          P('Minh họa n = 2 (cây không gian trạng thái):'),
          ...bStrings(['a', 'b', 'c', 'd'], 2, { showCode: false }),
          TIP('Số chuỗi 4ⁿ, cây có 1 + 4 + 4² + … + 4ⁿ = (4<sup>n+1</sup> − 1)/3 nút ⇒ độ phức tạp O(n·4ⁿ) (tính cả việc in).'),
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
          OL([
            'Nghiệm: x = (x₁, …, xₙ), x<sub>i</sub> ∈ {0, 1}.',
            'Ứng cử viên: S<sub>i</sub> = {0, 1}.',
            'Chấp nhận x<sub>i</sub> = j nếu <b>không</b> (j = 1 và x<sub>i−1</sub> = 1) — tức không tạo 2 số 1 liền nhau.',
            'i = n ⇒ in dãy; ngược lại Try(i + 1).',
          ]),
        ], '1'),
        PART('b) Thuật toán', [
          CODE(`procedure Try(i)                       // quy ước x[0] = 0
  for j ← 0 to 1 do
    if not (j = 1 and x[i − 1] = 1) then
      x[i] ← j
      if i = n then Print(x[1..n])
      else Try(i + 1)
// Gọi: x[0] ← 0 ; Try(1)`),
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
        OL([
          'Nghiệm: x = (x₁, …, x<sub>k</sub>) với 1 ≤ x₁ &lt; x₂ &lt; … &lt; x<sub>k</sub> ≤ n (sắp tăng để không trùng tập).',
          'Ứng cử viên: x<sub>i</sub> ∈ [x<sub>i−1</sub> + 1, n − k + i] (quy ước x₀ = 0). Cận trên n − k + i bảo đảm còn đủ chỗ cho k − i phần tử sau.',
          'Chấp nhận: mọi giá trị trong khoảng trên (ràng buộc đã nằm trong cận).',
          'i = k ⇒ in tập; ngược lại Try(i + 1).',
        ]),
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
        OL([
          'Nghiệm: dãy ô (c₁, c₂, …, c<sub>k</sub>) với c₁ = S, c<sub>k</sub> = E, hai ô liên tiếp kề nhau.',
          'Ứng cử viên của bước tiếp theo: 4 ô kề (Xuống, Phải, Lên, Trái).',
          'Chấp nhận: ô nằm trong bảng, không phải tường, chưa đi qua (mảng danhDau).',
          'Đến E ⇒ ghi nhận đường đi; ngõ cụt ⇒ bỏ ô khỏi đường (quay lui).',
        ]),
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

const E8 = exam('de8', 'Đề 8', 'Vòng lặp Σi² · C(n,k) đệ quy → QHĐ · Ba lô thuê xe · 5 hậu', [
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
    topic: 'Tham lam — ba lô (thuê xe)',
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
          ...q.blocks.slice(0, 2),
        ], '2'),
        PART('b) Thực hiện với n = 5', [...q.blocks.slice(2), { t: 'board', n: 5, cols: q.r.sols[0], title: `Nghiệm đầu tiên x = (${q.r.sols[0].join(', ')})` }], '2'),
      ];
    },
  },
]);

export const ORIGINAL_EXAMS = [ORIGINAL1, ORIGINAL2];
export const PRACTICE_EXAMS = [E1, E2, E3, E4, E5, E6, E7, E8];
export const ALL_EXAMS = [...ORIGINAL_EXAMS, ...PRACTICE_EXAMS];

// giữ import để tránh cảnh báo
void log2c;
void BT_TEMPLATE;
void CPP_TIMING;
