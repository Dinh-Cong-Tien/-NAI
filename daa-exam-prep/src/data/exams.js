import { P, L, OL, CODE, TB, F, ANS, TIP, WARN, PART, bQuickSort, QS_COMPLEXITY, bStrassen, bBlockMul, MATMUL_COMPLEXITY, bMatrixChain, bLCS, bBinom, bKruskal, bDijkstra, bHuffman, bCoin, bGreedyKnap, bTruck, bStrings, bKSubsets, bQueens, bMaze, bExperiment, BT_TEMPLATE, GRAPH, QUEENS_ARRAY_CODE, TREE, SL_RULES, SL_CASES, SL_ASYM, SL_REC, SL_GREEDY, SL_GREEDY_PROOF, SL_DP, SL_DP_NOTE, SL_DC, SL_BT, bMaxMin, bKaratsuba, bPrim, bFindPath, bKnapBT, bGreedyCriteria, bActivity, bPerm, bKnap01 } from '../lib/build';
import { boundedKnapsack, binaryTree, fmt, bubbleCount, kruskal } from '../lib/algo';
import { G_E1, G_E5, MAZE3, G_PATH, G_PATH_EDGES, G_PRIM } from './graphs';
import { CPP_TIMING, stripCode } from './knowledge';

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
        P('<b>Bước 1 — Xác định bài toán</b>: Có 7 mặt hàng, mặt hàng i có lợi nhuận p<sub>i</sub>, vốn c<sub>i</sub>, số lượng tối đa q<sub>i</sub>. Tìm số lượng nhập x<sub>i</sub> ∈ [0; q<sub>i</sub>] của mỗi mặt hàng sao cho tổng vốn Σ x<sub>i</sub>·c<sub>i</sub> không vượt W = 1 900 000 và tổng lợi nhuận Σ x<sub>i</sub>·p<sub>i</sub> lớn nhất.'),
        P('<b>Bước 2 — Tiêu chí tham lam &amp; Khởi tạo</b>: Tính tỉ số sinh lời p<sub>i</sub>/c<sub>i</sub> và sắp xếp các mặt hàng <b>giảm dần</b> theo tỉ số này. Khởi tạo vốn còn w = W, TotalProfit = 0.'),
        P('<b>Bước 3 — Lựa chọn tham lam</b>: Lần lượt duyệt từng mặt hàng i theo thứ tự đã sắp: x<sub>i</sub> = min(q<sub>i</sub>, ⌊w / c<sub>i</sub>⌋); w = w − x<sub>i</sub>·c<sub>i</sub>; TotalProfit = TotalProfit + x<sub>i</sub>·p<sub>i</sub>.'),
        P('<b>Bước 4 — Kết thúc</b>: Dừng khi hết vốn (w &lt; c<sub>i</sub>) hoặc đã xét hết các mặt hàng; trả về nghiệm (x<sub>1</sub>, …, x<sub>7</sub>) và TotalProfit.'),
        ...(() => {
          const sorted = PRODUCTS.map((it) => ({ ...it, r: it.v / it.w })).sort((a, b) => b.r - a.r);
          let w = 1900000;
          let total = 0;
          const n = (x) => x.toLocaleString('en-US');
          const rows = sorted.map((it) => {
            const x = Math.min(it.max, Math.floor(w / it.w));
            const before = w;
            w -= x * it.w;
            total += x * it.v;
            return [it.name, it.r.toFixed(3), n(before), `<b>${x}</b>`, n(w), n(total)];
          });
          return [
            TB(['Mặt hàng', 'p/c', 'Vốn trước', 'Số lượng chọn', 'Vốn còn', 'TotalProfit'], rows, { caption: 'Áp dụng trên dữ liệu đề (sắp giảm dần theo p/c)' }),
            ANS(`Vốn đủ để nhập tối đa mọi mặt hàng ⇒ lợi nhuận đạt được = <b>${n(total)}</b> VND, vốn còn ${n(w)} VND. Độ phức tạp O(n log n) (do sắp xếp).`),
          ];
        })(),
      ],
    },
    {
      no: 4,
      points: 4,
      topic: 'Quay lui — n quân hậu',
      prompt: [EN('Present the backtracking algorithm for the <i>n</i>-queens problem. Draw the state tree with <i>n</i> = 4 queens. (List all the states on the chessboard of (4 × 4))', 'Trình bày thuật toán quay lui cho bài toán n hậu. Vẽ cây trạng thái với n = 4 (liệt kê mọi trạng thái trên bàn cờ 4×4).')],
      solution: () => {
        const n = 4;
        const sols = [];
        const lab = (s) => `(${[...s, ...Array(n - s.length).fill('*')].join(',')})`;
        const ok = (s, c) => s.every((v, i) => v !== c && Math.abs(s.length - i) !== Math.abs(c - v));
        const build = (s) => {
          const node = { label: lab(s), children: [], status: 'ok' };
          if (s.length === n) {
            node.status = 'sol';
            sols.push(s);
            return node;
          }
          for (let c = 1; c <= n; c++) {
            if (ok(s, c)) node.children.push({ ...build([...s, c]), edge: String(c) });
            else node.children.push({ label: 'X', status: 'dead', edge: String(c), children: [] });
          }
          if (!node.children.some((ch) => ch.status !== 'dead')) node.deadEnd = true;
          return node;
        };
        const root = build([]);
        return [
          PART('1. Thuật toán quay lui n-Queens', [
            P('<b>Biểu diễn nghiệm</b>: dãy (s₁, s₂, …, sₙ), với s<sub>k</sub> ∈ {1..n} là cột đặt hậu ở hàng k.'),
            P('<b>Điều kiện hợp lệ</b>: đặt hậu tại (k, s<sub>k</sub>) hợp lệ nếu với mọi 1 ≤ i &lt; k:'),
            L([
              'Không trùng cột: s<sub>k</sub> ≠ s<sub>i</sub>',
              'Không trùng đường chéo: |k − i| ≠ |s<sub>k</sub> − s<sub>i</sub>|',
            ]),
            P('<b>Các bước</b>:'),
            OL([
              'Bắt đầu từ hàng k = 1 trên bàn cờ trống.',
              'Thử đặt hậu lần lượt vào các cột j = 1..n tại hàng k.',
              'Nếu hợp lệ: khi k = n thì ghi nhận nghiệm; khi k &lt; n thì sang hàng k + 1. Nếu không hợp lệ: cắt nhánh, thử cột tiếp theo.',
              'Hết cột ở hàng k thì quay lui về hàng k − 1 để thử tiếp (dừng khi hết cột ở hàng 1).',
            ]),
          ]),
          PART('2. Cây trạng thái (n = 4)', [
            P('Ký hiệu (s₁, s₂, s₃, s₄) là cột ở 4 hàng (* là trống), số trên cạnh là cột thử đặt, <b>X</b> là nhánh bị cắt (vị trí bị tấn công).'),
            TREE(root, { caption: 'Cây trạng thái 4 hậu — X đỏ: bị cắt; viền cam: ngõ cụt ⇒ quay lui; viền xanh: nghiệm' }),
            { t: 'boards', items: sols.map((s, k) => ({ n, cols: s, title: `Nghiệm ${k + 1}: (${s.join(', ')})` })) },
            ANS(`Có <b>${sols.length}</b> nghiệm: ${sols.map((s) => `(${s.join(', ')})`).join(' và ')}.`),
          ]),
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
        PART('a) Best case (Trường hợp tốt nhất)', [
          L([
            'Vòng lặp ngoài chạy <b>n</b> lần (i = 1…n).',
            'Lệnh if không đổi giá trị max nên chỉ tốn <b>1</b> bước; vòng lặp trong luôn chạy <b>i</b> lần.',
          ]),
          F('Tổng số bước: Σ<sub>i=1..n</sub> (1 + i) = n + n(n+1)/2 → bậc cao nhất là n²'),
          ANS('Kết quả: <b>O(n²)</b>'),
        ], '1'),
        PART('b) Ký hiệu Θ (Theta)', [
          P('Trường hợp xấu nhất (lệnh if luôn đúng, tốn thêm 1 phép gán mỗi lần): tổng số bước là Σ<sub>i=1..n</sub> (2 + i), bậc cao nhất vẫn là n².'),
          P('Vì cả trường hợp tốt nhất và xấu nhất đều cùng bậc n², ta có:'),
          ANS('Kết quả: <b>Θ(n²)</b>'),
        ], '1'),
      ],
    },
    {
      no: 2,
      points: 2,
      topic: 'Đệ quy & độ phức tạp',
      prompt: [EN('Design a recursive algorithm to compute the sum of all odd numbers of an array. Estimate the running time of this algorithm.', 'Thiết kế thuật toán đệ quy tính tổng các số lẻ của mảng. Ước lượng thời gian chạy.')],
      solution: () => [
        PART('1. Thuật toán đệ quy SumOdd(A, n)', [
          L([
            '<b>Cơ sở</b>: nếu n = 0 (mảng rỗng) → trả về 0.',
            '<b>Đệ quy</b> (n &gt; 0):<ul><li>Nếu A[n] lẻ (A[n] mod 2 ≠ 0) → trả về A[n] + SumOdd(A, n − 1).</li><li>Nếu A[n] chẵn → trả về SumOdd(A, n − 1).</li></ul>',
          ]),
        ]),
        PART('2. Thời gian chạy', [
          F('Hệ thức truy hồi: T(n) = T(n − 1) + O(1), với T(0) = O(1)'),
          P('Khai triển n lần → T(n) = O(n).'),
          ANS('Thời gian chạy: <b>O(n)</b>'),
        ]),
      ],
    },
    {
      no: 3,
      points: 2,
      topic: 'Tham lam — xe tải chở thùng',
      prompt: [EN('A truck has a capacity of <i>w</i> tons. There are currently <i>m</i> boxes, each weighing <i>w<sub>i</sub></i> (for <i>i</i> = 1 to <i>m</i>). Design a greedy algorithm to find the way to carry the maximum number of boxes.', 'Xe tải chở tối đa w tấn, có m thùng nặng w_i. Thiết kế thuật toán tham lam chở được nhiều thùng nhất.')],
      solution: () => [
        PART('1. Thuật toán tham lam', [
          OL([
            '<b>Sắp xếp</b>: sắp xếp m thùng hàng theo thứ tự khối lượng tăng dần: w<sub>1</sub> ≤ w<sub>2</sub> ≤ … ≤ w<sub>m</sub>.',
            '<b>Khởi tạo</b>: tổng khối lượng đã xếp S = 0, danh sách thùng được chọn K = ∅.',
            '<b>Lựa chọn tham lam</b>: duyệt lần lượt từng thùng i từ 1 đến m:<ul><li>Nếu S + w<sub>i</sub> ≤ w: chọn thùng i (K = K ∪ {i}) và cập nhật S = S + w<sub>i</sub>.</li><li>Ngược lại (S + w<sub>i</sub> &gt; w): dừng lại (vì các thùng sau đều nặng hơn hoặc bằng w<sub>i</sub> nên không thể xếp thêm).</li></ul>',
            '<b>Kết quả</b>: trả về tập K và số lượng thùng tối đa |K|.',
          ]),
        ]),
        PART('2. Độ phức tạp', [
          ANS('<b>O(m log m)</b> (do bước sắp xếp m thùng).'),
        ]),
      ],
    },
    {
      no: 4,
      points: 4,
      topic: 'Quay lui — sinh chuỗi a, b, c, d',
      prompt: [EN('We want to generate all the strings containing four letters <i>a, b, c, d</i>.<br/>a) Analyse 4 steps for a backtracking algorithm to generate all the strings of length <i>n</i> (<i>n</i> &gt; 0).<br/>b) Design that backtracking algorithm.', 'a) Phân tích 4 bước của thuật toán quay lui sinh mọi chuỗi độ dài n từ 4 chữ a, b, c, d. b) Thiết kế thuật toán đó.')],
      solution: () => [
        PART('a) Analyse 4 steps for a backtracking algorithm (Phân tích 4 bước thiết kế thuật toán quay lui)', [
          OL([
            '<b>Biểu diễn nghiệm</b> (Solution representation): nghiệm có dạng vector s = (s₁, s₂, …, sₙ), với s<sub>k</sub> ∈ {a, b, c, d} là ký tự được chọn tại vị trí thứ k (1 ≤ k ≤ n).',
            '<b>Tập ứng cử viên</b> (Candidate set): tại mỗi bước k, tập các giá trị có thể thử chọn cho s<sub>k</sub> là C = {a, b, c, d}.',
            '<b>Điều kiện hợp lệ / Cắt tỉa</b> (Promising / Pruning condition): vì đề bài cho phép các ký tự lặp lại tự do nên mọi lựa chọn s<sub>k</sub> ∈ {a, b, c, d} đều luôn hợp lệ (không có nhánh bị cắt tỉa).',
            '<b>Điều kiện dừng &amp; ghi nhận nghiệm</b> (Base case / Solution check): khi k = n (đã điền đủ n vị trí), ta thu được một chuỗi hoàn chỉnh (s₁, s₂, …, sₙ) và tiến hành in/ghi nhận nghiệm.',
          ]),
        ], '2'),
        PART('b) Design that backtracking algorithm (Thiết kế thuật toán quay lui)', [
          P('<b>Dữ liệu vào &amp; ra</b>:'),
          L([
            '<b>Input</b>: số nguyên dương n và tập ký tự C = {a, b, c, d}.',
            '<b>Output</b>: tất cả các chuỗi có độ dài n tạo từ các ký tự a, b, c, d (tổng cộng 4ⁿ chuỗi).',
          ]),
          P('<b>Các bước thực hiện</b>:'),
          OL([
            '<b>Khởi tạo</b>: bắt đầu từ vị trí đầu tiên của chuỗi (k = 1) với mảng nghiệm s rỗng độ dài n.',
            '<b>Thử chọn ký tự</b>: tại vị trí k, lần lượt duyệt qua từng ký tự c ∈ {a, b, c, d} và gán s<sub>k</sub> = c.',
            '<b>Kiểm tra độ dài</b>:<ul><li>Nếu k = n: xuất/ghi nhận chuỗi (s₁, s₂, …, sₙ) là một nghiệm hoàn chỉnh.</li><li>Nếu k &lt; n: gọi đệ quy chuyển sang bước 2 để chọn ký tự cho vị trí tiếp theo (k + 1).</li></ul>',
            '<b>Quay lui</b>: sau khi thử xong tất cả ký tự trong {a, b, c, d} tại vị trí k, quay lui về vị trí k − 1 để thử ký tự kế tiếp. Thuật toán kết thúc khi quay lui hết ở vị trí 1.',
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
      PART('a) Đếm số lần thực hiện', [
        L([
          'Vòng k luôn chạy <b>3</b> lần.',
          'Với mỗi i, vòng j chạy từ i đến n ⇒ <b>n − i + 1</b> lần.',
        ]),
        F('T(n) = Σ<sub>i=1..n</sub> 3(n − i + 1) = 3(n + (n − 1) + … + 1) = 3n(n + 1)/2'),
        ANS('Lệnh s ← s + 1 được thực hiện <b>3n(n + 1)/2</b> lần.'),
      ], '1'),
      PART('b) Chứng minh Θ(n²)', [
        L([
          'T(n) = 3n²/2 + 3n/2 ≥ (3/2)n² ⇒ c₁ = 3/2.',
          'Với n ≥ 1: 3n/2 ≤ 3n²/2 ⇒ T(n) ≤ 3n² ⇒ c₂ = 3.',
        ]),
        ANS('(3/2)n² ≤ T(n) ≤ 3n² với mọi n ≥ 1 ⇒ <b>T(n) = Θ(n²)</b>.'),
      ], '1'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a recursive algorithm to compute the sum of the digits of a positive integer <i>n</i>. Estimate its running time and remove the recursion.', 'Thiết kế thuật toán đệ quy tính tổng các chữ số của số nguyên dương n. Ước lượng thời gian chạy và khử đệ quy.')],
    solution: () => [
      PART('1. Thuật toán đệ quy SumDigits(n)', [
        L([
          '<b>Cơ sở</b>: nếu n &lt; 10 (n có 1 chữ số) → trả về n.',
          '<b>Đệ quy</b> (n ≥ 10): trả về (n mod 10) + SumDigits(n div 10).',
        ]),
      ]),
      PART('2. Thời gian chạy', [
        P('Gọi d = số chữ số của n = ⌊log₁₀n⌋ + 1; mỗi lời gọi tốn O(1) và bớt 1 chữ số.'),
        F('Hệ thức truy hồi: T(d) = T(d − 1) + O(1), với T(1) = O(1)'),
        P('Khai triển d lần → T(d) = O(d).'),
        ANS('Thời gian chạy: <b>O(log n)</b>.'),
      ]),
      PART('3. Khử đệ quy', [
        OL([
          'Khởi tạo s = 0.',
          'Trong khi n &gt; 0: s = s + (n mod 10); n = n div 10.',
          'Trả về s (vẫn O(log n)).',
        ]),
      ]),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — Kruskal',
    prompt: [EN('Apply Kruskal\'s algorithm to find the minimum spanning tree of the following graph. Present each step.', 'Áp dụng Kruskal tìm cây khung nhỏ nhất, trình bày từng bước.'), GRAPH(G_E1)],
    solution: () => [
      P('<b>Bước 1 — Xác định bài toán</b>: Có đồ thị vô hướng liên thông n đỉnh, mỗi cạnh có trọng số. Tìm n − 1 cạnh không tạo chu trình (cây khung) sao cho tổng trọng số nhỏ nhất.'),
      P('<b>Bước 2 — Tiêu chí tham lam &amp; Khởi tạo</b>: Sắp xếp các cạnh <b>tăng dần</b> theo trọng số. Khởi tạo T = ∅, mỗi đỉnh là một thành phần riêng.'),
      P('<b>Bước 3 — Lựa chọn tham lam</b>: cạnh nối hai thành phần khác nhau thì nhận, tạo chu trình thì bỏ.'),
      P('<b>Bước 4 — Kết thúc</b>: Dừng khi đã chọn đủ n − 1 cạnh.'),
      ...bKruskal(G_E1, { showCode: false }).filter((b) => b.t !== 'code' && b.t !== 'tip' && b.t !== 'warn'),
      P('Độ phức tạp: O(E log E) (do sắp xếp các cạnh).'),
    ],
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — QuickSort',
    prompt: [EN('a) Present the QuickSort algorithm using the divide and conquer method.<br/>b) Apply it to sort the array A = [5, 9, 2, 7, 4, 8, 1, 6] in ascending order. Show every step.<br/>c) Analyse the complexity in the best and worst cases.', 'a) Trình bày QuickSort theo chia để trị. b) Sắp xếp A = [5, 9, 2, 7, 4, 8, 1, 6]. c) Phân tích độ phức tạp tốt nhất, xấu nhất.')],
    solution: () => [
      PART('a) Thuật toán QuickSort (chia để trị)', [
        OL([
          '<b>Chia</b>: chọn chốt x (phần tử giữa), phân hoạch a[l..r] thành 2 đoạn: bên trái ≤ x, bên phải ≥ x.',
          '<b>Trị</b>: gọi đệ quy QuickSort cho hai đoạn con (đoạn ≤ 1 phần tử thì dừng).',
          '<b>Kết hợp</b>: không cần làm gì, mảng đã được sắp đúng vị trí.',
        ]),
      ], '1'),
      PART('b) Thực hiện', bQuickSort([5, 9, 2, 7, 4, 8, 1, 6], { showCode: false }).filter((b) => b.t !== 'code' && b.t !== 'tip' && b.t !== 'warn'), '2'),
      PART('c) Độ phức tạp', [
        L([
          '<b>Tốt nhất</b> (chốt luôn chia đôi đoạn): T(n) = 2T(n/2) + O(n) ⇒ <b>O(n log n)</b>.',
          '<b>Xấu nhất</b> (chốt luôn là min hoặc max): T(n) = T(n − 1) + O(n) ⇒ <b>O(n²)</b>.',
        ]),
      ], '1'),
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
        'Vòng while: i = n, n/2, n/4, …, 1 ⇒ chạy <b>⌊log₂n⌋ + 1</b> lần.',
        'Mỗi lần while, vòng for chạy <b>n</b> lần.',
      ]),
      F('x = n·(⌊log₂n⌋ + 1)'),
      L([
        'Chặn trên: với n ≥ 2, ⌊log₂n⌋ + 1 ≤ 2log₂n ⇒ x ≤ 2n log₂n ⇒ <b>O(n log n)</b>.',
        'Chặn dưới: ⌊log₂n⌋ + 1 ≥ log₂n ⇒ x ≥ n log₂n.',
      ]),
      ANS('x = n(⌊log₂n⌋ + 1); độ phức tạp <b>O(n log n)</b> và <b>Θ(n log n)</b>.'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a recursive algorithm to compute xⁿ with fewer than <i>n</i> multiplications. Set up and solve the recurrence for the number of multiplications. Then remove the recursion.', 'Thiết kế thuật toán đệ quy tính xⁿ dùng ít hơn n phép nhân. Lập và giải hệ thức truy hồi số phép nhân. Khử đệ quy.')],
    solution: () => [
      PART('1. Thuật toán đệ quy Power(x, n)', [
        L([
          '<b>Cơ sở</b>: nếu n = 0 → trả về 1.',
          '<b>Đệ quy</b> (n &gt; 0): y = Power(x, n div 2);<ul><li>Nếu n chẵn → trả về y·y.</li><li>Nếu n lẻ → trả về y·y·x.</li></ul>',
        ]),
      ]),
      PART('2. Số phép nhân', [
        F('Hệ thức truy hồi: M(n) ≤ M(n/2) + 2, với M(0) = 0'),
        P('Khai triển log₂n lần → M(n) ≤ 2log₂n + 2.'),
        ANS('Số phép nhân <b>O(log n)</b>, ít hơn n − 1 phép nhân của cách nhân liên tiếp.'),
      ]),
      PART('3. Khử đệ quy', [
        OL([
          'Khởi tạo kq = 1.',
          'Trong khi n &gt; 0: nếu n lẻ thì kq = kq·x; x = x·x; n = n div 2.',
          'Trả về kq (vẫn O(log n)).',
        ]),
      ]),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Quy hoạch động — LCS',
    prompt: [EN('Apply dynamic programming to find the longest common subsequence of X = "DYNAMIC" and Y = "DIAGRAM". Show the table and the trace back.', 'Dùng QHĐ tìm dãy con chung dài nhất của X = "DYNAMIC" và Y = "DIAGRAM". Trình bày bảng và truy vết.')],
    solution: () => [
      OL([
        '<b>Trạng thái</b>: c[i][j] = độ dài LCS của X[1..i] và Y[1..j].',
        '<b>Cơ sở</b>: c[i][0] = c[0][j] = 0.',
        '<b>Công thức truy hồi</b>: nếu x<sub>i</sub> = y<sub>j</sub> thì c[i][j] = c[i−1][j−1] + 1; ngược lại c[i][j] = max(c[i−1][j], c[i][j−1]).',
        '<b>Truy vết</b>: từ c[m][n], ký tự bằng nhau thì lấy và đi chéo, ngược lại đi về ô lớn hơn.',
      ]),
      ...bLCS('DYNAMIC', 'DIAGRAM', { showCode: false }).filter((b) => !['code', 'tip', 'warn', 'formula'].includes(b.t)),
      P('Độ phức tạp: O(m·n).'),
    ],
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
        PART('a) Phân tích 4 bước', [
          OL([
            '<b>Biểu diễn nghiệm</b>: s = (s₁, s₂, …, sₙ), s<sub>k</sub> ∈ {0, 1} là bit thứ k.',
            '<b>Tập ứng cử viên</b>: A<sub>k</sub> = {0, 1}, xét 0 trước, 1 sau.',
            '<b>Điều kiện tiếp tục</b>: không được có s<sub>k−1</sub> = 1 và s<sub>k</sub> = 1 (hai số 1 liền nhau).',
            '<b>Điều kiện dừng &amp; ghi nhận nghiệm</b>: k = n thì in dãy.',
          ]),
        ], '1'),
        PART('b) Thuật toán', [
          OL([
            'Bắt đầu từ vị trí k = 1.',
            'Lần lượt thử s<sub>k</sub> = 0, 1.',
            'Nếu thỏa điều kiện tiếp tục: k = n thì in nghiệm; k &lt; n thì gọi đệ quy cho vị trí k + 1. Không thỏa thì cắt nhánh, thử giá trị tiếp theo.',
            'Thử hết giá trị ở vị trí k thì quay lui về k − 1; kết thúc khi quay lui hết ở vị trí 1.',
          ]),
        ], '1'),
        PART('c) Cây trạng thái n = 3', [
          ...bStrings(['0', '1'], 3, { rule, showCode: false }).filter((b) => b.t !== 'code' && b.t !== 'tip' && b.t !== 'warn'),
          ANS(`Với n = 4 có <b>${four.length}</b> dãy: ${four.join(', ')}.`),
        ], '2'),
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
    solution: () => [
      PART('Trường hợp tốt nhất (mảng đã tăng dần)', [
        P('Với mỗi i, so sánh a[i − 1] &gt; x sai ngay ⇒ đúng 1 phép so sánh.'),
        F('T<sub>best</sub>(n) = Σ<sub>i=2..n</sub> 1 = n − 1'),
        ANS('Kết quả: <b>Θ(n)</b>'),
      ]),
      PART('Trường hợp xấu nhất (mảng giảm dần)', [
        P('x nhỏ hơn mọi phần tử đứng trước ⇒ so sánh với cả i − 1 phần tử.'),
        F('T<sub>worst</sub>(n) = Σ<sub>i=2..n</sub> (i − 1) = n(n − 1)/2'),
        ANS('Kết quả: <b>Θ(n²)</b>'),
      ]),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a recursive algorithm to reverse an array A[1..n]. Estimate the running time and give a non-recursive version.', 'Thiết kế thuật toán đệ quy đảo ngược mảng A[1..n], ước lượng thời gian chạy và viết bản không đệ quy.')],
    solution: () => [
      PART('1. Thuật toán đệ quy Reverse(A, l, r)', [
        L([
          '<b>Cơ sở</b>: nếu l ≥ r (đoạn còn 0 hoặc 1 phần tử) → dừng.',
          '<b>Đệ quy</b> (l &lt; r): đổi chỗ A[l] và A[r], rồi gọi Reverse(A, l + 1, r − 1).',
          'Gọi ban đầu: Reverse(A, 1, n).',
        ]),
      ]),
      PART('2. Thời gian chạy', [
        F('Hệ thức truy hồi: T(n) = T(n − 2) + O(1), với T(0) = T(1) = O(1)'),
        P('Khai triển n/2 lần → T(n) = O(n).'),
        ANS('Thời gian chạy: <b>O(n)</b> (đúng ⌊n/2⌋ phép đổi chỗ).'),
      ]),
      PART('3. Bản không đệ quy', [
        OL([
          'Khởi tạo l = 1, r = n.',
          'Trong khi l &lt; r: đổi chỗ A[l] và A[r]; l = l + 1; r = r − 1.',
        ]),
      ]),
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
    solution: () => [
      P('<b>Bước 1 — Xác định bài toán</b>: Có các ký tự với tần suất f cho trước. Tìm mã nhị phân (cây mã) cho từng ký tự sao cho tổng số bit Σ f·(độ dài mã) nhỏ nhất.'),
      P('<b>Bước 2 — Tiêu chí tham lam &amp; Khởi tạo</b>: Mỗi bước chọn <b>hai cây có tần suất nhỏ nhất</b>. Khởi tạo mỗi ký tự là một cây (trọng số = tần suất).'),
      P('<b>Bước 3 — Lựa chọn tham lam</b>: ghép hai cây đó thành cây mới có tần suất bằng tổng; nhánh trái gán 0, nhánh phải gán 1.'),
      P('<b>Bước 4 — Kết thúc</b>: Dừng khi chỉ còn một cây; mã mỗi ký tự là dãy bit trên đường từ gốc đến lá.'),
      ...bHuffman([['A', 22], ['B', 12], ['C', 24], ['D', 6], ['E', 27], ['F', 9]], { showCode: false }).filter((b) => b.t !== 'code' && b.t !== 'tip' && b.t !== 'warn'),
      P('Độ phức tạp: O(n log n).'),
    ],
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — nhân ma trận Strassen',
    prompt: [EN('a) Present the divide-and-conquer idea for multiplying two n×n matrices and Strassen\'s improvement.<br/>b) Apply Strassen\'s algorithm to compute A·B with A = [[3, 2], [1, 4]], B = [[5, 1], [2, 6]].<br/>c) Set up and solve the recurrences of both methods.', 'a) Trình bày ý tưởng chia để trị nhân 2 ma trận và cải tiến Strassen. b) Tính A·B bằng Strassen. c) Lập và giải hệ thức truy hồi của 2 cách.')],
    solution: () => [
      PART('a) Ý tưởng', [
        L([
          '<b>Chia</b>: chia mỗi ma trận n×n thành 4 khối n/2 × n/2.',
          '<b>Trị</b>: cách thường tính <b>8</b> tích khối (C11 = A11B11 + A12B21, …); Strassen chỉ tính <b>7</b> tích M1…M7.',
          '<b>Kết hợp</b>: ghép các khối C11, C12, C21, C22 bằng phép cộng/trừ khối.',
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
      ).filter((b) => b.t !== 'code' && b.t !== 'tip' && b.t !== 'warn'), '2'),
      PART('c) Hệ thức truy hồi', [
        L([
          'Chia để trị thường: T(n) = 8T(n/2) + O(n²) ⇒ <b>O(n³)</b>.',
          'Strassen: T(n) = 7T(n/2) + O(n²) ⇒ <b>O(n<sup>log₂7</sup>) ≈ O(n<sup>2.81</sup>)</b>.',
        ]),
      ], '1'),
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
      PART('a) Chứng minh f(n) ∈ Θ(n³)', [
        P('Cần tìm c₁, c₂ &gt; 0 và n₀ sao cho c₁n³ ≤ f(n) ≤ c₂n³ với mọi n ≥ n₀.'),
        L([
          '<b>Chặn dưới</b>: f(n) ≥ 2n³ với n ≥ 1 ⇒ c₁ = 2.',
          '<b>Chặn trên</b>: với n ≥ 1 có log₂n ≤ n ⇒ 10n·log₂n ≤ 10n³ và 5 ≤ 5n³ ⇒ f(n) ≤ 2n³ + 10n³ + 5n³ = 17n³ ⇒ c₂ = 17.',
        ]),
        ANS('2n³ ≤ f(n) ≤ 17n³ với mọi n ≥ 1 ⇒ <b>f(n) = Θ(n³)</b>.'),
      ], '1'),
      PART('b) Sắp xếp theo tốc độ tăng', [
        L([
          'log₂n tăng chậm hơn mọi lũy thừa n<sup>ε</sup> ⇒ log₂n &lt; √n.',
          'Các hàm đa thức: √n &lt; n &lt; n log₂n &lt; n² &lt; n³ (bậc tăng dần).',
          'Hàm mũ lớn hơn mọi đa thức: n³ &lt; 2ⁿ; và 2ⁿ &lt; n! vì n!/2ⁿ → ∞.',
        ]),
        ANS('log₂n &lt; √n &lt; n &lt; n log₂n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n!'),
      ], '1'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a divide-and-conquer recursive algorithm that counts how many times a value <i>x</i> appears in A[l..r]. Write the recurrence and solve it.', 'Thiết kế thuật toán đệ quy chia đôi đếm số lần x xuất hiện trong A[l..r]. Viết và giải hệ thức truy hồi.')],
    solution: () => [
      PART('1. Thuật toán đệ quy Count(A, l, r, x)', [
        L([
          '<b>Cơ sở</b>: nếu l = r (còn 1 phần tử) → trả về 1 nếu A[l] = x, ngược lại trả về 0.',
          '<b>Đệ quy</b> (l &lt; r): m = (l + r) div 2 → trả về Count(A, l, m, x) + Count(A, m + 1, r, x).',
        ]),
      ]),
      PART('2. Thời gian chạy', [
        F('Hệ thức truy hồi: T(1) = 1;  T(n) = 2T(n/2) + 1'),
        P('Khai triển với n = 2<sup>k</sup>: T(n) = 2<sup>k</sup>T(1) + (2<sup>k−1</sup> + … + 2 + 1) = n + (n − 1) = 2n − 1.'),
        ANS('T(n) = 2n − 1 = <b>Θ(n)</b>.'),
      ]),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Quy hoạch động — nhân dãy ma trận',
    prompt: [EN('Find the optimal parenthesization for the matrix chain A1 (5×10), A2 (10×3), A3 (3×12), A4 (12×5) using dynamic programming.', 'Tìm cách đặt ngoặc tối ưu cho dãy A1 (5×10), A2 (10×3), A3 (3×12), A4 (12×5) bằng QHĐ.')],
    solution: () => [
      PART('Phân tích 4 bước QHĐ', [
        OL([
          '<b>Trạng thái</b>: m[i][j] = số phép nhân ít nhất để tính A<sub>i</sub>…A<sub>j</sub>.',
          '<b>Cơ sở</b>: m[i][i] = 0.',
          '<b>Công thức truy hồi</b>: m[i][j] = min<sub>i ≤ k &lt; j</sub> (m[i][k] + m[k+1][j] + p<sub>i−1</sub>·p<sub>k</sub>·p<sub>j</sub>), tính theo độ dài đoạn tăng dần.',
          '<b>Truy vết</b>: s[i][j] = k cho giá trị min ⇒ đặt ngoặc đệ quy theo s.',
        ]),
      ]),
      ...bMatrixChain([5, 10, 3, 12, 5], { showCode: false }),
      P('Độ phức tạp: <b>O(n³)</b>.'),
    ],
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — tập con k phần tử',
    prompt: [EN('Use backtracking to list all subsets of <i>k</i> elements of the set {1, 2, …, <i>n</i>}.<br/>a) Analyse the 4 steps.<br/>b) Write the algorithm.<br/>c) Draw the state space tree for <i>n</i> = 5, <i>k</i> = 3.', 'Liệt kê các tập con k phần tử của {1..n}: a) 4 bước, b) thuật toán, c) cây với n = 5, k = 3.')],
    solution: () => {
      const blocks = bKSubsets(5, 3);
      return [
        PART('a) Phân tích 4 bước', [
          OL([
            '<b>Biểu diễn nghiệm</b>: s = (s₁, s₂, …, s<sub>k</sub>) với 1 ≤ s₁ &lt; s₂ &lt; … &lt; s<sub>k</sub> ≤ n (sắp tăng để không trùng tập).',
            '<b>Tập ứng cử viên</b>: A<sub>i</sub> = {s<sub>i−1</sub> + 1, …, n − k + i} (quy ước s₀ = 0), xét tăng dần.',
            '<b>Điều kiện tiếp tục</b>: mọi giá trị trong A<sub>i</sub> đều hợp lệ (ràng buộc đã nằm trong cận của A<sub>i</sub>).',
            '<b>Điều kiện dừng &amp; ghi nhận nghiệm</b>: i = k (đã chọn đủ k phần tử) ⇒ in tập con.',
          ]),
        ], '1'),
        PART('b) Thuật toán', [
          OL([
            'Bắt đầu từ vị trí i = 1 (s₀ = 0).',
            'Thử lần lượt các giá trị v từ s<sub>i−1</sub> + 1 đến n − k + i, gán s<sub>i</sub> = v.',
            'Nếu i = k: in tập con (s₁, …, s<sub>k</sub>); nếu i &lt; k: gọi đệ quy cho vị trí i + 1.',
            'Thử hết giá trị ở vị trí i thì quay lui về vị trí i − 1.',
          ]),
          blocks.find((b) => b.t === 'code'),
        ], '1'),
        PART('c) Cây trạng thái n = 5, k = 3', blocks.filter((b) => b.t !== 'code'), '2'),
      ];
    },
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
      const ns = [1, 2, 3, 4, 5, 6, 7, 8];
      const dem = (n) => {
        let s = 0;
        for (let i = 1; i <= n; i++) s += flog2(i) + 1;
        return s;
      };
      return [
        L([
          'Vòng for ngoài chạy <b>n</b> lần (i = 1…n).',
          'Với mỗi i, vòng while chia đôi j đến 0 ⇒ chạy <b>⌊log₂i⌋ + 1</b> lần.',
        ]),
        F('dem(n) = Σ<sub>i=1..n</sub> (⌊log₂i⌋ + 1)'),
        TB(['n', ...ns.map(String)], [['dem', ...ns.map((n) => String(dem(n)))]], { center: true }),
        L([
          'Chặn trên: mỗi số hạng ≤ log₂n + 1 ⇒ dem ≤ n(log₂n + 1) = O(n log n).',
          'Chặn dưới: n/2 số hạng cuối (i ≥ n/2) mỗi số hạng ≥ log₂n − 1 ⇒ dem ≥ (n/2)(log₂n − 1) = Ω(n log n).',
        ]),
        ANS('Kết quả: <b>Θ(n log n)</b>'),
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
        PART('1. Thuật toán đệ quy gcd(a, b)', [
          L([
            '<b>Cơ sở</b>: nếu b = 0 → trả về a.',
            '<b>Đệ quy</b> (b &gt; 0): trả về gcd(b, a mod b).',
          ]),
        ]),
        PART('2. Thực hiện gcd(252, 105)', [
          TB(['Lời gọi', 'Tính'], rows),
          ANS(`gcd(252, 105) = <b>${a}</b>`),
        ]),
        PART('3. Thời gian chạy', [
          P('Sau 2 lời gọi liên tiếp, số a giảm ít nhất một nửa ⇒ số lời gọi ≤ 2log₂a.'),
          ANS('T = <b>O(log(min(a, b)))</b>'),
        ]),
        PART('4. Khử đệ quy', [
          P('Lặp: <b>while</b> b ≠ 0 <b>do</b> r ← a mod b; a ← b; b ← r. Kết thúc vòng lặp trả về a.'),
        ]),
      ];
    },
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — Dijkstra',
    prompt: [EN('Apply Dijkstra\'s algorithm to find the shortest paths from S to all other vertices.', 'Áp dụng Dijkstra tìm đường đi ngắn nhất từ S đến các đỉnh còn lại.'), GRAPH(G_E5)],
    solution: () => {
      const tables = bDijkstra(G_E5, 'S', { showCode: false }).filter((b) => b.t === 'table');
      return [
        P('<b>Bước 1 — Xác định bài toán</b>: Có đồ thị có trọng số không âm và đỉnh nguồn S. Tìm đường đi ngắn nhất từ S đến mọi đỉnh (nhãn d[v] nhỏ nhất).'),
        P('<b>Bước 2 — Tiêu chí tham lam &amp; Khởi tạo</b>: Mỗi bước chọn đỉnh u chưa cố định có d[u] <b>nhỏ nhất</b>. Khởi tạo d[S] = 0, d[v] = ∞ với v ≠ S.'),
        P('<b>Bước 3 — Lựa chọn tham lam</b>: cố định u, cập nhật các đỉnh kề v: nếu d[u] + w(u, v) &lt; d[v] thì d[v] = d[u] + w(u, v), trước[v] = u.'),
        P('<b>Bước 4 — Kết thúc</b>: Dừng khi mọi đỉnh đã được cố định.'),
        ...tables,
        P('Độ phức tạp: <b>O(n²)</b> (cài đặt bằng mảng).'),
      ];
    },
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — mê cung',
    prompt: [EN('A maze is given as a 5×5 matrix (0: free cell, 1: wall). Present a backtracking algorithm to find a path from S (1,1) to E (5,5), moving Down, Right, Up, Left. Trace the algorithm.', 'Mê cung 5×5 (0: đường, 1: tường). Trình bày thuật toán quay lui tìm đường từ S (1,1) đến E (5,5) theo thứ tự Xuống, Phải, Lên, Trái và thực hiện thuật toán.'), { t: 'maze', ...MAZE3 }],
    solution: () => [
      PART('1. Thuật toán quay lui', [
        OL([
          '<b>Biểu diễn nghiệm</b>: đường đi là dãy ô s = (s₁, s₂, …, s<sub>m</sub>) với s₁ = S, hai ô liên tiếp kề nhau.',
          '<b>Tập ứng cử viên</b>: A<sub>k</sub> = 4 ô kề của s<sub>k−1</sub>, xét theo thứ tự Xuống, Phải, Lên, Trái.',
          '<b>Điều kiện hợp lệ</b>: ô nằm trong bảng, không phải tường và chưa đi qua.',
          '<b>Điều kiện dừng &amp; ghi nhận nghiệm</b>: s<sub>k</sub> = E (đến ô đích).',
        ]),
        P('<b>Các bước</b>: từ ô hiện tại thử lần lượt 4 hướng; gặp ô hợp lệ thì đi tới và lặp lại; nếu cả 4 hướng đều không đi được (ngõ cụt) thì <b>quay lui</b> về ô trước để thử hướng tiếp theo.'),
      ], '1'),
      PART('2. Thực hiện thuật toán', bMaze(MAZE3.grid, MAZE3.start, MAZE3.end).filter((b) => b.t !== 'code'), '3'),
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
      PART('a) Tốt nhất / xấu nhất', [
        L([
          '<b>Tốt nhất</b>: a[1] = a[2] ⇒ trả về ngay ở i = 1, j = 2 ⇒ <b>O(1)</b>.',
          '<b>Xấu nhất</b>: không có phần tử trùng ⇒ hai vòng lặp chạy đủ n × n lần ⇒ <b>O(n²)</b>.',
        ]),
      ], '1'),
      PART('b) So sánh và cải tiến', [
        P('lim n² / (n log n) = lim n / log n = ∞ ⇒ n² lớn hơn n log n ⇒ thuật toán chậm hơn O(n log n).'),
        P('<b>Thuật toán tốt hơn</b>:'),
        OL([
          'Sắp xếp mảng (MergeSort/HeapSort): O(n log n).',
          'Duyệt i = 1..n − 1: nếu a[i] = a[i + 1] thì trả về true (phần tử trùng đứng cạnh nhau): O(n).',
          'Duyệt hết không thấy thì trả về false.',
        ]),
        ANS('T(n) = O(n log n) + O(n) = <b>O(n log n)</b>, tốt hơn O(n²).'),
      ], '1'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & ước lượng thực nghiệm',
    prompt: [EN('Write the recursive Tower of Hanoi algorithm. Estimate the number of moves theoretically, then experimentally (run with <i>n</i> = 1..8) and write a program to measure the running time.', 'Viết thuật toán Tháp Hà Nội đệ quy. Ước lượng số lần chuyển bằng lý thuyết và thực nghiệm (n = 1..8), viết chương trình đo thời gian chạy.')],
    solution: () => {
      const ns = [1, 2, 3, 4, 5, 6, 7, 8];
      return [
        PART('1. Thuật toán đệ quy HaNoi(n, A, B, C)', [
          L([
            '<b>Cơ sở</b>: n = 0 → không làm gì.',
            '<b>Đệ quy</b>: HaNoi(n − 1, A, C, B) → chuyển đĩa n từ A sang C → HaNoi(n − 1, B, A, C).',
          ]),
        ]),
        PART('2. Ước lượng lý thuyết', [
          F('T(0) = 0;  T(n) = 2T(n − 1) + 1'),
          P('Khai triển: T(n) + 1 = 2(T(n − 1) + 1) = … = 2ⁿ(T(0) + 1) = 2ⁿ.'),
          ANS('T(n) = 2ⁿ − 1 = <b>O(2ⁿ)</b>'),
        ]),
        PART('3. Ước lượng thực nghiệm', [
          TB(['n', ...ns.map(String)], [['Số lần chuyển', ...ns.map((n) => String(2 ** n - 1))]], { center: true }),
          P('Mỗi lần tăng n thêm 1, số lần chuyển tăng gấp đôi ⇒ khớp 2ⁿ − 1.'),
        ]),
        PART('4. Chương trình đo thời gian', [
          OL([
            'Cài đặt hàm HaNoi(n) đệ quy, thêm biến <b>dem</b> tăng 1 mỗi lần chuyển đĩa.',
            'Với n = 1..8: đặt dem = 0, ghi thời điểm t1, gọi HaNoi(n), ghi thời điểm t2.',
            'In n, dem và thời gian t2 − t1; nhận xét: n tăng 1 thì dem và thời gian tăng khoảng gấp đôi ⇒ O(2ⁿ).',
          ]),
        ]),
      ];
    },
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — đổi tiền',
    prompt: [EN('a) Design a greedy algorithm to pay an amount S using the fewest banknotes with denominations {1, 2, 5, 10, 20, 50, 100, 200, 500} (thousand VND). Apply it for S = 289.<br/>b) Show that the greedy method is not optimal for denominations {1, 5, 6, 9} and S = 11.', 'a) Thiết kế thuật toán tham lam trả S với ít tờ nhất, áp dụng S = 289. b) Chỉ ra tham lam không tối ưu với {1, 5, 6, 9}, S = 11.')],
    solution: () => [
      PART('a) Thuật toán tham lam, áp dụng S = 289', [
        P('<b>Bước 1 — Xác định bài toán</b>: Có các mệnh giá tiền và số tiền S. Tìm số tờ của mỗi mệnh giá sao cho tổng đúng bằng S và tổng số tờ ít nhất.'),
        P('<b>Bước 2 — Tiêu chí tham lam &amp; Khởi tạo</b>: Sắp xếp các mệnh giá <b>giảm dần</b> (ưu tiên mệnh giá lớn nhất). Khởi tạo số tiền còn lại = S.'),
        P('<b>Bước 3 — Lựa chọn tham lam</b>: với mỗi mệnh giá c: lấy x = S div c tờ, S = S − x·c.'),
        P('<b>Bước 4 — Kết thúc</b>: Dừng khi S = 0 (hoặc đã xét hết mệnh giá).'),
        ...bCoin([1, 2, 5, 10, 20, 50, 100, 200, 500], 289).filter((b) => b.t === 'table' || b.t === 'answer'),
        P('Độ phức tạp: <b>O(k log k)</b> (k mệnh giá, do sắp xếp).'),
      ], '1.25'),
      PART('b) Phản ví dụ {1, 5, 6, 9}, S = 11', [
        L([
          '<b>Tham lam</b>: lấy 9 → còn 2 → lấy 1 + 1 ⇒ 9 + 1 + 1 = <b>3 tờ</b>.',
          '<b>Tối ưu</b>: 5 + 6 = <b>2 tờ</b>.',
        ]),
        ANS('3 &gt; 2 ⇒ tham lam <b>không tối ưu</b> với bộ mệnh giá này.'),
      ], '0.75'),
    ],
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — QuickSort & khử đệ quy',
    prompt: [EN('a) Apply QuickSort to sort A = [10, 80, 30, 90, 40, 50, 70].<br/>b) Write a non-recursive version of QuickSort using a stack.<br/>c) Give an input of size 5 that makes QuickSort with the <u>first element</u> as pivot run in the worst case, and explain.', 'a) Sắp xếp A = [10, 80, 30, 90, 40, 50, 70] bằng QuickSort. b) Viết QuickSort không đệ quy dùng stack. c) Cho dữ liệu 5 phần tử làm QuickSort chọn chốt đầu rơi vào xấu nhất.')],
    solution: () => [
      PART('a) Thực hiện QuickSort', [
        L([
          '<b>Chia</b>: chọn chốt x (phần tử giữa), phân hoạch đoạn thành phần ≤ x và phần ≥ x.',
          '<b>Trị</b>: gọi QuickSort cho hai phần.',
          '<b>Kết hợp</b>: không cần (mảng đã đúng vị trí sau phân hoạch).',
        ]),
        ...bQuickSort([10, 80, 30, 90, 40, 50, 70], { showCode: false, showTree: false }),
      ], '2'),
      PART('b) QuickSort không đệ quy dùng stack', [
        OL([
          'Đưa đoạn (1, n) vào stack.',
          'Lặp khi stack khác rỗng: lấy đoạn (l, r) ra; nếu l &lt; r thì phân hoạch quanh chốt, được hai đoạn (l, j) và (i, r).',
          'Đưa hai đoạn (l, j) và (i, r) vào stack (thay cho hai lời gọi đệ quy).',
          'Stack rỗng thì mảng đã sắp xong.',
        ]),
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
      ], '1'),
      PART('c) Trường hợp xấu nhất', [
        P('Dữ liệu đã sắp tăng dần, ví dụ <b>[1, 2, 3, 4, 5]</b>: chốt đầu luôn là phần tử nhỏ nhất ⇒ một bên rỗng, bên kia còn n − 1 phần tử.'),
        F('T(n) = T(n − 1) + (n − 1) = (n − 1) + (n − 2) + … + 1 = n(n − 1)/2'),
        ANS('Với n = 5: 4 + 3 + 2 + 1 = 10 phép so sánh ⇒ <b>O(n²)</b>.'),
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
        '<b>Tốt nhất</b>: x = a[1] ⇒ 1 phép so sánh.',
        '<b>Xấu nhất</b>: x = a[n] (hoặc không có) ⇒ n phép so sánh.',
        '<b>Trung bình</b>: x ở vị trí k với xác suất 1/n, tốn k phép so sánh:',
      ]),
      F('T<sub>avg</sub>(n) = (1/n)·Σ<sub>k=1..n</sub> k = (n + 1)/2'),
      L([
        'T(n) ∈ O(n): <b>đúng</b> (mọi trường hợp ≤ n phép so sánh).',
        'T(n) ∈ Ω(1): <b>đúng</b> (luôn ≥ 1 phép so sánh).',
        'T(n) ∈ Θ(n): <b>sai</b> nếu nói chung (tốt nhất chỉ 1); chỉ đúng với trường hợp xấu nhất / trung bình.',
      ]),
      ANS('T<sub>best</sub> = 1, T<sub>worst</sub> = n, T<sub>avg</sub> = (n + 1)/2 ⇒ thuật toán là <b>O(n)</b> và <b>Ω(1)</b>.'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a recursive algorithm to check whether a string s[1..n] is a palindrome. Estimate its running time and remove the recursion.', 'Thiết kế thuật toán đệ quy kiểm tra chuỗi s[1..n] đối xứng; ước lượng thời gian chạy và khử đệ quy.')],
    solution: () => [
      PART('1. Thuật toán đệ quy Pal(s, l, r)', [
        L([
          '<b>Cơ sở</b>: nếu l ≥ r (còn 0 hoặc 1 ký tự) → trả về true.',
          '<b>Đệ quy</b>:<ul><li>Nếu s[l] ≠ s[r] → trả về false.</li><li>Ngược lại → trả về Pal(s, l + 1, r − 1).</li></ul>',
          'Gọi ban đầu: Pal(s, 1, n).',
        ]),
      ]),
      PART('2. Thời gian chạy', [
        F('Hệ thức truy hồi: T(n) = T(n − 2) + O(1), với T(0) = T(1) = O(1)'),
        P('Khai triển khoảng n/2 lần → T(n) = O(n).'),
        ANS('Xấu nhất (chuỗi đối xứng): <b>O(n)</b>; tốt nhất (khác ngay ký tự đầu – cuối): O(1).'),
      ]),
      PART('3. Khử đệ quy', [
        OL([
          'Đặt l = 1, r = n.',
          'Trong khi l &lt; r: nếu s[l] ≠ s[r] thì trả về false; ngược lại l = l + 1, r = r − 1.',
          'Hết vòng lặp → trả về true (vẫn O(n), bộ nhớ O(1)).',
        ]),
      ]),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Quy hoạch động — hệ số nhị thức',
    prompt: [EN('Use dynamic programming to compute the binomial coefficient C(7, 3). Present the table and compare with the plain recursive method.', 'Dùng QHĐ tính C(7, 3), trình bày bảng và so sánh với đệ quy thường.')],
    solution: () => [
      OL([
        '<b>Trạng thái</b>: C[i][j] = số tổ hợp chập j của i (0 ≤ j ≤ min(i, 3)).',
        '<b>Cơ sở</b>: C[i][0] = C[i][i] = 1.',
        '<b>Công thức truy hồi</b>: C[i][j] = C[i−1][j−1] + C[i−1][j]; lập bảng theo i = 0..7.',
        '<b>Kết quả</b>: đọc ô C[7][3] (không cần truy vết).',
      ]),
      ...bBinom(7, 3, { showCode: false }).filter((b) => b.t !== 'tip' && b.t !== 'formula'),
      ANS('So sánh: QHĐ chỉ tính mỗi ô một lần ⇒ <b>O(n·k)</b>; đệ quy thường tính lặp các bài toán con, phải gọi 2·C(7, 3) − 1 = <b>69</b> lần ⇒ O(C(n, k)), hàm mũ khi k ≈ n/2.'),
    ],
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — nhân ma trận',
    prompt: [EN('a) Present the divide-and-conquer algorithm that multiplies two n×n matrices by splitting them into four n/2 × n/2 blocks.<br/>b) Apply it to the 4×4 matrices below.<br/>c) Write and solve the recurrence; compare with Strassen.', 'a) Trình bày thuật toán chia khối. b) Áp dụng cho 2 ma trận 4×4. c) Viết và giải hệ thức, so sánh với Strassen.'), { t: 'mats', items: [{ label: 'A', m: [[2, 0, 1, 3], [1, 2, 0, 1], [0, 1, 2, 0], [3, 0, 1, 1]] }, { label: 'B', m: [[1, 2, 0, 1], [0, 1, 3, 0], [2, 0, 1, 1], [1, 1, 0, 2]] }] }],
    solution: () => [
      PART('a) Thuật toán', [
        L([
          '<b>Cơ sở</b>: n = 1 → C = A[1][1] · B[1][1].',
          '<b>Chia</b>: tách A, B thành 4 khối n/2 × n/2: A11, A12, A21, A22 và B11, B12, B21, B22.',
          '<b>Trị</b>: tính đệ quy 8 tích khối.',
          '<b>Kết hợp</b>: C11 = A11·B11 + A12·B21; C12 = A11·B12 + A12·B22; C21 = A21·B11 + A22·B21; C22 = A21·B12 + A22·B22; ghép 4 khối thành C.',
        ]),
      ], '1'),
      PART('b) Áp dụng', bBlockMul([[2, 0, 1, 3], [1, 2, 0, 1], [0, 1, 2, 0], [3, 0, 1, 1]], [[1, 2, 0, 1], [0, 1, 3, 0], [2, 0, 1, 1], [1, 1, 0, 2]]).slice(1), '2'),
      PART('c) Hệ thức truy hồi', [
        F('T(1) = O(1);  T(n) = 8T(n/2) + O(n²)  (8 phép nhân khối + cộng các khối n/2 × n/2)'),
        P('Khai triển: T(n) = 8<sup>k</sup>T(n/2<sup>k</sup>) + … với 2<sup>k</sup> = n ⇒ 8<sup>log₂n</sup> = n³ ⇒ T(n) = O(n³) — không nhanh hơn nhân thường.'),
        ANS('Chia khối: <b>O(n³)</b>; Strassen chỉ dùng 7 phép nhân khối: T(n) = 7T(n/2) + O(n²) ⇒ <b>O(n<sup>log₂7</sup>) ≈ O(n<sup>2.81</sup>)</b> — nhanh hơn.'),
      ], '1'),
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
      L([
        'Vòng lặp ngoài chạy <b>n</b> lần (i = 1…n).',
        'Ở mỗi i, vòng lặp trong chạy <b>i²</b> lần, mỗi lần tăng x thêm 1.',
      ]),
      F('x = Σ<sub>i=1..n</sub> i² = n(n + 1)(2n + 1)/6 = n³/3 + n²/2 + n/6'),
      P('Bậc cao nhất là n³ (n³/3 ≤ x ≤ n³ với mọi n ≥ 1) ⇒ <b>Θ(n³)</b>.'),
      P('So sánh với O(n² log n): lim n³ / (n² log n) = lim n / log n = ∞.'),
      ANS('x = n(n + 1)(2n + 1)/6 = <b>Θ(n³)</b>; thuật toán <b>chậm hơn</b>, không thuộc O(n² log n).'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Write a recursive function computing C(n, k) using C(n, k) = C(n−1, k−1) + C(n−1, k). Count the number of calls for C(n, ⌊n/2⌋) with n = 1..8, estimate the complexity and give a non-recursive version.', 'Viết hàm đệ quy tính C(n, k), đếm số lời gọi C(n, ⌊n/2⌋) với n = 1..8, ước lượng độ phức tạp và viết bản không đệ quy.')],
    solution: () => {
      const calls = (a, b) => (b === 0 || b === a ? 1 : 1 + calls(a - 1, b - 1) + calls(a - 1, b));
      const NN = [1, 2, 3, 4, 5, 6, 7, 8];
      return [
        PART('1. Thuật toán đệ quy C(n, k)', [
          L([
            '<b>Cơ sở</b>: nếu k = 0 hoặc k = n → trả về 1.',
            '<b>Đệ quy</b>: trả về C(n − 1, k − 1) + C(n − 1, k).',
          ]),
        ]),
        PART('2. Số lời gọi và độ phức tạp', [
          TB(['n', ...NN.map(String)], [['Số lời gọi C(n, ⌊n/2⌋)', ...NN.map((n) => String(calls(n, Math.floor(n / 2))))]], { center: true }),
          P('Mỗi lá trả về 1 nên có C(n, k) lá ⇒ số lời gọi = 2·C(n, k) − 1.'),
          ANS('Độ phức tạp <b>O(C(n, k))</b>; với k = n/2 là hàm mũ (≈ 2ⁿ/√n) vì các bài toán con bị tính lặp lại.'),
        ]),
        PART('3. Bản không đệ quy (lập bảng)', [
          OL([
            'Với i = 0..n, j = 0..min(i, k): nếu j = 0 hoặc j = i thì T[i][j] = 1.',
            'Ngược lại T[i][j] = T[i−1][j−1] + T[i−1][j].',
            'Trả về T[n][k] ⇒ <b>O(n·k)</b>.',
          ]),
        ]),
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
        P('<b>Bước 1 — Xác định bài toán</b>: Có 5 mặt hàng G1…G5, mỗi mặt hàng có giá trị v và khối lượng w (được lấy một phần). Tìm lượng lấy mỗi mặt hàng sao cho tổng khối lượng ≤ W = 60 kg và tổng giá trị lớn nhất.'),
        P('<b>Bước 2 — Tiêu chí tham lam &amp; Khởi tạo</b>: Tính tỉ số v/w và sắp xếp các mặt hàng <b>giảm dần</b> theo tỉ số này. Khởi tạo sức chứa còn = W, tổng giá trị = 0.'),
        P('<b>Bước 3 — Lựa chọn tham lam</b>: còn đủ chỗ thì lấy hết món hàng; không đủ thì lấy một phần vừa đầy xe.'),
        P('<b>Bước 4 — Kết thúc</b>: Dừng khi xe đầy hoặc hết hàng.'),
        ...bGreedyKnap(items, 60, { fractional: true, unitW: ' kg', unitV: '' }).blocks,
        P('Độ phức tạp: <b>O(n log n)</b> (do bước sắp xếp).'),
      ];
    },
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — 8 hậu / 5 hậu',
    prompt: [EN('a) Present the backtracking algorithm for the 8-queens problem using three boolean arrays.<br/>b) Trace the algorithm for <i>n</i> = 5 until the first solution is found, drawing the state tree (including rejected positions).', 'a) Trình bày thuật toán quay lui 8 hậu dùng 3 mảng logic. b) Thực hiện với n = 5 đến nghiệm đầu tiên, vẽ cây trạng thái (cả vị trí bị loại).')],
    solution: () => {
      const q = bQueens(5, { withDead: true, firstOnly: true, showCode: false });
      return [
        PART('a) Thuật toán quay lui 8 hậu dùng 3 mảng logic', [
          P('<b>Biểu diễn nghiệm</b>: x = (x₁, …, x₈), x<sub>i</sub> là cột đặt hậu ở hàng i; tập ứng cử viên A<sub>i</sub> = {1..8}.'),
          P('<b>Ba mảng logic</b> (true = còn trống):'),
          L([
            'cot[j], j = 1..8: cột j.',
            'cheo1[i + j], chỉ số 2..16: đường chéo có i + j không đổi.',
            'cheo2[i − j + 8], chỉ số 1..15: đường chéo có i − j không đổi.',
          ]),
          P('<b>Điều kiện hợp lệ</b>: đặt hậu tại (i, j) khi cot[j], cheo1[i + j], cheo2[i − j + 8] đều true (kiểm tra O(1)).'),
          P('<b>Các bước</b>:'),
          OL([
            'Bắt đầu từ hàng i = 1, cả 3 mảng đều true.',
            'Thử lần lượt các cột j = 1..8 tại hàng i.',
            'Nếu hợp lệ: đặt x<sub>i</sub> = j, đánh dấu 3 mảng = false; i = 8 thì ghi nhận nghiệm, ngược lại sang hàng i + 1. Nếu không hợp lệ: thử cột tiếp theo.',
            'Quay lui: trả 3 mảng về true rồi thử cột kế tiếp; hết cột ở hàng i thì quay về hàng i − 1.',
          ]),
        ], '2'),
        PART('b) Thực hiện với n = 5', [...q.blocks.slice(1), { t: 'board', n: 5, cols: q.r.sols[0], title: `Nghiệm đầu tiên x = (${q.r.sols[0].join(', ')})` }], '2'),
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
// (đã bỏ phần lý thuyết tự chèn — lời giải trình bày ngắn gọn)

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
      P('<b>Số phép so sánh</b>: vòng ngoài chạy n − 1 lần; ở mỗi i, vòng trong chạy n − i lần và luôn so sánh 1 lần (không phụ thuộc dữ liệu):'),
      F('C(n) = Σ<sub>i=1..n−1</sub> (n − i) = n(n − 1)/2 — như nhau trong cả 3 trường hợp'),
      P('<b>Số phép đổi chỗ</b>:'),
      L([
        '<b>Tốt nhất</b> (mảng đã tăng dần): điều kiện luôn sai ⇒ <b>0</b>.',
        '<b>Xấu nhất</b> (mảng giảm dần): mọi phép so sánh đều đổi chỗ ⇒ <b>n(n − 1)/2</b>.',
        '<b>Trung bình</b>: mỗi cặp phần tử bị ngược thứ tự với xác suất 1/2, mỗi lần đổi chỗ sửa đúng 1 cặp ⇒ <b>n(n − 1)/4</b>.',
      ]),
      ANS('Tốt nhất: n(n−1)/2 so sánh + 0 đổi chỗ; xấu nhất: n(n−1)/2 + n(n−1)/2; trung bình: n(n−1)/2 + n(n−1)/4 ⇒ cả 3 trường hợp đều <b>Θ(n²)</b>.'),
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
        PART('1. Thuật toán đệ quy fib(n)', [
          L([
            '<b>Cơ sở</b>: nếu n = 0 hoặc n = 1 → trả về 1.',
            '<b>Đệ quy</b>: trả về fib(n − 1) + fib(n − 2).',
          ]),
        ]),
        PART('2. Số lời gọi và độ phức tạp', [
          F('G(0) = G(1) = 1;  G(n) = 1 + G(n − 1) + G(n − 2)  ⇒  G(n) = 2F(n) − 1'),
          TB(['n', ...N0.map(String)], [['F(n)', ...N0.map((n) => String(fib(n)))], ['Số lời gọi G(n)', ...N0.map((n) => String(calls(n)))]], { center: true }),
          ANS('G(n) = 2F(n) − 1 = <b>Θ(φⁿ)</b>, φ ≈ 1.618 — hàm mũ (O(2ⁿ)) vì các F(i) bị tính lặp lại nhiều lần.'),
        ]),
        PART('3. Thuật toán không đệ quy', [
          OL([
            'Đặt a = 1, b = 1 (a = F(i − 1), b = F(i)).',
            'Với i = 2..n: c = a + b; a = b; b = c.',
            'Trả về b ⇒ <b>O(n)</b> phép cộng, bộ nhớ O(1).',
          ]),
        ]),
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
      const row = (name, r, best) => [name, r.chosen.map((j) => j.name).join(', '), best ? `<b>${r.chosen.length}</b>` : String(r.chosen.length)];
      return [
        P('<b>Bước 1 — Xác định bài toán</b>: Có 7 yêu cầu thuê K1…K7, mỗi yêu cầu có giờ bắt đầu s và kết thúc f. Tìm tập yêu cầu không trùng giờ (yêu cầu sau bắt đầu khi yêu cầu trước đã kết thúc) có số khách nhiều nhất.'),
        P('<b>Bước 2 — Tiêu chí tham lam &amp; Khởi tạo</b>: Chọn yêu cầu có giờ <b>kết thúc sớm nhất</b> ⇒ sắp xếp tăng dần theo f. Khởi tạo tập chọn A = ∅. Hai tiêu chí còn lại không tối ưu:'),
        TB(['Tiêu chí', 'Khách được chọn', 'Số khách'], [row('Thời gian thuê ngắn nhất', c1), row('Bắt đầu sớm nhất', c2), row('Kết thúc sớm nhất', c3, true)]),
        P('<b>Bước 3 — Lựa chọn tham lam</b>: duyệt theo thứ tự đã sắp, nhận yêu cầu nếu giờ bắt đầu ≥ giờ kết thúc của yêu cầu vừa chọn, ngược lại bỏ qua.'),
        P('<b>Bước 4 — Kết thúc</b>: Dừng khi đã xét hết các yêu cầu.'),
        ...bActivity(RENT),
        P(`Độ phức tạp: <b>O(n log n)</b> (do bước sắp xếp). Hai tiêu chí kia chỉ phục vụ ${c1.chosen.length} và ${c2.chosen.length} khách &lt; ${c3.chosen.length} ⇒ không tối ưu.`),
      ];
    },
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — tìm max và min',
    prompt: [EN('a) Present the divide-and-conquer algorithm to find the maximum and minimum values of a list A[1..n].<br/>b) Apply it to A = [8, 3, 12, 5, 9, 1, 7, 10] and draw the recursion tree.<br/>c) Count the number of comparisons C(n) (n is a power of 2) and compare with the brute force algorithm.', 'a) Trình bày thuật toán chia để trị tìm max, min của A[1..n]. b) Áp dụng cho A = [8, 3, 12, 5, 9, 1, 7, 10], vẽ cây đệ quy. c) Đếm số phép so sánh C(n) (n là lũy thừa của 2), so sánh với thuật toán duyệt thường.')],
    solution: () => [
      PART('a) Thuật toán', [
        L([
          '<b>Cơ sở</b>: đoạn còn 1 – 2 phần tử → so sánh trực tiếp (tối đa 1 phép so sánh).',
          '<b>Chia</b>: chia mảng thành 2 nửa.',
          '<b>Trị</b>: tìm (max1, min1) của nửa trái và (max2, min2) của nửa phải bằng đệ quy.',
          '<b>Kết hợp</b>: max = max(max1, max2), min = min(min1, min2) — 2 phép so sánh.',
        ]),
      ], '1'),
      PART('b) Thực hiện', bMaxMin([8, 3, 12, 5, 9, 1, 7, 10]).filter((b) => b.t !== 'code'), '1.5'),
      PART('c) Số phép so sánh', [
        F('C(2) = 1;  C(n) = 2C(n/2) + 2'),
        F('C(n) = 2<sup>i</sup>C(n/2<sup>i</sup>) + (2 + 4 + … + 2<sup>i</sup>); với 2<sup>i</sup> = n/2: C(n) = n/2 + (n − 2) = <b>3n/2 − 2</b>'),
        P('Duyệt thường: so sánh mỗi phần tử với cả max và min ⇒ 2(n − 1) phép so sánh.'),
        ANS('C(n) = 3n/2 − 2 = <b>O(n)</b>, ít hơn 2(n − 1) của duyệt thường (chỉ khoảng 75%). Với n = 8: 10 so với 14.'),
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
    solution: () => [
      PART('a) Thế liên tiếp', [
        F('T(n) = 2T(n/2) + n = 2²T(n/4) + 2n = … = 2<sup>k</sup>T(n/2<sup>k</sup>) + k·n'),
        P('Với n = 2<sup>k</sup> (k = log₂n): T(n) = n·T(1) + n·log₂n = n log₂n.'),
        ANS('Kết quả: T(n) = n log₂n = <b>Θ(n log n)</b>'),
      ], '1'),
      PART('b) Phương trình đặc trưng', [
        L([
          'Phương trình đặc trưng: r² − 5r + 6 = 0 ⇒ r₁ = 2, r₂ = 3.',
          'Nghiệm tổng quát: T(n) = a·2ⁿ + b·3ⁿ.',
          'T(0) = a + b = 1; T(1) = 2a + 3b = 4 ⇒ a = −1, b = 2.',
        ]),
        ANS('Kết quả: T(n) = 2·3ⁿ − 2ⁿ = <b>Θ(3ⁿ)</b>'),
      ], '1'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy tương hỗ (mutual recursion)',
    prompt: [EN('Using mutual recursion, write two functions even(n) and odd(n) that check whether a natural number n is even or odd. Trace even(3), evaluate the number of calls and remove the recursion.', 'Dùng đệ quy tương hỗ viết hai hàm even(n), odd(n) kiểm tra n chẵn/lẻ. Thực hiện even(3), đánh giá số lời gọi và khử đệ quy.')],
    solution: () => [
      PART('1. Thuật toán', [
        L([
          '<b>even(n)</b>: Cơ sở: n = 0 → true. Đệ quy: n &gt; 0 → trả về odd(n − 1).',
          '<b>odd(n)</b>: Cơ sở: n = 0 → false. Đệ quy: n &gt; 0 → trả về even(n − 1).',
        ]),
        P('even(3) → odd(2) → even(1) → odd(0) = <b>false</b> ⇒ 3 là số lẻ.'),
      ]),
      PART('2. Số lời gọi', [
        F('C(0) = 1;  C(n) = C(n − 1) + 1  ⇒  C(n) = n + 1'),
        ANS('Số lời gọi n + 1 ⇒ <b>Θ(n)</b>'),
      ]),
      PART('3. Khử đệ quy', [
        L(['kq = true; lặp n lần: kq = not kq; trả về kq ⇒ Θ(n), bộ nhớ O(1).', 'Gọn nhất: even(n) = (n mod 2 = 0) ⇒ O(1).']),
      ]),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — Prim',
    prompt: [EN('Apply Prim\'s algorithm starting from vertex A to find the minimum spanning tree of the graph. Present each step and compare the result with Kruskal\'s algorithm.', 'Áp dụng Prim từ đỉnh A tìm cây khung nhỏ nhất, trình bày từng bước và so sánh với Kruskal.'), GRAPH(G_PRIM)],
    solution: () => {
      const pr = bPrim(G_PRIM, 'A', { showCode: false });
      const kr = kruskal(G_PRIM.nodes.map((x) => x.id), G_PRIM.edges);
      const [, table, treeG, ans] = pr.blocks;
      return [
        P('<b>Bước 1 — Xác định bài toán</b>: Có đồ thị vô hướng liên thông có trọng số. Tìm cây khung (n − 1 cạnh nối mọi đỉnh) có tổng trọng số nhỏ nhất.'),
        P('<b>Bước 2 — Tiêu chí tham lam &amp; Khởi tạo</b>: Mỗi bước chọn cạnh có trọng số <b>nhỏ nhất</b> nối tập U (đỉnh đã vào cây) với V − U. Khởi tạo U = {A}, T = ∅.'),
        P('<b>Bước 3 — Lựa chọn tham lam</b>:'),
        table,
        P('<b>Bước 4 — Kết thúc</b>: Dừng khi U = V (đã chọn đủ n − 1 cạnh).'),
        treeG,
        ans,
        ANS(`So sánh: Kruskal chọn ${kr.tree.map((e) => `${e.u}${e.v}(${e.w})`).join(', ')}, tổng ${kr.total} = tổng của Prim (${pr.r.total}). Độ phức tạp Prim O(n²).`),
      ];
    },
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — hoán vị',
    prompt: [EN('Find all permutations of {1, 2, …, n} using backtracking.<br/>a) Analyse the design steps.<br/>b) Write the algorithm.<br/>c) Draw the state space tree for n = 3.', 'Liệt kê các hoán vị của {1..n} bằng quay lui: a) phân tích các bước thiết kế, b) viết thuật toán, c) vẽ cây trạng thái với n = 3.')],
    solution: () => [
      PART('a) Phân tích 4 bước', [
        OL([
          '<b>Biểu diễn nghiệm</b>: s = (s₁, s₂, …, sₙ), s<sub>k</sub> là phần tử ở vị trí k.',
          '<b>Tập ứng cử viên</b>: A<sub>k</sub> = {1, 2, …, n}, xét tăng dần.',
          '<b>Điều kiện tiếp tục</b>: s<sub>k</sub> ≠ s<sub>i</sub> với mọi i &lt; k (chưa dùng).',
          '<b>Điều kiện dừng</b>: k = n ⇒ ghi nhận một hoán vị.',
        ]),
      ], '1'),
      PART('b) Thuật toán', [
        OL([
          'Bắt đầu từ vị trí k = 1.',
          'Thử lần lượt các giá trị v = 1..n cho s<sub>k</sub>.',
          'Nếu v chưa dùng: gán s<sub>k</sub> = v; k = n thì in hoán vị, k &lt; n thì sang vị trí k + 1. Nếu v đã dùng: bỏ qua.',
          'Hết giá trị ở vị trí k thì quay lui về k − 1 để thử giá trị tiếp theo (dừng khi hết ở vị trí 1).',
        ]),
      ], '1'),
      PART('c) Cây trạng thái n = 3', [...bPerm(3, { showCode: false }), P('Độ phức tạp: O(n·n!).')], '2'),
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
      L([
        'Ba vòng lặp i, j, k mỗi vòng chạy đúng <b>n</b> lần; mỗi lần lặp k có <b>1</b> phép nhân.',
        'Không có lệnh if ⇒ số phép nhân <b>không phụ thuộc dữ liệu</b>.',
      ]),
      F('Số phép nhân = Σ<sub>i=1..n</sub> Σ<sub>j=1..n</sub> Σ<sub>k=1..n</sub> 1 = n³'),
      ANS('C<sub>min</sub>(n) = C<sub>avg</sub>(n) = C<sub>max</sub>(n) = n³'),
      P('Chứng minh Θ(n³): f(n) = n³ ⇒ c₁·n³ ≤ f(n) ≤ c₂·n³ với c₁ = c₂ = 1, n₀ = 1.'),
      ANS('Kết quả: <b>Θ(n³)</b> trong cả 3 trường hợp.'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy & độ phức tạp',
    prompt: [EN('Design a recursive algorithm to find the maximum element of an array A[1..n]. Set up and solve the recurrence for the number of comparisons, then remove the recursion.', 'Thiết kế thuật toán đệ quy tìm phần tử lớn nhất của A[1..n], lập và giải hệ thức số phép so sánh, khử đệ quy.')],
    solution: () => [
      PART('1. Thuật toán đệ quy Max(A, n)', [
        L([
          '<b>Cơ sở</b>: n = 1 → trả về A[1].',
          '<b>Đệ quy</b> (n &gt; 1): m = Max(A, n − 1); nếu A[n] &gt; m → trả về A[n], ngược lại trả về m.',
        ]),
      ]),
      PART('2. Số phép so sánh', [
        F('C(1) = 0;  C(n) = C(n − 1) + 1  ⇒  C(n) = n − 1'),
        ANS('C(n) = n − 1 = <b>Θ(n)</b>'),
      ]),
      PART('3. Khử đệ quy', [
        P('m = A[1]; với i = 2..n: nếu A[i] &gt; m thì m = A[i]; trả về m ⇒ cũng n − 1 phép so sánh, bộ nhớ O(1).'),
      ]),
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
      const g = bGreedyKnap(items, 8).blocks;
      return [
        PART('1. So sánh 3 tiêu chí', [
          bGreedyCriteria(items, 8),
          P('⇒ Tiêu chí <b>v/w giảm dần</b> cho giá trị lớn nhất (64).'),
        ]),
        PART('2. Thuật toán tham lam (tiêu chí v/w)', [
          P('<b>Bước 1 — Xác định bài toán</b>: Có 5 đồ vật (được chia nhỏ), mỗi đồ vật có giá trị v<sub>i</sub> và trọng lượng w<sub>i</sub>. Tìm lượng lấy mỗi đồ vật sao cho tổng trọng lượng ≤ W = 8 và tổng giá trị lớn nhất.'),
          P('<b>Bước 2 — Tiêu chí tham lam &amp; Khởi tạo</b>: Tính v<sub>i</sub>/w<sub>i</sub> và sắp xếp đồ vật <b>giảm dần</b> theo tỉ số này. Khởi tạo sức chứa còn = W, tổng giá trị = 0.'),
          P('<b>Bước 3 — Lựa chọn tham lam</b>: còn đủ chỗ thì lấy cả đồ vật; không đủ chỗ thì lấy một phần vừa đầy ba lô.'),
          g[2],
          P('<b>Bước 4 — Kết thúc</b>: Dừng khi ba lô đầy hoặc hết đồ vật.'),
          ANS('Giá trị lớn nhất = <b>64</b> (O4 + 4/6·O5). Độ phức tạp O(n log n).'),
        ]),
      ];
    },
  },
  {
    no: 4,
    points: 4,
    topic: 'Quay lui — tìm đường đi (Find path)',
    prompt: [EN('Given 6 cities and the transportation network below, find all paths from city 1 to city 4 such that no city is visited more than once.<br/>a) Analyse the design steps.<br/>b) Write the backtracking algorithm.<br/>c) Draw the state space tree and list all paths.', 'Cho 6 thành phố và mạng giao thông như hình. Tìm mọi đường đi từ 1 đến 4, không thành phố nào đi qua 2 lần. a) Phân tích các bước, b) viết thuật toán quay lui, c) vẽ cây trạng thái, liệt kê mọi đường đi.'), GRAPH(G_PATH)],
    solution: () => [
      PART('a) Phân tích 4 bước', [
        OL([
          '<b>Biểu diễn nghiệm</b>: s = (s₁, s₂, …, s<sub>k</sub>), s<sub>i</sub> là thành phố thứ i trên đường đi, s₁ = 1.',
          '<b>Tập ứng cử viên</b>: A<sub>k</sub> = {1, …, 6}, xét tăng dần.',
          '<b>Điều kiện tiếp tục</b>: có đường trực tiếp C[s<sub>k−1</sub>, s<sub>k</sub>] = 1 và s<sub>k</sub> chưa đi qua (s<sub>k</sub> ≠ s<sub>i</sub>, i &lt; k).',
          '<b>Điều kiện dừng</b>: s<sub>k</sub> = 4 (đến đích) ⇒ ghi nhận đường đi.',
        ]),
      ], '1'),
      PART('b) Thuật toán', [
        OL([
          'Bắt đầu s₁ = 1, k = 2.',
          'Thử lần lượt các thành phố j = 1..6 cho s<sub>k</sub>.',
          'Nếu hợp lệ: j = 4 thì in đường đi; ngược lại sang bước k + 1. Không hợp lệ: thử j tiếp theo.',
          'Hết thành phố ở bước k thì quay lui về k − 1 (dừng khi hết ở bước 2).',
        ]),
      ], '1'),
      PART('c) Cây trạng thái và các đường đi', bFindPath(G_PATH, 6, G_PATH_EDGES, 1, 4).filter((b) => b.t !== 'code'), '2'),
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
      P('Cần tìm c₁, c₂ &gt; 0 và n₀ sao cho c₁·g(n) ≤ f(n) ≤ c₂·g(n) với mọi n ≥ n₀.'),
      PART('a)', [
        L([
          'Chặn trên: f(n) ≤ n³ + 100 ≤ 101n³ (n ≥ 1) ⇒ c₂ = 101.',
          'Chặn dưới: n ≥ 4 thì log₂n ≤ n/2 ⇒ n²log₂n ≤ n³/2 ⇒ f(n) ≥ n³/2 ⇒ c₁ = 1/2.',
        ]),
        ANS('(1/2)n³ ≤ f(n) ≤ 101n³ với n ≥ 4 ⇒ <b>f(n) = Θ(n³)</b>'),
      ], '1'),
      PART('b)', [
        L([
          'Chặn dưới: 2n + a ≥ n ⇒ f(n) ≥ log₂n ⇒ c₁ = 1.',
          'Chặn trên: n ≥ a thì 2n + a ≤ 3n ⇒ f(n) ≤ log₂3 + log₂n ≤ 2log₂n (n ≥ 3) ⇒ c₂ = 2.',
        ]),
        ANS('log₂n ≤ f(n) ≤ 2log₂n với n ≥ max(a, 3) ⇒ <b>f(n) = Θ(log n)</b>'),
      ], '1'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy — MergeSort',
    prompt: [EN('Design the recursive Merge sort algorithm. Write the recurrence for the number of comparisons in the worst case and solve it (n = 2<sup>k</sup>).', 'Thiết kế thuật toán MergeSort đệ quy, viết và giải hệ thức số phép so sánh trong trường hợp xấu nhất (n = 2^k).')],
    solution: () => [
      PART('1. Thuật toán đệ quy MergeSort(A, l, r)', [
        L([
          '<b>Cơ sở</b>: l ≥ r (đoạn có ≤ 1 phần tử) → đã sắp, dừng.',
          '<b>Đệ quy</b>: m = (l + r) div 2; MergeSort(A, l, m); MergeSort(A, m + 1, r); trộn hai nửa đã sắp (Merge) để được A[l..r] đã sắp.',
        ]),
      ]),
      PART('2. Số phép so sánh (xấu nhất)', [
        P('Trộn hai nửa có tổng n phần tử tốn nhiều nhất n − 1 phép so sánh:'),
        F('C(1) = 0;  C(n) = 2C(n/2) + n − 1'),
        F('Khai triển k = log₂n lần: C(n) = n·C(1) + k·n − (2<sup>k</sup> − 1) = n log₂n − n + 1'),
        ANS('C(n) = n log₂n − n + 1 = <b>Θ(n log n)</b>'),
      ]),
    ],
  },
  {
    no: 3,
    points: 2,
    topic: 'Quy hoạch động — ba lô 0/1',
    prompt: [
      EN('A backpack holds at most W = 5. There are 4 objects with (weight, value): (2, 3), (3, 4), (4, 5), (5, 6). Each object is either taken or not. Apply dynamic programming to find the maximum total value. Show the table v[k, w] and the chosen objects.', 'Ba lô chứa tối đa W = 5; 4 đồ vật (trọng lượng, giá trị): (2,3), (3,4), (4,5), (5,6), mỗi đồ vật lấy hoặc không. Dùng QHĐ tìm tổng giá trị lớn nhất, trình bày bảng v[k, w] và các đồ vật được chọn.'),
    ],
    solution: () => [
      OL([
        '<b>Trạng thái</b>: v[k, w] = tổng giá trị lớn nhất khi chỉ dùng đồ vật 1..k, sức chứa w.',
        '<b>Cơ sở</b>: v[0, w] = 0.',
        '<b>Công thức truy hồi</b>: v[k, w] = v[k−1, w] nếu w<sub>k</sub> &gt; w; ngược lại v[k, w] = max(v[k−1, w], v[k−1, w − w<sub>k</sub>] + b<sub>k</sub>).',
        '<b>Truy vết</b>: v[k, w] ≠ v[k−1, w] ⇒ chọn đồ vật k, w ← w − w<sub>k</sub>.',
      ]),
      ...bKnap01([{ name: '1', w: 2, v: 3 }, { name: '2', w: 3, v: 4 }, { name: '3', w: 4, v: 5 }, { name: '4', w: 5, v: 6 }], 5, { showCode: false }).filter((b) => b.t !== 'formula'),
      P('Độ phức tạp: <b>O(n·W)</b>.'),
    ],
  },
  {
    no: 4,
    points: 4,
    topic: 'Chia để trị — nhân 2 số nguyên (Karatsuba)',
    prompt: [EN('a) Present the divide-and-conquer algorithm for multiplying two n-digit integers and Karatsuba\'s improvement.<br/>b) Apply Karatsuba to compute 1234 × 5678.<br/>c) Set up and solve the recurrences of both algorithms.', 'a) Trình bày thuật toán chia để trị nhân 2 số nguyên n chữ số và cải tiến Karatsuba. b) Tính 1234 × 5678 bằng Karatsuba. c) Lập và giải hệ thức truy hồi của 2 thuật toán.')],
    solution: () => [
      PART('a) Thuật toán', [
        L([
          '<b>Chia</b>: tách a = a<sub>L</sub>·10<sup>n/2</sup> + a<sub>R</sub>, b = b<sub>L</sub>·10<sup>n/2</sup> + b<sub>R</sub>.',
          '<b>Trị</b>: tính đệ quy các tích của số n/2 chữ số.',
          '<b>Kết hợp</b>: a·b = a<sub>L</sub>b<sub>L</sub>·10ⁿ + (a<sub>L</sub>b<sub>R</sub> + a<sub>R</sub>b<sub>L</sub>)·10<sup>n/2</sup> + a<sub>R</sub>b<sub>R</sub> ⇒ cần <b>4</b> phép nhân.',
          '<b>Karatsuba</b>: p = a<sub>L</sub>b<sub>L</sub>, q = a<sub>R</sub>b<sub>R</sub>, r = (a<sub>L</sub> + a<sub>R</sub>)(b<sub>L</sub> + b<sub>R</sub>) ⇒ a·b = p·10ⁿ + (r − p − q)·10<sup>n/2</sup> + q ⇒ chỉ cần <b>3</b> phép nhân.',
        ]),
      ], '1'),
      PART('b) Tính 1234 × 5678', bKaratsuba(1234, 5678).filter((b) => b.t !== 'code'), '2'),
      PART('c) Hệ thức truy hồi', [
        F('4 phép nhân: C(n) = 4C(n/2) + dn ⇒ C(n) = O(n²)'),
        F('Karatsuba: C(n) = 3C(n/2) + dn ⇒ C(n) = O(n<sup>log₂3</sup>) ≈ O(n<sup>1.59</sup>)'),
        ANS('Karatsuba nhanh hơn: <b>O(n<sup>1.59</sup>)</b> so với O(n²).'),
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
      L([
        '<b>Tốt nhất</b>: L(1) = X ⇒ C<sub>min</sub>(n) = 1.',
        '<b>Xấu nhất</b>: X không có trong L (hoặc ở cuối) ⇒ C<sub>max</sub>(n) = n.',
        '<b>Trung bình</b>: X ở vị trí i với xác suất q/n (tốn i phép so sánh); X không có với xác suất 1 − q (tốn n phép so sánh).',
      ]),
      F('C<sub>avg</sub>(n) = (q/n)·Σ<sub>i=1..n</sub> i + (1 − q)·n = q(n + 1)/2 + (1 − q)n'),
      L(['q = 1: C<sub>avg</sub>(n) = (n + 1)/2.', 'q = 1/2: C<sub>avg</sub>(n) = (n + 1)/4 + n/2 = (3n + 1)/4.']),
      ANS('C<sub>min</sub> = 1 = O(1); C<sub>max</sub> = n và C<sub>avg</sub> đều <b>Θ(n)</b>.'),
    ],
  },
  {
    no: 2,
    points: 2,
    topic: 'Đệ quy đơn & chi phí đệ quy',
    prompt: [EN('Write the recursive function power(x, n) computing xⁿ from the definition x⁰ = 1, xⁿ = x·xⁿ⁻¹. Count the multiplications, explain the cost of a recursive call and compare with the iterative version.', 'Viết hàm đệ quy power(x, n) theo định nghĩa x⁰ = 1, xⁿ = x·xⁿ⁻¹. Đếm số phép nhân, giải thích chi phí của lời gọi đệ quy và so sánh với bản lặp.')],
    solution: () => [
      PART('1. Thuật toán đệ quy power(x, n)', [
        L(['<b>Cơ sở</b>: n = 0 → trả về 1.', '<b>Đệ quy</b> (n &gt; 0): trả về x · power(x, n − 1).']),
      ]),
      PART('2. Số phép nhân', [
        F('C(0) = 0;  C(n) = C(n − 1) + 1  ⇒  C(n) = n'),
        ANS('n phép nhân ⇒ <b>Θ(n)</b>'),
      ]),
      PART('3. Chi phí lời gọi đệ quy và so sánh với bản lặp', [
        L([
          'Mỗi lời gọi hàm phải lưu ngữ cảnh, đẩy tham số và địa chỉ trả về vào ngăn xếp, nhảy tới hàm, rồi lấy kết quả và khôi phục ngữ cảnh.',
          'Bản đệ quy: n phép nhân + n + 1 lời gọi, bộ nhớ ngăn xếp Θ(n).',
          'Bản lặp (p = 1; lặp n lần p = p·x): cũng n phép nhân nhưng không tốn lời gọi, bộ nhớ O(1) ⇒ nhanh hơn.',
        ]),
      ]),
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
        PART('a) Tham lam', [
          P('Tỉ số v/w: I1 = 6, I2 = 5, I3 = 4 ⇒ xét theo thứ tự I1, I2, I3; đồ vật nào còn vừa thì lấy cả.'),
          g.blocks[2],
          ANS(`Tham lam: I1 + I2, tổng giá trị <b>${g.r.total}</b>.`),
        ], '0.75'),
        PART('b) Quy hoạch động', [
          OL([
            '<b>Trạng thái</b>: V[i][c] = giá trị lớn nhất với i đồ vật đầu, sức chứa c.',
            '<b>Cơ sở</b>: V[0][c] = 0.',
            '<b>Công thức</b>: V[i][c] = V[i−1][c] nếu w<sub>i</sub> &gt; c; ngược lại max(V[i−1][c], V[i−1][c − w<sub>i</sub>] + v<sub>i</sub>).',
            '<b>Truy vết</b>: V[i][c] ≠ V[i−1][c] ⇒ chọn đồ vật i.',
          ]),
          ...bKnap01(items, 5, { showCode: false }).filter((b) => b.t !== 'formula'),
        ], '1.25'),
        ANS(`So sánh: tham lam được ${g.r.total} &lt; QHĐ được 22 (I2 + I3) ⇒ ba lô 0/1 phải dùng QHĐ, tham lam không tối ưu.`),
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
      PART('a) Phân tích 4 bước', [
        OL([
          '<b>Biểu diễn nghiệm</b>: s = (s₁, s₂, s₃, s₄), s<sub>i</sub> = 1 nếu chọn đồ vật i, 0 nếu không.',
          '<b>Tập ứng cử viên</b>: A<sub>k</sub> = {0, 1}, xét 0 trước rồi 1.',
          '<b>Điều kiện tiếp tục</b>: tổng trọng lượng đã chọn Σ s<sub>i</sub>w<sub>i</sub> ≤ W = 6.',
          '<b>Điều kiện dừng</b>: k = n ⇒ so sánh tổng giá trị với best-value, giữ nghiệm tốt hơn.',
        ]),
      ], '1'),
      PART('b) Thuật toán', [
        OL([
          'Bắt đầu từ đồ vật k = 1, best-value = 0.',
          'Thử lần lượt s<sub>k</sub> = 0, 1.',
          'Nếu tổng trọng lượng ≤ W: k = n thì cập nhật best-value nếu tốt hơn; k &lt; n thì sang đồ vật k + 1. Nếu vượt W: cắt nhánh.',
          'Thử hết giá trị ở đồ vật k thì quay lui về k − 1 (dừng khi hết ở đồ vật 1).',
        ]),
      ], '1'),
      PART('c) Cây trạng thái', bKnapBT([{ name: 'A', w: 2, v: 3 }, { name: 'B', w: 3, v: 5 }, { name: 'C', w: 4, v: 6 }, { name: 'D', w: 1, v: 2 }], 6).filter((b) => b.t !== 'code'), '2'),
    ],
  },
]);

// Lời giải không viết code: bỏ mọi khối code trong lời giải (đề bài giữ nguyên)
for (const ex of [ORIGINAL1, ORIGINAL2, E1, E2, E3, E4, E5, E6, E7, E8, E9, E10, E11, E12, E13])
  for (const q of ex.questions) {
    const f = q.solution;
    q.solution = () => stripCode(typeof f === 'function' ? f() : f);
  }

export const ORIGINAL_EXAMS = [ORIGINAL1, ORIGINAL2];
export const PRACTICE_EXAMS = [E1, E2, E3, E4, E5, E6, E7, E8, E9, E10, E11, E12, E13];
export const ALL_EXAMS = [...ORIGINAL_EXAMS, ...PRACTICE_EXAMS];

// giữ import để tránh cảnh báo
void log2c;
void BT_TEMPLATE;
void CPP_TIMING;
