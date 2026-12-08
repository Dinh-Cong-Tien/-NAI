// Biến kết quả thuật toán thành các "block" hiển thị (đoạn văn, bảng, hình, mã giả...).
import * as A from './algo';

export const P = (html) => ({ t: 'p', html });
export const H = (text) => ({ t: 'h', text });
export const L = (items) => ({ t: 'list', items });
export const OL = (items) => ({ t: 'ol', items });
export const CODE = (code, title) => ({ t: 'code', code, title });
export const TB = (head, rows, opts = {}) => ({ t: 'table', head, rows, ...opts });
export const F = (html) => ({ t: 'formula', html });
export const ANS = (html) => ({ t: 'answer', html });
export const TIP = (html) => ({ t: 'tip', html });
export const WARN = (html) => ({ t: 'warn', html });
export const PART = (label, blocks, points) => ({ t: 'part', label, blocks, points });
export const MATS = (items) => ({ t: 'mats', items });
export const TREE = (root, opts = {}) => ({ t: 'tree', root, ...opts });
export const GRAPH = (g, hl = [], opts = {}) => ({ t: 'graph', g, hl, ...opts });
export const BOARD = (n, cols, title) => ({ t: 'board', n, cols, title });

const arrStr = (a, l, r) =>
  a
    .map((v, k) => {
      const pos = k + 1;
      return l && pos >= l && pos <= r ? `<b class="seg">${v}</b>` : `<span class="mut">${v}</span>`;
    })
    .join(' ');
const hl = (v, kind = 'path') => ({ v, hl: kind });

// ================= CHIA ĐỂ TRỊ =================

export const QS_CODE = `procedure QuickSort(a, l, r)
  if l >= r then return
  x ← a[(l + r) div 2]          // chốt = phần tử giữa
  i ← l ; j ← r
  while i <= j do
    while a[i] < x do i ← i + 1
    while a[j] > x do j ← j − 1
    if i <= j then
      swap(a[i], a[j])
      i ← i + 1 ; j ← j − 1
  QuickSort(a, l, j)
  QuickSort(a, i, r)`;

export function bQuickSort(arr, { showCode = true, showTree = true } = {}) {
  const { calls, sorted } = A.quickSortTrace(arr);
  const real = calls.filter((c) => !c.trivial);
  const rows = real.map((c, k) => [
    String(k + 1),
    `QS(${c.l}, ${c.r})`,
    `x = a[${c.m}] = <b>${c.x}</b>`,
    c.swaps.length
      ? c.swaps.map((s) => (s.same ? `i = j = ${s.i}: giữ nguyên ${s.vi}` : `i=${s.i}, j=${s.j}: đổi ${s.vi} ↔ ${s.vj}`)).join('<br/>')
      : '—',
    arrStr(c.after, c.l, c.r),
    `j = ${c.j}, i = ${c.i} ⇒ ${c.l < c.j ? `QS(${c.l}, ${c.j})` : '<span class="mut">trái ≤ 1 phần tử</span>'}; ${c.i < c.r ? `QS(${c.i}, ${c.r})` : '<span class="mut">phải ≤ 1 phần tử</span>'}`,
  ]);
  const byId = Object.fromEntries(calls.map((c) => [c.id, { ...c, kids: [] }]));
  calls.forEach((c) => c.parent !== null && byId[c.parent].kids.push(byId[c.id]));
  const toNode = (c) => ({
    label: `QS(${c.l},${c.r})`,
    sub: c.trivial ? (c.l > c.r ? 'rỗng' : `[${c.val}]`) : `x = ${c.x}`,
    status: c.trivial ? 'leaf' : 'ok',
    children: c.kids.map(toNode),
  });
  const root = toNode(byId[calls[0].id]);
  const out = [];
  if (showCode) out.push(CODE(QS_CODE, 'Thuật toán QuickSort (chốt là phần tử giữa)'));
  out.push(P(`Mảng ban đầu (n = ${arr.length}): a = [${arr.join(', ')}]. Chỉ số tính từ 1. Phần <b>in đậm</b> là đoạn [l..r] đang xử lý.`));
  out.push(TB(['Lần', 'Lời gọi', 'Chốt', 'Các lần đổi chỗ (i, j)', 'Mảng sau phân hoạch', 'Gọi tiếp'], rows));
  if (showTree) out.push(TREE(root, { caption: 'Cây lời gọi đệ quy của QuickSort (lá xám: đoạn ≤ 1 phần tử, dừng)' }));
  out.push(ANS(`Mảng sau khi sắp xếp: <b>[${sorted.join(', ')}]</b> — tổng cộng ${real.length} lần phân hoạch.`));
  return out;
}

export const QS_COMPLEXITY = [
  L([
    '<b>Tốt nhất</b> (chốt luôn chia đôi đoạn): T(n) = 2T(n/2) + cn ⇒ <b>T(n) = O(n log n)</b>.',
    '<b>Xấu nhất</b> (chốt luôn là min/max, ví dụ mảng đã sắp khi chọn chốt đầu): T(n) = T(n−1) + cn ⇒ T(n) = c(n + (n−1) + … + 1) = <b>O(n²)</b>.',
    '<b>Trung bình</b>: <b>O(n log n)</b> (khoảng 1.39·n·log₂n phép so sánh).',
    'Bộ nhớ phụ: O(log n) cho ngăn xếp đệ quy (trung bình), không cần mảng phụ ⇒ sắp xếp tại chỗ, không ổn định.',
  ]),
];

const matHtml = (M) => M;
export function bStrassen(Am, Bm) {
  const r = A.strassen2(Am, Bm);
  return [
    MATS([
      { label: 'A', m: Am },
      { label: 'B', m: Bm },
    ]),
    P('Áp dụng 7 phép nhân của Strassen (A11 = a₁₁, A12 = a₁₂, ...):'),
    TB(['Tích', 'Công thức', 'Thay số', 'Giá trị'], r.M.map((m) => [m.name, m.f, m.calc, `<b>${m.v}</b>`])),
    P('Ghép kết quả:'),
    TB(['Phần tử', 'Công thức', 'Thay số', 'Kết quả'], [
      ['C11', 'M1 + M4 − M5 + M7', `${r.M[0].v} + ${r.M[3].v} − ${r.M[4].v} + ${r.M[6].v}`, `<b>${r.C[0][0]}</b>`],
      ['C12', 'M3 + M5', `${r.M[2].v} + ${r.M[4].v}`, `<b>${r.C[0][1]}</b>`],
      ['C21', 'M2 + M4', `${r.M[1].v} + ${r.M[3].v}`, `<b>${r.C[1][0]}</b>`],
      ['C22', 'M1 − M2 + M3 + M6', `${r.M[0].v} − ${r.M[1].v} + ${r.M[2].v} + ${r.M[5].v}`, `<b>${r.C[1][1]}</b>`],
    ]),
    MATS([{ label: 'C = A·B', m: matHtml(r.C), hl: true }]),
    TIP(`Kiểm tra bằng cách nhân thường: C11 = ${Am[0][0]}·${Bm[0][0]} + ${Am[0][1]}·${Bm[1][0]} = ${r.check[0][0]}, C12 = ${Am[0][0]}·${Bm[0][1]} + ${Am[0][1]}·${Bm[1][1]} = ${r.check[0][1]}, C21 = ${r.check[1][0]}, C22 = ${r.check[1][1]} ⇒ khớp. Strassen dùng 7 phép nhân (thay vì 8) và 18 phép cộng/trừ.`),
  ];
}

export function bBlockMul(Am, Bm) {
  const r = A.blockMul4(Am, Bm);
  return [
    MATS([
      { label: 'A', m: Am },
      { label: 'B', m: Bm },
    ]),
    P('Chia mỗi ma trận 4×4 thành 4 khối 2×2:'),
    MATS([
      { label: 'A11', m: r.A11 },
      { label: 'A12', m: r.A12 },
      { label: 'A21', m: r.A21 },
      { label: 'A22', m: r.A22 },
    ]),
    MATS([
      { label: 'B11', m: r.B11 },
      { label: 'B12', m: r.B12 },
      { label: 'B21', m: r.B21 },
      { label: 'B22', m: r.B22 },
    ]),
    P('Tính 4 khối kết quả bằng 8 phép nhân khối (mỗi phép là một bài toán con kích thước n/2):'),
    L([
      'C11 = A11·B11 + A12·B21',
      'C12 = A11·B12 + A12·B22',
      'C21 = A21·B11 + A22·B21',
      'C22 = A21·B12 + A22·B22',
    ]),
    MATS([
      { label: 'C11', m: r.C11, hl: true },
      { label: 'C12', m: r.C12, hl: true },
      { label: 'C21', m: r.C21, hl: true },
      { label: 'C22', m: r.C22, hl: true },
    ]),
    MATS([{ label: 'C = A·B', m: r.C, hl: true }]),
  ];
}

export const MATMUL_COMPLEXITY = [
  L([
    'Nhân thường (3 vòng lặp): n³ phép nhân ⇒ <b>Θ(n³)</b>.',
    'Chia để trị 8 phép nhân khối: T(n) = 8T(n/2) + Θ(n²) ⇒ theo định lý Master (a = 8, b = 2, n^(log₂8) = n³) ⇒ <b>Θ(n³)</b> — không nhanh hơn.',
    'Strassen 7 phép nhân khối: T(n) = 7T(n/2) + Θ(n²) ⇒ <b>Θ(n^(log₂7)) ≈ Θ(n^2.81)</b>.',
  ]),
];

// ================= QUY HOẠCH ĐỘNG =================

export const MC_CODE = `procedure MatrixChain(p[0..n])
  for i ← 1 to n do m[i][i] ← 0
  for len ← 2 to n do                 // độ dài dãy con
    for i ← 1 to n − len + 1 do
      j ← i + len − 1
      m[i][j] ← ∞
      for k ← i to j − 1 do
        q ← m[i][k] + m[k+1][j] + p[i−1]·p[k]·p[j]
        if q < m[i][j] then m[i][j] ← q ; s[i][j] ← k
  return m, s                          // Độ phức tạp Θ(n³)`;

export function bMatrixChain(p, { showCode = true } = {}) {
  const r = A.matrixChain(p);
  const n = r.n;
  const dims = Array.from({ length: n }, (_, i) => `A${i + 1}: ${p[i]}×${p[i + 1]}`).join(', ');
  const head = ['i \\ j', ...Array.from({ length: n }, (_, j) => String(j + 1))];
  const mRows = Array.from({ length: n }, (_, i) => [
    String(i + 1),
    ...Array.from({ length: n }, (_, j) => (j < i ? { v: '', hl: 'muted' } : i === 0 && j === n - 1 ? hl(String(r.m[i + 1][j + 1]), 'ans') : String(r.m[i + 1][j + 1]))),
  ]);
  const sRows = Array.from({ length: n }, (_, i) => [
    String(i + 1),
    ...Array.from({ length: n }, (_, j) => (j <= i ? { v: '', hl: 'muted' } : String(r.s[i + 1][j + 1]))),
  ]);
  const out = [];
  if (showCode) out.push(CODE(MC_CODE, 'Thuật toán QHĐ nhân dãy ma trận'));
  out.push(P(`Dãy ma trận: ${dims}. Vector kích thước p = (${p.join(', ')}).`));
  out.push(F('m[i][j] = 0 nếu i = j;  m[i][j] = min<sub>i ≤ k &lt; j</sub> { m[i][k] + m[k+1][j] + p<sub>i−1</sub>·p<sub>k</sub>·p<sub>j</sub> } nếu i &lt; j'));
  out.push(P('Tính lần lượt theo độ dài dãy con (đường chéo):'));
  out.push(
    TB(
      ['Ô', 'Các cách tách k', 'Kết quả'],
      r.steps.map((s) => [
        `m[${s.i}][${s.j}]`,
        s.cands.map((c) => `k=${c.k}: ${c.a} + ${c.b} + ${c.prod} = ${c.cost}${c.k === s.k ? ' ✔' : ''}`).join('<br/>'),
        `<b>${s.best}</b> (s = ${s.k})`,
      ]),
    ),
  );
  out.push(P('<b>Bảng m</b> (số phép nhân ít nhất) và <b>bảng s</b> (vị trí tách tốt nhất):'));
  out.push({ t: 'row', blocks: [TB(head, mRows, { caption: 'Bảng m[i][j]' }), TB(head, sRows, { caption: 'Bảng s[i][j]' })] });
  out.push(ANS(`Số phép nhân vô hướng ít nhất: m[1][${n}] = <b>${r.cost}</b>. Thứ tự nhân tối ưu (truy vết bảng s): <b>${r.order}</b>.`));
  return out;
}

export const LCS_CODE = `procedure LCS(X[1..m], Y[1..n])
  for i ← 0 to m do c[i][0] ← 0
  for j ← 0 to n do c[0][j] ← 0
  for i ← 1 to m do
    for j ← 1 to n do
      if X[i] = Y[j] then c[i][j] ← c[i−1][j−1] + 1 ; b[i][j] ← "↖"
      else if c[i−1][j] ≥ c[i][j−1] then c[i][j] ← c[i−1][j] ; b[i][j] ← "↑"
      else c[i][j] ← c[i][j−1] ; b[i][j] ← "←"
  return c, b                          // Θ(m·n)`;

export function bLCS(X, Y, { showCode = true } = {}) {
  const r = A.lcs(X, Y);
  const head2 = ['i \\ j', '0', ...Y.split('').map((ch, j) => `${j + 1}<br/><b>${ch}</b>`)];
  const rows = [['0', ...Array(Y.length + 1).fill('0')]];
  for (let i = 1; i <= X.length; i++) {
    const row = [`${i} <b>${X[i - 1]}</b>`, '0'];
    for (let j = 1; j <= Y.length; j++) {
      const txt = `${r.b[i][j]} ${r.c[i][j]}`;
      row.push(r.path.has(`${i},${j}`) ? hl(txt, r.b[i][j] === '↖' ? 'ans' : 'path') : txt);
    }
    rows.push(row);
  }
  const out = [];
  if (showCode) out.push(CODE(LCS_CODE, 'Thuật toán QHĐ tìm dãy con chung dài nhất'));
  out.push(P(`X = "${X}" (m = ${X.length}), Y = "${Y}" (n = ${Y.length}).`));
  out.push(F('c[i][j] = 0 nếu i = 0 hoặc j = 0;  c[i][j] = c[i−1][j−1] + 1 nếu x<sub>i</sub> = y<sub>j</sub>;  c[i][j] = max(c[i−1][j], c[i][j−1]) nếu x<sub>i</sub> ≠ y<sub>j</sub>'));
  out.push(TB(head2, rows, { caption: 'Bảng c[i][j] kèm mũi tên b[i][j] (ô tô màu: đường truy vết; ô xanh lá: ký tự được lấy)', center: true }));
  out.push(P(`Truy vết từ ô c[${X.length}][${Y.length}]: gặp "↖" thì lấy ký tự và đi chéo lên, gặp "↑" đi lên, gặp "←" sang trái.`));
  out.push(ANS(`Độ dài LCS = c[${X.length}][${Y.length}] = <b>${r.len}</b>; một dãy con chung dài nhất: <b>"${r.res}"</b>.`));
  return out;
}

export const BINOM_CODE = `function C(n, k)          // QHĐ, bảng tam giác Pascal
  for i ← 0 to n do
    for j ← 0 to min(i, k) do
      if j = 0 or j = i then C[i][j] ← 1
      else C[i][j] ← C[i−1][j−1] + C[i−1][j]
  return C[n][k]               // Θ(n·k) thời gian`;

export function bBinom(n, k, { showCode = true } = {}) {
  const r = A.binomTable(n, k);
  const head = ['i \\ j', ...Array.from({ length: k + 1 }, (_, j) => String(j))];
  const rows = Array.from({ length: n + 1 }, (_, i) => [
    String(i),
    ...Array.from({ length: k + 1 }, (_, j) => {
      const v = r.C[i][j];
      if (v === null) return { v: '', hl: 'muted' };
      if (i === n && j === k) return hl(String(v), 'ans');
      if (i === n - 1 && (j === k || j === k - 1)) return hl(String(v), 'path');
      return String(v);
    }),
  ]);
  const out = [];
  if (showCode) out.push(CODE(BINOM_CODE, 'Thuật toán QHĐ tính hệ số nhị thức'));
  out.push(F('C(n, k) = 1 nếu k = 0 hoặc k = n;  C(n, k) = C(n−1, k−1) + C(n−1, k) nếu 0 &lt; k &lt; n'));
  out.push(TB(head, rows, { caption: `Bảng C[i][j] (i = 0..${n}, j = 0..${k})`, center: true }));
  out.push(ANS(`C(${n}, ${k}) = C(${n - 1}, ${k - 1}) + C(${n - 1}, ${k}) = ${r.C[n - 1][k - 1]} + ${r.C[n - 1][k] ?? 0} = <b>${r.value}</b>.`));
  out.push(TIP(`Nếu dùng đệ quy thường (không lưu bảng) phải gọi hàm <b>${r.naiveCalls}</b> lần vì các bài toán con bị tính lặp lại; QHĐ chỉ tính mỗi ô một lần (${(n + 1) * (k + 1) - (k * (k + 1)) / 2} ô).`));
  return out;
}

export const KNAP_CODE = `procedure Knapsack01(w[1..n], v[1..n], W)
  for c ← 0 to W do V[0][c] ← 0
  for i ← 1 to n do
    for c ← 0 to W do
      V[i][c] ← V[i−1][c]                       // không lấy đồ vật i
      if w[i] ≤ c and V[i−1][c−w[i]] + v[i] > V[i][c] then
        V[i][c] ← V[i−1][c−w[i]] + v[i]         // lấy đồ vật i
  return V[n][W]                                  // Θ(n·W)`;

export function bKnap01(items, W, { showCode = true } = {}) {
  const r = A.knapsack01(items, W);
  const head = ['i (w, v) \\ c', ...Array.from({ length: W + 1 }, (_, c) => String(c))];
  const rows = r.V.map((row, i) => [
    i === 0 ? '0' : `${i}: ${items[i - 1].name || ''} (${items[i - 1].w}, ${items[i - 1].v})`,
    ...row.map((v, c) => (i === items.length && c === W ? hl(String(v), 'ans') : r.path.has(`${i},${c}`) ? hl(String(v), 'path') : String(v))),
  ]);
  const out = [];
  if (showCode) out.push(CODE(KNAP_CODE, 'Thuật toán QHĐ cho bài toán ba lô 0/1'));
  out.push(F('V[i][c] = V[i−1][c] nếu w<sub>i</sub> &gt; c;  V[i][c] = max(V[i−1][c], V[i−1][c − w<sub>i</sub>] + v<sub>i</sub>) nếu w<sub>i</sub> ≤ c'));
  out.push(TB(head, rows, { caption: `Bảng V[i][c] (sức chứa W = ${W})`, center: true }));
  out.push(P('Truy vết: tại ô (i, c), nếu V[i][c] ≠ V[i−1][c] thì đồ vật i được chọn và c ← c − w<sub>i</sub>.'));
  out.push(ANS(`Giá trị lớn nhất = <b>${r.best}</b>, chọn các đồ vật: <b>${r.chosen.map((i) => items[i - 1].name || i).join(', ')}</b> (tổng trọng lượng ${r.chosen.reduce((s, i) => s + items[i - 1].w, 0)}).`));
  return out;
}

// ================= THAM LAM =================

const ekey = (e) => `${e.u}-${e.v}`;
export const KRUSKAL_CODE = `procedure Kruskal(G = (V, E))
  Sắp xếp các cạnh của E theo trọng số tăng dần
  T ← ∅ ; mỗi đỉnh là một tập riêng (MakeSet)
  for mỗi cạnh (u, v) theo thứ tự đã sắp do
    if Find(u) ≠ Find(v) then          // không tạo chu trình
      T ← T ∪ {(u, v)} ; Union(u, v)
    if |T| = |V| − 1 then break
  return T                             // O(|E| log |E|)`;

export function bKruskal(g, { showCode = true } = {}) {
  const r = A.kruskal(g.nodes.map((n) => n.id), g.edges);
  const out = [];
  if (showCode) out.push(CODE(KRUSKAL_CODE, 'Thuật toán Kruskal (tham lam)'));
  out.push(GRAPH(g, [], { caption: 'Đồ thị ban đầu' }));
  out.push(P(`<b>Bước 1</b> — sắp xếp các cạnh tăng dần: ${r.sorted.map((e) => `${e.u}${e.v}(${e.w})`).join(', ')}.`));
  out.push(P('<b>Bước 2</b> — xét lần lượt từng cạnh, chọn nếu hai đầu thuộc hai tập khác nhau (không tạo chu trình):'));
  out.push(
    TB(
      ['Cạnh', 'Trọng số', 'Quyết định', 'Các tập đỉnh sau bước', 'Tổng'],
      r.rows.map((row) =>
        row.skip
          ? [`${row.e.u}${row.e.v}`, String(row.e.w), '<span class="mut">Đã đủ |V|−1 cạnh, dừng</span>', '', '']
          : [
              `${row.e.u}${row.e.v}`,
              String(row.e.w),
              row.take ? '<b class="ok">Chọn</b>' : '<span class="bad">Loại — tạo chu trình</span>',
              row.comps,
              String(row.total),
            ],
      ),
    ),
  );
  out.push(GRAPH(g, r.tree.map(ekey), { caption: 'Cây khung nhỏ nhất (cạnh tô đậm)' }));
  out.push(ANS(`Cây khung nhỏ nhất gồm ${r.tree.length} cạnh: <b>${r.tree.map((e) => `${e.u}${e.v}(${e.w})`).join(', ')}</b>; tổng trọng số = <b>${r.total}</b>.`));
  return out;
}

export const DIJKSTRA_CODE = `procedure Dijkstra(G, s)
  for mỗi đỉnh v do d[v] ← ∞ ; trước[v] ← nil
  d[s] ← 0 ; S ← ∅
  while S ≠ V do
    u ← đỉnh ∉ S có d[u] nhỏ nhất        // lựa chọn tham lam
    S ← S ∪ {u}
    for mỗi đỉnh v kề u, v ∉ S do
      if d[u] + w(u, v) < d[v] then
        d[v] ← d[u] + w(u, v) ; trước[v] ← u
  // O(|V|²) với mảng, O((|V| + |E|) log |V|) với heap`;

export function bDijkstra(g, src, { showCode = true } = {}) {
  const V = g.nodes.map((n) => n.id);
  const r = A.dijkstra(V, g.edges, src, g.directed);
  const out = [];
  if (showCode) out.push(CODE(DIJKSTRA_CODE, 'Thuật toán Dijkstra (tham lam)'));
  out.push(GRAPH(g, [], { caption: `Đồ thị — đỉnh nguồn ${src}` }));
  const cell = (st, v) => {
    if (st.done && st.d !== Infinity) return { v: `${st.d}, ${st.p || '—'}`, hl: 'muted' };
    return st.d === Infinity ? '∞, —' : `${st.d}, ${st.p || '—'}`;
  };
  const rows = r.rows.map((row, k) => {
    const cells = V.map((v) => {
      const st = row.state[v];
      if (row.chosen === v) return hl(`<b>${st.d}, ${st.p || '—'}</b> ★`, 'ans');
      return cell(st, v);
    });
    return [k === 0 ? 'Khởi tạo' : String(k), row.chosen || '—', ...cells, row.upd && row.upd.length ? row.upd.join('<br/>') : k === 0 ? `d[${src}] = 0` : '<span class="mut">không cập nhật</span>'];
  });
  out.push(TB(['Bước', 'Chọn u', ...V.map((v) => `d[${v}], trước`), 'Cập nhật'], rows, { caption: 'Mỗi ô ghi "d, đỉnh trước". ★ = đỉnh được chọn ở bước đó; ô xám = đã cố định' }));
  const paths = V.filter((v) => v !== src).map((v) => [v, r.d[v] === Infinity ? '∞' : String(r.d[v]), r.d[v] === Infinity ? 'không có đường' : r.pathTo(v).join(' → ')]);
  out.push(TB(['Đỉnh đích', 'Độ dài ngắn nhất', 'Đường đi'], paths));
  const treeEdges = V.filter((v) => r.prev[v]).map((v) => {
    const e = g.edges.find((x) => (x.u === r.prev[v] && x.v === v) || (!g.directed && x.u === v && x.v === r.prev[v]));
    return ekey(e);
  });
  out.push(GRAPH(g, treeEdges, { caption: `Cây đường đi ngắn nhất từ ${src}` }));
  return out;
}

export const HUFF_CODE = `procedure Huffman(C)               // C: tập ký tự kèm tần suất
  Q ← hàng đợi ưu tiên chứa các ký tự (theo tần suất)
  for i ← 1 to |C| − 1 do
    x ← ExtractMin(Q) ; y ← ExtractMin(Q)   // 2 nút nhỏ nhất
    tạo nút z: z.trái ← x ; z.phải ← y ; f(z) ← f(x) + f(y)
    Insert(Q, z)
  return ExtractMin(Q)               // gốc cây — O(n log n)`;

export function bHuffman(freqs, { showCode = true } = {}) {
  const r = A.huffman(freqs);
  const toNode = (n, edge) => ({
    label: n.leaf ? `${n.label}` : String(n.f),
    sub: n.leaf ? String(n.f) : '',
    status: n.leaf ? 'sol' : 'ok',
    edge,
    children: n.leaf ? [] : [toNode(n.left, '0'), toNode(n.right, '1')],
  });
  const out = [];
  if (showCode) out.push(CODE(HUFF_CODE, 'Thuật toán Huffman (tham lam)'));
  out.push(TB(['Ký tự', ...freqs.map((f) => f[0])], [['Tần suất', ...freqs.map((f) => String(f[1]))]], { center: true }));
  out.push(
    TB(
      ['Bước', 'Hàng đợi (tăng dần)', 'Lấy 2 nút nhỏ nhất', 'Nút mới'],
      r.steps.map((s, k) => [String(k + 1), s.before, `${s.x.label}:${s.x.f} và ${s.y.label}:${s.y.f}`, `<b>${s.z.f}</b>`]),
    ),
  );
  out.push(TREE(toNode(r.root), { caption: 'Cây Huffman (nhánh trái = 0, nhánh phải = 1; lá xanh là ký tự)' }));
  out.push(
    TB(
      ['Ký tự', 'Tần suất', 'Mã Huffman', 'Số bit', 'Tần suất × số bit'],
      freqs.map(([c, f]) => [c, String(f), `<code>${r.codes[c]}</code>`, String(r.codes[c].length), String(f * r.codes[c].length)]),
    ),
  );
  out.push(ANS(`Tổng số bit = <b>${r.total}</b> (trung bình ${A.fmt(r.total / r.sumF, 3)} bit/ký tự). Mã độ dài cố định cần ${r.fixed} bit/ký tự ⇒ ${r.fixedBits} bit ⇒ tiết kiệm ${A.fmt((100 * (r.fixedBits - r.total)) / r.fixedBits, 2)}%.`));
  return out;
}

export function bCoin(coins, amount, { unit = '' } = {}) {
  const r = A.coinGreedy(coins, amount);
  const out = [];
  out.push(CODE(`procedure DoiTien(c[1..k] giảm dần, S)
  for i ← 1 to k do
    x[i] ← S div c[i]        // lấy nhiều nhất đồng mệnh giá lớn
    S ← S − x[i]·c[i]
  if S > 0 then "không đổi được"
  // O(k) sau khi sắp xếp, O(k log k) tính cả sắp xếp`, 'Thuật toán đổi tiền tham lam'));
  out.push(P(`Mệnh giá (sắp giảm dần): ${coins.slice().sort((a, b) => b - a).join(', ')}${unit}; số tiền cần đổi S = ${amount}${unit}.`));
  out.push(TB(['Mệnh giá', 'S trước', 'Số đồng lấy = S div c', 'S còn lại'], r.rows.map((x) => [`${x.c}${unit}`, String(x.before), x.k ? `<b>${x.k}</b>` : '0', String(x.after)])));
  if (r.rest > 0) out.push(WARN(`Còn dư ${r.rest}${unit} ⇒ thuật toán tham lam KHÔNG đổi được.`));
  else out.push(ANS(`Tham lam dùng <b>${r.count}</b> đồng: ${r.rows.filter((x) => x.k).map((x) => `${x.k}×${x.c}${unit}`).join(' + ')}.`));
  if (r.optCount < r.count || (r.rest > 0 && r.optCount !== Infinity))
    out.push(WARN(`Phương án tối ưu chỉ cần <b>${r.optCount}</b> đồng: ${r.opt.join(' + ')} ⇒ với bộ mệnh giá này, tham lam KHÔNG cho kết quả tối ưu (cần dùng QHĐ).`));
  else out.push(TIP(`Đối chiếu bằng QHĐ: số đồng ít nhất cũng là ${r.optCount} ⇒ tham lam cho kết quả tối ưu với bộ mệnh giá này.`));
  return out;
}

export function bGreedyKnap(items, W, { fractional = true, wName = 'Trọng lượng', vName = 'Giá trị', unitW = '', unitV = '' } = {}) {
  const r = A.greedyKnapsack(items, W, fractional);
  const out = [];
  out.push(P(`Tính tỉ lệ ${vName.toLowerCase()} / ${wName.toLowerCase()} của từng đồ vật rồi sắp giảm dần:`));
  out.push(
    TB(
      ['Thứ tự', 'Đồ vật', wName, vName, 'Tỉ lệ v/w'],
      r.sorted.map((it, k) => [String(k + 1), it.name, `${it.w}${unitW}`, `${it.v}${unitV}`, A.fmt(it.r, 3)]),
    ),
  );
  out.push(
    TB(
      ['Xét', 'Lấy', 'Sức chứa còn lại', `Tổng ${vName.toLowerCase()}`],
      r.rows.map((x) => [
        x.it.name,
        x.take === 1 ? '<b class="ok">Lấy hết</b>' : x.take > 0 ? `<b class="ok">Lấy ${A.fmt(x.take, 3)} phần</b>` : '<span class="mut">Không lấy (không đủ chỗ)</span>',
        `${A.fmt(x.cap)}${unitW}`,
        `${A.fmt(x.total, 3)}${unitV}`,
      ]),
    ),
  );
  out.push(ANS(`Tổng ${vName.toLowerCase()} thu được = <b>${A.fmt(r.total, 3)}${unitV}</b>.`));
  return { blocks: out, r };
}

export function bTruck(weights, W) {
  const sorted = weights.map((w, i) => ({ w, name: `T${i + 1}` })).sort((a, b) => a.w - b.w);
  let sum = 0;
  const rows = [];
  let cnt = 0;
  for (const it of sorted) {
    if (sum + it.w <= W) {
      sum += it.w;
      cnt++;
      rows.push([it.name, String(it.w), '<b class="ok">Chất lên</b>', String(sum)]);
    } else rows.push([it.name, String(it.w), `<span class="bad">Không chất (${sum} + ${it.w} > ${W})</span>`, String(sum)]);
  }
  return [
    P(`Sắp các thùng tăng dần theo trọng lượng: ${sorted.map((x) => `${x.name}(${x.w})`).join(', ')}.`),
    TB(['Thùng', 'Trọng lượng', 'Quyết định', 'Tổng tải'], rows),
    ANS(`Chở được nhiều nhất <b>${cnt}</b> thùng, tổng tải ${sum}/${W} tấn.`),
  ];
}

export function bActivity(jobs) {
  const r = A.activitySelect(jobs);
  return [
    P('Sắp các công việc theo thời điểm kết thúc tăng dần, rồi chọn công việc bắt đầu sau (hoặc đúng lúc) công việc vừa chọn kết thúc:'),
    TB(
      ['Công việc', 'Bắt đầu s', 'Kết thúc f', 'Kết thúc của việc chọn gần nhất', 'Quyết định'],
      r.rows.map((x) => [x.j.name, String(x.j.s), String(x.j.f), x.last === -Infinity ? '—' : String(x.last), x.ok ? '<b class="ok">Chọn</b>' : '<span class="bad">Loại (trùng giờ)</span>']),
    ),
    ANS(`Chọn được nhiều nhất <b>${r.chosen.length}</b> công việc: <b>${r.chosen.map((j) => j.name).join(', ')}</b>.`),
  ];
}

// ================= QUAY LUI =================

export const BT_TEMPLATE = `Recursive-backtracking(k)              // cấu trúc tổng quát (slide 7)
begin
   if (s = (s1, s2, ..., sk-1) là nghiệm) then process(s)
   else
      for j from 1 to |Ak| do           // thử mọi giá trị có thể của thành phần k
         sk = akj                       // Ak = {ak1, ak2, ...}
         if ((s1, s2, ..., sk) is promising) then
            Recursive-backtracking(k+1) // xây thành phần tiếp theo
         endif
      endfor
   endif
end
// Gọi: Recursive-backtracking(1)`;

export function bBinaryStrings(n, { showCode = true } = {}) {
  const r = A.binaryTree(n);
  const out = [];
  if (showCode)
    out.push(
      CODE(
        `procedure Try(i)
  for j ← 0 to 1 do
    x[i] ← j
    if i = n then Print(x[1..n])
    else Try(i + 1)
// Gọi: Try(1) — sinh 2^n dãy, độ phức tạp O(n·2^n)`,
        'Thuật toán quay lui liệt kê dãy nhị phân độ dài n',
      ),
    );
  out.push(TREE(r.root, { caption: `Cây không gian trạng thái với n = ${n} (mỗi tầng i chọn x[i] ∈ {0, 1}; lá xanh là nghiệm)`, edgeFromLabel: true }));
  out.push(ANS(`Có 2<sup>${n}</sup> = <b>${r.sols.length}</b> dãy theo thứ tự sinh: ${r.sols.join(', ')}.`));
  return out;
}

export function bStrings(alphabet, n, { rule, ruleText, showCode = true } = {}) {
  const r = A.binaryTree(n, alphabet, rule || (() => true));
  const out = [];
  if (showCode)
    out.push(
      CODE(
        `procedure Try(i)
  for mỗi ký tự c ∈ {${alphabet.join(', ')}} do
    if ${ruleText ? ruleText : 'true'} then
      x[i] ← c
      if i = n then Print(x[1..n])
      else Try(i + 1)
// Gọi: Try(1)`,
        'Thuật toán quay lui',
      ),
    );
  out.push(TREE(r.root, { caption: `Cây không gian trạng thái với n = ${n}${rule ? ' (nút đỏ: vi phạm điều kiện, bị cắt)' : ''}` }));
  out.push(ANS(`Có <b>${r.sols.length}</b> chuỗi: ${r.sols.join(', ')}.`));
  return out;
}

export function bKSubsets(n, k, { showCode = true } = {}) {
  const r = A.kSubsetTree(n, k);
  const out = [];
  if (showCode)
    out.push(
      CODE(
        `procedure Try(i)                      // x[0] = 0
  for v ← x[i−1] + 1 to n − k + i do    // giữ x[1] < x[2] < ... < x[k]
    x[i] ← v
    if i = k then Print(x[1..k])
    else Try(i + 1)
// Gọi: Try(1) — có C(n, k) nghiệm`,
        'Thuật toán quay lui liệt kê tập con k phần tử của {1, …, n}',
      ),
    );
  out.push(TREE(r.root, { caption: `Cây không gian trạng thái với n = ${n}, k = ${k}` }));
  out.push(ANS(`Có C(${n}, ${k}) = <b>${r.sols.length}</b> tập con: ${r.sols.map((s) => '{' + s.join(',') + '}').join(', ')}.`));
  return out;
}

export function bPerm(n, { showCode = true } = {}) {
  const r = A.permTree(n);
  const out = [];
  if (showCode)
    out.push(
      CODE(
        `procedure Try(i)
  for v ← 1 to n do
    if not used[v] then
      x[i] ← v ; used[v] ← true
      if i = n then Print(x[1..n])
      else Try(i + 1)
      used[v] ← false                   // quay lui
// Gọi: Try(1) — có n! hoán vị, O(n·n!)`,
        'Thuật toán quay lui liệt kê hoán vị',
      ),
    );
  out.push(TREE(r.root, { caption: `Cây không gian trạng thái liệt kê hoán vị của {1..${n}}` }));
  out.push(ANS(`Có ${n}! = <b>${r.sols.length}</b> hoán vị: ${r.sols.join(', ')}.`));
  return out;
}

export const QUEENS_CODE = `N-queens(k)                           // đặt hậu thứ k ở hàng k (slide 7)
begin
   if (k = n+1) then print(s[1..n])     // đã đặt đủ n hậu
   else
      for i from 1 to n do              // thử từng cột i
         s[k] = i
         if (promising(s[1..k])) then N-queens(k+1)
         endif
      endfor
   endif
end

promising(s[1..k])
begin
   for i from 1 to k-1 do
      if (s[k] = s[i] or |i-k| = |s[i]-s[k]|) then return false
      endif
   endfor
   return true
end
// Gọi: N-queens(1)`;

export const QUEENS_ARRAY_CODE = `procedure Try(i)                      // đặt hậu ở hàng i
  for j ← 1 to n do                     // thử từng cột j
    if cot[j] and cheo1[i + j] and cheo2[i − j + n] then
      x[i] ← j
      cot[j] ← cheo1[i + j] ← cheo2[i − j + n] ← false
      if i = n then Print(x[1..n])
      else Try(i + 1)
      cot[j] ← cheo1[i + j] ← cheo2[i − j + n] ← true   // quay lui
// Gọi: Try(1) — 3 mảng logic giúp kiểm tra an toàn trong O(1)`;

export function bQueens(n, { withDead = false, firstOnly = false, showCode = true } = {}) {
  const r = A.queensTree(n, { withDead, firstOnly });
  const out = [];
  if (showCode) out.push(CODE(QUEENS_CODE, `Thuật toán quay lui cho bài toán ${n} quân hậu`));
  out.push(
    P(
      `Biểu diễn nghiệm: s[k] = cột của quân hậu ở hàng k. Hai hậu (i, s[i]) và (k, s[k]) tấn công nhau khi cùng cột (s[i] = s[k]) hoặc cùng đường chéo (|i − k| = |s[i] − s[k]|).`,
    ),
  );
  out.push(
    TREE(r.root, {
      kind: 'queens',
      n,
      caption: `Cây không gian trạng thái ${n} hậu — mỗi nút là một bàn cờ ${n}×${n}. ${withDead ? 'Nút có dấu ✗ đỏ: vị trí bị tấn công, cắt nhánh ngay. ' : ''}Viền cam: ngõ cụt (không đặt tiếp được) ⇒ quay lui. Viền xanh: nghiệm.`,
    }),
  );
  out.push(ANS(`Tìm được <b>${r.sols.length}</b> nghiệm${firstOnly ? ' (dừng ở nghiệm đầu tiên)' : ''}: ${r.sols.map((s) => '(' + s.join(', ') + ')').join(', ')}. Cây có ${r.count} nút.`));
  return { blocks: out, r };
}

export function bMaze(grid, start, end) {
  const r = A.mazeSolve(grid, start, end);
  const out = [];
  out.push(
    CODE(
      `procedure Try(r, c)                    // đang đứng ở ô (r, c)
  danhDau[r][c] ← true ; path.push((r, c))
  if (r, c) = Đích then return true
  for mỗi hướng (dr, dc) ∈ {Xuống, Phải, Lên, Trái} do
    nr ← r + dr ; nc ← c + dc
    if ô (nr, nc) trong bảng, không phải tường, chưa đi qua then
      if Try(nr, nc) then return true
  path.pop()                             // ngõ cụt ⇒ quay lui
  return false`,
      'Thuật toán quay lui tìm đường trong mê cung',
    ),
  );
  out.push({ t: 'maze', grid, start, end, caption: 'Mê cung ban đầu (ô đen = tường, S = xuất phát, E = đích)' });
  const steps = r.log
    .filter((x) => x.type !== 'try')
    .map((x) => (x.type === 'go' ? `→ (${x.r + 1},${x.c + 1})` : `<span class="bad">↩ quay lui khỏi (${x.r + 1},${x.c + 1})</span>`));
  out.push(P(`Thứ tự thử hướng: Xuống, Phải, Lên, Trái. Ô ghi theo (hàng, cột), đánh số từ 1. Các bước đi: ${steps.join(' ')}`));
  out.push({ t: 'maze', grid, start, end, visit: r.visitOrder, path: r.path, dead: [...r.deadCells], caption: 'Kết quả: số trong ô là thứ tự đi tới; ô xanh = đường đi tìm được; ô cam = ngõ cụt đã quay lui' });
  out.push(r.found ? ANS(`Đường đi (${r.path.length} ô): <b>${r.path.map(([a, b]) => `(${a + 1},${b + 1})`).join(' → ')}</b>.`) : WARN('Không có đường đi.'));
  return out;
}

export function bSubsetSum(a, S) {
  const r = A.subsetSumTree(a, S);
  return [
    CODE(
      `procedure Try(i, sum)               // chọn tiếp phần tử từ vị trí i
  if sum = S then Print(tập đã chọn) ; return
  for j ← i to n do
    if sum + a[j] ≤ S then            // cắt nhánh khi vượt S
      chọn a[j] ; Try(j + 1, sum + a[j]) ; bỏ chọn a[j]`,
      'Thuật toán quay lui tìm tập con có tổng bằng S',
    ),
    TREE(r.root, { caption: `Cây quay lui với a = {${a.join(', ')}}, S = ${S} (nút đỏ: tổng vượt S, bị cắt)` }),
    ANS(`Các tập con có tổng ${S}: <b>${r.sols.map((s) => '{' + s.join(', ') + '}').join(', ') || 'không có'}</b>.`),
  ];
}

// ================= ĐỘ PHỨC TẠP =================

export function bExperiment(fn, label, ns = [1, 2, 3, 4, 5, 6, 7, 8], guess) {
  const rows = A.experiment(fn, ns);
  return TB(
    ['n', ...rows.map((x) => String(x.n))],
    [
      [label, ...rows.map((x) => String(x.t))],
      ...(guess ? [[guess.label, ...rows.map((x) => A.fmt(guess.f(x.n), 2))]] : []),
    ],
    { center: true, caption: 'Đo thực nghiệm (đếm số phép toán cơ bản khi cho chạy với n = 1..8)' },
  );
}

// ================= LÝ THUYẾT THEO SLIDE (dùng chung cho các đề) =================

export const SL_RULES = TB(
  ['Quy tắc tính độ phức tạp (slide 2)', 'Cách dùng'],
  [
    ['Lệnh tuần tự', 'cộng số phép toán của từng lệnh'],
    ['if C then I₁ else I₂', 'P ≤ P(C) + max(P(I₁), P(I₂))'],
    ['Vòng lặp', 'Σ P(i), P(i) = số phép toán ở lần lặp thứ i'],
    ['Gọi hàm đệ quy', 'lập hệ thức truy hồi rồi giải (thế liên tiếp)'],
  ],
);
export const SL_CASES = L([
  'Tốt nhất: C<sub>min</sub>(n) = min{C(d) | d ∈ D<sub>n</sub>}; xấu nhất: C<sub>max</sub>(n) = max{C(d) | d ∈ D<sub>n</sub>}; trung bình: C<sub>avg</sub>(n) = Σ p(d)·C(d).',
  'Luôn có C<sub>min</sub>(n) ≤ C<sub>avg</sub>(n) ≤ C<sub>max</sub>(n).',
]);
export const SL_ASYM = L([
  '<b>O</b>: f = O(g) nếu ∃ c &gt; 0, n₀ &gt; 0: 0 ≤ f(n) ≤ c·g(n), ∀ n ≥ n₀ (g là chặn trên).',
  '<b>Ω</b>: f = Ω(g) nếu ∃ c &gt; 0, n₀ &gt; 0: 0 ≤ c·g(n) ≤ f(n), ∀ n ≥ n₀ (g là chặn dưới).',
  '<b>Θ</b>: f = Θ(g) nếu ∃ c₁, c₂ &gt; 0, n₀ &gt; 0: 0 ≤ c₁g(n) ≤ f(n) ≤ c₂g(n), ∀ n ≥ n₀.',
  '<b>o</b>: lim f/g = 0 ⇒ f tăng chậm hơn hẳn g.',
]);
export const SL_REC = L([
  'Nguyên tắc (slide 3): có <b>trường hợp đơn giản</b> (điểm dừng, lời giải đã biết) và <b>cách chuyển trường hợp phức tạp về trường hợp đơn giản</b>.',
  'Dãy giá trị tham số của các lời gọi phải <b>biến đổi đơn điệu</b> và đạt tới điểm dừng ⇒ thuật toán chắc chắn dừng.',
  'Thời gian chạy: gọi C(n) là số phép toán cơ bản ⇒ lập <b>hệ thức truy hồi</b>, giải bằng thế liên tiếp.',
]);
export const SL_GREEDY = CODE(`greedy(C: tập ứng viên)                  // cấu trúc tổng quát — slide 6
begin
  S = ∅
  while (C ≠ ∅ and S chưa là lời giải) do
     x = choose(C)                       // lựa chọn tham lam
     C = C − {x}
     if (S ∪ {x} có thể là lời giải) then S = S ∪ {x}
  endwhile
  if (S là lời giải) then return S else return 0
end`, 'Cấu trúc tham lam tổng quát (slide 6)');
export const SL_GREEDY_PROOF = L([
  'Thuật toán tham lam cho lời giải tối ưu nếu bài toán có 2 tính chất (slide 6):',
  '<b>Tính chất lựa chọn tham lam</b>: luôn có một lời giải tối ưu chứa lựa chọn tham lam đầu tiên.',
  '<b>Tính chất cấu trúc con tối ưu</b>: nếu S tối ưu chứa lựa chọn c thì S − {c} là lời giải tối ưu của bài toán con không chứa c.',
]);
export const SL_DP = OL([
  'Xác định <b>cấu trúc của lời giải tối ưu</b> (lời giải tối ưu chứa lời giải tối ưu của bài toán con).',
  '<b>Định nghĩa đệ quy</b> giá trị của lời giải tối ưu (công thức truy hồi).',
  '<b>Tính giá trị tối ưu từ dưới lên</b>: bắt đầu từ các trường hợp đơn giản (điểm dừng), lưu vào bảng, lặp tới bài toán ban đầu.',
  '<b>Xây dựng lời giải tối ưu</b> từ thông tin đã tính (truy vết).',
]);
export const SL_DP_NOTE = P('QHĐ = chia để trị + bộ nhớ: các bài toán con <b>không độc lập</b> (trùng nhau) nên mỗi bài toán con chỉ giải 1 lần và lưu vào bảng; làm <b>từ dưới lên</b> (bottom-up).');
export const SL_DC = [
  L(['<b>Chia</b> (Divide): chia bài toán thành các bài toán con.', '<b>Trị</b> (Conquer): giải đệ quy các bài toán con; đủ nhỏ thì giải trực tiếp.', '<b>Kết hợp</b> (Combine): ghép lời giải các bài toán con thành lời giải bài toán ban đầu.']),
  CODE(`divide-and-conquer(x: problem): solution     // slide 4
begin
   if (x nhỏ và đơn giản) then return (lời giải)
   else
      chia x thành các bài toán con x1, x2, ..., xk
      for i from 1 to k do si = divide-and-conquer(xi) endfor
      kết hợp các si thành lời giải s của x
      return (s)
   endif
end`, 'Cấu trúc chia để trị tổng quát (slide 4)'),
];
export const SL_BT = (rep, sets, cond, fin) =>
  OL([
    `<b>Biểu diễn nghiệm</b>: ${rep}`,
    `<b>Các tập A₁, …, Aₙ và thứ tự xét</b>: ${sets}`,
    `<b>Điều kiện tiếp tục</b> (promising): ${cond}`,
    `<b>Tiêu chí nghiệm cuối cùng</b>: ${fin}`,
  ]);

// ================= BUILDER BỔ SUNG =================

export const MAXMIN_CODE = `maxmin(A, x, y)                          // slide 4
begin
   if (y − x ≤ 1) then
      return (max(A[x], A[y]), min(A[x], A[y]))
   else
      (max1, min1) = maxmin(A, x, (x+y)/2)
      (max2, min2) = maxmin(A, (x+y)/2 + 1, y)
      return (max(max1, max2), min(min1, min2))
   endif
end
// Gọi: maxmin(A, 1, n)`;

export function bMaxMin(arr) {
  const r = A.maxMinTrace(arr);
  const n = arr.length;
  return [
    CODE(MAXMIN_CODE, 'Thuật toán chia để trị tìm max, min'),
    TREE(r.root, { caption: `Cây lời gọi đệ quy với A = [${arr.join(', ')}] (lá: đoạn ≤ 2 phần tử, giải trực tiếp)` }),
    ANS(`max = <b>${r.max}</b>, min = <b>${r.min}</b>, dùng <b>${r.comps}</b> phép so sánh (công thức 3n/2 − 2 = ${(3 * n) / 2 - 2}); cách duyệt thường dùng 2(n − 1) = ${2 * (n - 1)}.`),
  ];
}

export const KARA_CODE = `Karatsuba(a, b, n)                       // slide 4
begin
   if (n = 1) then return a * b
   else
      chia a thành 2 nửa aL, aR ; b thành 2 nửa bL, bR
      p = Karatsuba(aL, bL, n/2)
      q = Karatsuba(aR, bR, n/2)
      r = Karatsuba(aL + aR, bL + bR, n/2)
      return p·10ⁿ + (r − p − q)·10^(n/2) + q
   endif
end`;

export function bKaratsuba(a, b) {
  const r = A.karatsubaTrace(a, b);
  return [
    CODE(KARA_CODE, 'Thuật toán Karatsuba'),
    TB(
      ['Tích', 'Tách (n/2 = h chữ số)', 'p = aL·bL', 'q = aR·bR', 'r = (aL+aR)(bL+bR)', 'Kết quả p·10^(2h) + (r−p−q)·10^h + q'],
      r.rows.map((x) => [`${x.x} × ${x.y}`, `${x.x} → ${x.xL} | ${x.xR}; ${x.y} → ${x.yL} | ${x.yR} (h = ${x.h})`, String(x.p), String(x.q), String(x.r), `${x.p}·10^${2 * x.h} + ${x.r - x.p - x.q}·10^${x.h} + ${x.q} = <b>${x.val}</b>`]),
      { caption: 'Các bước tính (từ lời gọi ngoài cùng vào trong)' },
    ),
    TREE(r.root, { caption: 'Cây lời gọi đệ quy (mỗi nút sinh 3 lời gọi p, q, r; lá là tích 1 chữ số)' }),
    ANS(`${a} × ${b} = <b>${r.value}</b> (kiểm tra: ${a * b}); dùng ${r.mults} phép nhân 1 chữ số.`),
  ];
}

export const PRIM_CODE = `procedure Prim(G = (V, E), s)
  T ← ∅ ; U ← {s}                       // U: các đỉnh đã vào cây
  while U ≠ V do
    chọn cạnh (u, v) nhỏ nhất với u ∈ U, v ∉ U   // lựa chọn tham lam
    T ← T ∪ {(u, v)} ; U ← U ∪ {v}
  return T                               // O(|V|²) với ma trận kề`;

export function bPrim(g, start, { showCode = true } = {}) {
  const r = A.prim(g.nodes.map((n) => n.id), g.edges, start);
  const out = [];
  if (showCode) out.push(CODE(PRIM_CODE, 'Thuật toán Prim (tham lam)'));
  out.push(GRAPH(g, [], { caption: 'Đồ thị ban đầu' }));
  out.push(
    TB(
      ['Bước', 'Các cạnh nối U với V − U', 'Chọn', 'U sau bước', 'Tổng'],
      r.rows.map((x, i) => [String(i + 1), x.cand.join(', '), `<b class="ok">${x.e.u}${x.e.v}(${x.e.w})</b>`, `{${x.set}}`, String(x.total)]),
    ),
  );
  out.push(GRAPH(g, r.tree.map(ekey), { caption: 'Cây khung nhỏ nhất (cạnh tô đậm)' }));
  out.push(ANS(`Cây khung nhỏ nhất (Prim, bắt đầu từ ${start}): <b>${r.tree.map((e) => `${e.u}${e.v}(${e.w})`).join(', ')}</b>; tổng trọng số = <b>${r.total}</b>.`));
  return { blocks: out, r };
}

export const PATH_CODE = `path(k)                                   // slide 7
begin
   if (s[k−1] = thành phố đích) then print(s[1..k−1])
   else
      for j from 1 to n do
         s[k] = j
         if (promising(s[1..k])) then path(k+1) endif
      endfor
   endif
end

promising(s[1..k])
begin
   if (C[s[k−1], s[k]] = 0) then return false endif   // không có đường trực tiếp
   for i from 1 to k−1 do
      if (s[i] = s[k]) then return false endif         // đã đi qua
   endfor
   return true
end
// Gọi: s[1] = thành phố xuất phát ; path(2)`;

export function bFindPath(g, n, edges, s, t) {
  const r = A.findPathTree(n, edges, s, t);
  return [
    CODE(PATH_CODE, 'Thuật toán quay lui tìm mọi đường đi'),
    TB(['C', ...Array.from({ length: n }, (_, i) => String(i + 1))], r.C.slice(1).map((row, i) => [String(i + 1), ...row.slice(1).map(String)]), { center: true, caption: 'Ma trận kề C[i, j] (1: có đường trực tiếp)' }),
    TREE(r.root, { caption: `Cây không gian trạng thái từ ${s} đến ${t} (nhãn = đường đi bộ phận; lá xanh: tới đích; viền cam: ngõ cụt ⇒ quay lui)` }),
    ANS(`Có <b>${r.sols.length}</b> đường đi từ ${s} đến ${t}: <b>${r.sols.map((p) => p.join('→')).join('; ')}</b>.`),
  ];
}

export const KNAPBT_CODE = `backpacking(k, W)                         // slide 7 (bản đơn giản)
begin
   if (k − 1 = n) then
      value = Σ s[i]·v[i]
      if (value > best-value) then
         best-value = value ; best-solution = (s1, ..., sn)
      endif
   else
      s[k] = 0 ; backpacking(k+1, W)
      if (W ≥ w[k]) then
         s[k] = 1 ; backpacking(k+1, W − w[k])
      endif
   endif
end
// best-value = 0 ; backpacking(1, W)`;

export function bKnapBT(items, W) {
  const r = A.knapsackBTTree(items, W);
  return [
    CODE(KNAPBT_CODE, 'Thuật toán quay lui cho ba lô 0-1'),
    TREE(r.root, { caption: `Cây quay lui (cạnh 0: không lấy, 1: lấy; W = sức chứa còn lại, V = giá trị; nút đỏ: không đủ chỗ, bị cắt)` }),
    TB(['Nghiệm (s₁…sₙ)', 'Giá trị', 'Ghi nhận'], (() => { let b = -1; return r.leaves.map((x) => { const up = x.val > b; if (up) b = x.val; return [x.s.join(''), String(x.val), up ? `<b class="ok">best-value = ${x.val}</b>` : '<span class="mut">không tốt hơn</span>']; }); })(), { caption: 'Thứ tự gặp các lá và cập nhật best-value' }),
    ANS(`Tối ưu: s = (${r.bestSol.join(', ')}) — chọn <b>${r.bestSol.map((x, i) => (x ? items[i].name : null)).filter(Boolean).join(', ')}</b>, giá trị lớn nhất <b>${r.best}</b>.`),
  ];
}

export function bGreedyCriteria(items, W, { unitW = '', unitV = '' } = {}) {
  const crit = [
    ['Giá trị giảm dần', (a, b) => b.v - a.v],
    ['Trọng lượng tăng dần', (a, b) => a.w - b.w],
    ['Tỉ số v/w giảm dần', (a, b) => b.v / b.w - a.v / a.w],
  ];
  const rows = crit.map(([name, cmp]) => {
    let cap = W, total = 0;
    const parts = [];
    for (const it of items.slice().sort(cmp)) {
      if (cap <= 0) break;
      const take = Math.min(1, cap / it.w);
      cap -= take * it.w;
      total += take * it.v;
      parts.push(take === 1 ? it.name : `${A.fmt(take, 3)}·${it.name}`);
    }
    return [name, parts.join(" + "), `${A.fmt(total, 3)}${unitV}`, total];
  });
  const best = Math.max(...rows.map((x) => x[3]));
  return TB(['Tiêu chí', `Đồ vật cho vào (sức chứa ${W}${unitW})`, 'Tổng giá trị'], rows.map((x) => (x[3] === best ? x.slice(0, 3).map((v) => hl(v, 'ans')) : x.slice(0, 3))), { caption: 'So sánh 3 tiêu chí chọn như slide 6' });
}

// ================= BỔ SUNG: LIS, ĐỔI TIỀN QHĐ, BIN PACKING =================

export const LIS_CODE = `LIS(a[1..n])                                 // QHĐ — O(n²)
begin
   for i from 1 to n do
      L[i] = 1 ; prev[i] = 0                   // dãy chỉ gồm a[i]
      for j from 1 to i−1 do
         if (a[j] < a[i] and L[j] + 1 > L[i]) then
            L[i] = L[j] + 1 ; prev[i] = j
         endif
      endfor
   endfor
   k = chỉ số có L[k] lớn nhất
   truy vết k, prev[k], prev[prev[k]], ... để in dãy
   return L[k]
end`;

export function bLIS(a, { showCode = true } = {}) {
  const r = A.lisDP(a);
  const out = [];
  out.push(OL([
    '<b>Bài toán con</b>: L[i] = độ dài dãy con tăng dài nhất <b>kết thúc tại a[i]</b>.',
    '<b>Công thức truy hồi</b>: L[i] = 1 + max{ L[j] : j &lt; i, a[j] &lt; a[i] } (nếu không có j nào thì L[i] = 1).',
    '<b>Lập bảng</b> L[1..n] theo i tăng dần, ghi prev[i] = j đã cho max.',
    '<b>Kết quả</b> = max L[i]; truy vết theo prev để lấy dãy.',
  ]));
  if (showCode) out.push(CODE(LIS_CODE, 'Thuật toán QHĐ tìm dãy con tăng dài nhất'));
  out.push(
    TB(
      ['i', 'a[i]', 'Các j < i có a[j] < a[i]', 'L[i]', 'prev[i]'],
      a.map((x, i) => {
        const js = [];
        for (let j = 0; j < i; j++) if (a[j] < x) js.push(`${j + 1} (L=${r.L[j]})`);
        const on = r.idx.includes(i);
        const cell = (v) => (on ? hl(v, 'path') : v);
        return [String(i + 1), cell(String(x)), js.length ? js.join(', ') : '—', cell(`<b>${r.L[i]}</b>`), r.prev[i] === -1 ? '—' : String(r.prev[i] + 1)];
      }),
      { center: true },
    ),
  );
  out.push(P(`Truy vết: L lớn nhất = ${r.best} tại i = ${r.end + 1} → ${r.idx.map((k) => `a[${k + 1}] = ${a[k]}`).reverse().join(' ← ')}.`));
  out.push(ANS(`Dãy con tăng dài nhất có độ dài <b>${r.best}</b>: <b>${r.seq.join(', ')}</b>. Độ phức tạp Θ(n²).`));
  return out;
}

export const COINDP_CODE = `Coin-change(c[1..k], S)                      // QHĐ — slide 5, Problem 3
begin
   dp[0] = 0
   for i from 1 to S do dp[i] = ∞
   for i from 1 to S do
      for mỗi mệnh giá c do
         if (c ≤ i) then dp[i] = min(dp[i], dp[i − c] + 1)
      endfor
   endfor
   if (dp[S] = ∞) then return −1               // không đổi được
   return dp[S]                                // O(k·S)
end`;

export function bCoinDP(coins, S, { showCode = true } = {}) {
  const r = A.coinDP(coins, S);
  const out = [];
  out.push(OL([
    '<b>Bài toán con</b>: dp[i] = số đồng xu ít nhất để đổi được số tiền i.',
    '<b>Công thức truy hồi</b>: dp[0] = 0; dp[i] = min{ dp[i − c] + 1 : c ≤ i } (∞ nếu không đổi được).',
    '<b>Lập bảng</b> dp[0..S] theo i tăng dần, ghi lại đồng c đã cho min.',
    '<b>Kết quả</b> = dp[S]; truy vết: lấy đồng from[S], S ← S − from[S], …',
  ]));
  if (showCode) out.push(CODE(COINDP_CODE, 'Thuật toán QHĐ đổi tiền'));
  const show = (v) => (v === Infinity ? '∞' : String(v));
  const onPath = new Set();
  for (let x = S, k = 0; x > 0 && r.from[x] && k < 1000; x -= r.from[x], k++) onPath.add(x);
  onPath.add(0);
  out.push(
    TB(
      ['i', ...r.dp.map((_, i) => String(i))],
      [
        ['dp[i]', ...r.dp.map((v, i) => (i === S ? hl(`<b>${show(v)}</b>`, 'ans') : onPath.has(i) ? hl(show(v), 'path') : show(v)))],
        ['đồng chọn', ...r.from.map((c) => (c ? String(c) : '—'))],
      ],
      { center: true, caption: `Mệnh giá {${coins.join(', ')}}, S = ${S}` },
    ),
  );
  out.push(
    TB(
      ['i', 'Tính dp[i] = min(dp[i − c] + 1)'],
      r.dp.slice(1).map((v, k) => {
        const i = k + 1;
        const parts = coins.filter((c) => c <= i).map((c) => `dp[${i - c}] + 1 = ${show(r.dp[i - c] + 1)}`);
        return [String(i), parts.length ? `min(${parts.join(', ')}) = <b>${show(v)}</b>` : '∞ (không có đồng nào ≤ i)'];
      }),
    ),
  );
  if (r.best === -1) out.push(ANS(`dp[${S}] = ∞ ⇒ không đổi được, trả về <b>−1</b>.`));
  else out.push(ANS(`Số đồng ít nhất = <b>${r.best}</b>: ${r.used.join(' + ')} = ${S}.`));
  return out;
}

export const BINPACK_CODE = `First-Fit(a[1..n], C)                         // C: sức chứa mỗi thùng
begin
   m = 0                                         // số thùng đang dùng
   for i from 1 to n do
      j = thùng đầu tiên (1..m) còn chỗ: load[j] + a[i] ≤ C
      if (không có j) then m = m + 1 ; j = m ; load[m] = 0
      load[j] = load[j] + a[i]                  // bỏ a[i] vào thùng j
   endfor
   return m                                      // O(n²) (O(n log n) nếu dùng cây)
end
// Next-Fit: chỉ thử thùng đang mở cuối cùng — O(n)
// First-Fit Decreasing (FFD): sắp a giảm dần rồi chạy First-Fit — O(n log n) + First-Fit`;

export function bBinPacking(items, C, { showCode = true, modes = ['NF', 'FF', 'FFD'] } = {}) {
  const NAME = { NF: 'Next Fit', FF: 'First Fit', FFD: 'First Fit Decreasing' };
  const out = [];
  if (showCode) out.push(CODE(BINPACK_CODE, 'Thuật toán tham lam cho Bin Packing'));
  const res = {};
  for (const m of modes) {
    const r = A.binPack(items, C, m);
    res[m] = r;
    const blocks = [];
    if (m === 'FFD') blocks.push(P(`Sắp giảm dần: ${r.list.map((x) => `${x.name}(${x.w})`).join(', ')}.`));
    blocks.push(
      TB(
        ['Vật', 'Kích thước', 'Quyết định', 'Tải các thùng sau bước'],
        r.rows.map((x) => [x.it.name, String(x.it.w), x.isNew ? `<span class="bad">Mở thùng mới B${x.k + 1}</span>` : `<b class="ok">Bỏ vào B${x.k + 1}</b>`, x.loads.map((l, j) => `B${j + 1}=${l}`).join(', ')]),
      ),
    );
    blocks.push(P(`Kết quả: <b>${r.bins.length} thùng</b> — ${r.bins.map((b, j) => `B${j + 1}{${b.items.map((x) => x.w).join(', ')}}`).join(', ')}.`));
    out.push(PART(NAME[m], blocks));
  }
  const lower = A.binPack(items, C).lower;
  out.push(
    TB(
      ['Chiến lược', 'Số thùng'],
      modes.map((m) => [NAME[m], String(res[m].bins.length)]).concat([['Cận dưới ⌈Σa<sub>i</sub> / C⌉', String(lower)]]),
    ),
  );
  const best = Math.min(...modes.map((m) => res[m].bins.length));
  out.push(ANS(`Tốt nhất trong các chiến lược: <b>${best} thùng</b>${best === lower ? ' = cận dưới ⇒ <b>tối ưu</b>' : ` (cận dưới là ${lower}, chưa chắc tối ưu)`}.`));
  out.push(TIP('Bin Packing là bài toán NP-khó: tham lam cho lời giải gần đúng nhanh (FF dùng không quá ⌊1.7·OPT⌋ thùng, FFD không quá 11/9·OPT + 6/9 thùng); muốn chắc tối ưu phải dùng quay lui/nhánh cận.'));
  return out;
}

// ================= CÁC DẠNG QHĐ BỔ SUNG =================

// 4 bước QHĐ: trạng thái → cơ sở → công thức → truy vết
export const DP4 = (state, base, formula, trace) =>
  PART('Phân tích 4 bước QHĐ', [
    OL([
      `<b>Trạng thái</b>: ${state}`,
      `<b>Trường hợp cơ sở</b>: ${base}`,
      `<b>Công thức truy hồi</b>: ${formula}`,
      `<b>Truy vết</b>: ${trace}`,
    ]),
  ]);

export function bFibDP(n) {
  const r = A.fibDP(n);
  return [
    DP4('F[i] = số Fibonacci thứ i, i = 0..n.', 'F[0] = F[1] = 1 (theo slide 5).', 'F[i] = F[i − 1] + F[i − 2].', 'không cần (chỉ cần giá trị F[n]).'),
    CODE(`Fibonacci-DP(n)                                 // slide 5, Problem 1
begin
   F[0] = 1 ; F[1] = 1
   for i from 2 to n do
      F[i] = F[i−1] + F[i−2]                       // dùng lại 2 giá trị đã lưu
   endfor
   return F[n]                                     // O(n)
end`),
    TB(['i', ...r.F.map((_, i) => String(i))], [['F[i]', ...r.F.map((v, i) => (i === n ? hl(`<b>${v}</b>`, 'ans') : String(v)))]], { center: true }),
    ANS(`F[${n}] = <b>${r.F[n]}</b> với ${n - 1} phép cộng — O(n). Đệ quy thường phải gọi hàm <b>${r.naiveCalls}</b> lần (O(φⁿ)) vì tính lại các F[i] trùng nhau.`),
  ];
}

export function bCatalan(n) {
  const r = A.catalanDP(n);
  const rows = [];
  for (let m = 1; m <= n; m++) rows.push([String(m), m === 1 ? 'cơ sở' : r.terms[m].map((t, k) => `${t} = ${r.T[k + 1]}·${r.T[m - k - 1]}`).join(' + '), m === n ? hl(`<b>${r.T[m]}</b>`, 'ans') : String(r.T[m])]);
  return [
    DP4('T[m] = số Catalan thứ m, m = 1..n.', 'T[1] = 1.', 'T[m] = Σ<sub>i=1..m−1</sub> T[i]·T[m − i].', 'không cần.'),
    CODE(`Catalan-DP(n)                                    // slide 5, Problem 2
begin
   T[1] = 1
   for m from 2 to n do
      T[m] = 0
      for i from 1 to m−1 do T[m] = T[m] + T[i]·T[m−i] endfor
   endfor
   return T[n]                                     // Σ(m−1) = O(n²)
end`),
    TB(['m', 'T[m] = Σ T[i]·T[m − i]', 'T[m]'], rows),
    ANS(`T[${n}] = <b>${r.T[n]}</b>, độ phức tạp O(n²) (đệ quy thường là hàm mũ — slide chứng minh P(n) = Ω(2ⁿ)).`),
  ];
}

export function bMaxSub(a) {
  const r = A.maxSubarray(a);
  return [
    DP4('d[i] = tổng lớn nhất của đoạn con <b>kết thúc tại a[i]</b>.', 'd[1] = a[1].', 'd[i] = max(a[i], d[i − 1] + a[i]) — hoặc bắt đầu đoạn mới tại i, hoặc nối tiếp đoạn trước.', 'đáp án = max d[i]; đi ngược từ vị trí đó đến khi d[i] = a[i] (điểm bắt đầu).'),
    CODE(`Max-subarray(a[1..n])
begin
   d[1] = a[1] ; best = d[1]
   for i from 2 to n do
      d[i] = max(a[i], d[i−1] + a[i])
      best = max(best, d[i])
   endfor
   return best                                     // O(n)
end`),
    TB(
      ['i', 'a[i]', 'd[i − 1] + a[i]', 'd[i]'],
      a.map((x, i) => {
        const on = i >= r.start && i <= r.end;
        const c = (v) => (on ? hl(v, 'path') : v);
        return [String(i + 1), c(String(x)), i === 0 ? '—' : String(r.d[i - 1] + x), c(`<b>${r.d[i]}</b>`)];
      }),
      { center: true },
    ),
    ANS(`Tổng lớn nhất = <b>${r.best}</b>, đoạn a[${r.start + 1}..${r.end + 1}] = (${a.slice(r.start, r.end + 1).join(', ')}). O(n).`),
  ];
}

export function bEditDist(X, Y) {
  const r = A.editDistance(X, Y);
  const head = ['', '∅', ...Y.split('')];
  const rows = r.D.map((row, i) => [i === 0 ? '∅' : X[i - 1], ...row.map((v, j) => (i === X.length && j === Y.length ? hl(`<b>${v}</b>`, 'ans') : r.path.has(`${i},${j}`) ? hl(String(v), 'path') : String(v)))]);
  return [
    DP4('D[i][j] = số phép biến đổi ít nhất để biến X[1..i] thành Y[1..j].', 'D[i][0] = i (xóa i ký tự); D[0][j] = j (chèn j ký tự).', 'nếu x<sub>i</sub> = y<sub>j</sub>: D[i][j] = D[i−1][j−1]; ngược lại D[i][j] = 1 + min(D[i−1][j−1] (thay), D[i−1][j] (xóa), D[i][j−1] (chèn)).', 'từ D[m][n] đi ngược về ô đã cho giá trị min.'),
    TB(head, rows, { center: true, caption: `Bảng D (X = "${X}" theo dòng, Y = "${Y}" theo cột)` }),
    P(`Truy vết: ${r.ops.join(' → ')}.`),
    ANS(`Khoảng cách chỉnh sửa = <b>${r.best}</b>. Độ phức tạp Θ(m·n).`),
  ];
}

export function bSubsetSumDP(a, S) {
  const r = A.subsetSumDP(a, S);
  const head = ['i (a<sub>i</sub>) \\ s', ...Array.from({ length: S + 1 }, (_, s) => String(s))];
  const rows = r.T.map((row, i) => [i === 0 ? '0' : `${i} (${a[i - 1]})`, ...row.map((v, s) => {
    const t = v ? 'T' : '·';
    if (i === a.length && s === S) return hl(`<b>${t}</b>`, 'ans');
    return r.path.has(`${i},${s}`) ? hl(t, 'path') : t;
  })]);
  return [
    DP4('T[i][s] = true nếu chọn được một số phần tử trong a[1..i] có tổng đúng bằng s.', 'T[0][0] = true; T[0][s] = false với s &gt; 0.', 'T[i][s] = T[i−1][s] (không chọn a<sub>i</sub>) <b>or</b> T[i−1][s − a<sub>i</sub>] (chọn a<sub>i</sub>, khi a<sub>i</sub> ≤ s).', 'tại (i, s): nếu T[i−1][s] = false thì a<sub>i</sub> được chọn, s ← s − a<sub>i</sub>.'),
    TB(head, rows, { center: true, caption: 'T = true, · = false' }),
    r.ok ? ANS(`Có tập con tổng ${S}: <b>{${r.chosen.map((i) => a[i - 1]).join(', ')}}</b>. Độ phức tạp Θ(n·S).`) : ANS(`Không có tập con nào có tổng ${S}.`),
  ];
}

export function bUnboundedKnap(items, W) {
  const r = A.unboundedKnap(items, W);
  const cnt = {};
  r.used.forEach((k) => (cnt[items[k].name] = (cnt[items[k].name] || 0) + 1));
  return [
    DP4('V[c] = giá trị lớn nhất với sức chứa c (mỗi loại đồ vật lấy <b>bao nhiêu cái cũng được</b>).', 'V[0] = 0.', 'V[c] = max{ V[c − w<sub>i</sub>] + v<sub>i</sub> : w<sub>i</sub> ≤ c } (0 nếu không vật nào vừa).', 'lấy vật pick[W], c ← c − w<sub>pick</sub>, lặp lại.'),
    TB(
      ['c', ...r.V.map((_, c) => String(c))],
      [
        ['V[c]', ...r.V.map((v, c) => (c === W ? hl(`<b>${v}</b>`, 'ans') : String(v)))],
        ['vật chọn', ...r.pick.map((k) => (k === -1 ? '—' : items[k].name))],
      ],
      { center: true },
    ),
    ANS(`Giá trị lớn nhất = <b>${r.best}</b>: ${Object.entries(cnt).map(([k, v]) => `${v}×${k}`).join(' + ')}. Độ phức tạp Θ(n·W).`),
  ];
}

export function bCoinWays(coins, S) {
  const r = A.coinWays(coins, S);
  return [
    DP4('ways[i] = <b>số cách</b> đổi số tiền i (không tính thứ tự), dùng các mệnh giá đã xét.', 'ways[0] = 1 (một cách: không lấy đồng nào).', 'lần lượt xét từng mệnh giá c: ways[i] = ways[i] + ways[i − c] với i = c..S.', 'không cần (chỉ đếm).'),
    CODE(`Coin-ways(c[1..k], S)
begin
   ways[0] = 1 ; ways[1..S] = 0
   for mỗi mệnh giá c do                           // xét mệnh giá ở vòng ngoài
      for i from c to S do ways[i] = ways[i] + ways[i − c] endfor
   endfor
   return ways[S]                                  // O(k·S)
end`),
    TB(
      ['Sau khi xét', ...Array.from({ length: S + 1 }, (_, i) => String(i))],
      r.rows.map((x, k) => [`c = ${x.c}`, ...x.w.map((v, i) => (k === r.rows.length - 1 && i === S ? hl(`<b>${v}</b>`, 'ans') : String(v)))]),
      { center: true },
    ),
    ANS(`Có <b>${r.best}</b> cách đổi ${S} bằng các mệnh giá {${coins.join(', ')}}.`),
    TIP('Phân biệt: <b>ít đồng nhất</b> dùng min(dp[i − c] + 1); <b>số cách đổi</b> dùng tổng ways[i − c]. Đặt vòng mệnh giá ở ngoài để không đếm trùng các hoán vị (1 + 2 và 2 + 1 là một cách).'),
  ];
}

export function bGridPath(g) {
  const r = A.gridMinPath(g);
  const on = new Set(r.path.map(([i, j]) => `${i},${j}`));
  const m = g.length;
  const n = g[0].length;
  return [
    DP4('D[i][j] = tổng nhỏ nhất của đường đi từ ô (1, 1) đến ô (i, j), chỉ được đi <b>sang phải</b> hoặc <b>xuống</b>.', 'D[1][1] = a[1][1]; dòng đầu D[1][j] = D[1][j−1] + a[1][j]; cột đầu D[i][1] = D[i−1][1] + a[i][1].', 'D[i][j] = a[i][j] + min(D[i−1][j], D[i][j−1]).', 'từ (m, n) đi ngược về ô (trên hoặc trái) có D nhỏ hơn.'),
    TB(['a', ...Array.from({ length: n }, (_, j) => String(j + 1))], g.map((row, i) => [String(i + 1), ...row.map((v, j) => (on.has(`${i},${j}`) ? hl(String(v), 'path') : String(v)))]), { center: true, caption: 'Lưới a (ô tô màu = đường đi tối ưu)' }),
    TB(['D', ...Array.from({ length: n }, (_, j) => String(j + 1))], r.D.map((row, i) => [String(i + 1), ...row.map((v, j) => (i === m - 1 && j === n - 1 ? hl(`<b>${v}</b>`, 'ans') : on.has(`${i},${j}`) ? hl(String(v), 'path') : String(v)))]), { center: true, caption: 'Bảng D' }),
    ANS(`Tổng nhỏ nhất = <b>${r.best}</b>, đường đi: ${r.path.map(([i, j]) => `(${i + 1},${j + 1})`).join(' → ')}. Độ phức tạp Θ(m·n).`),
  ];
}
