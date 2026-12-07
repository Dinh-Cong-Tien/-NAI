// Các thuật toán dùng để TÍNH lời giải cho kiến thức, đề và phòng lab.
// Mọi con số trong lời giải đều được sinh từ đây, không gõ tay.

// ============ CHIA ĐỂ TRỊ ============

// QuickSort (chốt = phần tử giữa, phân hoạch 2 con trỏ i, j như giáo trình).
// Chỉ số trả về là 1-based để khớp với mã giả a[1..n].
export function quickSortTrace(input) {
  const a = input.slice();
  const calls = [];
  let id = 0;
  function qs(l, r, parent) {
    const me = id++;
    if (l >= r) {
      calls.push({ id: me, parent, l: l + 1, r: r + 1, trivial: true, val: l === r ? a[l] : null });
      return;
    }
    const m = Math.floor((l + r) / 2);
    const x = a[m];
    const before = a.slice();
    let i = l;
    let j = r;
    const swaps = [];
    while (i <= j) {
      while (a[i] < x) i++;
      while (a[j] > x) j--;
      if (i <= j) {
        swaps.push({ i: i + 1, j: j + 1, vi: a[i], vj: a[j], same: i === j });
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
        i++;
        j--;
      }
    }
    calls.push({ id: me, parent, l: l + 1, r: r + 1, m: m + 1, x, swaps, before, after: a.slice(), i: i + 1, j: j + 1 });
    qs(l, j, me);
    qs(i, r, me);
  }
  qs(0, a.length - 1, null);
  return { calls, sorted: a };
}

export const matMul = (A, B) => A.map((row, i) => B[0].map((_, j) => row.reduce((s, _v, k) => s + A[i][k] * B[k][j], 0)));
const madd = (A, B) => A.map((r, i) => r.map((v, j) => v + B[i][j]));
const msub = (A, B) => A.map((r, i) => r.map((v, j) => v - B[i][j]));

// Strassen cho ma trận 2x2 (phần tử là số).
export function strassen2(A, B) {
  const [[a11, a12], [a21, a22]] = A;
  const [[b11, b12], [b21, b22]] = B;
  const M = [
    { name: 'M1', f: '(A11 + A22)(B11 + B22)', calc: `(${a11} + ${a22})(${b11} + ${b22})`, v: (a11 + a22) * (b11 + b22) },
    { name: 'M2', f: '(A21 + A22)·B11', calc: `(${a21} + ${a22})·${b11}`, v: (a21 + a22) * b11 },
    { name: 'M3', f: 'A11·(B12 − B22)', calc: `${a11}·(${b12} − ${b22})`, v: a11 * (b12 - b22) },
    { name: 'M4', f: 'A22·(B21 − B11)', calc: `${a22}·(${b21} − ${b11})`, v: a22 * (b21 - b11) },
    { name: 'M5', f: '(A11 + A12)·B22', calc: `(${a11} + ${a12})·${b22}`, v: (a11 + a12) * b22 },
    { name: 'M6', f: '(A21 − A11)(B11 + B12)', calc: `(${a21} − ${a11})(${b11} + ${b12})`, v: (a21 - a11) * (b11 + b12) },
    { name: 'M7', f: '(A12 − A22)(B21 + B22)', calc: `(${a12} − ${a22})(${b21} + ${b22})`, v: (a12 - a22) * (b21 + b22) },
  ];
  const v = M.map((m) => m.v);
  const C = [
    [v[0] + v[3] - v[4] + v[6], v[2] + v[4]],
    [v[1] + v[3], v[0] - v[1] + v[2] + v[5]],
  ];
  return { M, C, check: matMul(A, B) };
}

// Nhân ma trận chia để trị theo khối (8 phép nhân khối) cho n = 4.
export function blockSplit(A) {
  const h = A.length / 2;
  const q = (r0, c0) => A.slice(r0, r0 + h).map((row) => row.slice(c0, c0 + h));
  return [q(0, 0), q(0, h), q(h, 0), q(h, h)];
}
export function blockMul4(A, B) {
  const [A11, A12, A21, A22] = blockSplit(A);
  const [B11, B12, B21, B22] = blockSplit(B);
  const C11 = madd(matMul(A11, B11), matMul(A12, B21));
  const C12 = madd(matMul(A11, B12), matMul(A12, B22));
  const C21 = madd(matMul(A21, B11), matMul(A22, B21));
  const C22 = madd(matMul(A21, B12), matMul(A22, B22));
  return { A11, A12, A21, A22, B11, B12, B21, B22, C11, C12, C21, C22, C: matMul(A, B) };
}
export { madd, msub };

// ============ QUY HOẠCH ĐỘNG ============

// Nhân dãy ma trận: p[0..n], A_i có kích thước p[i-1] x p[i].
export function matrixChain(p) {
  const n = p.length - 1;
  const m = Array.from({ length: n + 1 }, () => Array(n + 1).fill(null));
  const s = Array.from({ length: n + 1 }, () => Array(n + 1).fill(null));
  const steps = [];
  for (let i = 1; i <= n; i++) m[i][i] = 0;
  for (let len = 2; len <= n; len++) {
    for (let i = 1; i + len - 1 <= n; i++) {
      const j = i + len - 1;
      let best = Infinity;
      let bk = -1;
      const cands = [];
      for (let k = i; k < j; k++) {
        const cost = m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j];
        cands.push({ k, a: m[i][k], b: m[k + 1][j], c: p[i - 1] * p[k] * p[j], prod: `${p[i - 1]}·${p[k]}·${p[j]}`, cost });
        if (cost < best) {
          best = cost;
          bk = k;
        }
      }
      m[i][j] = best;
      s[i][j] = bk;
      steps.push({ i, j, cands, best, k: bk });
    }
  }
  const paren = (i, j) => (i === j ? `A${i}` : `(${paren(i, s[i][j])}${paren(s[i][j] + 1, j)})`);
  return { n, m, s, steps, cost: m[1][n], order: paren(1, n) };
}

// Dãy con chung dài nhất.
export function lcs(X, Y) {
  const m = X.length;
  const n = Y.length;
  const c = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  const b = Array.from({ length: m + 1 }, () => Array(n + 1).fill(''));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (X[i - 1] === Y[j - 1]) {
        c[i][j] = c[i - 1][j - 1] + 1;
        b[i][j] = '↖';
      } else if (c[i - 1][j] >= c[i][j - 1]) {
        c[i][j] = c[i - 1][j];
        b[i][j] = '↑';
      } else {
        c[i][j] = c[i][j - 1];
        b[i][j] = '←';
      }
    }
  }
  const path = new Set();
  let i = m;
  let j = n;
  let res = '';
  while (i > 0 && j > 0) {
    path.add(`${i},${j}`);
    if (b[i][j] === '↖') {
      res = X[i - 1] + res;
      i--;
      j--;
    } else if (b[i][j] === '↑') i--;
    else j--;
  }
  return { c, b, path, res, len: c[m][n] };
}

// Hệ số nhị thức C(n, k) bằng tam giác Pascal.
export function binomTable(n, k) {
  const C = Array.from({ length: n + 1 }, () => Array(k + 1).fill(null));
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= Math.min(i, k); j++) {
      C[i][j] = j === 0 || j === i ? 1 : C[i - 1][j - 1] + C[i - 1][j];
    }
  }
  // số lời gọi của cách đệ quy thường (không nhớ)
  const calls = (a, bb) => (bb === 0 || bb === a ? 1 : 1 + calls(a - 1, bb - 1) + calls(a - 1, bb));
  return { C, value: C[n][k], naiveCalls: calls(n, k) };
}

// Ba lô 0/1 bằng QHĐ.
export function knapsack01(items, W) {
  const n = items.length;
  const V = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    const { w, v } = items[i - 1];
    for (let c = 0; c <= W; c++) {
      V[i][c] = V[i - 1][c];
      if (w <= c && V[i - 1][c - w] + v > V[i][c]) V[i][c] = V[i - 1][c - w] + v;
    }
  }
  const chosen = [];
  const path = new Set();
  let c = W;
  for (let i = n; i >= 1; i--) {
    path.add(`${i},${c}`);
    if (V[i][c] !== V[i - 1][c]) {
      chosen.unshift(i);
      c -= items[i - 1].w;
    }
  }
  return { V, chosen, best: V[n][W], path };
}

// Ba lô nguyên (mỗi loại lấy nhiều lần, có giới hạn số lượng) — để kiểm tra tối ưu.
export function boundedKnapsack(items, W, unit = 1) {
  const cap = Math.floor(W / unit);
  let best = Array(cap + 1).fill(0);
  let pick = Array(cap + 1).fill(null).map(() => []);
  items.forEach((it, idx) => {
    const w = Math.round(it.w / unit);
    const nb = best.slice();
    const np = pick.map((p) => p.slice());
    for (let c = 0; c <= cap; c++) {
      for (let q = 1; q <= (it.max ?? Infinity) && q * w <= c; q++) {
        const val = best[c - q * w] + q * it.v;
        if (val > nb[c]) {
          nb[c] = val;
          np[c] = pick[c - q * w].concat([[idx, q]]);
        }
      }
    }
    best = nb;
    pick = np;
  });
  return { best: best[cap], pick: pick[cap] };
}

// ============ THAM LAM ============

export function kruskal(vertices, edges) {
  const parent = Object.fromEntries(vertices.map((v) => [v, v]));
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const sorted = edges.slice().sort((a, b) => a.w - b.w || (a.u + a.v).localeCompare(b.u + b.v));
  const rows = [];
  const tree = [];
  let total = 0;
  for (const e of sorted) {
    if (tree.length === vertices.length - 1) {
      rows.push({ e, skip: true });
      continue;
    }
    const ru = find(e.u);
    const rv = find(e.v);
    if (ru !== rv) {
      parent[ru] = rv;
      tree.push(e);
      total += e.w;
      rows.push({ e, take: true, total, comps: components() });
    } else {
      rows.push({ e, take: false, total, comps: components() });
    }
  }
  function components() {
    const g = {};
    vertices.forEach((v) => {
      const r = find(v);
      (g[r] = g[r] || []).push(v);
    });
    return Object.values(g).map((c) => '{' + c.join(',') + '}').join(' ');
  }
  return { sorted, rows, tree, total };
}

export function dijkstra(vertices, edges, src, directed = false) {
  const adj = Object.fromEntries(vertices.map((v) => [v, []]));
  edges.forEach((e) => {
    adj[e.u].push([e.v, e.w]);
    if (!directed) adj[e.v].push([e.u, e.w]);
  });
  const d = Object.fromEntries(vertices.map((v) => [v, Infinity]));
  const prev = Object.fromEntries(vertices.map((v) => [v, null]));
  const done = new Set();
  d[src] = 0;
  const rows = [];
  const snap = () => Object.fromEntries(vertices.map((v) => [v, { d: d[v], p: prev[v], done: done.has(v) }]));
  rows.push({ chosen: null, state: snap() });
  while (done.size < vertices.length) {
    let u = null;
    for (const v of vertices) if (!done.has(v) && d[v] < Infinity && (u === null || d[v] < d[u])) u = v;
    if (u === null) break;
    done.add(u);
    const upd = [];
    for (const [v, w] of adj[u]) {
      if (done.has(v)) continue;
      if (d[u] + w < d[v]) {
        upd.push(`${v}: ${d[v] === Infinity ? '∞' : d[v]} → ${d[u]} + ${w} = ${d[u] + w}`);
        d[v] = d[u] + w;
        prev[v] = u;
      }
    }
    rows.push({ chosen: u, upd, state: snap() });
  }
  const pathTo = (v) => {
    const p = [];
    let x = v;
    while (x) {
      p.unshift(x);
      x = prev[x];
    }
    return p;
  };
  return { rows, d, prev, pathTo };
}

export function huffman(freqs) {
  // freqs: [[char, f], ...] ; khi bằng nhau: lấy nút tạo trước.
  let order = 0;
  let q = freqs.map(([c, f]) => ({ label: c, f, leaf: true, ord: order++ }));
  const steps = [];
  const show = () => q.slice().sort((a, b) => a.f - b.f || a.ord - b.ord).map((n) => `${n.label}:${n.f}`).join(', ');
  while (q.length > 1) {
    q.sort((a, b) => a.f - b.f || a.ord - b.ord);
    const before = show();
    const x = q.shift();
    const y = q.shift();
    const z = { label: `${x.f + y.f}`, f: x.f + y.f, left: x, right: y, ord: order++ };
    q.push(z);
    steps.push({ before, x, y, z });
  }
  const root = q[0];
  const codes = {};
  (function walk(n, code) {
    if (n.leaf) {
      codes[n.label] = code || '0';
      return;
    }
    walk(n.left, code + '0');
    walk(n.right, code + '1');
  })(root, '');
  const total = freqs.reduce((s, [c, f]) => s + f * codes[c].length, 0);
  const fixed = Math.max(1, Math.ceil(Math.log2(freqs.length)));
  const sumF = freqs.reduce((s, [, f]) => s + f, 0);
  return { steps, root, codes, total, fixedBits: fixed * sumF, fixed, sumF };
}

export function coinGreedy(coins, amount) {
  const cs = coins.slice().sort((a, b) => b - a);
  let rest = amount;
  const rows = [];
  for (const c of cs) {
    const k = Math.floor(rest / c);
    rows.push({ c, k, before: rest, after: rest - k * c });
    rest -= k * c;
  }
  const count = rows.reduce((s, r) => s + r.k, 0);
  // QHĐ tìm số đồng xu ít nhất để đối chiếu
  const dp = Array(amount + 1).fill(Infinity);
  const from = Array(amount + 1).fill(null);
  dp[0] = 0;
  for (let x = 1; x <= amount; x++) for (const c of cs) if (c <= x && dp[x - c] + 1 < dp[x]) {
    dp[x] = dp[x - c] + 1;
    from[x] = c;
  }
  const opt = [];
  let x = amount;
  while (x > 0 && from[x]) {
    opt.push(from[x]);
    x -= from[x];
  }
  return { rows, rest, count, optCount: dp[amount], opt };
}

// Ba lô / thuê xe tham lam theo tỉ lệ giá trị / trọng lượng.
export function greedyKnapsack(items, W, fractional) {
  const its = items.map((it, i) => ({ ...it, idx: i, r: it.v / it.w }));
  const sorted = its.slice().sort((a, b) => b.r - a.r || a.w - b.w);
  let cap = W;
  let total = 0;
  const rows = [];
  for (const it of sorted) {
    if (cap <= 0) {
      rows.push({ it, take: 0, cap, total });
      continue;
    }
    if (it.w <= cap) {
      cap -= it.w;
      total += it.v;
      rows.push({ it, take: 1, cap, total });
    } else if (fractional) {
      const fr = cap / it.w;
      total += it.v * fr;
      rows.push({ it, take: fr, cap: 0, total });
      cap = 0;
    } else rows.push({ it, take: 0, cap, total });
  }
  return { sorted, rows, total, cap };
}

export function activitySelect(jobs) {
  const sorted = jobs.slice().sort((a, b) => a.f - b.f || a.s - b.s);
  let last = -Infinity;
  const rows = [];
  const chosen = [];
  for (const j of sorted) {
    const ok = j.s >= last;
    rows.push({ j, ok, last });
    if (ok) {
      chosen.push(j);
      last = j.f;
    }
  }
  return { sorted, rows, chosen };
}

// ============ QUAY LUI ============

// Cây không gian trạng thái: node = { label, children, status, value }
export function binaryTree(n, alphabet = ['0', '1'], accept = () => true) {
  const sols = [];
  function build(prefix) {
    const node = { label: prefix.length ? prefix.join('') : 'Gốc', children: [], status: 'ok' };
    if (prefix.length === n) {
      node.status = 'sol';
      sols.push(prefix.join(''));
      return node;
    }
    for (const a of alphabet) {
      const next = prefix.concat(a);
      if (!accept(next)) {
        node.children.push({ label: next.join(''), children: [], status: 'dead' });
        continue;
      }
      node.children.push(build(next));
    }
    return node;
  }
  return { root: build([]), sols };
}

export function kSubsetTree(n, k) {
  const sols = [];
  function build(prefix) {
    const node = { label: prefix.length ? '{' + prefix.join(',') + '}' : 'Gốc', children: [], status: 'ok' };
    const i = prefix.length + 1;
    if (prefix.length === k) {
      node.status = 'sol';
      sols.push(prefix.slice());
      return node;
    }
    const from = (prefix[prefix.length - 1] || 0) + 1;
    for (let v = from; v <= n - k + i; v++) node.children.push(build(prefix.concat(v)));
    return node;
  }
  return { root: build([]), sols };
}

export function permTree(n) {
  const sols = [];
  function build(prefix) {
    const node = { label: prefix.length ? prefix.join('') : 'Gốc', children: [], status: 'ok' };
    if (prefix.length === n) {
      node.status = 'sol';
      sols.push(prefix.join(''));
      return node;
    }
    for (let v = 1; v <= n; v++) if (!prefix.includes(v)) node.children.push(build(prefix.concat(v)));
    return node;
  }
  return { root: build([]), sols };
}

export const queenSafe = (cols, c) => {
  const r = cols.length;
  return cols.every((cc, rr) => cc !== c && Math.abs(cc - c) !== r - rr);
};

// cols[r] = cột của hậu ở hàng r+1 (1-based cột).
// withDead: hiện cả nút không hứa hẹn (bị cắt). firstOnly: dừng ở nghiệm đầu tiên.
export function queensTree(n, { withDead = false, firstOnly = false } = {}) {
  const sols = [];
  let stop = false;
  let visitOrder = 0;
  function build(cols) {
    const node = { cols, children: [], status: 'ok', order: visitOrder++ };
    if (cols.length === n) {
      node.status = 'sol';
      sols.push(cols.slice());
      if (firstOnly) stop = true;
      return node;
    }
    for (let c = 1; c <= n && !stop; c++) {
      if (queenSafe(cols, c)) node.children.push(build(cols.concat(c)));
      else if (withDead) node.children.push({ cols: cols.concat(c), children: [], status: 'dead', order: visitOrder++ });
    }
    if (cols.length < n && !node.children.some((ch) => ch.status !== 'dead')) node.deadEnd = true;
    return node;
  }
  const root = build([]);
  let count = 0;
  (function cnt(x) {
    count++;
    x.children.forEach(cnt);
  })(root);
  return { root, sols, count };
}

export function countQueens(n) {
  let c = 0;
  (function go(cols) {
    if (cols.length === n) {
      c++;
      return;
    }
    for (let x = 1; x <= n; x++) if (queenSafe(cols, x)) go(cols.concat(x));
  })([]);
  return c;
}

// Mê cung: grid (0 = đường, 1 = tường); thứ tự thử hướng: Xuống, Phải, Lên, Trái.
export const DIRS = [
  [1, 0, 'Xuống'],
  [0, 1, 'Phải'],
  [-1, 0, 'Lên'],
  [0, -1, 'Trái'],
];
export function mazeSolve(grid, start, end) {
  const R = grid.length;
  const C = grid[0].length;
  const seen = grid.map((r) => r.map(() => false));
  const path = [];
  const log = [];
  const visitOrder = grid.map((r) => r.map(() => null));
  let step = 0;
  let found = false;
  function go(r, c) {
    seen[r][c] = true;
    path.push([r, c]);
    visitOrder[r][c] = ++step;
    log.push({ type: 'go', r, c, step });
    if (r === end[0] && c === end[1]) {
      found = true;
      return true;
    }
    for (const [dr, dc, name] of DIRS) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= R || nc >= C || grid[nr][nc] === 1 || seen[nr][nc]) continue;
      log.push({ type: 'try', from: [r, c], to: [nr, nc], dir: name });
      if (go(nr, nc)) return true;
    }
    path.pop();
    log.push({ type: 'back', r, c });
    return false;
  }
  go(start[0], start[1]);
  const deadCells = new Set();
  const onPath = new Set(path.map(([r, c]) => `${r},${c}`));
  visitOrder.forEach((row, r) => row.forEach((v, c) => v && !onPath.has(`${r},${c}`) && deadCells.add(`${r},${c}`)));
  return { found, path, log, visitOrder, deadCells };
}

// Tổng tập con bằng S (quay lui).
export function subsetSumTree(a, S) {
  const sols = [];
  function build(i, chosen, sum) {
    const node = { label: chosen.length ? '{' + chosen.join(',') + '}' : 'Gốc', sub: `Σ=${sum}`, children: [], status: 'ok' };
    if (sum === S) {
      node.status = 'sol';
      sols.push(chosen.slice());
      return node;
    }
    for (let j = i; j < a.length; j++) {
      if (sum + a[j] > S) {
        node.children.push({ label: '{' + chosen.concat(a[j]).join(',') + '}', sub: `Σ=${sum + a[j]}`, children: [], status: 'dead' });
        continue;
      }
      node.children.push(build(j + 1, chosen.concat(a[j]), sum + a[j]));
    }
    return node;
  }
  return { root: build(0, [], 0), sols };
}

// ============ ĐỘ PHỨC TẠP / ĐỆ QUY ============

export function experiment(fn, ns = [1, 2, 3, 4, 5, 6, 7, 8]) {
  return ns.map((n) => ({ n, t: fn(n) }));
}

export const fmt = (x, d = 4) => {
  if (x === Infinity) return '∞';
  if (Number.isInteger(x)) return String(x);
  return String(+x.toFixed(d));
};
