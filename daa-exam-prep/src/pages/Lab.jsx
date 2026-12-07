import React, { useMemo, useState } from 'react';
import { FlaskConical, Play } from 'lucide-react';
import { Blocks } from '../components/Blocks';
import * as B from '../lib/build';

const nums = (s) =>
  s
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map((x) => {
      const v = Number(x);
      if (!Number.isFinite(v)) throw new Error(`"${x}" không phải số`);
      return v;
    });
const int = (s, lo, hi, name) => {
  const v = Number(s);
  if (!Number.isInteger(v) || v < lo || v > hi) throw new Error(`${name} phải là số nguyên từ ${lo} đến ${hi}`);
  return v;
};
const pairs = (s) =>
  s
    .split(/[,;]+/)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => {
      const m = x.match(/^(\S+)\s*[:=]\s*(-?\d+(?:\.\d+)?)$/);
      if (!m) throw new Error(`Sai định dạng "${x}" (cần dạng tên:số)`);
      return [m[1], Number(m[2])];
    });
const parseGraph = (s, directed) => {
  const edges = s
    .split(/[,;\n]+/)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => {
      const m = x.match(/^(\w+)\s*-+>?\s*(\w+)\s+(\d+)$/);
      if (!m) throw new Error(`Sai định dạng cạnh "${x}" (cần dạng A-B 4)`);
      return { u: m[1], v: m[2], w: Number(m[3]) };
    });
  const ids = [...new Set(edges.flatMap((e) => [e.u, e.v]))].sort();
  if (ids.length > 10) throw new Error('Tối đa 10 đỉnh');
  const R = 120 + ids.length * 8;
  const nodes = ids.map((id, i) => ({ id, x: Math.round(R + 30 + R * Math.cos((2 * Math.PI * i) / ids.length - Math.PI / 2)), y: Math.round(R + 30 + R * Math.sin((2 * Math.PI * i) / ids.length - Math.PI / 2)) }));
  return { nodes, edges, directed };
};
const matrix2 = (s) => {
  const v = nums(s);
  if (v.length !== 4) throw new Error('Cần đúng 4 số cho ma trận 2×2');
  return [
    [v[0], v[1]],
    [v[2], v[3]],
  ];
};

const TOOLS = [
  {
    id: 'qs',
    group: 'Chia để trị',
    name: 'QuickSort',
    fields: [{ k: 'a', label: 'Mảng (cách nhau bởi dấu phẩy)', def: '6, 3, 9, 1, 7, 2, 8, 5' }],
    run: (f) => {
      const a = nums(f.a);
      if (a.length < 2 || a.length > 14) throw new Error('Mảng cần 2–14 phần tử');
      return B.bQuickSort(a, { showCode: false });
    },
  },
  {
    id: 'strassen',
    group: 'Chia để trị',
    name: 'Strassen 2×2',
    fields: [
      { k: 'A', label: 'A (a11, a12, a21, a22)', def: '1, 3, 7, 5' },
      { k: 'B', label: 'B (b11, b12, b21, b22)', def: '6, 8, 4, 2' },
    ],
    run: (f) => B.bStrassen(matrix2(f.A), matrix2(f.B)),
  },
  {
    id: 'mc',
    group: 'Quy hoạch động',
    name: 'Nhân dãy ma trận',
    fields: [{ k: 'p', label: 'Vector kích thước p0, p1, …, pn', def: '10, 20, 5, 15, 30' }],
    run: (f) => {
      const p = nums(f.p);
      if (p.length < 3 || p.length > 9) throw new Error('Cần 3–9 số (2–8 ma trận)');
      return B.bMatrixChain(p, { showCode: false });
    },
  },
  {
    id: 'lcs',
    group: 'Quy hoạch động',
    name: 'Dãy con chung dài nhất',
    fields: [
      { k: 'x', label: 'Chuỗi X', def: 'ABCBDAB' },
      { k: 'y', label: 'Chuỗi Y', def: 'BDCABA' },
    ],
    run: (f) => {
      if (!f.x || !f.y || f.x.length > 14 || f.y.length > 14) throw new Error('Mỗi chuỗi 1–14 ký tự');
      return B.bLCS(f.x, f.y, { showCode: false });
    },
  },
  {
    id: 'binom',
    group: 'Quy hoạch động',
    name: 'Hệ số nhị thức',
    fields: [
      { k: 'n', label: 'n', def: '6' },
      { k: 'k', label: 'k', def: '3' },
    ],
    run: (f) => {
      const n = int(f.n, 1, 14, 'n');
      const k = int(f.k, 0, n, 'k');
      return B.bBinom(n, k, { showCode: false });
    },
  },
  {
    id: 'knap',
    group: 'Quy hoạch động',
    name: 'Ba lô 0/1',
    fields: [
      { k: 'w', label: 'Trọng lượng', def: '2, 3, 4, 5' },
      { k: 'v', label: 'Giá trị', def: '3, 4, 5, 6' },
      { k: 'W', label: 'Sức chứa W', def: '5' },
    ],
    run: (f) => {
      const w = nums(f.w);
      const v = nums(f.v);
      if (w.length !== v.length) throw new Error('Số trọng lượng phải bằng số giá trị');
      const W = int(f.W, 1, 20, 'W');
      return B.bKnap01(w.map((x, i) => ({ w: x, v: v[i] })), W, { showCode: false });
    },
  },
  {
    id: 'kruskal',
    group: 'Tham lam',
    name: 'Kruskal',
    fields: [{ k: 'g', label: 'Các cạnh (dạng A-B 4, cách nhau dấu phẩy)', def: 'A-B 4, A-D 3, B-D 5, B-E 2, B-C 6, C-E 7, C-F 3, D-E 6, E-F 5', wide: true }],
    run: (f) => B.bKruskal(parseGraph(f.g, false), { showCode: false }),
  },
  {
    id: 'dijkstra',
    group: 'Tham lam',
    name: 'Dijkstra',
    fields: [
      { k: 'g', label: 'Các cạnh (A-B 4 vô hướng; A->B 4 có hướng)', def: 'A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 2', wide: true },
      { k: 's', label: 'Đỉnh nguồn', def: 'A' },
    ],
    run: (f) => {
      const g = parseGraph(f.g, /->/.test(f.g));
      if (!g.nodes.some((n) => n.id === f.s)) throw new Error('Đỉnh nguồn không có trong đồ thị');
      return B.bDijkstra(g, f.s, { showCode: false });
    },
  },
  {
    id: 'huffman',
    group: 'Tham lam',
    name: 'Mã Huffman',
    fields: [{ k: 'f', label: 'Ký tự:tần suất', def: 'a:45, b:13, c:12, d:16, e:9, f:5', wide: true }],
    run: (f) => {
      const p = pairs(f.f);
      if (p.length < 2 || p.length > 12) throw new Error('Cần 2–12 ký tự');
      return B.bHuffman(p, { showCode: false });
    },
  },
  {
    id: 'coin',
    group: 'Tham lam',
    name: 'Đổi tiền',
    fields: [
      { k: 'c', label: 'Mệnh giá', def: '1, 2, 5, 10, 20, 50' },
      { k: 's', label: 'Số tiền S', def: '93' },
    ],
    run: (f) => B.bCoin(nums(f.c), int(f.s, 1, 5000, 'S')),
  },
  {
    id: 'frac',
    group: 'Tham lam',
    name: 'Ba lô / thuê xe (chia được)',
    fields: [
      { k: 'w', label: 'Trọng lượng', def: '10, 20, 30' },
      { k: 'v', label: 'Giá trị', def: '60, 100, 120' },
      { k: 'W', label: 'Tải trọng W', def: '50' },
    ],
    run: (f) => {
      const w = nums(f.w);
      const v = nums(f.v);
      if (w.length !== v.length) throw new Error('Số trọng lượng phải bằng số giá trị');
      return B.bGreedyKnap(w.map((x, i) => ({ name: `#${i + 1}`, w: x, v: v[i] })), Number(f.W), { fractional: true }).blocks;
    },
  },
  {
    id: 'queens',
    group: 'Quay lui',
    name: 'n quân hậu',
    fields: [
      { k: 'n', label: 'n (4–6)', def: '4' },
      { k: 'mode', label: 'Chế độ', def: 'all', options: [['all', 'Mọi nghiệm (chỉ nút hợp lệ)'], ['first', 'Đến nghiệm đầu (có nút bị cắt)']] },
    ],
    run: (f) => {
      const n = int(f.n, 4, 6, 'n');
      return B.bQueens(n, f.mode === 'first' ? { withDead: true, firstOnly: true, showCode: false } : { showCode: false }).blocks;
    },
  },
  {
    id: 'bin',
    group: 'Quay lui',
    name: 'Dãy nhị phân',
    fields: [{ k: 'n', label: 'n (1–4)', def: '3' }],
    run: (f) => B.bBinaryStrings(int(f.n, 1, 4, 'n'), { showCode: false }),
  },
  {
    id: 'ksub',
    group: 'Quay lui',
    name: 'Tập con k phần tử',
    fields: [
      { k: 'n', label: 'n (1–6)', def: '5' },
      { k: 'k', label: 'k', def: '3' },
    ],
    run: (f) => {
      const n = int(f.n, 1, 6, 'n');
      return B.bKSubsets(n, int(f.k, 1, n, 'k'), { showCode: false });
    },
  },
  {
    id: 'perm',
    group: 'Quay lui',
    name: 'Hoán vị',
    fields: [{ k: 'n', label: 'n (1–4)', def: '3' }],
    run: (f) => B.bPerm(int(f.n, 1, 4, 'n'), { showCode: false }),
  },
  {
    id: 'maze',
    group: 'Quay lui',
    name: 'Mê cung',
    fields: [{ k: 'g', label: 'Lưới (mỗi dòng một hàng; 0 = đường, 1 = tường). S ở góc trên trái, E ở góc dưới phải', def: '01000\n01010\n00010\n11010\n00010', area: true }],
    run: (f) => {
      const grid = f.g
        .trim()
        .split(/\n+/)
        .map((r) => r.replace(/[^01]/g, '').split('').map(Number));
      if (grid.length < 2 || grid.some((r) => r.length !== grid[0].length)) throw new Error('Các hàng phải cùng độ dài');
      if (grid.length > 10 || grid[0].length > 10) throw new Error('Tối đa 10×10');
      const end = [grid.length - 1, grid[0].length - 1];
      if (grid[0][0] || grid[end[0]][end[1]]) throw new Error('Ô S và E phải là 0');
      return B.bMaze(grid, [0, 0], end).slice(1);
    },
  },
];

function Tool({ tool }) {
  const [vals, setVals] = useState(() => Object.fromEntries(tool.fields.map((f) => [f.k, f.def])));
  const [ran, setRan] = useState(vals);
  const result = useMemo(() => {
    try {
      return { blocks: tool.run(ran) };
    } catch (e) {
      return { err: e.message };
    }
  }, [ran, tool]);
  return (
    <div>
      <div className="lab-form">
        {tool.fields.map((f) => (
          <label key={f.k} className={f.wide || f.area ? 'wide' : ''}>
            <span>{f.label}</span>
            {f.options ? (
              <select value={vals[f.k]} onChange={(e) => setVals({ ...vals, [f.k]: e.target.value })}>
                {f.options.map(([v, t]) => (
                  <option key={v} value={v}>
                    {t}
                  </option>
                ))}
              </select>
            ) : f.area ? (
              <textarea rows={6} value={vals[f.k]} onChange={(e) => setVals({ ...vals, [f.k]: e.target.value })} />
            ) : (
              <input value={vals[f.k]} onChange={(e) => setVals({ ...vals, [f.k]: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && setRan(vals)} />
            )}
          </label>
        ))}
        <button type="button" className="btn btn-primary" onClick={() => setRan(vals)}>
          <Play size={15} /> Chạy
        </button>
      </div>
      <div className="lab-out">{result.err ? <div className="warn">{result.err}</div> : <Blocks blocks={result.blocks} />}</div>
    </div>
  );
}

export default function Lab() {
  const [id, setId] = useState('qs');
  const tool = TOOLS.find((t) => t.id === id);
  const groups = [...new Set(TOOLS.map((t) => t.group))];
  return (
    <div>
      <h1 className="page-title">Phòng Lab thuật toán</h1>
      <p className="page-sub">Nhập dữ liệu của riêng bạn, bấm "Chạy" để xem lời giải từng bước — dùng để tự ra đề và kiểm tra bài làm.</p>
      <div className="lab-groups">
        {groups.map((g) => (
          <div key={g} className="lab-group">
            <div className="lab-gname">{g}</div>
            {TOOLS.filter((t) => t.group === g).map((t) => (
              <button key={t.id} type="button" className={`pill ${t.id === id ? 'pill-on' : ''}`} onClick={() => setId(t.id)}>
                {t.name}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-title">
          <FlaskConical size={19} /> {tool.group} — {tool.name}
        </div>
        <Tool key={tool.id} tool={tool} />
      </div>
    </div>
  );
}
