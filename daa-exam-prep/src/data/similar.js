// Đề tương tự: giữ nguyên dạng 2 đề gốc, chỉ thay đổi dữ liệu / chi tiết nhỏ.
import { P, L, OL, CODE, TB, F, ANS, PART, TREE } from '../lib/build';

const EN = (en, vi) => P(`${en}${vi ? `<br/><span class="vi">Dịch: ${vi}</span>` : ''}`);
const exam = (id, title, sub, questions) => ({ id, title, sub, original: true, questions });

// ---------- Câu 2 (đề gốc 1): sắp xếp lớp độ phức tạp ----------
const CLASSES = {
  constant: ['Constant', 'Hằng', 'O(1)'],
  logarithmic: ['Logarithmic', 'Logarit', 'O(log n)'],
  linear: ['Linear', 'Tuyến tính', 'O(n)'],
  linearithmic: ['Linearithmic', 'Tuyến tính logarit', 'O(n log n)'],
  quadratic: ['Quadratic', 'Bậc hai', 'O(n²)'],
  cubic: ['Cubic', 'Bậc ba', 'O(n³)'],
  exponential: ['Exponential', 'Hàm mũ', 'O(kⁿ) (ví dụ O(2ⁿ))'],
  factorial: ['Factorial', 'Giai thừa', 'O(n!)'],
};
const ORDER = ['constant', 'logarithmic', 'linear', 'linearithmic', 'quadratic', 'cubic', 'exponential', 'factorial'];
const classQ = (given, algoEn, algoVi, answer) => ({
  no: 2,
  points: 2,
  topic: 'Lớp độ phức tạp',
  prompt: [EN(`Arrange the following algorithms in non-decreasing order, after that given the complexity of the ${algoEn} algorithm: <i>${given.map((k) => CLASSES[k][0].toLowerCase()).join('; ')}</i>`, `Sắp xếp theo thứ tự không giảm, sau đó cho biết độ phức tạp của thuật toán ${algoVi}.`)],
  solution: () => {
    const sorted = ORDER.filter((k) => given.includes(k));
    return [
      PART('1. Sắp xếp các lớp độ phức tạp', [
        L(sorted.map((k) => `<b>${CLASSES[k][0]}</b> (${CLASSES[k][1]}): ${CLASSES[k][2]}`)),
        P('<b>Thứ tự sắp xếp không giảm (từ nhỏ đến lớn):</b>'),
        F(sorted.join(' ≤ ')),
      ]),
      PART(`2. Độ phức tạp của ${algoVi}`, [ANS(answer)]),
    ];
  },
});

// ---------- Câu 3 (đề gốc 1): tham lam chọn mặt hàng ----------
const productQ = (items, W) => ({
  no: 3,
  points: 2,
  topic: 'Tham lam — chọn mặt hàng',
  prompt: [
    EN('Given the products table follows (unit: thousand VND):'),
    TB(
      ['No', 'Items', 'Profit', 'Investment capital', 'Sales (time/days)', 'Total capital'],
      items.map((it, i) => [String(i + 1), it.name, String(it.p), String(it.c), String(it.q), i === 0 ? `<b>${W.toLocaleString('en-US')}</b>` : '']),
      { center: true },
    ),
    EN('Apply the greedy method, design an algorithm for the problem to get the highest profit.', 'Áp dụng phương pháp tham lam, thiết kế thuật toán để thu lợi nhuận cao nhất.'),
  ],
  solution: () => {
    const sorted = items.map((it) => ({ ...it, r: it.p / it.c })).sort((a, b) => b.r - a.r);
    let w = W;
    let total = 0;
    const rows = sorted.map((it) => {
      const x = Math.min(it.q, Math.floor(w / it.c));
      const before = w;
      w -= x * it.c;
      total += x * it.p;
      return [it.name, it.r.toFixed(3), String(before), x ? `<b>${x}</b>` : '0', String(w), String(total)];
    });
    return [
      P(`<b>Bước 1 — Xác định bài toán</b>: Có ${items.length} mặt hàng, mặt hàng i có lợi nhuận p<sub>i</sub>, vốn c<sub>i</sub>, số lượng tối đa q<sub>i</sub>. Tìm số lượng nhập x<sub>i</sub> ∈ [0; q<sub>i</sub>] của mỗi mặt hàng sao cho tổng vốn Σ x<sub>i</sub>·c<sub>i</sub> không vượt W = ${W} và tổng lợi nhuận Σ x<sub>i</sub>·p<sub>i</sub> lớn nhất.`),
      P('<b>Bước 2 — Tiêu chí tham lam &amp; Khởi tạo</b>: Tính tỉ số sinh lời p<sub>i</sub>/c<sub>i</sub> và sắp xếp các mặt hàng <b>giảm dần</b> theo tỉ số này. Khởi tạo vốn còn w = W, TotalProfit = 0.'),
      P('<b>Bước 3 — Lựa chọn tham lam</b>: Lần lượt duyệt từng mặt hàng i theo thứ tự đã sắp: x<sub>i</sub> = min(q<sub>i</sub>, ⌊w / c<sub>i</sub>⌋); w = w − x<sub>i</sub>·c<sub>i</sub>; TotalProfit = TotalProfit + x<sub>i</sub>·p<sub>i</sub>.'),
      P(`<b>Bước 4 — Kết thúc</b>: Dừng khi hết vốn (w &lt; c<sub>i</sub>) hoặc đã xét hết các mặt hàng; trả về nghiệm (x<sub>1</sub>, …, x<sub>${items.length}</sub>) và TotalProfit.`),
      TB(['Mặt hàng', 'p/c', 'Vốn trước', 'Số lượng chọn', 'Vốn còn', 'TotalProfit'], rows, { caption: 'Áp dụng trên dữ liệu đề' }),
      ANS(`Lợi nhuận đạt được = <b>${total}</b> (nghìn đồng). Độ phức tạp O(n log n) (do sắp xếp).`),
    ];
  },
});

// ---------- Câu 4 (đề gốc 1): n quân hậu ----------
function queensTree(n, firstOnly) {
  const sols = [];
  let ok = 0;
  let cut = 0;
  let stop = false;
  const lab = (s) => `(${[...s, ...Array(n - s.length).fill('*')].join(',')})`;
  const valid = (s, c) => s.every((v, i) => v !== c && Math.abs(s.length - i) !== Math.abs(c - v));
  const build = (s) => {
    const node = { label: lab(s), children: [], status: 'ok' };
    if (s.length === n) {
      node.status = 'sol';
      sols.push(s);
      if (firstOnly) stop = true;
      return node;
    }
    for (let c = 1; c <= n && !stop; c++) {
      if (valid(s, c)) {
        ok++;
        node.children.push({ ...build([...s, c]), edge: String(c) });
      } else {
        cut++;
        node.children.push({ label: 'X', status: 'dead', edge: String(c), children: [] });
      }
    }
    if (!node.children.some((ch) => ch.status !== 'dead')) node.deadEnd = true;
    return node;
  };
  const root = build([]);
  return { root, sols, ok, cut };
}
const QUEENS_ALG = PART('1. Thuật toán quay lui n-Queens', [
  P('<b>Biểu diễn nghiệm</b>: dãy (s₁, s₂, …, sₙ), với s<sub>k</sub> ∈ {1..n} là cột đặt hậu ở hàng k.'),
  P('<b>Điều kiện hợp lệ</b>: đặt hậu tại (k, s<sub>k</sub>) hợp lệ nếu với mọi 1 ≤ i &lt; k:'),
  L(['Không trùng cột: s<sub>k</sub> ≠ s<sub>i</sub>', 'Không trùng đường chéo: |k − i| ≠ |s<sub>k</sub> − s<sub>i</sub>|']),
  P('<b>Các bước</b>:'),
  OL([
    'Bắt đầu từ hàng k = 1 trên bàn cờ trống.',
    'Thử đặt hậu lần lượt vào các cột j = 1..n tại hàng k.',
    'Nếu hợp lệ: khi k = n thì ghi nhận nghiệm; khi k &lt; n thì sang hàng k + 1. Nếu không hợp lệ: cắt nhánh, thử cột tiếp theo.',
    'Hết cột ở hàng k thì quay lui về hàng k − 1 để thử tiếp (dừng khi hết cột ở hàng 1).',
  ]),
]);
const queensQ = (n, firstOnly, extraEn, extraVi, withCount) => ({
  no: 4,
  points: 4,
  topic: 'Quay lui — n quân hậu',
  prompt: [EN(`Present the backtracking algorithm for the <i>n</i>-queens problem. Draw the state tree with <i>n</i> = ${n} queens${extraEn}`, `Trình bày thuật toán quay lui cho bài toán n hậu. Vẽ cây trạng thái với n = ${n}${extraVi}`)],
  solution: () => {
    const t = queensTree(n, firstOnly);
    const out = [
      QUEENS_ALG,
      PART(`2. Cây trạng thái (n = ${n})`, [
        P(`Ký hiệu (s₁, …, s${n === 4 ? '₄' : '₅'}) là cột ở các hàng (* là trống), số trên cạnh là cột thử đặt, <b>X</b> là nhánh bị cắt.`),
        TREE(t.root, { caption: `Cây trạng thái ${n} hậu — X đỏ: bị cắt; viền cam: ngõ cụt ⇒ quay lui; viền xanh: nghiệm` }),
        { t: 'boards', items: t.sols.map((s, k) => ({ n, cols: s, title: `Nghiệm ${k + 1}: (${s.join(', ')})` })) },
        ANS(firstOnly ? `Nghiệm đầu tiên tìm được: <b>(${t.sols[0].join(', ')})</b>.` : `Có <b>${t.sols.length}</b> nghiệm: ${t.sols.map((s) => `(${s.join(', ')})`).join(' và ')}.`),
      ]),
    ];
    if (withCount) out.push(PART('3. Đếm số nút', [L([`Số trạng thái hợp lệ (nút được đi tiếp, kể cả nghiệm): <b>${t.ok}</b>.`, `Số nhánh bị cắt (X): <b>${t.cut}</b>.`, `Nếu không cắt nhánh phải xét 4⁴ = 256 cách đặt (mỗi hàng 4 cột) ⇒ quay lui tiết kiệm rất nhiều.`])]));
    return out;
  },
});

// ---------- Câu 4 (đề gốc 2): sinh chuỗi ----------
const stringQ = ({ setTxt, setEn, rep, cand, cond, condEn, total }) => ({
  no: 4,
  points: 4,
  topic: 'Quay lui — sinh chuỗi',
  prompt: [EN(`We want to generate all the strings ${setEn}.<br/>a) Analyse 4 steps for a backtracking algorithm to generate all the strings of length <i>n</i> (<i>n</i> &gt; 0)${condEn}.<br/>b) Design that backtracking algorithm.`, `a) Phân tích 4 bước của thuật toán quay lui sinh mọi chuỗi độ dài n ${setTxt}. b) Thiết kế thuật toán đó.`)],
  solution: () => [
    PART('a) Analyse 4 steps for a backtracking algorithm (Phân tích 4 bước thiết kế thuật toán quay lui)', [
      OL([
        `<b>Biểu diễn nghiệm</b>: nghiệm có dạng vector s = (s₁, s₂, …, sₙ), với ${rep} (1 ≤ k ≤ n).`,
        `<b>Tập ứng cử viên</b>: tại mỗi bước k, ${cand}.`,
        `<b>Điều kiện hợp lệ / Cắt tỉa</b>: ${cond}`,
        '<b>Điều kiện dừng &amp; ghi nhận nghiệm</b>: khi k = n (đã điền đủ n vị trí), ta thu được một chuỗi hoàn chỉnh (s₁, s₂, …, sₙ) và tiến hành in/ghi nhận nghiệm.',
      ]),
    ], '2'),
    PART('b) Design that backtracking algorithm (Thiết kế thuật toán quay lui)', [
      P('<b>Dữ liệu vào &amp; ra</b>:'),
      L([`<b>Input</b>: số nguyên dương n và tập ký tự C.`, `<b>Output</b>: tất cả các chuỗi độ dài n thỏa yêu cầu${total ? ` (${total})` : ''}.`]),
      P('<b>Các bước thực hiện</b>:'),
      OL([
        '<b>Khởi tạo</b>: bắt đầu từ vị trí k = 1 với mảng nghiệm s rỗng độ dài n.',
        '<b>Thử chọn ký tự</b>: tại vị trí k, lần lượt duyệt từng ký tự c ∈ C và gán s<sub>k</sub> = c' + (cond.startsWith('Vì') ? '.' : '; nếu vi phạm điều kiện hợp lệ thì bỏ qua, thử ký tự tiếp theo.'),
        '<b>Kiểm tra độ dài</b>:<ul><li>Nếu k = n: xuất/ghi nhận chuỗi (s₁, …, sₙ).</li><li>Nếu k &lt; n: gọi đệ quy cho vị trí k + 1.</li></ul>',
        '<b>Quay lui</b>: thử xong mọi ký tự tại vị trí k thì quay lui về vị trí k − 1 để thử ký tự kế tiếp. Thuật toán kết thúc khi quay lui hết ở vị trí 1.',
      ]),
    ], '2'),
  ],
});

// ---------- Câu 2 (đề gốc 2): đệ quy trên mảng ----------
const recQ = ({ en, vi, name, base, rec, note }) => ({
  no: 2,
  points: 2,
  topic: 'Đệ quy & độ phức tạp',
  prompt: [EN(`Design a recursive algorithm to ${en}. Estimate the running time of this algorithm.`, `Thiết kế thuật toán đệ quy ${vi}. Ước lượng thời gian chạy.`)],
  solution: () => [
    PART(`1. Thuật toán đệ quy ${name}`, [L([`<b>Cơ sở</b>: ${base}`, `<b>Đệ quy</b> (n &gt; ${note || 0}):<ul>${rec.map((r) => `<li>${r}</li>`).join('')}</ul>`])]),
    PART('2. Thời gian chạy', [F('Hệ thức truy hồi: T(n) = T(n − 1) + O(1), với T(0) = O(1)'), P('Khai triển n lần → T(n) = O(n).'), ANS('Thời gian chạy: <b>O(n)</b>')]),
  ],
});

// =====================================================================
const S1 = exam('ts1', 'Đề tương tự 1', 'Giống đề gốc 1 · Lịch theo giờ bắt đầu · Sắp xếp lớp · Tham lam mặt hàng · 4 hậu (nghiệm đầu)', [
  {
    no: 1,
    points: 2,
    topic: 'Đánh giá độ phức tạp',
    prompt: [
      EN('Given the algorithm as follows:'),
      CODE(`Sort jobs by start times so that s1 ≤ s2 ≤ ... ≤ sn
A ← ∅
for i = 1 to n
   for j = 1 to i
      if {job j compatible with job i}
         A ← A ∪ {j}
return A`),
      EN('Compare the complexity of the above algorithm with O(n log₂n).', 'So sánh độ phức tạp của thuật toán trên với O(n log₂n).'),
    ],
    solution: () => [
      P('<b>Dòng 1 (Sắp xếp):</b> Sắp xếp n công việc tốn <b>O(n log₂n)</b>.'),
      P('<b>Dòng 2 (Khởi tạo A ← ∅):</b> Tốn <b>O(1)</b>.'),
      P('<b>Dòng 3 – 6 (Hai vòng lặp lồng nhau):</b>'),
      L(['Vòng lặp ngoài chạy <b>n</b> lần (i từ 1 đến n).', 'Vòng lặp trong chạy <b>i</b> lần (j từ 1 đến i).', '⇒ Tổng: 1 + 2 + … + n = n(n + 1)/2 = <b>O(n²)</b>.']),
      P('<b>Kết luận độ phức tạp:</b>'),
      F('T(n) = O(n log₂n) + O(n²) = O(n²)'),
      P('<b>So sánh với O(n log₂n):</b> n² / (n log₂n) = n / log₂n → ∞ khi n → ∞, tức n² &gt; n log₂n với n lớn.'),
      ANS('<b>Kết luận:</b> Độ phức tạp O(n²) của thuật toán <b>lớn hơn</b> (thuật toán chạy <b>chậm hơn</b>) so với O(n log₂n).'),
    ],
  },
  classQ(['cubic', 'constant', 'linearithmic', 'exponential', 'logarithmic', 'quadratic', 'linear'], 'linear search', 'tìm kiếm tuần tự', 'Thuật toán tìm kiếm tuần tự (Linear Search) có độ phức tạp là <b>Linear — O(n)</b>.'),
  productQ(
    [
      { name: 'H1', p: 30, c: 200, q: 3 },
      { name: 'H2', p: 48, c: 300, q: 2 },
      { name: 'H3', p: 25, c: 100, q: 5 },
      { name: 'H4', p: 55, c: 250, q: 2 },
      { name: 'H5', p: 27, c: 150, q: 4 },
      { name: 'H6', p: 40, c: 400, q: 3 },
    ],
    2000,
  ),
  queensQ(4, true, ' until the first solution is found.', ' cho đến khi tìm được nghiệm đầu tiên.'),
]);

const S2 = exam('ts2', 'Đề tương tự 2', 'Giống đề gốc 1 · Đếm cặp có tổng x · Sắp xếp lớp · Tham lam mặt hàng · 5 hậu', [
  {
    no: 1,
    points: 2,
    topic: 'Đánh giá độ phức tạp',
    prompt: [
      EN('Given the algorithm as follows:'),
      CODE(`Sort the array so that a1 ≤ a2 ≤ ... ≤ an
count ← 0
for i = 1 to n
   for j = i + 1 to n
      if a[i] + a[j] = x
         count ← count + 1
return count`),
      EN('Compare the complexity of the above algorithm with O(n³).', 'So sánh độ phức tạp của thuật toán trên với O(n³).'),
    ],
    solution: () => [
      P('<b>Dòng 1 (Sắp xếp):</b> Sắp xếp n phần tử tốn <b>O(n log₂n)</b>.'),
      P('<b>Dòng 2 (Khởi tạo count ← 0):</b> Tốn <b>O(1)</b>.'),
      P('<b>Dòng 3 – 6 (Hai vòng lặp lồng nhau):</b>'),
      L(['Vòng lặp ngoài chạy <b>n</b> lần.', 'Vòng lặp trong chạy n − i lần (j từ i + 1 đến n).', '⇒ Tổng: (n − 1) + (n − 2) + … + 0 = n(n − 1)/2 = <b>O(n²)</b>.']),
      P('<b>Kết luận độ phức tạp:</b>'),
      F('T(n) = O(n log₂n) + O(n²) = O(n²)'),
      P('<b>So sánh với O(n³):</b> Ta có n² &lt; n³ với mọi n &gt; 1.'),
      ANS('<b>Kết luận:</b> Độ phức tạp O(n²) của thuật toán <b>nhỏ hơn</b> (thuật toán chạy <b>nhanh hơn</b>) so với O(n³).'),
    ],
  },
  classQ(['factorial', 'quadratic', 'logarithmic', 'cubic', 'linear', 'exponential', 'linearithmic'], 'merge sort', 'sắp xếp trộn (Merge Sort)', 'Thuật toán sắp xếp trộn (Merge Sort) có độ phức tạp là <b>Linearithmic — O(n log n)</b>.'),
  productQ(
    [
      { name: 'H1', p: 24, c: 150, q: 4 },
      { name: 'H2', p: 60, c: 400, q: 2 },
      { name: 'H3', p: 18, c: 90, q: 5 },
      { name: 'H4', p: 42, c: 200, q: 3 },
      { name: 'H5', p: 31, c: 220, q: 2 },
      { name: 'H6', p: 47, c: 250, q: 2 },
      { name: 'H7', p: 10, c: 80, q: 6 },
    ],
    1500,
  ),
  queensQ(5, true, ' until the first solution is found.', ' cho đến khi tìm được nghiệm đầu tiên.'),
]);

const S3 = exam('ts3', 'Đề tương tự 3', 'Giống đề gốc 1 · Vòng while chia đôi · Sắp xếp lớp · Tham lam mặt hàng · 4 hậu + đếm nút', [
  {
    no: 1,
    points: 2,
    topic: 'Đánh giá độ phức tạp',
    prompt: [
      EN('Given the algorithm as follows:'),
      CODE(`Sort jobs by finish times so that f1 ≤ f2 ≤ ... ≤ fn
A ← ∅
for i = 1 to n
   k ← n
   while k > 1
      k ← k / 2
   if {job i compatible with A}
      A ← A ∪ {i}
return A`),
      EN('Compare the complexity of the above algorithm with O(n²).', 'So sánh độ phức tạp của thuật toán trên với O(n²).'),
    ],
    solution: () => [
      P('<b>Dòng 1 (Sắp xếp):</b> Sắp xếp n công việc tốn <b>O(n log₂n)</b>.'),
      P('<b>Dòng 2 (Khởi tạo A ← ∅):</b> Tốn <b>O(1)</b>.'),
      P('<b>Dòng 3 – 8 (Vòng for chứa vòng while):</b>'),
      L(['Vòng for chạy <b>n</b> lần.', 'Vòng while chia đôi k mỗi lần (n, n/2, n/4, …, 1) nên chạy khoảng <b>log₂n</b> lần.', 'Lệnh if: O(1).', '⇒ Tổng: n × log₂n = <b>O(n log₂n)</b>.']),
      P('<b>Kết luận độ phức tạp:</b>'),
      F('T(n) = O(n log₂n) + O(n log₂n) = O(n log₂n)'),
      P('<b>So sánh với O(n²):</b> Ta có n log₂n &lt; n² với mọi n ≥ 1 (vì log₂n &lt; n).'),
      ANS('<b>Kết luận:</b> Độ phức tạp O(n log₂n) của thuật toán <b>nhỏ hơn</b> (thuật toán chạy <b>nhanh hơn</b>) so với O(n²).'),
    ],
  },
  classQ(['exponential', 'linear', 'factorial', 'logarithmic', 'cubic', 'linearithmic', 'quadratic'], 'bubble sort', 'sắp xếp nổi bọt (Bubble Sort)', 'Thuật toán sắp xếp nổi bọt (Bubble Sort) có độ phức tạp là <b>Quadratic — O(n²)</b>.'),
  productQ(
    [
      { name: 'H1', p: 70, c: 350, q: 2 },
      { name: 'H2', p: 30, c: 120, q: 4 },
      { name: 'H3', p: 55, c: 500, q: 3 },
      { name: 'H4', p: 40, c: 180, q: 3 },
      { name: 'H5', p: 21, c: 140, q: 5 },
      { name: 'H6', p: 48, c: 300, q: 4 },
    ],
    2500,
  ),
  queensQ(4, false, ' and count the number of promising nodes and pruned branches.', ' và đếm số nút hợp lệ, số nhánh bị cắt.', true),
]);

// ---------- Đề gốc 2 ----------
const bestQ = (code, sol) => ({
  no: 1,
  points: 2,
  topic: 'Đánh giá độ phức tạp',
  prompt: [EN('Given the following algorithm.'), CODE(code), EN('a) Calculate the complexity of the algorithm in the best case.<br/>b) Apply notation Theta (Θ) to determine the complexity class of this algorithm.', 'a) Tính độ phức tạp trong trường hợp tốt nhất. b) Dùng ký hiệu Θ xác định lớp độ phức tạp.')],
  solution: () => sol,
});

const S4 = exam('ts4', 'Đề tương tự 4', 'Giống đề gốc 2 · Best case & Θ (min) · Tổng số chẵn · Làm bài tập · Chuỗi {0, 1, 2}', [
  bestQ(
    `List ← {A[1], A[2], ..., A[n]}
for i = 1 to n do
   if A[i] < min then
       min ← A[i]
   for j = i to n do
       A[i] ← A[i] + A[j]
return A`,
    [
      PART('a) Best case (Trường hợp tốt nhất)', [
        L(['Vòng lặp ngoài chạy <b>n</b> lần (i = 1…n).', 'Lệnh if không đổi giá trị min nên chỉ tốn <b>1</b> bước; vòng lặp trong chạy <b>n − i + 1</b> lần.']),
        F('Tổng số bước: Σ<sub>i=1..n</sub> (1 + n − i + 1) = n + n(n+1)/2 → bậc cao nhất là n²'),
        ANS('Kết quả: <b>O(n²)</b>'),
      ], '1'),
      PART('b) Ký hiệu Θ (Theta)', [
        P('Trường hợp xấu nhất (lệnh if luôn đúng, tốn thêm 1 phép gán mỗi lần): tổng số bước là Σ<sub>i=1..n</sub> (2 + n − i + 1), bậc cao nhất vẫn là n².'),
        P('Vì cả trường hợp tốt nhất và xấu nhất đều cùng bậc n², ta có:'),
        ANS('Kết quả: <b>Θ(n²)</b>'),
      ], '1'),
    ],
  ),
  recQ({
    en: 'compute the sum of all even numbers of an array',
    vi: 'tính tổng các số chẵn của mảng',
    name: 'SumEven(A, n)',
    base: 'nếu n = 0 (mảng rỗng) → trả về 0.',
    rec: ['Nếu A[n] chẵn (A[n] mod 2 = 0) → trả về A[n] + SumEven(A, n − 1).', 'Nếu A[n] lẻ → trả về SumEven(A, n − 1).'],
  }),
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — làm nhiều bài tập nhất',
    prompt: [EN('A student has <i>T</i> hours. There are <i>m</i> exercises, each takes <i>t<sub>i</sub></i> hours (for <i>i</i> = 1 to <i>m</i>). Design a greedy algorithm to find the way to complete the maximum number of exercises.', 'Sinh viên có T giờ, m bài tập, bài i cần t_i giờ. Thiết kế thuật toán tham lam làm được nhiều bài nhất.')],
    solution: () => [
      PART('1. Thuật toán tham lam', [
        OL([
          '<b>Sắp xếp</b>: sắp xếp m bài tập theo thời gian tăng dần: t<sub>1</sub> ≤ t<sub>2</sub> ≤ … ≤ t<sub>m</sub>.',
          '<b>Khởi tạo</b>: tổng thời gian đã dùng S = 0, danh sách bài được chọn K = ∅.',
          '<b>Lựa chọn tham lam</b>: duyệt lần lượt từng bài i từ 1 đến m:<ul><li>Nếu S + t<sub>i</sub> ≤ T: chọn bài i (K = K ∪ {i}) và cập nhật S = S + t<sub>i</sub>.</li><li>Ngược lại (S + t<sub>i</sub> &gt; T): dừng lại (vì các bài sau đều tốn thời gian nhiều hơn hoặc bằng t<sub>i</sub>).</li></ul>',
          '<b>Kết quả</b>: trả về tập K và số bài tối đa |K|.',
        ]),
      ]),
      PART('2. Độ phức tạp', [ANS('<b>O(m log m)</b> (do bước sắp xếp m bài tập).')]),
    ],
  },
  stringQ({
    setTxt: 'từ 3 chữ số 0, 1, 2',
    setEn: 'containing three digits <i>0, 1, 2</i>',
    rep: 's<sub>k</sub> ∈ {0, 1, 2} là chữ số ở vị trí thứ k',
    cand: 'tập các giá trị có thể chọn cho s<sub>k</sub> là C = {0, 1, 2}',
    cond: 'Vì đề bài cho phép các chữ số lặp lại tự do nên mọi lựa chọn s<sub>k</sub> ∈ {0, 1, 2} đều luôn hợp lệ (không có nhánh bị cắt tỉa).',
    condEn: '',
    total: 'tổng cộng 3ⁿ chuỗi',
  }),
]);

const S5 = exam('ts5', 'Đề tương tự 5', 'Giống đề gốc 2 · if chứa vòng lặp · Đếm số âm · Ít thùng nhất · Chuỗi a, b, c không lặp kề', [
  bestQ(
    `for i = 1 to n do
   if A[i] > max then
       max ← A[i]
       for j = 1 to n do
           A[j] ← A[j] + 1
return A`,
    [
      PART('a) Best case (Trường hợp tốt nhất)', [
        L(['Vòng lặp ngoài chạy <b>n</b> lần (i = 1…n).', 'Chú ý: vòng lặp j nằm <b>bên trong</b> lệnh if. Tốt nhất khi điều kiện if luôn sai (A[1] lớn nhất) ⇒ mỗi lần lặp chỉ tốn <b>1</b> phép so sánh.']),
        F('Tổng số bước: Σ<sub>i=1..n</sub> 1 = n → bậc cao nhất là n'),
        ANS('Kết quả: <b>O(n)</b>'),
      ], '1'),
      PART('b) Ký hiệu Θ (Theta)', [
        P('Trường hợp xấu nhất (mảng tăng dần, if luôn đúng): mỗi lần lặp tốn 1 so sánh + 1 gán + n lần lặp j ⇒ Σ<sub>i=1..n</sub> (2 + n) = 2n + n² → bậc n².'),
        P('Tốt nhất và xấu nhất <b>khác bậc</b> nên phải nêu Θ theo từng trường hợp:'),
        ANS('Tốt nhất <b>Θ(n)</b>, xấu nhất <b>Θ(n²)</b> ⇒ thuật toán thuộc O(n²) và Ω(n).'),
      ], '1'),
    ],
  ),
  recQ({
    en: 'count the negative numbers of an array',
    vi: 'đếm số phần tử âm của mảng',
    name: 'CountNeg(A, n)',
    base: 'nếu n = 0 (mảng rỗng) → trả về 0.',
    rec: ['Nếu A[n] &lt; 0 → trả về 1 + CountNeg(A, n − 1).', 'Ngược lại → trả về CountNeg(A, n − 1).'],
  }),
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — ít thùng nhất',
    prompt: [EN('There are <i>m</i> boxes, each weighing <i>w<sub>i</sub></i> (for <i>i</i> = 1 to <i>m</i>). Design a greedy algorithm to choose the minimum number of boxes whose total weight is at least <i>W</i> tons.', 'Có m thùng nặng w_i. Thiết kế thuật toán tham lam chọn ít thùng nhất có tổng khối lượng ít nhất W tấn.')],
    solution: () => [
      PART('1. Thuật toán tham lam', [
        OL([
          '<b>Sắp xếp</b>: sắp xếp m thùng theo khối lượng <b>giảm dần</b>: w<sub>1</sub> ≥ w<sub>2</sub> ≥ … ≥ w<sub>m</sub>.',
          '<b>Khởi tạo</b>: tổng khối lượng đã chọn S = 0, danh sách thùng được chọn K = ∅.',
          '<b>Lựa chọn tham lam</b>: duyệt lần lượt từng thùng i từ 1 đến m:<ul><li>Chọn thùng i (K = K ∪ {i}), cập nhật S = S + w<sub>i</sub>.</li><li>Nếu S ≥ W: dừng lại (đã đủ khối lượng).</li></ul>',
          '<b>Kết quả</b>: nếu S ≥ W trả về K và số thùng ít nhất |K|; nếu duyệt hết mà S &lt; W thì không có lời giải.',
        ]),
      ]),
      PART('2. Độ phức tạp', [ANS('<b>O(m log m)</b> (do bước sắp xếp m thùng).')]),
    ],
  },
  stringQ({
    setTxt: 'từ 3 chữ a, b, c sao cho không có hai chữ giống nhau đứng cạnh nhau',
    setEn: 'containing three letters <i>a, b, c</i>',
    rep: 's<sub>k</sub> ∈ {a, b, c} là ký tự ở vị trí thứ k',
    cand: 'tập các giá trị có thể chọn cho s<sub>k</sub> là C = {a, b, c}',
    cond: 'chỉ chọn s<sub>k</sub> nếu s<sub>k</sub> ≠ s<sub>k−1</sub> (với k ≥ 2); nếu s<sub>k</sub> = s<sub>k−1</sub> thì cắt nhánh.',
    condEn: ' such that no two adjacent letters are the same',
    total: 'tổng cộng 3·2ⁿ⁻¹ chuỗi',
  }),
]);

const S6 = exam('ts6', 'Đề tương tự 6', 'Giống đề gốc 2 · Vòng while nhân đôi · Đếm số lần xuất hiện · Xe tải có dữ liệu · Chuỗi nhị phân không chứa "00"', [
  bestQ(
    `count ← 0
for i = 1 to n do
   if A[i] mod 2 = 0 then
       count ← count + 1
   j ← 1
   while j < n do
       j ← 2 * j
return count`,
    [
      PART('a) Best case (Trường hợp tốt nhất)', [
        L(['Vòng lặp ngoài chạy <b>n</b> lần (i = 1…n).', 'Lệnh if sai (A[i] lẻ) chỉ tốn <b>1</b> bước; vòng while nhân đôi j nên luôn chạy <b>⌈log₂n⌉</b> lần.']),
        F('Tổng số bước: Σ<sub>i=1..n</sub> (1 + ⌈log₂n⌉) = n + n⌈log₂n⌉ → bậc cao nhất là n log₂n'),
        ANS('Kết quả: <b>O(n log₂n)</b>'),
      ], '1'),
      PART('b) Ký hiệu Θ (Theta)', [
        P('Trường hợp xấu nhất (A[i] luôn chẵn, tốn thêm 1 phép cộng mỗi lần): tổng số bước là Σ<sub>i=1..n</sub> (2 + ⌈log₂n⌉), bậc cao nhất vẫn là n log₂n.'),
        P('Vì cả trường hợp tốt nhất và xấu nhất đều cùng bậc n log₂n, ta có:'),
        ANS('Kết quả: <b>Θ(n log₂n)</b>'),
      ], '1'),
    ],
  ),
  recQ({
    en: 'count the number of occurrences of a value <i>x</i> in an array',
    vi: 'đếm số lần xuất hiện của giá trị x trong mảng',
    name: 'Count(A, n, x)',
    base: 'nếu n = 0 (mảng rỗng) → trả về 0.',
    rec: ['Nếu A[n] = x → trả về 1 + Count(A, n − 1, x).', 'Ngược lại → trả về Count(A, n − 1, x).'],
  }),
  {
    no: 3,
    points: 2,
    topic: 'Tham lam — xe tải chở thùng (có dữ liệu)',
    prompt: [EN('A truck has a capacity of <i>w</i> = 20 tons. There are currently <i>m</i> = 7 boxes weighing 7, 3, 9, 2, 6, 4, 5 tons. Design a greedy algorithm to find the way to carry the maximum number of boxes, and apply it to the data.', 'Xe tải chở tối đa 20 tấn, 7 thùng nặng 7, 3, 9, 2, 6, 4, 5 tấn. Thiết kế thuật toán tham lam chở nhiều thùng nhất và áp dụng cho dữ liệu.')],
    solution: () => [
      PART('1. Thuật toán tham lam', [
        OL([
          '<b>Sắp xếp</b>: sắp xếp m thùng theo khối lượng tăng dần: w<sub>1</sub> ≤ w<sub>2</sub> ≤ … ≤ w<sub>m</sub>.',
          '<b>Khởi tạo</b>: S = 0, K = ∅.',
          '<b>Lựa chọn tham lam</b>: duyệt từng thùng i: nếu S + w<sub>i</sub> ≤ w thì chọn thùng i, S = S + w<sub>i</sub>; ngược lại dừng.',
          '<b>Kết quả</b>: trả về K và |K|.',
        ]),
      ]),
      PART('2. Áp dụng', [
        P('Sắp tăng dần: 2, 3, 4, 5, 6, 7, 9.'),
        TB(['Thùng', '2', '3', '4', '5', '6', '7', '9'], [['S sau khi xét', '2', '5', '9', '14', '20', 'dừng (27 &gt; 20)', '—']], { center: true }),
        ANS('Chở được nhiều nhất <b>5 thùng</b> (2, 3, 4, 5, 6 tấn), tổng 20 tấn.'),
      ]),
      PART('3. Độ phức tạp', [ANS('<b>O(m log m)</b> (do bước sắp xếp m thùng).')]),
    ],
  },
  stringQ({
    setTxt: 'từ 2 chữ số 0, 1 sao cho không chứa "00"',
    setEn: 'containing two digits <i>0, 1</i>',
    rep: 's<sub>k</sub> ∈ {0, 1} là chữ số ở vị trí thứ k',
    cand: 'tập các giá trị có thể chọn cho s<sub>k</sub> là C = {0, 1}',
    cond: 'không được có s<sub>k−1</sub> = 0 và s<sub>k</sub> = 0 (với k ≥ 2); nếu vi phạm thì cắt nhánh.',
    condEn: ' that do not contain "00"',
    total: 'với n = 3 có 5 chuỗi: 010, 011, 101, 110, 111',
  }),
]);

export const SIMILAR_EXAMS = [S1, S2, S3, S4, S5, S6];
