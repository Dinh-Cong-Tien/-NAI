// ============================================================
// 1. A* SEARCH SOLVER & RANDOM EXAM GRAPH GENERATOR
// ============================================================

export const EXAM2_ASTAR = {
  title: 'Đề 2 — Đồ thị không gian trạng thái A*',
  start: 'A',
  goal: 'D',
  nodes: [
    { id: 'A', h: 8, x: 70, y: 150 },
    { id: 'B', h: 6, x: 190, y: 55 },
    { id: 'C', h: 1, x: 350, y: 55 },
    { id: 'E', h: 5, x: 240, y: 185 },
    { id: 'D', h: 0, x: 460, y: 150 }
  ],
  edges: [
    { from: 'A', to: 'B', w: 6 },
    { from: 'A', to: 'E', w: 9 },
    { from: 'B', to: 'C', w: 8 },
    { from: 'E', to: 'B', w: 3 },
    { from: 'E', to: 'C', w: 2 },
    { from: 'E', to: 'D', w: 7 },
    { from: 'C', to: 'D', w: 1 }
  ]
};

export const EXAM3_ASTAR = {
  title: 'Đề 3 (TTNT_T3) — Đồ thị không gian trạng thái A*',
  start: 'A',
  goal: 'D',
  nodes: [
    { id: 'A', h: 6, x: 70, y: 150 },
    { id: 'B', h: 2, x: 190, y: 55 },
    { id: 'C', h: 1, x: 350, y: 55 },
    { id: 'E', h: 4, x: 240, y: 185 },
    { id: 'D', h: 0, x: 460, y: 150 }
  ],
  edges: [
    { from: 'A', to: 'B', w: 9 },
    { from: 'A', to: 'E', w: 6 },
    { from: 'B', to: 'C', w: 2 },
    { from: 'E', to: 'B', w: 3 },
    { from: 'E', to: 'C', w: 7 },
    { from: 'E', to: 'D', w: 5 },
    { from: 'C', to: 'D', w: 1 }
  ]
};

export function solveAStar(graph) {
  const hMap = Object.fromEntries(graph.nodes.map((n) => [n.id, n.h]));
  const adj = {};
  graph.nodes.forEach((n) => (adj[n.id] = []));
  graph.edges.forEach((e) => {
    adj[e.from].push({ to: e.to, w: e.w });
  });

  // Tree-search style frontier (matches VKU exam step-by-step tree expansion)
  const frontier = [
    {
      node: graph.start,
      g: 0,
      h: hMap[graph.start] ?? 0,
      f: hMap[graph.start] ?? 0,
      path: [graph.start]
    }
  ];
  const steps = [];
  const closed = [];
  let goalState = null;
  let guard = 0;

  while (frontier.length > 0 && guard < 40) {
    guard++;
    // Sort by smallest f(n), tie-break by smaller h(n) then alphabetical
    frontier.sort((a, b) => a.f - b.f || a.h - b.h || a.node.localeCompare(b.node));
    const current = frontier.shift();
    if (!closed.includes(current.node)) closed.push(current.node);

    if (current.node === graph.goal) {
      goalState = current;
      steps.push({
        step: steps.length + 1,
        picked: current,
        generated: [],
        frontierAfter: [...frontier],
        closedAfter: [...closed],
        isGoal: true
      });
      break;
    }

    const generated = [];
    for (const edge of adj[current.node] || []) {
      if (current.path.includes(edge.to)) continue;
      const g = current.g + edge.w;
      const h = hMap[edge.to] ?? 0;
      const f = g + h;
      const child = {
        node: edge.to,
        w: edge.w,
        parentG: current.g,
        g,
        h,
        f,
        path: [...current.path, edge.to]
      };
      frontier.push(child);
      generated.push(child);
    }

    steps.push({
      step: steps.length + 1,
      picked: current,
      generated,
      frontierAfter: [...frontier].sort((a, b) => a.f - b.f || a.node.localeCompare(b.node)),
      closedAfter: [...closed],
      isGoal: false
    });
  }

  return {
    path: goalState ? goalState.path : [],
    cost: goalState ? goalState.g : null,
    steps
  };
}

export function generateRandomAStarGraph() {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const wAE = randInt(4, 9);
  const wAB = randInt(5, 10);
  const wEB = randInt(2, 5);
  const wEC = randInt(2, 7);
  const wBC = randInt(3, 8);
  const wCD = randInt(1, 4);
  const wED = randInt(5, 10);

  // Compute true shortest distance to D for admissible heuristics
  const distToD = {
    D: 0,
    C: wCD,
    B: wBC + wCD,
    E: Math.min(wED, wEC + wCD, wEB + wBC + wCD),
    A: 0
  };
  distToD.A = Math.min(wAB + distToD.B, wAE + distToD.E);

  const makeAdmissibleH = (trueD) => Math.max(1, trueD - randInt(0, Math.min(3, trueD - 1)));

  return {
    title: 'Đề luyện tập ngẫu nhiên — Thuật toán A*',
    start: 'A',
    goal: 'D',
    nodes: [
      { id: 'A', h: makeAdmissibleH(distToD.A), x: 70, y: 150 },
      { id: 'B', h: makeAdmissibleH(distToD.B), x: 190, y: 55 },
      { id: 'C', h: makeAdmissibleH(distToD.C), x: 350, y: 55 },
      { id: 'E', h: makeAdmissibleH(distToD.E), x: 240, y: 185 },
      { id: 'D', h: 0, x: 460, y: 150 }
    ],
    edges: [
      { from: 'A', to: 'B', w: wAB },
      { from: 'A', to: 'E', w: wAE },
      { from: 'B', to: 'C', w: wBC },
      { from: 'E', to: 'B', w: wEB },
      { from: 'E', to: 'C', w: wEC },
      { from: 'E', to: 'D', w: wED },
      { from: 'C', to: 'D', w: wCD }
    ]
  };
}

// ============================================================
// 2. MINIMAX & ALPHA-BETA PRUNING SOLVER & GENERATOR
// ============================================================

export const EXAM1_LEAVES = [3, 4, 5, 2, -3, -5, 0, 7];
export const EXAM3_LEAVES = [3, 4, 5, 2, 1, -5, 6, 7];

export const TREE_STRUCTURE = {
  id: 'A',
  type: 'MAX',
  children: [
    {
      id: 'B',
      type: 'MIN',
      children: [
        { id: 'D', type: 'MAX', leaves: ['H', 'I'] },
        { id: 'E', type: 'MAX', leaves: ['J', 'K'] }
      ]
    },
    {
      id: 'C',
      type: 'MIN',
      children: [
        { id: 'F', type: 'MAX', leaves: ['L', 'M'] },
        { id: 'G', type: 'MAX', leaves: ['N', 'O'] }
      ]
    }
  ]
};

export function solveMinimaxAndAlphaBeta(leafValues) {
  const leafNames = ['H', 'I', 'J', 'K', 'L', 'M', 'N', 'O'];
  const leafMap = Object.fromEntries(leafNames.map((n, i) => [n, leafValues[i]]));

  // Full Minimax
  const mm = {};
  mm.D = Math.max(leafMap.H, leafMap.I);
  mm.E = Math.max(leafMap.J, leafMap.K);
  mm.F = Math.max(leafMap.L, leafMap.M);
  mm.G = Math.max(leafMap.N, leafMap.O);
  mm.B = Math.min(mm.D, mm.E);
  mm.C = Math.min(mm.F, mm.G);
  mm.A = Math.max(mm.B, mm.C);

  // Optimal path for MAX
  const winL2 = mm.B >= mm.C ? 'B' : 'C';
  let winL3, winLeaf;
  if (winL2 === 'B') {
    winL3 = mm.D <= mm.E ? 'D' : 'E';
  } else {
    winL3 = mm.F <= mm.G ? 'F' : 'G';
  }
  const pair = { D: ['H', 'I'], E: ['J', 'K'], F: ['L', 'M'], G: ['N', 'O'] }[winL3];
  winLeaf = leafMap[pair[0]] >= leafMap[pair[1]] ? pair[0] : pair[1];
  const winningPath = ['A', winL2, winL3, winLeaf];

  // Alpha-Beta Pruning (left-to-right DFS)
  const prunedNodes = new Set();
  const abValues = {};
  const logs = [];

  function abMaxL3(nodeId, alpha, beta, [l1, l2]) {
    let v = -Infinity;
    // Left leaf
    v = Math.max(v, leafMap[l1]);
    alpha = Math.max(alpha, v);
    logs.push(`${nodeId} (MAX) xét ${l1}=${leafMap[l1]} → v=${v}, α=${alpha}, β=${beta === Infinity ? '+∞' : beta}`);
    if (alpha >= beta) {
      prunedNodes.add(l2);
      logs.push(`✂ Cắt tỉa nhánh ${l2} tại ${nodeId} vì α (${alpha}) ≥ β (${beta})`);
      abValues[nodeId] = v;
      return v;
    }
    // Right leaf
    v = Math.max(v, leafMap[l2]);
    alpha = Math.max(alpha, v);
    logs.push(`${nodeId} (MAX) xét ${l2}=${leafMap[l2]} → v=${v}`);
    abValues[nodeId] = v;
    return v;
  }

  function abMinL2(nodeId, alpha, beta, [c1, c1Leaves], [c2, c2Leaves]) {
    let v = Infinity;
    const v1 = abMaxL3(c1, alpha, beta, c1Leaves);
    v = Math.min(v, v1);
    beta = Math.min(beta, v);
    logs.push(`${nodeId} (MIN) nhận ${c1}=${v1} → v=${v}, α=${alpha === -Infinity ? '-∞' : alpha}, β=${beta}`);
    if (alpha >= beta) {
      prunedNodes.add(c2);
      prunedNodes.add(c2Leaves[0]);
      prunedNodes.add(c2Leaves[1]);
      logs.push(`✂ Cắt tỉa toàn bộ nhánh ${c2} (${c2Leaves.join(', ')}) tại ${nodeId} vì α (${alpha}) ≥ β (${beta})`);
      abValues[nodeId] = v;
      return v;
    }
    const v2 = abMaxL3(c2, alpha, beta, c2Leaves);
    v = Math.min(v, v2);
    beta = Math.min(beta, v);
    logs.push(`${nodeId} (MIN) nhận ${c2}=${v2} → v=${v}`);
    abValues[nodeId] = v;
    return v;
  }

  let alphaRoot = -Infinity;
  const vB = abMinL2('B', alphaRoot, Infinity, ['D', ['H', 'I']], ['E', ['J', 'K']]);
  alphaRoot = Math.max(alphaRoot, vB);
  logs.push(`A (MAX) nhận B=${vB} → α=${alphaRoot}`);
  const vC = abMinL2('C', alphaRoot, Infinity, ['F', ['L', 'M']], ['G', ['N', 'O']]);
  abValues.A = Math.max(vB, vC);
  logs.push(`A (MAX) nhận C=${vC} → Giá trị gốc A = ${abValues.A}`);

  return {
    leafMap,
    minimaxValues: mm,
    abValues,
    prunedNodes: Array.from(prunedNodes),
    winningPath,
    logs
  };
}

export function generateRandomGameLeaves() {
  // Ensure at least one interesting pruning happens
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const h = rand(2, 6);
  const i = rand(2, 6);
  const dVal = Math.max(h, i);
  const j = dVal + rand(1, 3); // triggers prune on K!
  const k = rand(-3, 5);
  const l = rand(-4, dVal - 1);
  const m = rand(-5, dVal - 1); // triggers prune on G!
  const n = rand(-2, 8);
  const o = rand(1, 9);
  return [h, i, j, k, l, m, n, o];
}

// ============================================================
// 3. PLAY TENNIS DATASETS, DECISION TREE (ID3) & NAIVE BAYES
// ============================================================

export const TENNIS_DATASET_EXAM1 = [
  { Day: 1, Outlook: 'Rain', Temp: 'Cool', Humidity: 'High', Wind: 'Weak', Play: 'No' },
  { Day: 2, Outlook: 'Overcast', Temp: 'Hot', Humidity: 'Normal', Wind: 'Strong', Play: 'No' },
  { Day: 3, Outlook: 'Rain', Temp: 'Hot', Humidity: 'High', Wind: 'Weak', Play: 'Yes' },
  { Day: 4, Outlook: 'Rain', Temp: 'Mild', Humidity: 'High', Wind: 'Weak', Play: 'No' },
  { Day: 5, Outlook: 'Overcast', Temp: 'Mild', Humidity: 'Normal', Wind: 'Strong', Play: 'Yes' },
  { Day: 6, Outlook: 'Sunny', Temp: 'Cool', Humidity: 'Normal', Wind: 'Strong', Play: 'Yes' },
  { Day: 7, Outlook: 'Sunny', Temp: 'Mild', Humidity: 'High', Wind: 'Strong', Play: 'Yes' },
  { Day: 8, Outlook: 'Sunny', Temp: 'Hot', Humidity: 'High', Wind: 'Weak', Play: 'No' },
  { Day: 9, Outlook: 'Overcast', Temp: 'Mild', Humidity: 'Normal', Wind: 'Strong', Play: 'Yes' },
  { Day: 10, Outlook: 'Sunny', Temp: 'Cool', Humidity: 'Normal', Wind: 'Weak', Play: 'Yes' },
  { Day: 11, Outlook: 'Rain', Temp: 'Hot', Humidity: 'High', Wind: 'Strong', Play: 'Yes' },
  { Day: 12, Outlook: 'Overcast', Temp: 'Cool', Humidity: 'Normal', Wind: 'Strong', Play: 'No' },
  { Day: 13, Outlook: 'Rain', Temp: 'Mild', Humidity: 'High', Wind: 'Weak', Play: 'Yes' }
];

export const TENNIS_DATASET_EXAM2_3 = TENNIS_DATASET_EXAM1.map((r) =>
  r.Day === 1 ? { ...r, Temp: 'Mild' } : r
);

export const FEATURES_ALL = ['Outlook', 'Temp', 'Humidity', 'Wind'];

export function computeEntropy(rows, targetKey = 'Play') {
  const n = rows.length;
  if (n === 0) return 0;
  const counts = {};
  rows.forEach((r) => {
    counts[r[targetKey]] = (counts[r[targetKey]] || 0) + 1;
  });
  let ent = 0;
  for (const c of Object.values(counts)) {
    const p = c / n;
    if (p > 0) ent -= p * Math.log2(p);
  }
  return ent;
}

export function buildDecisionTreeID3(rows, attributes = FEATURES_ALL, targetKey = 'Play') {
  const counts = {};
  rows.forEach((r) => {
    counts[r[targetKey]] = (counts[r[targetKey]] || 0) + 1;
  });
  const classes = Object.keys(counts);
  if (classes.length === 1) {
    return { type: 'leaf', label: classes[0], count: rows.length, counts };
  }
  if (attributes.length === 0) {
    const maj = classes.sort((a, b) => counts[b] - counts[a])[0];
    return { type: 'leaf', label: maj, count: rows.length, counts };
  }

  const baseEntropy = computeEntropy(rows, targetKey);
  const gains = attributes.map((attr) => {
    const groups = {};
    rows.forEach((r) => {
      const v = r[attr];
      if (!groups[v]) groups[v] = [];
      groups[v].push(r);
    });
    let weightedEnt = 0;
    const branchDetails = {};
    for (const [val, sub] of Object.entries(groups)) {
      const e = computeEntropy(sub, targetKey);
      const yCount = sub.filter((r) => r[targetKey] === 'Yes').length;
      const nCount = sub.filter((r) => r[targetKey] === 'No').length;
      weightedEnt += (sub.length / rows.length) * e;
      branchDetails[val] = { total: sub.length, yes: yCount, no: nCount, entropy: e };
    }
    return {
      attr,
      ig: baseEntropy - weightedEnt,
      weightedEnt,
      branchDetails
    };
  });

  gains.sort((a, b) => b.ig - a.ig);
  const best = gains[0];
  const remainingAttrs = attributes.filter((a) => a !== best.attr);
  const children = {};
  const groups = {};
  rows.forEach((r) => {
    const v = r[best.attr];
    if (!groups[v]) groups[v] = [];
    groups[v].push(r);
  });
  for (const [val, sub] of Object.entries(groups)) {
    children[val] = buildDecisionTreeID3(sub, remainingAttrs, targetKey);
  }

  return {
    type: 'node',
    attribute: best.attr,
    baseEntropy,
    gains,
    counts,
    children
  };
}

export function predictDecisionTree(tree, sample) {
  let curr = tree;
  const path = [];
  while (curr.type === 'node') {
    const val = sample[curr.attribute];
    path.push(`${curr.attribute} = ${val}`);
    if (!curr.children[val]) {
      // fallback majority
      const maj = Object.entries(curr.counts).sort((a, b) => b[1] - a[1])[0][0];
      return { prediction: maj, path };
    }
    curr = curr.children[val];
  }
  return { prediction: curr.label, path };
}

export function solveNaiveBayes(rows, query, targetKey = 'Play') {
  const n = rows.length;
  const yesRows = rows.filter((r) => r[targetKey] === 'Yes');
  const noRows = rows.filter((r) => r[targetKey] === 'No');
  const pYesPrior = yesRows.length / n;
  const pNoPrior = noRows.length / n;

  const featureProbs = Object.entries(query).map(([feat, val]) => {
    const yesCount = yesRows.filter((r) => r[feat] === val).length;
    const noCount = noRows.filter((r) => r[feat] === val).length;
    return {
      feat,
      val,
      yesCount,
      yesTotal: yesRows.length,
      pGivenYes: yesCount / yesRows.length,
      noCount,
      noTotal: noRows.length,
      pGivenNo: noCount / noRows.length
    };
  });

  const scoreYes = featureProbs.reduce((acc, f) => acc * f.pGivenYes, pYesPrior);
  const scoreNo = featureProbs.reduce((acc, f) => acc * f.pGivenNo, pNoPrior);

  return {
    total: n,
    yesCount: yesRows.length,
    noCount: noRows.length,
    pYesPrior,
    pNoPrior,
    featureProbs,
    scoreYes,
    scoreNo,
    prediction: scoreYes >= scoreNo ? 'Yes' : 'No'
  };
}

export function generateRandomTennisDataset() {
  const outlooks = ['Sunny', 'Overcast', 'Rain'];
  const temps = ['Hot', 'Mild', 'Cool'];
  const hums = ['High', 'Normal'];
  const winds = ['Weak', 'Strong'];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const rows = [];
  for (let i = 1; i <= 13; i++) {
    const o = pick(outlooks);
    const t = pick(temps);
    const h = pick(hums);
    const w = pick(winds);
    const score =
      (o === 'Overcast' ? 1 : o === 'Sunny' ? 0.3 : -0.4) +
      (h === 'Normal' ? 0.7 : -0.5) +
      (w === 'Weak' ? 0.4 : -0.3);
    const play = score + (Math.random() - 0.5) * 1.1 > 0 ? 'Yes' : 'No';
    rows.push({ Day: i, Outlook: o, Temp: t, Humidity: h, Wind: w, Play: play });
  }
  const query = {
    Outlook: pick(outlooks),
    Temp: pick(temps),
    Humidity: pick(hums),
    Wind: pick(winds)
  };
  return { rows, query };
}

// ============================================================
// 5. VKU EXAM GENERATOR (3 PRESETS + RANDOMIZED FORMAT)
// ============================================================

export function getVKUExamPresets() {
  return [
    {
      id: 'de1',
      code: 'TTNT_T1 (Đề 1)',
      isOriginal: true,
      tag: 'ĐỀ GỐC (Câu 2 Mạng ngữ nghĩa đã thay bằng Minimax)',
      duration: '60 phút',
      q1: {
        type: 'alpha-beta',
        prompt:
          'Cho cây trò chơi đối kháng sau (gốc A là MAX, tầng 2 là MIN, tầng 3 là MAX). Dựa vào thuật toán cắt tỉa Alpha – Beta, hãy xác định các nhánh có thể loại bỏ trên cây trò chơi này.',
        leaves: EXAM1_LEAVES
      },
      q2: {
        type: 'minimax',
        prompt:
          'Cho cây trò chơi đối kháng sau (gốc là MAX, tầng 2 là MIN, tầng 3 là MAX). Dựa vào thuật toán Minimax, điền giá trị các nút trạng thái trên cây trò chơi này. Xác định dãy trạng thái để người chơi MAX (nút gốc) thắng.',
        leaves: [2, 7, -1, 4, 6, 3, 5, 8]
      },
      q3a: {
        type: 'supervised',
        prompt: 'Supervised learning là gì? Nêu tên 2 bài toán thuộc dạng Supervised learning.',
        answerKey:
          'Supervised learning (Học có giám sát) là phương pháp học máy huấn luyện mô hình dựa trên tập dữ liệu ĐÃ ĐƯỢC GÁN NHÃN (labeled data). Hai bài toán thuộc dạng Supervised learning:\n1. Regression (Hồi quy): Dự đoán các giá trị liên tục trên trục số.\n2. Classification (Phân loại): Dự đoán nhãn/danh mục rời rạc của một đối tượng.'
      },
      q3b: {
        type: 'decision-tree',
        prompt:
          'Cho tập dữ liệu về tình trạng chơi tennis của một người (13 ngày). Hãy xây dựng cây quyết định (Decision Tree) và sử dụng để dự đoán vào ngày thứ 14 người này có chơi tennis hay không:',
        dataset: TENNIS_DATASET_EXAM1,
        query: { Outlook: 'Overcast', Temp: 'Mild', Humidity: 'Normal', Wind: 'Weak' }
      }
    },
    {
      id: 'de2',
      code: 'TTNT_Đề 2',
      isOriginal: true,
      tag: 'ĐỀ GỐC (Câu 2 Mạng ngữ nghĩa đã thay bằng Minimax)',
      duration: '60 phút',
      q1: {
        type: 'astar',
        prompt:
          'Cho đồ thị có trọng số biểu diễn không gian trạng thái (h(A)=8, h(B)=6, h(C)=1, h(E)=5, h(D)=0). Hãy xác định đường đi từ A đến D bằng thuật toán A*.',
        graph: EXAM2_ASTAR
      },
      q2: {
        type: 'minimax',
        prompt:
          'Cho cây trò chơi đối kháng sau (gốc là MAX, tầng 2 là MIN, tầng 3 là MAX). Dựa vào thuật toán Minimax, điền giá trị các nút trạng thái trên cây trò chơi này. Xác định dãy trạng thái để người chơi MAX (nút gốc) thắng.',
        leaves: [6, 1, 3, 9, -2, 4, 7, 5]
      },
      q3a: {
        type: 'unsupervised',
        prompt: 'Unsupervised learning là gì? Nêu tên 2 bài toán thuộc dạng Unsupervised learning.',
        answerKey:
          'Unsupervised learning (Học không giám sát) là phương pháp học máy huấn luyện mô hình dựa trên tập dữ liệu CHƯA ĐƯỢC GÁN NHÃN (unlabeled data) để tự khám phá cấu trúc, mẫu ẩn trong dữ liệu. Hai bài toán thuộc dạng Unsupervised learning:\n1. Clustering (Phân cụm): Gom nhóm các điểm dữ liệu tương đồng (VD: k-Means).\n2. Association / Dimensionality Reduction (Khai phá luật kết hợp / Giảm chiều dữ liệu).'
      },
      q3b: {
        type: 'naive-bayes',
        prompt:
          'Cho tập dữ liệu về tình trạng chơi tennis (13 ngày). Sử dụng mô hình phân lớp Naïve Bayes để dự đoán vào ngày thứ 14 người này có chơi tennis hay không:',
        dataset: TENNIS_DATASET_EXAM2_3,
        query: { Outlook: 'Overcast', Temp: 'Mild', Humidity: 'Normal', Wind: 'Weak' }
      }
    },
    {
      id: 'de3',
      code: 'TTNT_T3 (Đề 3)',
      isOriginal: true,
      tag: 'ĐỀ GỐC ĐÃ RA THI',
      duration: '60 phút',
      q1: {
        type: 'astar',
        prompt:
          'Cho đồ thị biểu diễn không gian trạng thái (h(A)=6, h(B)=2, h(C)=1, h(E)=4, h(D)=0). Hãy xác định đường đi từ A đến D bằng thuật toán A*.',
        graph: EXAM3_ASTAR
      },
      q2: {
        type: 'minimax',
        prompt:
          'Cho cây trò chơi đối kháng sau. Dựa vào thuật toán Minimax, điền giá trị các nút trạng thái trên cây trò chơi này. Xác định dãy trạng thái để người chơi MAX (nút gốc) thắng.',
        leaves: EXAM3_LEAVES
      },
      q3a: {
        type: 'unsupervised',
        prompt: 'Unsupervised learning là gì? Nêu tên 2 bài toán thuộc dạng Unsupervised learning.',
        answerKey:
          'Unsupervised learning (Học không giám sát) là phương pháp học máy sử dụng dữ liệu KHÔNG GÁN NHÃN để tự tìm ra cấu trúc, cụm hoặc quy luật ẩn. Hai bài toán:\n1. Clustering (Phân cụm, VD: k-Means).\n2. Association Rule Learning / Dimensionality Reduction.'
      },
      q3b: {
        type: 'naive-bayes',
        prompt:
          'Cho tập dữ liệu về tình trạng chơi tennis (13 ngày). Sử dụng mô hình phân lớp Naïve Bayes để dự đoán người này có chơi tennis hay không khi (Outlook = Overcast), (Temp = Mild), (Wind = Strong):',
        dataset: TENNIS_DATASET_EXAM2_3,
        query: { Outlook: 'Overcast', Temp: 'Mild', Wind: 'Strong' }
      }
    }
  ];
}

export function getCustomExamPresets() {
  return [
    {
      id: 'che1',
      code: 'Đề chế 1 (Tương tự TTNT_T1)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'alpha-beta',
        prompt:
          'Cho cây trò chơi đối kháng sau (gốc A là MAX, tầng 2 là MIN, tầng 3 là MAX). Dựa vào thuật toán cắt tỉa Alpha – Beta, hãy xác định các nhánh có thể loại bỏ trên cây trò chơi này.',
        leaves: [4, 6, 8, 1, -2, -4, 3, 9]
      },
      q2: {
        type: 'minimax',
        prompt:
          'Cho cây trò chơi đối kháng sau (gốc là MAX, tầng 2 là MIN, tầng 3 là MAX). Dựa vào thuật toán Minimax, điền giá trị các nút trạng thái trên cây trò chơi này. Xác định dãy trạng thái để người chơi MAX (nút gốc) thắng.',
        leaves: [5, 2, 8, 3, 1, 7, 4, 6]
      },
      q3a: {
        type: 'supervised',
        prompt: 'Supervised learning là gì? Nêu tên 2 bài toán thuộc dạng Supervised learning.',
        answerKey:
          'Supervised learning (Học có giám sát) là phương pháp học máy huấn luyện mô hình với dữ liệu ĐÃ GÁN NHÃN. Hai bài toán: Regression (Hồi quy — dự đoán giá trị liên tục) và Classification (Phân loại — dự đoán nhãn rời rạc).'
      },
      q3b: {
        type: 'decision-tree',
        prompt:
          'Cho tập dữ liệu về tình trạng chơi tennis (13 ngày). Hãy xây dựng cây quyết định (ID3) và dự đoán vào ngày thứ 14 người này có chơi tennis hay không:',
        dataset: TENNIS_DATASET_EXAM2_3,
        query: { Outlook: 'Sunny', Temp: 'Cool', Humidity: 'Normal', Wind: 'Weak' }
      }
    },
    {
      id: 'che2',
      code: 'Đề chế 2 (Tương tự Đề 2)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'astar',
        prompt:
          'Cho đồ thị có trọng số biểu diễn không gian trạng thái (h(A)=7, h(B)=4, h(C)=2, h(E)=5, h(D)=0). Hãy xác định đường đi từ A đến D bằng thuật toán A*.',
        graph: {
          title: 'Đề chế 2 — Đồ thị A*',
          start: 'A',
          goal: 'D',
          nodes: [
            { id: 'A', h: 7, x: 70, y: 150 },
            { id: 'B', h: 4, x: 190, y: 55 },
            { id: 'C', h: 2, x: 350, y: 55 },
            { id: 'E', h: 5, x: 240, y: 185 },
            { id: 'D', h: 0, x: 460, y: 150 }
          ],
          edges: [
            { from: 'A', to: 'B', w: 5 },
            { from: 'A', to: 'E', w: 4 },
            { from: 'B', to: 'C', w: 4 },
            { from: 'E', to: 'B', w: 2 },
            { from: 'E', to: 'C', w: 3 },
            { from: 'E', to: 'D', w: 8 },
            { from: 'C', to: 'D', w: 2 }
          ]
        }
      },
      q2: {
        type: 'minimax',
        prompt:
          'Cho cây trò chơi đối kháng sau (gốc là MAX, tầng 2 là MIN, tầng 3 là MAX). Dựa vào thuật toán Minimax, điền giá trị các nút trạng thái trên cây trò chơi này. Xác định dãy trạng thái để người chơi MAX (nút gốc) thắng.',
        leaves: [-1, 6, 4, 2, 8, 5, 3, 9]
      },
      q3a: {
        type: 'unsupervised',
        prompt: 'Unsupervised learning là gì? Nêu tên 2 bài toán thuộc dạng Unsupervised learning.',
        answerKey:
          'Unsupervised learning (Học không giám sát) là phương pháp học máy với dữ liệu CHƯA GÁN NHÃN để tìm cấu trúc ẩn. Hai bài toán: Clustering (Phân cụm, VD: k-Means) và Association / Dimensionality Reduction.'
      },
      q3b: {
        type: 'naive-bayes',
        prompt:
          'Cho tập dữ liệu về tình trạng chơi tennis (13 ngày). Sử dụng mô hình phân lớp Naïve Bayes để dự đoán vào ngày thứ 14 người này có chơi tennis hay không:',
        dataset: TENNIS_DATASET_EXAM1,
        query: { Outlook: 'Rain', Temp: 'Hot', Humidity: 'High', Wind: 'Strong' }
      }
    },
    {
      id: 'che3',
      code: 'Đề chế 3 (Tương tự TTNT_T3)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'astar',
        prompt:
          'Cho đồ thị biểu diễn không gian trạng thái (h(A)=6, h(B)=3, h(C)=1, h(E)=4, h(D)=0). Hãy xác định đường đi từ A đến D bằng thuật toán A*.',
        graph: {
          title: 'Đề chế 3 — Đồ thị A*',
          start: 'A',
          goal: 'D',
          nodes: [
            { id: 'A', h: 6, x: 70, y: 150 },
            { id: 'B', h: 3, x: 190, y: 55 },
            { id: 'C', h: 1, x: 350, y: 55 },
            { id: 'E', h: 4, x: 240, y: 185 },
            { id: 'D', h: 0, x: 460, y: 150 }
          ],
          edges: [
            { from: 'A', to: 'B', w: 4 },
            { from: 'A', to: 'E', w: 7 },
            { from: 'B', to: 'C', w: 3 },
            { from: 'E', to: 'B', w: 2 },
            { from: 'E', to: 'C', w: 4 },
            { from: 'E', to: 'D', w: 6 },
            { from: 'C', to: 'D', w: 2 }
          ]
        }
      },
      q2: {
        type: 'minimax',
        prompt:
          'Cho cây trò chơi đối kháng sau. Dựa vào thuật toán Minimax, điền giá trị các nút trạng thái trên cây trò chơi này. Xác định dãy trạng thái để người chơi MAX (nút gốc) thắng.',
        leaves: [2, 5, 6, 3, 1, -4, 7, 8]
      },
      q3a: {
        type: 'unsupervised',
        prompt: 'Unsupervised learning là gì? Nêu tên 2 bài toán thuộc dạng Unsupervised learning.',
        answerKey:
          'Unsupervised learning (Học không giám sát) là phương pháp học máy sử dụng dữ liệu KHÔNG GÁN NHÃN để tự tìm ra cấu trúc, cụm hoặc quy luật ẩn. Hai bài toán: Clustering (Phân cụm) và Association Rule Learning.'
      },
      q3b: {
        type: 'naive-bayes',
        prompt:
          'Cho tập dữ liệu về tình trạng chơi tennis (13 ngày). Sử dụng mô hình phân lớp Naïve Bayes để dự đoán người này có chơi tennis hay không khi (Outlook = Sunny), (Temp = Cool), (Wind = Weak):',
        dataset: TENNIS_DATASET_EXAM2_3,
        query: { Outlook: 'Sunny', Temp: 'Cool', Wind: 'Weak' }
      }
    },
    {
      id: 'che4',
      code: 'Đề chế 4 (UCS + Genetic Alg + k-Means)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'ucs',
        prompt:
          'Cho đồ thị có trọng số gồm các đỉnh A, B, C, E, D với các cung: A→B(4), A→E(6), B→C(6), E→B(3), E→C(2), E→D(8), C→D(2). Hãy xác định đường đi ngắn nhất từ A đến D bằng thuật toán Uniform-Cost Search (UCS) — mở rộng theo g(n) nhỏ nhất.',
        graph: {
          start: 'A',
          goal: 'D',
          nodes: [
            { id: 'A', x: 70, y: 150 },
            { id: 'B', x: 190, y: 55 },
            { id: 'C', x: 350, y: 55 },
            { id: 'E', x: 240, y: 185 },
            { id: 'D', x: 460, y: 150 }
          ],
          edges: [
            { from: 'A', to: 'B', w: 4 },
            { from: 'A', to: 'E', w: 6 },
            { from: 'B', to: 'C', w: 6 },
            { from: 'E', to: 'B', w: 3 },
            { from: 'E', to: 'C', w: 2 },
            { from: 'E', to: 'D', w: 8 },
            { from: 'C', to: 'D', w: 2 }
          ]
        },
        solutionPath: ['A', 'E', 'C', 'D']
      },
      q2: {
        type: 'ga',
        prompt:
          'Cho quần thể ban đầu gồm 4 cá thể chuỗi nhị phân 6-bit: P1 = 110100, P2 = 101011, P3 = 011010, P4 = 001101 với hàm thích nghi f(x) = tổng số bit 1. Thực hiện 1 thế hệ Giải thuật Di truyền (Genetic Algorithm): Chọn 2 cá thể tốt nhất, lai ghép 1 điểm cắt tại vị trí giữa (3 bit đầu + 3 bit cuối), và đột biến bit cuối của con thứ nhất.'
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Thuật toán tiến hóa (Genetic Algorithm) gồm những pha nào? Nêu tên 2 thuật toán thuộc nhóm Local Search.',
        answerKey:
          '• 5 pha của Genetic Algorithm: Initialization (Khởi tạo) → Evaluation (Đánh giá Fitness) → Selection (Chọn lọc) → Crossover (Lai ghép) → Mutation (Đột biến).\n• 2 thuật toán Local Search: Hill-Climbing (Leo đồi) và Simulated Annealing (Tôi luyện mô phỏng).'
      },
      q3b: {
        type: 'kmeans',
        prompt:
          'Thực hiện vòng lặp thứ nhất của thuật toán K-means với k = 2, tâm khởi tạo c_1 = P1(1, 2), c_2 = P4(6, 5) cho tập điểm sau:',
        points: [
          { id: 'P1', x: 1, y: 2 },
          { id: 'P2', x: 2, y: 1 },
          { id: 'P3', x: 2, y: 2 },
          { id: 'P4', x: 6, y: 5 },
          { id: 'P5', x: 7, y: 6 }
        ],
        c1: { id: 'c1', x: 1, y: 2 },
        c2: { id: 'c2', x: 6, y: 5 }
      }
    },
    {
      id: 'che5',
      code: 'Đề chế 5 (Simulated Annealing + CSP + F1)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'theory-exercise',
        prompt:
          'Trình bày nhược điểm của thuật toán Hill-Climbing và cách Simulated Annealing khắc phục. Xét bài toán cực đại hóa: nếu tại nhiệt độ T = 10, một bước đi làm giảm hàm mục tiêu ΔE = −5, tính xác suất chấp nhận bước đi này.',
        answerKey:
          'Phần 1: Nhược điểm của thuật toán Hill-Climbing\n• Chỉ di chuyển cục bộ sang láng giềng tốt hơn nên dễ bị kẹt tại Cực trị địa phương (Local Optimum) và Bình nguyên (Plateau — vùng bằng phẳng).\n\nPhần 2: Cách Simulated Annealing khắc phục\n• Cho phép chấp nhận một số bước đi xấu hơn (ΔE < 0) với xác suất giảm dần theo nhiệt độ T để thoát khỏi cực trị cục bộ.\n\nPhần 3: Tính xác suất chấp nhận bước đi\n1. Công thức áp dụng (Tiêu chuẩn Metropolis): P = e^(ΔE / T) (với ΔE < 0, T > 0).\n2. Thay số và tính toán:\n   • Đề bài cho: ΔE = −5 và T = 10.\n   • Thay vào công thức: P = e^(−5/10) = e^(−0.5) ≈ 0.6065.\n3. Kết luận: Tại nhiệt độ T = 10, bước đi làm giảm hàm mục tiêu ΔE = −5 có xác suất được chấp nhận là e^(−0.5) ≈ 0.6065 (tức 60.65%).'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'Cho bài toán CSP tô màu 3 đỉnh A, B, C nối thành tam giác với miền giá trị D(A)={Đỏ, Xanh}, D(B)={Đỏ}, D(C)={Đỏ, Xanh, Vàng} và ràng buộc các đỉnh kề khác màu nhau. Áp dụng lan truyền ràng buộc (Arc Consistency / Forward Checking) và MRV để tìm nghiệm.',
        answerKey:
          '1. Lan truyền ràng buộc bằng thuật toán AC-3 (Arc Consistency)\n• Ràng buộc: A ≠ B, B ≠ C, A ≠ C.\n• Hàng đợi cung ban đầu: [(A, B), (B, A), (B, C), (C, B), (A, C), (C, A)].\n• Xét từng cung:\n  - Cung (A, B): D(B) = {Đỏ}. Với A = Đỏ không có màu nào khác Đỏ ở B ⇒ xóa Đỏ khỏi D(A) ⇒ D(A) = {Xanh}. (Đẩy cung hướng vào A: (C, A)).\n  - Cung (C, B): D(B) = {Đỏ}. Với C = Đỏ không thỏa C ≠ B ⇒ xóa Đỏ khỏi D(C) ⇒ D(C) = {Xanh, Vàng}. (Đẩy cung hướng vào C: (A, C)).\n  - Cung (C, A): D(A) = {Xanh}. Với C = Xanh không thỏa C ≠ A ⇒ xóa Xanh khỏi D(C) ⇒ D(C) = {Vàng}.\n  - Các cung còn lại đều đã nhất quán ⇒ dừng AC-3.\n• Sau AC-3, miền giá trị đã thu hẹp còn: D(A) = {Xanh}, D(B) = {Đỏ}, D(C) = {Vàng}.\n\n2. Chọn biến theo MRV & gán nghiệm\n• Áp dụng MRV (cả 3 biến đều còn đúng 1 giá trị): Gán B = Đỏ, A = Xanh, C = Vàng.\n⇒ Nghiệm duy nhất: A = Xanh, B = Đỏ, C = Vàng.'
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Bài toán Thỏa mãn Ràng buộc (CSP) là gì? Nêu tên 2 heuristic dùng trong Backtracking cho CSP.',
        answerKey:
          '• CSP (Constraint Satisfaction Problem) được định nghĩa bởi bộ ba (X, D, C): Tập biến X, miền giá trị D và tập ràng buộc C.\n• 2 heuristic: MRV (Minimum Remaining Values — chọn biến ít giá trị hợp lệ nhất) và LCV (Least-Constraining Value — chọn giá trị ít ràng buộc các biến khác nhất).'
      },
      q3b: {
        type: 'f1',
        prompt:
          'Một mô hình phân lớp nhị phân có ma trận nhầm lẫn (Confusion Matrix): TP = 40, FP = 10, FN = 5, TN = 45. Hãy tính Accuracy, Precision, Recall và F1-score.'
      }
    },
    {
      id: 'che6',
      code: 'Đề chế 6 (BFS/DFS + Perceptron + Naïve Bayes)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'bfs-dfs',
        prompt:
          'Cho cây tìm kiếm nhị phân có gốc S; S có con (A, B); A có con (C, D); B có con (E, G) với G là đích. Hãy liệt kê thứ tự các nút được mở rộng khi dùng BFS (Queue) và DFS (Stack, ưu tiên trái trước).'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'Cho Perceptron với vector trọng số w = (2, -1) và đầu vào x = (3, 4), nhãn thực tế y_true = -1. Tính đầu ra dự đoán ŷ = sign(w · x) và nhận xét mô hình có cần cập nhật trọng số w hay không.',
        answerKey:
          '1. Tính tổng trọng số đầu vào (z = w · x):\n   z = w₁x₁ + w₂x₂ = 2 × 3 + (-1) × 4 = 6 - 4 = 2.\n\n2. Tính đầu ra dự đoán (ŷ = sign(z)):\n   • Hàm dấu sign(z) = +1 nếu z ≥ 0; -1 nếu z < 0.\n   • Vì z = 2 > 0 ⇒ ŷ = sign(2) = +1.\n\n3. Nhận xét về việc cập nhật trọng số w:\n   • So sánh: ŷ = +1 ≠ y_true = -1 (mô hình dự đoán sai lớp).\n   • Kết luận: Mô hình CÓ cần phải cập nhật lại vector trọng số w để giảm sai số phân lớp.\n   • Công thức cập nhật (với tốc độ học η > 0):\n     w_mới = w_cũ + η(y_true - ŷ)x = (2, -1) + η(-1 - 1)(3, 4) = (2 - 6η, -1 - 8η).'
      },
      q3a: {
        type: 'supervised',
        prompt: 'Supervised learning là gì? Nêu tên 2 bài toán thuộc dạng Supervised learning.',
        answerKey:
          'Supervised learning (Học có giám sát) huấn luyện mô hình với dữ liệu ĐÃ GÁN NHÃN. Hai bài toán: Regression (Hồi quy — dự đoán giá trị liên tục) và Classification (Phân loại — dự đoán nhãn rời rạc).'
      },
      q3b: {
        type: 'naive-bayes',
        prompt:
          'Cho tập dữ liệu về tình trạng chơi tennis (13 ngày). Sử dụng mô hình Naïve Bayes để dự đoán ngày thứ 14 khi (Outlook = Sunny), (Temp = Cool), (Wind = Weak):',
        dataset: TENNIS_DATASET_EXAM1,
        query: { Outlook: 'Sunny', Temp: 'Cool', Wind: 'Weak' }
      }
    },
    {
      id: 'che7',
      code: 'Đề chế 7 (PEAS + Greedy/IDS + Linear Reg)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'theory-exercise',
        prompt:
          'Phân biệt hàm đánh giá của Greedy Best-First Search và A*. Nêu điều kiện Admissible và Consistent của hàm heuristic h(n) để A* đảm bảo tìm được đường đi tối ưu.',
        answerKey:
          '1. Phân biệt hàm đánh giá của Greedy Best-First Search và A*:\n• Greedy Best-First Search: f(n) = h(n) — Chỉ nhìn vào chi phí ước lượng từ n đến đích, bỏ qua chi phí đã đi g(n) ⇒ KHÔNG đảm bảo tối ưu.\n• A* Search: f(n) = g(n) + h(n) — Kết hợp chi phí thực tế đã đi g(n) và chi phí ước lượng tới đích h(n) ⇒ Đảm bảo tìm được đường đi tối ưu khi h(n) thỏa điều kiện.\n\n2. Điều kiện Admissible và Consistent của hàm heuristic h(n):\n• Ký hiệu: h(n) là ước lượng từ n đến đích; h*(n) là chi phí thực tế nhỏ nhất từ n đến đích; c(n, a, n\') là chi phí bước chuyển từ n sang n\'.\na) Điều kiện Admissible (Khả chấp): 0 ≤ h(n) ≤ h*(n), ∀n (và h(Đích) = 0).\n   ⇒ Ý nghĩa: Trên cây tìm kiếm (Tree Search), h(n) admissible đảm bảo A* tìm được đường đi tối ưu.\nb) Điều kiện Consistent (Nhất quán / Đơn điệu): h(n) ≤ c(n, a, n\') + h(n\') (bất đẳng thức tam giác).\n   ⇒ Ý nghĩa: Mọi hàm consistent đều admissible; f(n) không giảm dọc đường đi giúp A* tối ưu cả trên đồ thị có chu trình (Graph Search) mà không cần mở lại nút trong Closed.'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'Mô tả khung PEAS (Performance, Environment, Actuators, Sensors) cho tác tử Taxi tự hành và phân biệt Goal-based Agent với Utility-based Agent.',
        answerKey:
          '1. Khung PEAS cho Taxi tự hành:\n• P (Performance): Đưa khách đến đúng nơi an toàn, đúng luật, nhanh, ít tốn nhiên liệu/chi phí, thoải mái cho khách.\n• E (Environment): Đường sá, ngã tư, đèn/biển báo, xe khác, người đi bộ, chướng ngại vật, thời tiết, ánh sáng.\n• A (Actuators): Vô lăng, ga, phanh, số, đèn tín hiệu, còi, màn hình/loa giao tiếp.\n• S (Sensors): Camera, LiDAR, Radar, siêu âm, GPS/bản đồ, cảm biến tốc độ/IMU, bộ nhận yêu cầu từ khách.\n\n2. Phân biệt Goal-based Agent và Utility-based Agent:\n• Cách chọn hành động: Goal-based chọn chuỗi hành động để đạt mục tiêu (tìm kiếm/lập kế hoạch); Utility-based chọn hành động tối đa hóa độ hữu dụng U(s).\n• Đánh giá trạng thái: Goal-based chỉ phân biệt đạt mục tiêu hay chưa đạt; Utility-based cho điểm số/mức độ tốt liên tục để so sánh.\n• Khi có nhiều cách tới đích: Goal-based khó chọn phương án tối ưu nhất; Utility-based chọn cách tốt nhất (cân bằng an toàn, nhanh, ít tốn kém).\n• Ví dụ (Taxi): Goal-based tìm đường đưa khách đến sân bay; Utility-based chọn đường đến sân bay ít kẹt, an toàn, ít xăng nhất.'
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Iterative Deepening Search (IDS) là gì? Tại sao IDS kết hợp được ưu điểm của BFS và DFS?',
        answerKey:
          '• IDS chạy DFS với giới hạn độ sâu tăng dần d = 0, 1, 2, ...\n• Kết hợp ưu điểm: Hoàn chỉnh & tối ưu (như BFS) nhưng chỉ tốn bộ nhớ O(b·d) (như DFS).'
      },
      q3b: {
        type: 'reg-metrics',
        prompt:
          'Cho mô hình Hồi quy tuyến tính ŷ = 2x + 1 và 4 điểm dữ liệu thực tế (x, y): (1, 3), (2, 4), (3, 8), (4, 9). Hãy tính sai số MAE, MSE và RMSE.'
      }
    },
    {
      id: 'che8',
      code: 'Đề chế 8 (MCTS + AC-3 + Neural Net)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'theory-exercise',
        prompt:
          'Trình bày 4 bước trong một vòng lặp của thuật toán Monte Carlo Tree Search (MCTS) và nêu ưu điểm của MCTS so với Alpha-Beta khi nhánh cây quá lớn (như cờ Vây).',
        answerKey:
          '• 4 bước MCTS: (1) Selection (chọn nút) → (2) Expansion (mở rộng nút mới) → (3) Simulation / Playout (mô phỏng ngẫu nhiên đến cuối ván) → (4) Backpropagation (cập nhật ngược kết quả lên gốc).\n• Ưu điểm: Không cần hàm đánh giá heuristic phức tạp và tập trung vào các nhánh hứa hẹn thay vì duyệt toàn bộ bề rộng.'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'Cho bài toán CSP gồm 2 biến X_1, X_2 với miền giá trị D(X_1) = {1, 2, 3}, D(X_2) = {1, 2, 3} và ràng buộc X_1 > X_2. Hãy thực hiện thuật toán AC-3 (Arc Consistency) để thu gọn miền giá trị của X_1 và X_2.',
        answerKey:
          '1. Khởi tạo:\n• Tập biến: X_1, X_2; Miền ban đầu: D(X_1) = {1, 2, 3}, D(X_2) = {1, 2, 3}; Ràng buộc: X_1 > X_2.\n• Hàng đợi cung ban đầu (Queue): [(X_1, X_2), (X_2, X_1)].\n\n2. Thực hiện xét từng cung (Revise):\n• Bước 1 — Xét cung (X_1, X_2) với X_1 > X_2:\n  - X_1 = 1: không có y ∈ D(X_2)={1,2,3} nào thỏa 1 > y ⇒ xóa 1 khỏi D(X_1).\n  - X_1 = 2: có y = 1 thỏa 2 > 1 ⇒ giữ 2.\n  - X_1 = 3: có y ∈ {1, 2} thỏa 3 > y ⇒ giữ 3.\n  ⇒ D(X_1) thu gọn thành {2, 3}. Queue còn [(X_2, X_1)].\n• Bước 2 — Xét cung (X_2, X_1) với X_2 < X_1, lúc này D(X_1) = {2, 3}:\n  - X_2 = 1: có x ∈ {2, 3} thỏa 1 < x ⇒ giữ 1.\n  - X_2 = 2: có x = 3 thỏa 2 < 3 ⇒ giữ 2.\n  - X_2 = 3: không có x ∈ D(X_1)={2,3} nào thỏa 3 < x ⇒ xóa 3 khỏi D(X_2).\n  ⇒ D(X_2) thu gọn thành {1, 2}. D(X_2) thay đổi ⇒ AC-3 chỉ đẩy thêm các cung (X_k, X_2) với X_k là láng giềng của X_2 và X_k ≠ X_1 ⇒ không có cung nào ⇒ Queue rỗng ⇒ AC-3 dừng.\n• Kiểm tra lại: với D(X_1) = {2, 3} và D(X_2) = {1, 2}: X_1 = 2 (có y = 1), X_1 = 3 (có y = 1, 2); X_2 = 1 (có x = 2, 3), X_2 = 2 (có x = 3) ⇒ cả 2 cung đều nhất quán.\n\n3. Kết luận miền giá trị sau khi thu gọn: D(X_1) = {2, 3}, D(X_2) = {1, 2}.'
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Gradient Descent dùng để làm gì trong không gian liên tục? Nêu tên 2 phương pháp tối ưu của Gradient Descent.',
        answerKey:
          '• Gradient Descent dùng để tìm cực tiểu của hàm mục tiêu khả vi trong không gian liên tục bằng cách đi ngược hướng đạo hàm.\n• 2 biến thể tối ưu: Momentum và Nesterov Accelerated Gradient.'
      },
      q3b: {
        type: 'theory-exercise',
        prompt:
          'Cho mạng Nơ-ron truyền thẳng (Fully Connected) có kiến trúc 3 tầng: Input (3 nút) — Hidden (4 nút) — Output (2 nút). Hãy tính tổng số neuron (ở tầng ẩn và tầng ra) và tổng số trọng số kết nối (weights) giữa các tầng.',
        answerKey:
          '1. Tóm tắt kiến trúc: n_in = 3, n_hidden = 4, n_out = 2.\n\n2. Tính tổng số neuron (ở tầng ẩn và tầng ra):\n• Lưu ý: Tầng Input chỉ nhận dữ liệu đầu vào nên không tính là neuron xử lý.\n• Tổng số neuron = n_hidden + n_out = 4 + 2 = 6 (neuron).\n\n3. Tính tổng số trọng số kết nối (Weights):\n• Số trọng số giữa Input và Hidden: W_1 = n_in × n_hidden = 3 × 4 = 12.\n• Số trọng số giữa Hidden và Output: W_2 = n_hidden × n_out = 4 × 2 = 8.\n• Tổng số weights (không tính bias) = W_1 + W_2 = 12 + 8 = 20.\n(Ghi chú: Nếu tính thêm 6 bias ở tầng ẩn và tầng ra thì tổng tham số = 20 + 6 = 26).\n\n⇒ Kết luận: Mạng có 6 neuron và 20 trọng số kết nối (hoặc 26 tham số nếu tính cả bias).'
      }
    },
    {
      id: 'che9',
      code: 'Đề chế 9 (Bài toán tìm kiếm + Forward Checking + Naive Bayes & K-means)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'theory-exercise',
        prompt:
          'Một bài toán tìm kiếm (search problem) gồm những thành phần nào? Áp dụng để mô tả bài toán Thế giới máy hút bụi (vacuum world) có 2 ô A, B và cho biết không gian trạng thái có bao nhiêu trạng thái.',
        answerKey:
          '1. Các thành phần của một bài toán tìm kiếm:\n• State space (không gian trạng thái): tập các trạng thái có thể.\n• Successor function (hàm chuyển, kèm hành động và chi phí): mô tả mỗi hành động làm gì và tốn bao nhiêu.\n• Start state (trạng thái bắt đầu): trạng thái tác tử xuất phát.\n• Goal test (kiểm tra đích): xác định một trạng thái có phải đích không.\n• Lời giải (solution) là một chuỗi hành động đi từ trạng thái bắt đầu tới trạng thái đích; chất lượng đo bằng chi phí, lời giải tối ưu có chi phí nhỏ nhất.\n\n2. Áp dụng cho Vacuum world (2 ô A, B):\n• State space: vị trí của máy hút bụi + ô nào đang có bụi.\n• Successor function: các hành động Left, Right, Suck.\n• Start state: có thể chọn bất kỳ trạng thái nào.\n• Goal test: kiểm tra tất cả các ô đều sạch.\n\n3. Số trạng thái: máy ở 1 trong 2 ô (2 khả năng) × mỗi ô bẩn/sạch (2 × 2 = 4 khả năng) = 2 × 2² = 8 trạng thái.\n\n⇒ Kết luận: Bài toán có 4 thành phần (State space, Successor function, Start state, Goal test); vacuum world 2 ô có 8 trạng thái, đích là 2 trạng thái mà cả A và B đều sạch.'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'Bài toán tô màu bản đồ Úc: biến WA, NT, SA, Q, NSW, V, T; miền giá trị {Đỏ (R), Xanh lá (G), Xanh dương (B)}; hai vùng kề nhau phải khác màu (kề nhau: WA–NT, WA–SA, NT–SA, NT–Q, SA–Q, SA–NSW, SA–V, Q–NSW, NSW–V; T không kề vùng nào). Áp dụng Forward Checking lần lượt với phép gán WA = R, rồi Q = G, rồi V = B. Ghi lại miền giá trị sau mỗi bước và cho biết khi nào phải quay lui. Nêu hạn chế của Forward Checking.',
        answerKey:
          '• Forward Checking: khi gán biến X, kiểm tra cung nhất quán với mọi biến CHƯA gán Y nối với X và xóa khỏi D_Y các giá trị mâu thuẫn với giá trị của X.\n\n• Ban đầu: mọi biến có miền {R, G, B}.\n• Bước 1 — Gán WA = R ⇒ xóa R khỏi các láng giềng chưa gán: NT = {G, B}, SA = {G, B}; Q, NSW, V, T vẫn {R, G, B}.\n• Bước 2 — Gán Q = G ⇒ xóa G khỏi NT, SA, NSW: NT = {B}, SA = {B}, NSW = {R, B}; V, T = {R, G, B}.\n• Bước 3 — Gán V = B ⇒ xóa B khỏi SA, NSW: SA = { } (RỖNG), NSW = {R}.\n  ⇒ Miền của SA rỗng ⇒ phép gán V = B thất bại ⇒ phải QUAY LUI (thử giá trị khác cho V).\n\n• Hạn chế: Forward Checking không nhìn đủ xa — không phát hiện mâu thuẫn giữa các biến CHƯA gán. Ngay sau Bước 2, NT = {B} và SA = {B} nhưng NT kề SA (không thể cùng màu B) ⇒ thực ra đã thất bại từ Bước 2, nhưng Forward Checking không phát hiện. Thuật toán MAC (Maintaining Arc Consistency) chạy AC-3 đầy đủ sau mỗi phép gán sẽ phát hiện sớm hơn.\n\n⇒ Kết luận: Sau WA = R, Q = G: NT = {B}, SA = {B}, NSW = {R, B}; gán V = B làm miền SA rỗng ⇒ quay lui.'
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Vì sao thuật toán Naïve Bayes được gọi là "ngây thơ" (naive)? Viết công thức phân lớp và nêu cách thuật toán học từ dữ liệu.',
        answerKey:
          '• "Ngây thơ" vì giả định đơn giản hóa: các giá trị thuộc tính độc lập có điều kiện với nhau khi đã biết nhãn.\n  ⇒ P(x_1, x_2, ..., x_n | y) = P(x_1 | y) · P(x_2 | y) · ... · P(x_n | y) = ∏_i P(x_i | y).\n• Công thức phân lớp: y_pred = argmax_y P(y) · ∏_i P(x_i | y).\n• Học (learning): dựa trên đếm tần suất trong tập dữ liệu: (1) ước lượng mọi P(y); (2) ước lượng mọi P(x_i | y).\n• Phân lớp: với mẫu mới, tính P(y) · ∏_i P(x_i | y) cho từng nhãn và chọn nhãn lớn nhất.\n• Lưu ý: Naive Bayes không xây dựng mô hình hay siêu phẳng, chỉ đếm tần suất các tổ hợp dữ liệu trong tập huấn luyện.'
      },
      q3b: {
        type: 'kmeans',
        prompt:
          'Thực hiện vòng lặp thứ nhất của thuật toán K-means (khoảng cách Euclid) với k = 2, tâm khởi tạo c_1 = M1(1, 2), c_2 = M4(7, 7) cho tập điểm sau:',
        points: [
          { id: 'M1', x: 1, y: 2 },
          { id: 'M2', x: 2, y: 3 },
          { id: 'M3', x: 6, y: 5 },
          { id: 'M4', x: 7, y: 7 },
          { id: 'X', x: 5, y: 6 }
        ],
        c1: { id: 'c1', x: 1, y: 2 },
        c2: { id: 'c2', x: 7, y: 7 }
      }
    },
    {
      id: 'che10',
      code: 'Đề chế 10 (OLS 4 cột + Perceptron + Naive Bayes)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'ols',
        prompt:
          'Cho 4 điểm dữ liệu (x, y): (1, 2), (2, 4), (3, 5), (4, 9). Hãy tìm phương trình hồi quy tuyến tính OLS: ŷ = w₀ + w₁·x.'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'Cho Perceptron với w = (0.5, -0.5), b = 0, tốc độ học η = 0.2. Với mẫu x = (2, 1), nhãn thực tế y = 0 (hàm bước nhảy: ŷ = 1 nếu z ≥ 0, ngược lại 0). Tính ŷ và cập nhật w_mới, b_mới.',
        answerKey:
          '1. Tính tổng trọng số đầu vào z:\n   z = w · x + b = (0.5 × 2) + (−0.5 × 1) + 0 = 1 − 0.5 + 0 = 0.5.\n\n2. Tính đầu ra dự đoán ŷ:\n   • Hàm bước nhảy: ŷ = 1 nếu z ≥ 0; 0 nếu z < 0.\n   • Vì z = 0.5 ≥ 0 ⇒ ŷ = 1.\n\n3. Cập nhật vector trọng số w_mới và bias b_mới:\n   • Sai số dự đoán: e = y − ŷ = 0 − 1 = −1 ≠ 0 ⇒ Mô hình dự đoán sai, tiến hành cập nhật.\n   • Cập nhật trọng số (với η = 0.2):\n     w_mới = w + η(y − ŷ)x = (0.5, −0.5) + 0.2 × (−1) × (2, 1) = (0.5, −0.5) + (−0.4, −0.2) = (0.1, −0.7).\n   • Cập nhật bias:\n     b_mới = b + η(y − ŷ) = 0 + 0.2 × (−1) = −0.2.\n\n4. Kết luận: Đầu ra dự đoán ŷ = 1; w_mới = (0.1, −0.7); b_mới = −0.2.'
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Supervised learning (học có giám sát) là gì? Phân biệt bài toán Phân lớp (Classification) và Hồi quy (Regression), mỗi loại cho 1 ví dụ.',
        answerKey:
          '• Supervised learning: học từ dữ liệu ĐÃ GÁN NHÃN (mỗi mẫu gồm đặc trưng x và nhãn y) để tìm hàm f: x → y, rồi dự đoán nhãn cho dữ liệu mới.\n• Phân lớp (Classification): nhãn y là RỜI RẠC (loại/lớp). VD: dự đoán bệnh nhân hợp thuốc nào (drugA, drugB…), khối u lành tính hay ác tính, khách hàng có vỡ nợ không.\n• Hồi quy (Regression): nhãn y là giá trị LIÊN TỤC (số thực). VD: dự đoán lượng khí thải CO2 theo dung tích động cơ, dự đoán giá nhà.\n⇒ Phân biệt: Phân lớp trả về một lớp; Hồi quy trả về một số.'
      },
      q3b: {
        type: 'naive-bayes',
        prompt:
          'Cho bảng dữ liệu Play Tennis gồm 10 mẫu. Sử dụng mô hình phân lớp Naïve Bayes để dự đoán người này có chơi tennis hay không khi (Outlook = Sunny), (Humidity = High), (Wind = Weak):',
        query: { Outlook: 'Sunny', Humidity: 'High', Wind: 'Weak' },
        dataset: [
          { Day: 1, Outlook: 'Rain', Humidity: 'High', Wind: 'Weak', Play: 'No' },
          { Day: 2, Outlook: 'Overcast', Humidity: 'Normal', Wind: 'Strong', Play: 'Yes' },
          { Day: 3, Outlook: 'Rain', Humidity: 'High', Wind: 'Weak', Play: 'Yes' },
          { Day: 4, Outlook: 'Rain', Humidity: 'High', Wind: 'Weak', Play: 'No' },
          { Day: 5, Outlook: 'Overcast', Humidity: 'Normal', Wind: 'Strong', Play: 'Yes' },
          { Day: 6, Outlook: 'Sunny', Humidity: 'Normal', Wind: 'Strong', Play: 'No' },
          { Day: 7, Outlook: 'Sunny', Humidity: 'High', Wind: 'Strong', Play: 'Yes' },
          { Day: 8, Outlook: 'Sunny', Humidity: 'High', Wind: 'Weak', Play: 'No' },
          { Day: 9, Outlook: 'Overcast', Humidity: 'Normal', Wind: 'Strong', Play: 'Yes' },
          { Day: 10, Outlook: 'Sunny', Humidity: 'Normal', Wind: 'Weak', Play: 'Yes' }
        ]
      }
    },
    {
      id: 'che11',
      code: 'Đề chế 11 (Greedy & A* + IDS + Heuristic 8-puzzle)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'theory-exercise',
        graph: {
          start: 'S',
          goal: 'G',
          nodes: [
            { id: 'S', h: 5, x: 70, y: 125 },
            { id: 'A', h: 4, x: 210, y: 50 },
            { id: 'C', h: 2, x: 350, y: 50 },
            { id: 'B', h: 3, x: 260, y: 190 },
            { id: 'G', h: 0, x: 460, y: 125 }
          ],
          edges: [
            { from: 'S', to: 'A', w: 1 },
            { from: 'S', to: 'B', w: 4 },
            { from: 'A', to: 'C', w: 2 },
            { from: 'B', to: 'G', w: 5 },
            { from: 'C', to: 'G', w: 3 }
          ]
        },
        prompt:
          'Cho đồ thị có hướng với các cung: S→A (1), S→B (4), A→C (2), B→G (5), C→G (3). Hàm heuristic: h(S)=5, h(A)=4, h(B)=3, h(C)=2, h(G)=0. Trạng thái đầu S, đích G.\na) Thực hiện Greedy Best-First Search, cho biết đường đi và chi phí.\nb) Thực hiện A*, cho biết đường đi và chi phí.\nc) Nhận xét kết quả, kiểm tra h có admissible không.',
        solution: [
          {
            title: 'a) Greedy Best-First Search — Hàm đánh giá f(n) = h(n)',
            table: {
              columns: ['Bước', 'Nút đang xét', 'Mở rộng (Nút kề & h(n))', 'Tập biên Frontier (sắp xếp theo h(n) tăng dần)'],
              rows: [
                ['0', '—', 'Khởi tạo', '[S(5)]'],
                ['1', 'S', 'A(4), B(3)', '[B(3), A(4)]'],
                ['2', 'B', 'G(0)', '[G(0), A(4)]'],
                ['3', 'G', 'Đạt trạng thái đích G ⟹ Dừng', '[A(4)]']
              ]
            },
            bullets: ['Thứ tự duyệt: S → B → G', 'Đường đi tìm được: S → B → G', 'Tổng chi phí: 4 + 5 = 9']
          },
          {
            title: 'b) Thuật toán A* — Hàm đánh giá f(n) = g(n) + h(n)',
            table: {
              columns: ['Bước', 'Nút đang xét', 'Mở rộng (Nút kề: g + h = f)', 'Tập biên Frontier (sắp xếp theo f(n) tăng dần)'],
              rows: [
                ['0', '—', 'Khởi tạo', '[S(0 + 5 = 5)]'],
                ['1', 'S', 'A(1 + 4 = 5), B(4 + 3 = 7)', '[A(5), B(7)]'],
                ['2', 'A', 'C((1 + 2) + 2 = 3 + 2 = 5)', '[C(5), B(7)]'],
                ['3', 'C', 'G((3 + 3) + 0 = 6 + 0 = 6)', '[G(6), B(7)]'],
                ['4', 'G', 'Đạt trạng thái đích G ⟹ Dừng', '[B(7)]']
              ]
            },
            bullets: ['Thứ tự duyệt: S → A → C → G', 'Đường đi tìm được: S → A → C → G', 'Tổng chi phí: 1 + 2 + 3 = 6']
          },
          {
            title: 'c) Nhận xét kết quả và kiểm tra tính Admissible của h(n)',
            groups: [
              {
                heading: '1. Nhận xét kết quả:',
                bullets: [
                  'Greedy Best-First Search chỉ dựa vào h(n) nên chọn hướng S → B (do h(B) = 3 < h(A) = 4), tìm ra đường đi nhanh hơn về số bước duyệt (3 bước) nhưng KHÔNG tối ưu (chi phí = 9).',
                  'Thuật toán A* kết hợp cả chi phí đã đi g(n) và ước lượng h(n) nên tìm được đường đi tối ưu S → A → C → G với chi phí nhỏ nhất là 6.'
                ]
              },
              {
                heading: '2. Kiểm tra tính Admissible (h(n) ≤ h*(n) với mọi nút n):',
                text: 'Tính chi phí đường đi ngắn nhất thực tế h*(n) từ mỗi nút đến đích G:',
                bullets: [
                  'h*(S) = min(1 + 2 + 3, 4 + 5) = 6 ⟹ h(S) = 5 ≤ 6 (Thỏa)',
                  'h*(A) = 2 + 3 = 5 ⟹ h(A) = 4 ≤ 5 (Thỏa)',
                  'h*(B) = 5 ⟹ h(B) = 3 ≤ 5 (Thỏa)',
                  'h*(C) = 3 ⟹ h(C) = 2 ≤ 3 (Thỏa)',
                  'h*(G) = 0 ⟹ h(G) = 0 ≤ 0 (Thỏa)'
                ]
              }
            ],
            conclusion:
              'Vì h(n) ≤ h*(n) tại mọi nút nên hàm heuristic h là Admissible (chấp nhận được) — đây cũng là lý do đảm bảo A* tìm ra lời giải tối ưu.'
          }
        ]
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'Cho cây tìm kiếm: S có con (A, B); A có con (C, D); B có con (E, G); G là đích. Thực hiện Iterative Deepening Search (IDS), duyệt con trái trước. Liệt kê thứ tự các nút được duyệt ở mỗi giới hạn độ sâu, tổng số nút đã duyệt và nhận xét về độ phức tạp.',
        solution: [
          {
            title: '1. Cấu trúc cây tìm kiếm & nguyên tắc duyệt',
            bullets: [
              'Độ sâu 0: S',
              'Độ sâu 1: A, B (S → A, B)',
              'Độ sâu 2: C, D (A → C, D) và E, G (B → E, G)',
              'Trạng thái đích: G',
              'Thứ tự duyệt: DFS giới hạn độ sâu (DLS) với l = 0, 1, 2, ...; mỗi mức ưu tiên duyệt con trái trước.'
            ]
          },
          {
            title: '2. Thứ tự các nút được duyệt ở từng giới hạn độ sâu (l)',
            bullets: [
              'l = 0: S (1 nút) — chưa gặp đích G.',
              'l = 1: S → A → B (3 nút) — chưa gặp đích G.',
              'l = 2: S → A → C → D → B → E → G (7 nút) — gặp đích G ⟹ Dừng.'
            ]
          },
          {
            title: '3. Tổng số nút đã duyệt & đường đi tìm được',
            bullets: ['Tổng số nút đã duyệt: 1 + 3 + 7 = 11 (nút)', 'Đường đi từ đầu đến đích: S → B → G']
          },
          {
            title: '4. Nhận xét về độ phức tạp của IDS (b = 2, d = 2)',
            bullets: [
              'Thời gian: O(b^d) — dù duyệt lặp lại các mức trên nhưng số nút ở mức sâu nhất chiếm áp đảo (ở đây 11 nút so với 7 nút của BFS).',
              'Không gian: O(b·d) — chỉ lưu đường đi hiện tại và các nút anh em trên ngăn xếp (như DFS), tiết kiệm hơn hẳn O(b^d) của BFS.',
              'Đầy đủ (Complete) và tối ưu (Optimal) khi chi phí mỗi bước bằng nhau.'
            ]
          }
        ]
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Bài toán tìm kiếm gồm những thành phần nào? Phân biệt đồ thị không gian trạng thái và cây tìm kiếm.',
        answerKey:
          '• 4 thành phần: (1) State space — tập các trạng thái; (2) Successor function — các hành động và chi phí; (3) Start state — trạng thái bắt đầu; (4) Goal test — kiểm tra trạng thái đích. Lời giải là chuỗi hành động từ trạng thái đầu đến đích; lời giải tối ưu có chi phí nhỏ nhất.\n• Đồ thị không gian trạng thái: mỗi trạng thái xuất hiện đúng MỘT lần.\n• Cây tìm kiếm: mỗi nút là cả một ĐƯỜNG ĐI từ trạng thái đầu ⇒ một trạng thái có thể xuất hiện nhiều lần.'
      },
      q3b: {
        type: 'theory-exercise',
        prompt:
          'Cho bài toán 8-puzzle với trạng thái đầu và trạng thái đích như hình (ô màu xám là ô trống). Tính giá trị hàm heuristic h₁ (số ô đặt sai vị trí) và h₂ (tổng khoảng cách Manhattan) tại trạng thái đầu. Hàm nào tốt hơn khi dùng cho A*? Vì sao?',
        boards: [
          { label: 'Trạng thái đầu', grid: [[4, 1, 2], [0, 8, 7], [6, 3, 5]] },
          { label: 'Trạng thái đích', grid: [[1, 2, 3], [4, 5, 6], [7, 8, 0]] }
        ],
        solution: [
          {
            title: '1. Hàm h₁ — Số ô đặt sai vị trí (không tính ô trống)',
            bullets: [
              'So sánh từng ô với trạng thái đích: cả 8 ô 1, 2, 3, 4, 5, 6, 7, 8 đều nằm sai vị trí.',
              'h₁ = 8'
            ]
          },
          {
            title: '2. Hàm h₂ — Tổng khoảng cách Manhattan',
            table: {
              columns: ['Ô', 'Vị trí đầu (hàng, cột)', 'Vị trí đích (hàng, cột)', 'Khoảng cách |Δhàng| + |Δcột|'],
              rows: [
                ['1', '(1, 2)', '(1, 1)', '0 + 1 = 1'],
                ['2', '(1, 3)', '(1, 2)', '0 + 1 = 1'],
                ['3', '(3, 2)', '(1, 3)', '2 + 1 = 3'],
                ['4', '(1, 1)', '(2, 1)', '1 + 0 = 1'],
                ['5', '(3, 3)', '(2, 2)', '1 + 1 = 2'],
                ['6', '(3, 1)', '(2, 3)', '1 + 2 = 3'],
                ['7', '(2, 3)', '(3, 1)', '1 + 2 = 3'],
                ['8', '(2, 2)', '(3, 2)', '1 + 0 = 1']
              ]
            },
            bullets: ['h₂ = 1 + 1 + 3 + 1 + 2 + 3 + 3 + 1 = 15']
          },
          {
            title: '3. So sánh h₁ và h₂',
            bullets: [
              'Cả h₁ và h₂ đều admissible (không bao giờ ước lượng vượt quá chi phí thực).',
              'h₂ ≥ h₁ tại mọi trạng thái (ở đây 15 > 8) ⟹ h₂ trội hơn h₁, ước lượng sát chi phí thực hơn.'
            ],
            conclusion: 'h₂ tốt hơn — A* dùng h₂ phải mở rộng ít nút hơn mà vẫn đảm bảo tìm được lời giải tối ưu.'
          }
        ]
      }
    },
    {
      id: 'che12',
      code: 'Đề chế 12 (Hill-Climbing 4-Queens + Simulated Annealing + Gradient Descent)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'theory-exercise',
        prompt:
          'Bài toán 4-Queens: trạng thái biểu diễn bằng hàng của quân hậu ở mỗi cột (hàng 1 ở trên cùng), mỗi cột 1 quân hậu. Hàm mục tiêu h = số cặp quân hậu tấn công nhau, láng giềng = di chuyển 1 quân hậu trong cột của nó. Trạng thái ban đầu s = (1, 1, 4, 4).\na) Tính số trạng thái của không gian tìm kiếm.\nb) Tính h(s) và h của tất cả láng giềng.\nc) Thực hiện thuật toán Hill-Climbing (Steepest-ascent) đến khi dừng.',
        queens: [{ state: [1, 1, 4, 4], title: 'Trạng thái ban đầu s = (1,1,4,4)' }],
        solution: [
          {
            title: 'Quy ước bài toán',
            bullets: [
              'Trạng thái s = (r_1, r_2, r_3, r_4) với r_c ∈ {1, 2, 3, 4} là hàng của quân hậu ở cột c.',
              'Hai quân hậu ở cột i và j (i < j) tấn công nhau khi: cùng hàng r_i = r_j, hoặc cùng đường chéo |r_i − r_j| = |i − j|.',
              'Mục tiêu: giảm thiểu h(s) (tìm trạng thái có h = 0).'
            ]
          },
          {
            title: 'a) Số trạng thái của không gian tìm kiếm',
            bullets: [
              'Có 4 cột, mỗi cột đặt 1 quân hậu vào 1 trong 4 hàng.',
              'Tổng số trạng thái: |S| = 4^4 = 256 (trạng thái).'
            ]
          },
          {
            title: 'b) Tính h(s) và h của tất cả láng giềng từ s = (1, 1, 4, 4)',
            groups: [
              {
                heading: '1. Tính h(s) — xét toàn bộ C(4,2) = 6 cặp quân hậu:',
                bullets: [
                  '(Q1, Q2) = (1, 1): cùng hàng 1 ⟹ tấn công (1)',
                  '(Q1, Q3) = (1, 4): |1 − 4| = 3 ≠ 2 ⟹ không',
                  '(Q1, Q4) = (1, 4): |1 − 4| = 3 = |1 − 4| ⟹ tấn công đường chéo (2)',
                  '(Q2, Q3) = (1, 4): |1 − 4| = 3 ≠ 1 ⟹ không',
                  '(Q2, Q4) = (1, 4): |1 − 4| = 3 ≠ 2 ⟹ không',
                  '(Q3, Q4) = (4, 4): cùng hàng 4 ⟹ tấn công (3)',
                  '⟹ h(1, 1, 4, 4) = 3'
                ]
              },
              {
                heading: '2. Tính h của tất cả 4 × 3 = 12 trạng thái láng giềng (di chuyển từng quân hậu sang 3 hàng còn lại):'
              }
            ],
            table: null
          },
          {
            title: '',
            table: {
              columns: ['Cột di chuyển', "Trạng thái láng giềng s'", 'Các cặp tấn công', "Giá trị h(s')"],
              rows: [
                ['Cột 1', '(2, 1, 4, 4)', '(1,2) chéo; (1,3) chéo; (3,4) hàng', '3'],
                ['(r_1 ≠ 1)', '(3, 1, 4, 4)', '(3,4) hàng', '1'],
                ['', '(4, 1, 4, 4)', '(1,3) hàng; (1,4) hàng; (3,4) hàng', '3'],
                ['Cột 2', '(1, 2, 4, 4)', '(1,2) chéo; (1,4) chéo; (2,4) chéo; (3,4) hàng', '4'],
                ['(r_2 ≠ 1)', '(1, 3, 4, 4)', '(1,4) chéo; (2,3) chéo; (3,4) hàng', '3'],
                ['', '(1, 4, 4, 4)', '(1,4) chéo; (2,3) hàng; (2,4) hàng; (3,4) hàng', '4'],
                ['Cột 3', '(1, 1, 1, 4)', '(1,2) hàng; (1,3) hàng; (1,4) chéo; (2,3) hàng', '4'],
                ['(r_3 ≠ 4)', '(1, 1, 2, 4)', '(1,2) hàng; (1,4) chéo; (2,3) chéo', '3'],
                ['', '(1, 1, 3, 4)', '(1,2) hàng; (1,3) chéo; (1,4) chéo; (3,4) chéo', '4'],
                ['Cột 4', '(1, 1, 4, 1)', '(1,2) hàng; (1,4) hàng; (2,4) hàng', '3'],
                ['(r_4 ≠ 4)', '(1, 1, 4, 2)', '(1,2) hàng', '1'],
                ['', '(1, 1, 4, 3)', '(1,2) hàng; (2,4) chéo; (3,4) chéo', '3']
              ]
            }
          },
          {
            title: 'c) Thực hiện thuật toán Hill-Climbing (Steepest-ascent) đến khi dừng',
            groups: [
              {
                heading: 'Bước 0 (Khởi tạo):',
                bullets: ['Trạng thái hiện tại s_0 = (1, 1, 4, 4), h(s_0) = 3.']
              },
              {
                heading: 'Bước 1:',
                bullets: [
                  'Từ bảng câu b), giá trị h nhỏ nhất là 1, đạt tại 2 láng giềng: (3, 1, 4, 4) và (1, 1, 4, 2).',
                  'Có nhiều láng giềng tốt nhất bằng nhau ⟹ chọn ngẫu nhiên; ở đây chọn s_1 = (3, 1, 4, 4) với h(s_1) = 1 < 3.',
                  'Cập nhật trạng thái hiện tại: s_1 = (3, 1, 4, 4).'
                ]
              },
              {
                heading: 'Bước 2: Tính h của 12 láng giềng của s_1 = (3, 1, 4, 4):'
              }
            ]
          },
          {
            title: '',
            table: {
              columns: ['Cột di chuyển', "Trạng thái láng giềng s'", 'Các cặp tấn công', "Giá trị h(s')"],
              rows: [
                ['Cột 1', '(1, 1, 4, 4)', '(1,2) hàng; (1,4) chéo; (3,4) hàng', '3'],
                ['', '(2, 1, 4, 4)', '(1,2) chéo; (1,3) chéo; (3,4) hàng', '3'],
                ['', '(4, 1, 4, 4)', '(1,3) hàng; (1,4) hàng; (3,4) hàng', '3'],
                ['Cột 2', '(3, 2, 4, 4)', '(1,2) chéo; (2,4) chéo; (3,4) hàng', '3'],
                ['', '(3, 3, 4, 4)', '(1,2) hàng; (2,3) chéo; (3,4) hàng', '3'],
                ['', '(3, 4, 4, 4)', '(1,2) chéo; (2,3) hàng; (2,4) hàng; (3,4) hàng', '4'],
                ['Cột 3', '(3, 1, 1, 4)', '(1,3) chéo; (2,3) hàng', '2'],
                ['', '(3, 1, 2, 4)', '(2,3) chéo', '1'],
                ['', '(3, 1, 3, 4)', '(1,3) hàng; (3,4) chéo', '2'],
                ['Cột 4', '(3, 1, 4, 1)', '(2,4) hàng', '1'],
                ['', '(3, 1, 4, 2)', 'không có', '0'],
                ['', '(3, 1, 4, 3)', '(1,4) hàng; (2,4) chéo; (3,4) chéo', '3']
              ]
            },
            groups: [
              {
                heading: 'Kiểm tra chi tiết (3, 1, 4, 2) — xét 6 cặp:',
                bullets: [
                  '(Q1, Q2) = (3, 1): |3 − 1| = 2 ≠ 1 ⟹ không',
                  '(Q1, Q3) = (3, 4): |3 − 4| = 1 ≠ 2 ⟹ không',
                  '(Q1, Q4) = (3, 2): |3 − 2| = 1 ≠ 3 ⟹ không',
                  '(Q2, Q3) = (1, 4): |1 − 4| = 3 ≠ 1 ⟹ không',
                  '(Q2, Q4) = (1, 2): |1 − 2| = 1 ≠ 2 ⟹ không',
                  '(Q3, Q4) = (4, 2): |4 − 2| = 2 ≠ 1 ⟹ không',
                  '⟹ h(3, 1, 4, 2) = 0'
                ]
              },
              {
                heading: 'Cập nhật:',
                bullets: ['Láng giềng tốt nhất là s_2 = (3, 1, 4, 2) với h(s_2) = 0 < 1 ⟹ s_2 = (3, 1, 4, 2).']
              },
              {
                heading: 'Bước 3 (Kiểm tra dừng):',
                bullets: ['h(s_2) = 0: không còn cặp quân hậu nào tấn công nhau, không có láng giềng nào tốt hơn ⟹ thuật toán dừng.']
              }
            ],
            conclusion: 'Thuật toán Hill-Climbing tìm được nghiệm toàn cục s = (3, 1, 4, 2) với h(s) = 0 sau 2 bước di chuyển.'
          }
        ],
        answerKey:
          'a) Mỗi cột có 4 cách đặt quân hậu ⇒ 4⁴ = 256 trạng thái (nếu đặt 4 quân vào 16 ô bất kỳ thì có C(16, 4) = 1820 trạng thái).\n\nb) h(s) với s = (1, 1, 4, 4):\n• Q1–Q2 cùng hàng 1; Q3–Q4 cùng hàng 4; Q1(cột 1, hàng 1)–Q4(cột 4, hàng 4) có |Δhàng| = |Δcột| = 3 ⇒ cùng đường chéo.\n⇒ h(s) = 3.\nGiá trị h của 12 láng giềng:\n• Cột 1: hàng 2 → 3; hàng 3 → 1; hàng 4 → 3\n• Cột 2: hàng 2 → 4; hàng 3 → 3; hàng 4 → 4\n• Cột 3: hàng 1 → 4; hàng 2 → 3; hàng 3 → 4\n• Cột 4: hàng 1 → 3; hàng 2 → 1; hàng 3 → 3\n\nc) Steepest-ascent Hill-Climbing (chọn láng giềng có h nhỏ nhất):\n• Bước 1: h nhỏ nhất = 1 (Q1 → hàng 3 hoặc Q4 → hàng 2; bằng nhau thì chọn ngẫu nhiên). Chọn Q1 → hàng 3 ⇒ s_1 = (3, 1, 4, 4), h = 1 (chỉ còn Q3–Q4 cùng hàng).\n• Bước 2: Q4 → hàng 2 ⇒ s_2 = (3, 1, 4, 2), h = 0.\n• s_2 không còn cặp nào tấn công nhau ⇒ tối ưu toàn cục ⇒ DỪNG.\n⇒ Lời giải: (3, 1, 4, 2).'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'Thuật toán Simulated Annealing giải bài toán cực tiểu hóa với nhiệt độ ban đầu T₀ = 100. Tại bước t = 3, một nước đi làm hàm mục tiêu tăng ΔE = +8.\na) Tính nhiệt độ T₃ và xác suất chấp nhận nước đi theo lịch làm nguội T_t = T₀·α^t với α = 0.9.\nb) Tính lại với lịch làm nguội T_t = T₀/(1 + t).\nc) Nếu nước đi có ΔE = −3 thì thuật toán xử lý thế nào?',
        solution: [
          {
            title: 'Công thức chung (Bài toán cực tiểu hóa)',
            groups: [
              {
                heading: 'Với độ chênh lệch hàm mục tiêu ΔE = E_mới − E_cũ:',
                bullets: [
                  'Nếu ΔE < 0 (nước đi tốt hơn): chấp nhận với xác suất P = 1.',
                  'Nếu ΔE ≥ 0 (nước đi xấu hơn): chấp nhận với xác suất P = e^(−ΔE/T_t) (sinh số ngẫu nhiên r ∈ [0, 1], nếu r < P thì chấp nhận, ngược lại từ chối).'
                ]
              }
            ]
          },
          {
            title: 'a) Lịch làm nguội T_t = T₀ · α^t (với T₀ = 100, α = 0.9, t = 3, ΔE = +8)',
            groups: [
              { heading: '1. Tính nhiệt độ T₃:', formula: 'T₃ = 100 × 0.9³ = 100 × 0.729 = 72.9' },
              { heading: '2. Tính xác suất chấp nhận P:', formula: 'P = e^(−ΔE/T₃) = e^(−8/72.9) ≈ e^(−0.10974) ≈ 0.8961 (hay 89.61%)' }
            ]
          },
          {
            title: 'b) Lịch làm nguội T_t = T₀ / (1 + t) (với T₀ = 100, t = 3, ΔE = +8)',
            groups: [
              { heading: '1. Tính nhiệt độ T₃:', formula: 'T₃ = 100 / (1 + 3) = 100 / 4 = 25' },
              { heading: '2. Tính xác suất chấp nhận P:', formula: 'P = e^(−ΔE/T₃) = e^(−8/25) = e^(−0.32) ≈ 0.7261 (hay 72.61%)' }
            ]
          },
          {
            title: 'c) Xử lý khi nước đi có ΔE = −3',
            bullets: [
              'Vì đây là bài toán cực tiểu hóa và ΔE = −3 < 0, nước đi mới làm giảm giá trị hàm mục tiêu (E_mới < E_cũ), tức là tốt hơn trạng thái hiện tại.',
              'Do đó, thuật toán luôn chấp nhận ngay nước đi này với xác suất P = 1 (100%) mà không cần tính hàm mũ e^(−ΔE/T_t) hay sinh số ngẫu nhiên.'
            ]
          }
        ],
        answerKey:
          'Bài toán cực tiểu: ΔE ≤ 0 ⇒ luôn chấp nhận; ΔE > 0 (nước đi xấu) ⇒ chấp nhận với xác suất P = e^(−ΔE/T).\n\na) T₃ = 100 × 0.9³ = 100 × 0.729 = 72.9\n• P = e^(−8/72.9) = e^(−0.1097) ≈ 0.896 (89.6%).\n\nb) T₃ = 100/(1 + 3) = 25\n• P = e^(−8/25) = e^(−0.32) ≈ 0.726 (72.6%).\n\nc) ΔE = −3 ≤ 0 ⇒ nước đi tốt hơn ⇒ luôn chấp nhận (P = 1).\n\nNhận xét: T càng lớn thì xác suất chấp nhận nước đi xấu càng cao (dễ thoát cực trị địa phương); khi T → 0, SA hoạt động giống Hill-Climbing.'
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Hill-Climbing là gì? Nêu tên 2 biến thể của Hill-Climbing và nhược điểm chính của thuật toán này.',
        answerKey:
          '• Hill-Climbing (leo đồi) là thuật toán tìm kiếm cục bộ: chỉ giữ một trạng thái hiện tại và lặp lại việc di chuyển sang trạng thái láng giềng tốt hơn, dừng khi không còn láng giềng nào tốt hơn.\n• 2 biến thể: Steepest-ascent (chọn láng giềng tốt nhất) và Stochastic / First-choice (chọn ngẫu nhiên trong các nước đi cải thiện). Ngoài ra có Random-restart.\n• Nhược điểm: không đầy đủ, không tối ưu — dễ kẹt tại cực trị địa phương (local optimum), vùng bằng phẳng (plateau/shoulder) và sườn (ridge).'
      },
      q3b: {
        type: 'theory-exercise',
        prompt:
          'Dùng Gradient Descent tìm cực tiểu của hàm f(x, y) = x² + 2y², bắt đầu từ (x₀, y₀) = (2, 1) với tốc độ học α = 0.1. Thực hiện 2 vòng lặp và tính giá trị f sau mỗi vòng.',
        solution: [
          {
            title: '1. Công thức Gradient và quy tắc cập nhật',
            groups: [
              {
                heading: '',
                text: 'Cho hàm mục tiêu f(x, y) = x² + 2y², tốc độ học α = 0.1 và điểm khởi tạo (x₀, y₀) = (2, 1).'
              },
              { heading: '• Vector đạo hàm riêng (Gradient):', formula: '∇f(x, y) = (∂f/∂x, ∂f/∂y) = (2x, 4y)' },
              {
                heading: '• Quy tắc cập nhật tham số tại vòng lặp t:',
                formula: [
                  'x_{t+1} = x_t − α · ∂f/∂x (x_t, y_t) = x_t − 0.1(2x_t) = 0.8x_t',
                  'y_{t+1} = y_t − α · ∂f/∂y (x_t, y_t) = y_t − 0.1(4y_t) = 0.6y_t'
                ]
              },
              { heading: '• Giá trị hàm mục tiêu tại điểm xuất phát (x₀, y₀) = (2, 1):', formula: 'f(2, 1) = 2² + 2(1)² = 4 + 2 = 6' }
            ]
          },
          {
            title: '2. Thực hiện 2 vòng lặp Gradient Descent',
            groups: [
              { heading: 'Vòng lặp 1 (t = 0 → 1):' },
              { heading: '• Tính Gradient tại (2, 1):', formula: '∇f(2, 1) = (2 · 2, 4 · 1) = (4, 4)' },
              { heading: '• Cập nhật tọa độ (x₁, y₁):', formula: ['x₁ = 2 − 0.1 × 4 = 2 − 0.4 = 1.6', 'y₁ = 1 − 0.1 × 4 = 1 − 0.4 = 0.6'] },
              { heading: '• Tính giá trị hàm mục tiêu f(x₁, y₁):', formula: 'f(1.6, 0.6) = (1.6)² + 2(0.6)² = 2.56 + 2(0.36) = 2.56 + 0.72 = 3.28' },
              { heading: 'Vòng lặp 2 (t = 1 → 2):' },
              { heading: '• Tính Gradient tại (1.6, 0.6):', formula: '∇f(1.6, 0.6) = (2 · 1.6, 4 · 0.6) = (3.2, 2.4)' },
              { heading: '• Cập nhật tọa độ (x₂, y₂):', formula: ['x₂ = 1.6 − 0.1 × 3.2 = 1.6 − 0.32 = 1.28', 'y₂ = 0.6 − 0.1 × 2.4 = 0.6 − 0.24 = 0.36'] },
              { heading: '• Tính giá trị hàm mục tiêu f(x₂, y₂):', formula: 'f(1.28, 0.36) = (1.28)² + 2(0.36)² = 1.6384 + 2(0.1296) = 1.6384 + 0.2592 = 1.8976' }
            ]
          },
          {
            title: '3. Bảng tổng hợp kết quả',
            table: {
              columns: ['Vòng lặp (t)', 'Tọa độ (x_t, y_t)', 'Gradient ∇f(x_t, y_t)', 'Giá trị f(x_t, y_t)'],
              rows: [
                ['0 (Khởi tạo)', '(2, 1)', '(4, 4)', '6'],
                ['1', '(1.6, 0.6)', '(3.2, 2.4)', '3.28'],
                ['2', '(1.28, 0.36)', '—', '1.8976']
              ]
            },
            conclusion: 'Sau 2 vòng lặp, nghiệm hội tụ dần về cực tiểu (0, 0) tại (x₂, y₂) = (1.28, 0.36) và giá trị hàm mục tiêu giảm từ 6 → 3.28 → 1.8976.'
          }
        ],
        answerKey:
          '1. Gradient: ∇f(x, y) = (2x, 4y). Quy tắc cập nhật: (x, y) ← (x, y) − α·∇f(x, y).\n\n2. Khởi tạo: (2, 1), f = 2² + 2·1² = 6.\n\n3. Vòng lặp 1:\n• ∇f(2, 1) = (4, 4)\n• (x₁, y₁) = (2 − 0.1·4, 1 − 0.1·4) = (1.6, 0.6)\n• f = 1.6² + 2·0.6² = 2.56 + 0.72 = 3.28\n\n4. Vòng lặp 2:\n• ∇f(1.6, 0.6) = (3.2, 2.4)\n• (x₂, y₂) = (1.6 − 0.32, 0.6 − 0.24) = (1.28, 0.36)\n• f = 1.28² + 2·0.36² = 1.6384 + 0.2592 = 1.8976\n\n⇒ f giảm dần 6 → 3.28 → 1.8976, tiến về cực tiểu (0, 0) với f = 0.'
      }
    },
    {
      id: 'che13',
      code: 'Đề chế 13 (Backtracking tô màu đồ thị + Độ phức tạp CSP + Min-Conflicts)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'theory-exercise',
        prompt:
          'Cần tô màu 5 vùng A, B, C, D, E bằng 3 màu {Đỏ, Xanh lá, Xanh dương} sao cho 2 vùng kề nhau khác màu. Các cặp vùng kề nhau: A–B, A–C, B–C, B–D, C–D, C–E, D–E.\nHãy giải bằng thuật toán Backtracking kết hợp Forward Checking; chọn biến theo MRV (hòa thì dùng Degree heuristic, vẫn hòa thì theo thứ tự chữ cái), chọn giá trị theo LCV (hòa thì theo thứ tự Đỏ, Xanh lá, Xanh dương).',
        solution: [
          {
            title: 'Giải bằng Backtracking + Forward Checking (MRV → Degree → chữ cái; LCV)',
            text: '',
            table: {
              columns: ['Bước', 'Biến chọn (Lý do)', 'Giá trị gán', 'Miền giá trị các biến chưa gán sau Forward Checking'],
              rows: [
                ['0', 'Khởi tạo', '—', 'A, B, C, D, E: {Đ, XL, XD}'],
                ['1', 'C (Max Degree = 4)', 'Đỏ', 'A: {XL, XD}, B: {XL, XD}, D: {XL, XD}, E: {XL, XD}'],
                ['2', 'B (MRV = 2, Deg = 2, chữ cái)', 'Xanh lá', 'A: {XD}, D: {XD}, E: {XL, XD}'],
                ['3', 'D (MRV = 1, Deg = 1 > 0)', 'Xanh dương', 'A: {XD}, E: {XL}'],
                ['4', 'A (MRV = 1, Deg = 0, chữ cái)', 'Xanh dương', 'E: {XL}'],
                ['5', 'E (Biến cuối cùng)', 'Xanh lá', 'Hoàn tất']
              ]
            },
            groups: [
              {
                heading: 'Kết luận nghiệm tìm được:',
                bullets: ['A = Xanh dương', 'B = Xanh lá', 'C = Đỏ', 'D = Xanh dương', 'E = Xanh lá']
              }
            ]
          }
        ],
        answerKey:
          'Bậc (số vùng kề) ban đầu: C = 4, B = 3, D = 3, A = 2, E = 2.\n\nBước 1: Mọi biến còn 3 giá trị (MRV hòa) ⇒ Degree: C lớn nhất ⇒ C = Đỏ.\n• Forward Checking: xóa Đỏ khỏi A, B, D, E ⇒ mỗi biến còn {Xanh lá, Xanh dương}.\n\nBước 2: MRV hòa (A, B, D, E đều còn 2). Degree với các biến chưa gán: B (A, D) = 2, D (B, E) = 2, A = 1, E = 1 ⇒ B, D hòa ⇒ chọn B. LCV: Xanh lá và Xanh dương loại bỏ như nhau ⇒ B = Xanh lá.\n• FC: A = {Xanh dương}, D = {Xanh dương}.\n\nBước 3: MRV: A và D còn 1 giá trị. Degree: A = 0, D = 1 (còn E) ⇒ D = Xanh dương.\n• FC: E = {Xanh lá}.\n\nBước 4: A = Xanh dương; E = Xanh lá.\n\n⇒ Nghiệm (không phải quay lui): A = Xanh dương, B = Xanh lá, C = Đỏ, D = Xanh dương, E = Xanh lá.\nKiểm tra: A–B, A–C, B–C, B–D, C–D, C–E, D–E đều khác màu ✓.'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'Cho bài toán CSP có n = 10 biến, mỗi biến có miền giá trị d = 3.\na) Tính số phép gán đầy đủ cần xét nếu vét cạn.\nb) Nếu đồ thị ràng buộc có dạng cây, độ phức tạp giải là bao nhiêu?\nc) Nếu đồ thị có tập cắt chu trình (cycle cutset) gồm c = 2 biến, tính độ phức tạp của Cutset Conditioning.\nd) Một CSP khác gồm n = 12 biến, d = 3, tách được thành các bài toán con độc lập mỗi bài 4 biến. So sánh độ phức tạp với vét cạn.',
        solution: [
          {
            title: 'a) Số phép gán đầy đủ nếu duyệt vét cạn (Brute-force / Backtracking cơ bản)',
            groups: [
              {
                heading: '',
                bullets: ['Có n = 10 biến, mỗi biến có d = 3 giá trị khả dĩ.', 'Số phép gán đầy đủ (full assignments) tối đa cần xét là:']
              },
              { heading: '', formula: 'd^n = 3^10 = 59.049 (phép gán)', text: '' },
              { heading: '', text: '(Độ phức tạp thời gian: O(d^n)).' }
            ]
          },
          {
            title: 'b) Độ phức tạp khi đồ thị ràng buộc có dạng cây (Tree-structured CSP)',
            groups: [
              {
                heading: '',
                bullets: ['Khi đồ thị ràng buộc không có chu trình (dạng cây), ta có thể giải bằng thuật toán Directional Arc Consistency (DAC) kết hợp gán giá trị từ gốc xuống lá trong thời gian tuyến tính theo n:']
              },
              { heading: '', formula: 'Độ phức tạp: O(n · d²)' },
              { heading: '', bullets: ['Thay số (n = 10, d = 3):'], formula: 'n · d² = 10 × 3² = 10 × 9 = 90 (bước kiểm tra)' }
            ]
          },
          {
            title: 'c) Độ phức tạp của thuật toán Cutset Conditioning (c = 2)',
            groups: [
              {
                heading: '',
                bullets: ['Nguyên lý: Thử tất cả d^c phép gán cho tập cắt chu trình S gồm c biến; với mỗi phép gán hợp lệ, (n − c) biến còn lại tạo thành một đồ thị dạng cây và được giải trong O((n − c) · d²).', 'Công thức độ phức tạp:']
              },
              { heading: '', formula: 'O(d^c · (n − c) · d²) = O((n − c) · d^(c+2))' },
              { heading: '', bullets: ['Thay số (n = 10, d = 3, c = 2):'], formula: '3² × (10 − 2) × 3² = 9 × 8 × 9 = 648 (bước kiểm tra)' }
            ]
          },
          {
            title: 'd) Tách CSP (n = 12, d = 3) thành các bài toán con độc lập (k = 4 biến/bài)',
            groups: [
              { heading: '• Số lượng bài toán con độc lập:', formula: 'n/k = 12/4 = 3 (bài toán con, mỗi bài có 4 biến)' },
              {
                heading: '• Chi phí giải khi tách thành các bài toán con độc lập:',
                bullets: [
                  'Mỗi bài toán con có k = 4 biến cần tối đa d^k = 3^4 = 81 phép gán.',
                  'Vì 3 bài toán con hoàn toàn độc lập nhau (không có ràng buộc chéo), ta giải riêng từng bài rồi ghép nghiệm lại:'
                ],
                formula: 'Tổng số phép gán = (n/k) · d^k = 3 × 3^4 = 3 × 81 = 243'
              },
              { heading: '', text: '(Độ phức tạp tổng quát: O((n/k) · d^k) — tuyến tính theo n).' },
              { heading: '• Chi phí nếu vét cạn toàn bộ 12 biến (không tách):', formula: 'Tổng số phép gán = d^n = 3^12 = 531.441' },
              {
                heading: '• So sánh:',
                bullets: [
                  'Việc phân rã bài toán thành các thành phần liên thông độc lập giảm độ phức tạp từ hàm mũ theo n (O(d^n)) xuống tuyến tính theo n (O((n/k) · d^k)).',
                  'Cụ thể, số phép gán giảm từ 531.441 xuống còn 243, tức nhanh hơn:'
                ],
                formula: '531.441 / 243 = 3^7 = 2.187 lần'
              }
            ]
          }
        ],
        answerKey:
          'a) Vét cạn: d^n = 3^10 = 59 049 phép gán.\n\nb) CSP dạng cây: O(n·d²) = 10 × 3² = 90.\n\nc) Cutset Conditioning: O(d^c·(n − c)·d²) = 3² × (10 − 2) × 3² = 9 × 8 × 9 = 648.\n(Thử 9 cách gán cho 2 biến của tập cắt, mỗi cách giải cây 8 biến còn lại trong O(8·d²).)\n\nd) Bài toán con độc lập: O((n/c)·d^c) = (12/4) × 3⁴ = 3 × 81 = 243, so với vét cạn 3^12 = 531 441 ⇒ độ phức tạp giảm từ hàm mũ theo n xuống tuyến tính theo n.'
      },
      q3a: {
        type: 'theory-exercise',
        prompt:
          'Arc Consistency là gì? Cho 3 biến X, Y, Z có cùng miền {1, 2} và ràng buộc Alldiff(X, Y, Z). Thuật toán AC-3 có phát hiện bài toán vô nghiệm không? Giải thích.',
        answerKey:
          '• Arc Consistency: biến X_i nhất quán cung với X_j nếu với mọi giá trị x ∈ D_i đều tồn tại y ∈ D_j thỏa ràng buộc giữa X_i và X_j (xét theo cả 2 chiều).\n• Alldiff(X, Y, Z) tương đương X ≠ Y, Y ≠ Z, X ≠ Z. Mỗi cung đều nhất quán (X = 1 có Y = 2, X = 2 có Y = 1, ...) ⇒ AC-3 KHÔNG xóa giá trị nào và KHÔNG phát hiện vô nghiệm.\n• Thực tế bài toán vô nghiệm vì có m = 3 biến nhưng chỉ n = 2 giá trị khác nhau (m > n). Cần kiểm tra ràng buộc toàn cục Alldiff hoặc Path consistency mới phát hiện được.'
      },
      q3b: {
        type: 'theory-exercise',
        prompt:
          'Dùng thuật toán Min-Conflicts giải bài toán 4-Queens từ trạng thái (2, 2, 2, 3) (hàng của quân hậu ở cột 1..4). Mỗi bước chọn quân hậu đang bị xung đột nhiều nhất và đưa về hàng có ít xung đột nhất. Trình bày các bước đến khi tìm được lời giải.',
        queens: [{ state: [2, 2, 2, 3], title: 'Trạng thái ban đầu (2,2,2,3)' }],
        answerKey:
          'Trạng thái (2, 2, 2, 3), số xung đột của từng quân hậu: Q1 = 2, Q2 = 2, Q3 = 3 (cùng hàng Q1, Q2 và chéo Q4), Q4 = 1 ⇒ h = 4.\n\nBước 1: Chọn Q3 (xung đột nhiều nhất). Số xung đột nếu đặt Q3 ở:\n• Hàng 1: 1 (chéo Q2)\n• Hàng 2: 3 (hiện tại)\n• Hàng 3: 2 (cùng hàng Q4, chéo Q2)\n• Hàng 4: 2 (chéo Q1, chéo Q4)\n⇒ Đưa Q3 lên hàng 1 ⇒ (2, 2, 1, 3).\n\nBước 2: Xung đột: Q1 = 1, Q2 = 2 (cùng hàng Q1, chéo Q3), Q3 = 1, Q4 = 0 ⇒ chọn Q2. Số xung đột của Q2 ở:\n• Hàng 1: 3; Hàng 2: 2 (hiện tại); Hàng 3: 2; Hàng 4: 0\n⇒ Đưa Q2 xuống hàng 4 ⇒ (2, 4, 1, 3).\n\nKiểm tra (2, 4, 1, 3): không có 2 quân cùng hàng hay cùng đường chéo ⇒ LỜI GIẢI.'
      }
    },
    {
      id: 'che14',
      code: 'Đề chế 14 (Maxⁿ + Hàm đánh giá + MCTS)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'theory-exercise',
        prompt:
          'Trò chơi 3 người A, B, C đi lần lượt A → B → C. Gốc là nút của A có 2 con X, Y (lượt B). X có 2 con X1, X2; Y có 2 con Y1, Y2 (lượt C). Vector lợi ích (u_A, u_B, u_C) tại các lá:\nX1: (3,5,2), (6,1,4)   X2: (2,7,5), (4,3,1)\nY1: (5,2,3), (1,6,7)   Y2: (7,4,6), (3,8,2)\nDùng quy tắc Maxⁿ xác định giá trị các nút, giá trị tại gốc và nước đi của A.',
        answerKey:
          'Quy tắc Maxⁿ: tại nút của người chơi nào, người đó chọn con có thành phần lợi ích CỦA MÌNH lớn nhất và đẩy nguyên vector lên.\n\n1. Tầng C (chọn u_C lớn nhất):\n• X1: u_C = 2 vs 4 ⇒ (6,1,4)\n• X2: u_C = 5 vs 1 ⇒ (2,7,5)\n• Y1: u_C = 3 vs 7 ⇒ (1,6,7)\n• Y2: u_C = 6 vs 2 ⇒ (7,4,6)\n\n2. Tầng B (chọn u_B lớn nhất):\n• X: (6,1,4) có u_B = 1, (2,7,5) có u_B = 7 ⇒ X = (2,7,5)\n• Y: (1,6,7) có u_B = 6, (7,4,6) có u_B = 4 ⇒ Y = (1,6,7)\n\n3. Gốc A (chọn u_A lớn nhất): X có u_A = 2, Y có u_A = 1 ⇒ chọn X.\n\n⇒ Giá trị tại gốc = (2, 7, 5). A đi sang X, B chọn X2, C chọn lá (2,7,5).\nNhận xét: dù có lá (7,4,6) rất tốt cho A nhưng B và C hành động vì lợi ích của mình nên A không đạt được.'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'a) Dùng hàm đánh giá vật chất (Tốt = 1, Mã = 3, Tượng = 3, Xe = 5, Hậu = 9) đánh giá thế cờ: Trắng có 1 Hậu, 2 Xe, 1 Tượng, 1 Mã, 6 Tốt; Đen có 1 Hậu, 1 Xe, 2 Mã, 4 Tốt. Bên nào đang có lợi?\nb) Thống kê một loại thế cờ có tỷ lệ Thắng 70%, Hòa 20%, Thua 10%. Với utility Thắng = 1, Hòa = 0.5, Thua = 0, tính giá trị đánh giá kỳ vọng của thế cờ.\nc) Nêu 3 yêu cầu của một hàm đánh giá tốt.',
        answerKey:
          'a) Eval = Vật chất Trắng − Vật chất Đen:\n• Trắng: 1×9 + 2×5 + 1×3 + 1×3 + 6×1 = 31\n• Đen: 1×9 + 1×5 + 2×3 + 4×1 = 24\n• Eval = 31 − 24 = +7 > 0 ⇒ Trắng đang có lợi.\n\nb) EVAL = 0.70 × 1 + 0.20 × 0.5 + 0.10 × 0 = 0.80.\n\nc) (1) Tính toán nhanh; (2) Tương quan chặt với khả năng thắng; (3) Chính xác tại trạng thái kết thúc: EVAL(s) = UTILITY(s) khi s là trạng thái cuối.'
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Nêu các thành phần định nghĩa hình thức một trò chơi đối kháng. Vì sao không thể áp dụng Minimax duyệt toàn bộ cây cho cờ vua?',
        answerKey:
          '• Thành phần: S₀ (trạng thái đầu), PLAYER(s) (người đến lượt), ACTIONS(s) (các nước đi hợp lệ), RESULT(s, a) (trạng thái kế tiếp), TERMINAL(s) (kiểm tra kết thúc), UTILITY(s, p) (điểm thưởng cho người chơi p).\n• Cờ vua có hệ số rẽ nhánh b ≈ 35, độ sâu m ≈ 80 ⇒ khoảng 35⁸⁰ ≈ 10¹²³ trạng thái; Minimax tốn O(b^m) thời gian ⇒ bất khả thi. Cần cắt tỉa Alpha-Beta, giới hạn độ sâu kết hợp hàm đánh giá hoặc MCTS.'
      },
      q3b: {
        type: 'theory-exercise',
        prompt:
          'Trong một vòng lặp của Monte Carlo Tree Search, đường đi được chọn từ gốc là: Root 45/90 (nút Trắng) → 30/50 (nút Đen) → 12/25 (nút Trắng) → 9/14 (nút Đen) (ký hiệu số thắng/số lần mô phỏng). Thuật toán mở rộng thêm một nút con mới (nút Trắng) dưới nút 9/14 và mô phỏng cho kết quả ĐEN THẮNG. Trình bày 4 bước của vòng lặp và cập nhật thống kê các nút.',
        answerKey:
          '1. Selection: từ gốc đi xuống theo chính sách chọn (cân bằng khai thác — nút có tỷ lệ thắng cao, và khám phá — nút ít được thử) qua 30/50 → 12/25 đến nút 9/14.\n2. Expansion: thêm nút con mới dưới 9/14 với thống kê 0/0.\n3. Simulation: chơi mô phỏng (playout) từ nút mới đến khi kết thúc ván ⇒ Đen thắng.\n4. Back-propagation: cập nhật ngược lên gốc — nút của phe THẮNG (Đen) tăng cả số thắng và số mô phỏng; nút của phe thua (Trắng) chỉ tăng số mô phỏng:\n• Nút mới (Trắng): 0/0 → 0/1\n• 9/14 (Đen): → 10/15\n• 12/25 (Trắng): → 12/26\n• 30/50 (Đen): → 31/51\n• Root 45/90 (Trắng): → 45/91\n\nKhi hết thời gian, MCTS chọn nước đi dẫn tới nút con có số lần mô phỏng nhiều nhất.'
      }
    },
    {
      id: 'che15',
      code: 'Đề chế 15 (Perceptron + Log Loss & Jaccard + Hồi quy bội)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'theory-exercise',
        prompt:
          'Huấn luyện Perceptron với hàm dự đoán ŷ = sign(w·x) (quy ước sign(0) = +1), khởi tạo w = (0, 0); nếu dự đoán sai thì cập nhật w ← w + y·x. Tập huấn luyện (theo thứ tự): x_1 = (2, 1), y = +1; x_2 = (1, 3), y = −1; x_3 = (−1, −2), y = −1. Thực hiện 1 epoch và cho biết mô hình đã hội tụ chưa.',
        answerKey:
          'Khởi tạo w = (0, 0).\n\n• x_1 = (2, 1), y = +1: w·x = 0 ⇒ ŷ = +1 = y ⇒ ĐÚNG, giữ nguyên w = (0, 0).\n• x_2 = (1, 3), y = −1: w·x = 0 ⇒ ŷ = +1 ≠ −1 ⇒ SAI ⇒ w = (0, 0) + (−1)·(1, 3) = (−1, −3).\n• x_3 = (−1, −2), y = −1: w·x = (−1)(−1) + (−3)(−2) = 7 ⇒ ŷ = +1 ≠ −1 ⇒ SAI ⇒ w = (−1, −3) + (−1)·(−1, −2) = (0, −1).\n\n⇒ Sau epoch 1: w = (0, −1).\n\nKiểm tra: với x_1 = (2, 1): w·x = −1 ⇒ ŷ = −1 ≠ +1 ⇒ vẫn còn mẫu phân lớp sai ⇒ CHƯA hội tụ, cần thực hiện thêm epoch.'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'a) Một mô hình phân lớp nhị phân dự đoán xác suất thuộc lớp 1 cho 4 mẫu là p = [0.9, 0.2, 0.6, 0.8], nhãn thực tế y = [1, 0, 1, 1]. Tính Log Loss.\nb) Với 8 mẫu có nhãn thực y = [1, 1, 0, 1, 0, 0, 1, 0] và nhãn dự đoán ŷ = [1, 0, 0, 1, 1, 0, 1, 0]. Tính Accuracy và chỉ số Jaccard.',
        answerKey:
          'a) Log Loss = −(1/n)·Σ [y·ln(p) + (1 − y)·ln(1 − p)]\n• Mẫu 1 (y=1, p=0.9): ln 0.9 = −0.1054\n• Mẫu 2 (y=0, p=0.2): ln 0.8 = −0.2231\n• Mẫu 3 (y=1, p=0.6): ln 0.6 = −0.5108\n• Mẫu 4 (y=1, p=0.8): ln 0.8 = −0.2231\n• Tổng = −1.0624 ⇒ Log Loss = 1.0624/4 ≈ 0.2656.\n\nb) So sánh từng vị trí: đúng ở mẫu 1, 3, 4, 6, 7, 8; sai ở mẫu 2, 5 ⇒ 6/8 dự đoán đúng.\n• Accuracy = 6/8 = 0.75.\n• Jaccard = |y ∩ ŷ| / (|y| + |ŷ| − |y ∩ ŷ|) = 6 / (8 + 8 − 6) = 6/10 = 0.6.'
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Reinforcement learning là gì? Nêu tên 2 thuật toán thuộc dạng Reinforcement learning.',
        answerKey:
          '• Reinforcement learning (Học tăng cường): tác tử tự học bằng cách tương tác với môi trường, thực hiện hành động và nhận phần thưởng/phạt, từ đó học chiến lược hành động tối đa hóa tổng phần thưởng (không cần dữ liệu gán nhãn sẵn). Ứng dụng: xe tự lái, robot, chơi game, giao dịch tự động.\n• 2 thuật toán: Q-Learning và SARSA (ngoài ra: DQN, A3C).'
      },
      q3b: {
        type: 'theory-exercise',
        prompt:
          'a) Cho mô hình hồi quy tuyến tính bội ŷ = 2 + 0.5·x₁ − 1.2·x₂ + 3·x₃. Dự đoán ŷ tại x = (4, 2, 1). Biết giá trị thực y = 5, tính sai số bình phương.\nb) Một nơ-ron dùng hàm kích hoạt sigmoid có tổng có trọng số đầu vào a = 0.5. Tính đầu ra của nơ-ron.',
        answerKey:
          'a) ŷ = 2 + 0.5×4 − 1.2×2 + 3×1 = 2 + 2 − 2.4 + 3 = 4.6.\n• Sai số bình phương: (y − ŷ)² = (5 − 4.6)² = 0.16.\n\nb) Sigmoid: f(a) = 1 / (1 + e^(−a)) = 1 / (1 + e^(−0.5)) = 1 / (1 + 0.6065) ≈ 0.6225.'
      }
    },
    {
      id: 'che16',
      code: 'Đề chế 16 (Môi trường tác tử + Hàm tác tử + Cây quyết định + Khoảng cách)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'theory-exercise',
        prompt:
          'Phân loại môi trường của các tác tử sau theo các tính chất: quan sát được (đầy đủ/một phần), số tác tử (đơn/đa), tất định/ngẫu nhiên, từng đoạn/tuần tự, tĩnh/động, rời rạc/liên tục:\n(1) Chương trình chơi cờ tướng với người;\n(2) Hệ thống phân loại ảnh X-quang (mỗi ảnh xử lý độc lập);\n(3) Chương trình chơi Poker trực tuyến;\n(4) Drone giao hàng tự động trong thành phố.',
        answerKey:
          '(1) Cờ tướng: Quan sát đầy đủ | Đa tác tử | Tất định | Tuần tự | Tĩnh | Rời rạc.\n(2) Phân loại ảnh X-quang: Quan sát đầy đủ | Đơn tác tử | Tất định | Từng đoạn (Episodic) | Tĩnh | Liên tục.\n(3) Poker trực tuyến: Quan sát một phần (không thấy bài đối thủ) | Đa tác tử | Ngẫu nhiên (chia bài) | Tuần tự | Tĩnh | Rời rạc.\n(4) Drone giao hàng: Quan sát một phần | Đa tác tử | Ngẫu nhiên | Tuần tự | Động | Liên tục.\n\n⇒ Drone giao hàng thuộc loại môi trường khó nhất (quan sát một phần, ngẫu nhiên, tuần tự, động, liên tục, đa tác tử).'
      },
      q2: {
        type: 'theory-exercise',
        prompt:
          'Robot tưới cây phục vụ 2 chậu cây P1 (bên trái) và P2 (bên phải). Robot cảm nhận [vị trí, tình trạng đất] với tình trạng là Khô hoặc Ẩm; các hành động: Tưới, Sang phải, Sang trái.\na) Lập bảng hàm tác tử và viết chương trình cho Simple Reflex Agent.\nb) Nêu nhược điểm của Simple Reflex Agent trong bài toán này và cách Model-based Reflex Agent khắc phục.',
        answerKey:
          'a) Bảng hàm tác tử (cảm nhận → hành động):\n• [P1, Ẩm] → Sang phải\n• [P1, Khô] → Tưới\n• [P2, Ẩm] → Sang trái\n• [P2, Khô] → Tưới\nChương trình Simple Reflex (hành động chỉ dựa trên cảm nhận hiện tại):\n  if tình trạng = Khô then return Tưới\n  else if vị trí = P1 then return Sang phải\n  else return Sang trái\n\nb) Nhược điểm: Simple Reflex không có bộ nhớ nên khi cả 2 chậu đã ẩm, robot vẫn di chuyển qua lại mãi, lãng phí năng lượng.\n• Model-based Reflex Agent lưu trạng thái nội tại (chậu nào đã được tưới) và cập nhật theo mô hình biến đổi của môi trường ⇒ khi biết cả P1, P2 đều ẩm thì dừng (không làm gì), chỉ quay lại khi đất có thể đã khô.\n• Chuỗi tương tác: Simple reflex: p_0, a_0, p_1, a_1, ...; Model-based: p_0, s_0, a_0, p_1, s_1, a_1, ...'
      },
      q3a: {
        type: 'theory-exercise',
        prompt: 'Nêu 2 ưu điểm và 2 nhược điểm của cây quyết định (Decision Tree).',
        answerKey:
          '• Ưu điểm: trực quan, dễ hiểu và dễ diễn giải; có thể chuyển thành tập luật if-then; xử lý tốt dữ liệu phân loại; xây dựng đơn giản.\n• Nhược điểm: không ổn định (thay đổi một mẫu có thể cho ra cây khác); mỗi lần chỉ tách theo một thuộc tính; lựa chọn ở nút sau phụ thuộc lựa chọn ở nút trước; cần dữ liệu cân bằng.'
      },
      q3b: {
        type: 'theory-exercise',
        prompt:
          'Cho 2 điểm dữ liệu A(1, 2, 3) và B(2, 4, 1). Tính khoảng cách Euclid và độ tương tự Cosine giữa A và B.',
        answerKey:
          '1. Khoảng cách Euclid:\n d(A, B) = √[(2−1)² + (4−2)² + (1−3)²] = √(1 + 4 + 4) = √9 = 3.\n\n2. Độ tương tự Cosine: cos(A, B) = (A·B) / (‖A‖·‖B‖)\n• A·B = 1×2 + 2×4 + 3×1 = 13\n• ‖A‖ = √(1 + 4 + 9) = √14 ≈ 3.742; ‖B‖ = √(4 + 16 + 1) = √21 ≈ 4.583\n• cos(A, B) = 13 / (3.742 × 4.583) ≈ 13 / 17.146 ≈ 0.758.'
      }
    }
  ];
}

export function generateRandomVKUExam() {
  const variant = Math.random() < 0.5 ? 'typeA' : 'typeB';
  const { rows, query } = generateRandomTennisDataset();
  const leaves = generateRandomGameLeaves();
  const graph = generateRandomAStarGraph();

  if (variant === 'typeA') {
    // Format giống Đề 1: Alpha-Beta + Minimax + Supervised + Decision Tree
    return {
      id: 'rand-' + Date.now(),
      code: 'Đề chế ngẫu nhiên (Format Đề 1)',
      isOriginal: false,
      tag: 'ĐỀ CHẾ',
      duration: '60 phút',
      q1: {
        type: 'alpha-beta',
        prompt:
          'Cho cây trò chơi đối kháng sau. Dựa vào thuật toán cắt tỉa Alpha – Beta, hãy xác định giá trị các nút và các nhánh có thể loại bỏ trên cây trò chơi này.',
        leaves
      },
      q2: {
        type: 'minimax',
        prompt:
          'Cho cây trò chơi đối kháng sau. Dựa vào thuật toán Minimax, điền giá trị các nút trạng thái trên cây trò chơi này và xác định dãy trạng thái để người chơi MAX thắng.',
        leaves: generateRandomGameLeaves()
      },
      q3a: {
        type: 'supervised',
        prompt: 'Supervised learning là gì? Nêu tên 2 bài toán thuộc dạng Supervised learning.',
        answerKey:
          'Supervised learning (Học có giám sát) là phương pháp huấn luyện mô hình với dữ liệu ĐÃ GÁN NHÃN. Hai bài toán: Regression (Hồi quy — dự đoán giá trị liên tục) và Classification (Phân loại — dự đoán nhãn rời rạc).'
      },
      q3b: {
        type: 'decision-tree',
        prompt:
          'Cho tập dữ liệu về tình trạng chơi tennis (13 ngày). Hãy xây dựng cây quyết định (ID3) và dự đoán vào ngày thứ 14 người này có chơi tennis hay không:',
        dataset: rows,
        query
      }
    };
  }

  // Format giống Đề 2/3: A* + Minimax + Unsupervised + Naive Bayes
  const nbQuery =
    Math.random() < 0.5
      ? { Outlook: query.Outlook, Temp: query.Temp, Wind: query.Wind }
      : query;

  return {
    id: 'rand-' + Date.now(),
    code: 'Đề chế ngẫu nhiên (Format Đề 2/3)',
    isOriginal: false,
    tag: 'ĐỀ CHẾ',
    duration: '60 phút',
    q1: {
      type: 'astar',
      prompt: `Cho đồ thị có trọng số biểu diễn không gian trạng thái (${graph.nodes
        .filter((n) => n.id !== 'D')
        .map((n) => `h(${n.id})=${n.h}`)
        .join(', ')}, h(D)=0). Hãy xác định đường đi từ A đến D bằng thuật toán A*.`,
      graph
    },
    q2: {
      type: 'minimax',
      prompt:
        'Cho cây trò chơi đối kháng sau. Dựa vào thuật toán Minimax, điền giá trị các nút trạng thái trên cây trò chơi này và xác định dãy trạng thái để người chơi MAX thắng.',
      leaves
    },
    q3a: {
      type: 'unsupervised',
      prompt: 'Unsupervised learning là gì? Nêu tên 2 bài toán thuộc dạng Unsupervised learning.',
      answerKey:
        'Unsupervised learning (Học không giám sát) là phương pháp học máy với dữ liệu CHƯA GÁN NHÃN để tìm cấu trúc ẩn. Hai bài toán: Clustering (Phân cụm, VD: k-Means) và Association / Dimensionality Reduction.'
    },
    q3b: {
      type: 'naive-bayes',
      prompt:
        'Cho tập dữ liệu về tình trạng chơi tennis (13 ngày). Sử dụng mô hình phân lớp Naïve Bayes để dự đoán vào ngày thứ 14 người này có chơi tennis hay không:',
      dataset: rows,
      query: nbQuery
    }
  };
}
