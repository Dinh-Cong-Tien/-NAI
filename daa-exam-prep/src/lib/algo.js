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

// ================= BỔ SUNG THEO SLIDE =================

// Slide 4: maxmin(A, x, y) chia để trị. Trả về cây gọi đệ quy và số phép so sánh.
export function maxMinTrace(arr) {
  let comps = 0;
  function go(x, y) {
    const node = { label: `[${x + 1}..${y + 1}]`, children: [], status: 'ok' };
    if (y - x <= 1) {
      const mx = Math.max(arr[x], arr[y]);
      const mn = Math.min(arr[x], arr[y]);
      if (y > x) comps += 1;
      node.sub = `max=${mx}, min=${mn}`;
      node.status = 'sol';
      node.res = [mx, mn];
      return node;
    }
    const m = Math.floor((x + y) / 2);
    const a = go(x, m);
    const b = go(m + 1, y);
    comps += 2;
    node.children = [a, b];
    node.res = [Math.max(a.res[0], b.res[0]), Math.min(a.res[1], b.res[1])];
    node.sub = `max=${node.res[0]}, min=${node.res[1]}`;
    return node;
  }
  const root = go(0, arr.length - 1);
  return { root, max: root.res[0], min: root.res[1], comps };
}

// Slide 4: Karatsuba — p = aL·bL, q = aR·bR, r = (aL + aR)(bL + bR); a·b = p·10^n + (r − p − q)·10^(n/2) + q
export function karatsubaTrace(a, b) {
  const rows = [];
  let mults = 0;
  function go(x, y, depth) {
    if (x < 10 || y < 10) {
      mults += 1;
      return { label: `${x}×${y}`, sub: `= ${x * y}`, children: [], status: 'sol', val: x * y };
    }
    const n = Math.max(String(x).length, String(y).length);
    const h = Math.floor(n / 2);
    const p10 = 10 ** h;
    const xL = Math.floor(x / p10), xR = x % p10, yL = Math.floor(y / p10), yR = y % p10;
    const P = go(xL, yL, depth + 1);
    const Q = go(xR, yR, depth + 1);
    const R = go(xL + xR, yL + yR, depth + 1);
    const val = P.val * 10 ** (2 * h) + (R.val - P.val - Q.val) * p10 + Q.val;
    rows.push({ depth, x, y, h, xL, xR, yL, yR, p: P.val, q: Q.val, r: R.val, val });
    P.edge = 'p'; Q.edge = 'q'; R.edge = 'r';
    return { label: `${x}×${y}`, sub: `= ${val}`, children: [P, Q, R], status: 'ok', val };
  }
  const root = go(a, b, 0);
  return { root, rows: rows.reverse(), value: root.val, mults };
}

// Prim (slide 6 nhắc tên). Trả về từng bước chọn cạnh.
export function prim(vertices, edges, start) {
  const inT = new Set([start]);
  const tree = [];
  const rows = [];
  let total = 0;
  while (inT.size < vertices.length) {
    const cand = edges.filter((e) => inT.has(e.u) !== inT.has(e.v)).sort((a, b) => a.w - b.w || (a.u + a.v).localeCompare(b.u + b.v));
    if (!cand.length) break;
    const e = cand[0];
    const nv = inT.has(e.u) ? e.v : e.u;
    inT.add(nv);
    tree.push(e);
    total += e.w;
    rows.push({ cand: cand.map((c) => `${c.u}${c.v}(${c.w})`), e, nv, set: [...inT].join(', '), total });
  }
  return { tree, rows, total };
}

// Slide 7: Find path — liệt kê mọi đường đi từ s đến t, không đi lại thành phố cũ.
export function findPathTree(n, adjEdges, s, t) {
  const C = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));
  adjEdges.forEach(([u, v]) => { C[u][v] = 1; C[v][u] = 1; });
  const sols = [];
  function build(path) {
    const last = path[path.length - 1];
    const node = { label: path.join(''), children: [], status: 'ok', edge: path.length > 1 ? String(last) : undefined };
    if (last === t) {
      node.status = 'sol';
      sols.push(path.slice());
      return node;
    }
    for (let j = 1; j <= n; j++) if (C[last][j] && !path.includes(j)) node.children.push(build(path.concat(j)));
    if (!node.children.length) node.deadEnd = true;
    return node;
  }
  return { root: build([s]), sols, C };
}

// Slide 7: ba lô 0-1 bằng quay lui (bản "simpler algorithm": thử s[k] = 0 trước, s[k] = 1 nếu còn chứa được).
export function knapsackBTTree(items, W) {
  const n = items.length;
  let best = -1;
  let bestSol = null;
  const leaves = [];
  function build(s, cap, val) {
    const k = s.length;
    const node = { label: s.length ? s.join('') : 'Gốc', sub: `W=${cap}, V=${val}`, children: [], status: 'ok' };
    if (k === n) {
      node.status = 'sol';
      leaves.push({ s: s.slice(), val, cap });
      if (val > best) { best = val; bestSol = s.slice(); }
      return node;
    }
    const c0 = build(s.concat(0), cap, val); c0.edge = '0';
    node.children.push(c0);
    if (cap >= items[k].w) {
      const c1 = build(s.concat(1), cap - items[k].w, val + items[k].v); c1.edge = '1';
      node.children.push(c1);
    } else {
      node.children.push({ label: s.concat(1).join(''), sub: `${cap} < w${k + 1}=${items[k].w}`, children: [], status: 'dead', edge: '1' });
    }
    return node;
  }
  const root = build([], W, 0);
  return { root, best, bestSol, leaves };
}

// Bubble sort — đếm số phép so sánh và đổi chỗ (slide 2, bài tập 3).
export function bubbleCount(arr) {
  const a = arr.slice();
  let comps = 0, swaps = 0;
  for (let i = 0; i < a.length - 1; i++)
    for (let j = a.length - 1; j > i; j--) {
      comps++;
      if (a[j] < a[j - 1]) { [a[j], a[j - 1]] = [a[j - 1], a[j]]; swaps++; }
    }
  return { comps, swaps, sorted: a };
}

// ============ BỔ SUNG: LIS, đổi tiền QHĐ, Bin Packing ============

// Dãy con tăng dài nhất (LIS) — QHĐ O(n²)
export function lisDP(a) {
  const n = a.length;
  const L = Array(n).fill(1);
  const prev = Array(n).fill(-1);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < i; j++)
      if (a[j] < a[i] && L[j] + 1 > L[i]) {
        L[i] = L[j] + 1;
        prev[i] = j;
      }
  let end = 0;
  for (let i = 1; i < n; i++) if (L[i] > L[end]) end = i;
  const idx = [];
  for (let k = end; k !== -1; k = prev[k]) idx.unshift(k);
  return { L, prev, end, idx, seq: idx.map((k) => a[k]), best: L[end] };
}

// Đổi tiền QHĐ (slide 5, Problem 3): dp[i] = min(dp[i], dp[i − c] + 1)
export function coinDP(coins, S) {
  const dp = Array(S + 1).fill(Infinity);
  const from = Array(S + 1).fill(null);
  dp[0] = 0;
  for (let i = 1; i <= S; i++)
    for (const c of coins)
      if (c <= i && dp[i - c] + 1 < dp[i]) {
        dp[i] = dp[i - c] + 1;
        from[i] = c;
      }
  const used = [];
  if (dp[S] !== Infinity) for (let x = S; x > 0; x -= from[x]) used.push(from[x]);
  return { dp, from, used, best: dp[S] === Infinity ? -1 : dp[S] };
}

// Bin Packing tham lam: 'NF' Next Fit, 'FF' First Fit, 'FFD' First Fit Decreasing
export function binPack(items, C, mode = 'FF') {
  let list = items.map((w, i) => ({ name: `a${i + 1}`, w }));
  if (mode === 'FFD') list = list.slice().sort((x, y) => y.w - x.w);
  const bins = [];
  const rows = [];
  for (const it of list) {
    let k = -1;
    if (mode === 'NF') {
      if (bins.length && bins[bins.length - 1].load + it.w <= C) k = bins.length - 1;
    } else k = bins.findIndex((b) => b.load + it.w <= C);
    const isNew = k === -1;
    if (isNew) {
      bins.push({ load: 0, items: [] });
      k = bins.length - 1;
    }
    bins[k].load += it.w;
    bins[k].items.push(it);
    rows.push({ it, k, isNew, loads: bins.map((b) => b.load) });
  }
  const lower = Math.ceil(items.reduce((s, w) => s + w, 0) / C);
  return { list, bins, rows, lower };
}

// ============ CÁC DẠNG QHĐ BỔ SUNG ============

export function fibDP(n) {
  const F = [1, 1];
  for (let i = 2; i <= n; i++) F[i] = F[i - 1] + F[i - 2];
  const calls = (k) => (k <= 1 ? 1 : 1 + calls(k - 1) + calls(k - 2));
  return { F: F.slice(0, n + 1), naiveCalls: calls(n) };
}

export function catalanDP(n) {
  const T = [0, 1];
  const terms = [null, null];
  for (let m = 2; m <= n; m++) {
    let s = 0;
    const parts = [];
    for (let i = 1; i < m; i++) {
      s += T[i] * T[m - i];
      parts.push(`T(${i})·T(${m - i})`);
    }
    T[m] = s;
    terms[m] = parts;
  }
  return { T, terms };
}

export function maxSubarray(a) {
  const d = [a[0]];
  const st = [0];
  for (let i = 1; i < a.length; i++) {
    if (d[i - 1] + a[i] > a[i]) {
      d[i] = d[i - 1] + a[i];
      st[i] = st[i - 1];
    } else {
      d[i] = a[i];
      st[i] = i;
    }
  }
  let end = 0;
  for (let i = 1; i < a.length; i++) if (d[i] > d[end]) end = i;
  return { d, st, end, start: st[end], best: d[end] };
}

export function editDistance(X, Y) {
  const m = X.length;
  const n = Y.length;
  const D = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      D[i][j] = X[i - 1] === Y[j - 1] ? D[i - 1][j - 1] : 1 + Math.min(D[i - 1][j - 1], D[i - 1][j], D[i][j - 1]);
  const ops = [];
  const path = new Set();
  let i = m;
  let j = n;
  path.add(`${i},${j}`);
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && X[i - 1] === Y[j - 1]) {
      ops.unshift(`giữ ${X[i - 1]}`);
      i--; j--;
    } else if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + 1) {
      ops.unshift(`thay ${X[i - 1]} → ${Y[j - 1]}`);
      i--; j--;
    } else if (i > 0 && D[i][j] === D[i - 1][j] + 1) {
      ops.unshift(`xóa ${X[i - 1]}`);
      i--;
    } else {
      ops.unshift(`chèn ${Y[j - 1]}`);
      j--;
    }
    path.add(`${i},${j}`);
  }
  return { D, ops, path, best: D[m][n] };
}

export function subsetSumDP(a, S) {
  const n = a.length;
  const T = Array.from({ length: n + 1 }, () => Array(S + 1).fill(false));
  T[0][0] = true;
  for (let i = 1; i <= n; i++)
    for (let s = 0; s <= S; s++) T[i][s] = T[i - 1][s] || (a[i - 1] <= s && T[i - 1][s - a[i - 1]]);
  const chosen = [];
  const path = new Set();
  if (T[n][S]) {
    let s = S;
    for (let i = n; i > 0; i--) {
      path.add(`${i},${s}`);
      if (!T[i - 1][s]) {
        chosen.unshift(i);
        s -= a[i - 1];
      }
    }
  }
  return { T, chosen, path, ok: T[n][S] };
}

export function unboundedKnap(items, W) {
  const V = Array(W + 1).fill(0);
  const pick = Array(W + 1).fill(-1);
  for (let c = 1; c <= W; c++)
    items.forEach((it, k) => {
      if (it.w <= c && V[c - it.w] + it.v > V[c]) {
        V[c] = V[c - it.w] + it.v;
        pick[c] = k;
      }
    });
  const used = [];
  for (let c = W; c > 0 && pick[c] !== -1; c -= items[pick[c]].w) used.push(pick[c]);
  return { V, pick, used, best: V[W] };
}

export function coinWays(coins, S) {
  const ways = Array(S + 1).fill(0);
  ways[0] = 1;
  const rows = [];
  for (const c of coins) {
    for (let i = c; i <= S; i++) ways[i] += ways[i - c];
    rows.push({ c, w: ways.slice() });
  }
  return { rows, best: ways[S] };
}

export function gridMinPath(g) {
  const m = g.length;
  const n = g[0].length;
  const D = g.map((r) => r.map(() => 0));
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      if (i === 0 && j === 0) D[i][j] = g[i][j];
      else if (i === 0) D[i][j] = D[i][j - 1] + g[i][j];
      else if (j === 0) D[i][j] = D[i - 1][j] + g[i][j];
      else D[i][j] = g[i][j] + Math.min(D[i - 1][j], D[i][j - 1]);
    }
  const path = [];
  let i = m - 1;
  let j = n - 1;
  path.unshift([i, j]);
  while (i > 0 || j > 0) {
    if (i === 0) j--;
    else if (j === 0) i--;
    else if (D[i - 1][j] <= D[i][j - 1]) i--;
    else j--;
    path.unshift([i, j]);
  }
  return { D, path, best: D[m - 1][n - 1] };
}
