import React from 'react';

// Vẽ cây trò chơi và TỰ TÍNH Alpha-Beta (duyệt trái → phải) để hình luôn khớp thuật toán.
// tree: { id, children: [...] } — lá là số (giá trị utility). Gốc là MAX, các tầng xen kẽ MIN/MAX.

const INF = Infinity;
const fmt = (x) => (x === INF ? '+∞' : x === -INF ? '−∞' : String(x).replace('-', '−'));

function runAlphaBeta(root, minimaxOnly = false) {
  const info = new Map(); // node -> { value, alpha, beta, cut, bound }
  const pruned = new Set(); // node (object hoặc leaf wrapper) bị cắt

  function markPruned(n) {
    pruned.add(n);
    if (n.children) n.children.forEach(markPruned);
  }

  function ab(n, alpha, beta, isMax) {
    if (!n.children) return n.v;
    let v = isMax ? -INF : INF;
    let cut = false;
    for (let i = 0; i < n.children.length; i++) {
      const cv = ab(n.children[i], alpha, beta, !isMax);
      if (isMax) {
        v = Math.max(v, cv);
        alpha = Math.max(alpha, v);
      } else {
        v = Math.min(v, cv);
        beta = Math.min(beta, v);
      }
      if (!minimaxOnly && alpha >= beta) {
        cut = i < n.children.length - 1;
        n.children.slice(i + 1).forEach(markPruned);
        break;
      }
    }
    info.set(n, { value: v, alpha, beta, cut, isMax });
    return v;
  }

  const value = ab(root, -INF, INF, true);
  return { value, info, pruned };
}

// Chuẩn hóa: lá dạng số → { v }
function normalize(node) {
  if (typeof node === 'number') return { v: node };
  if (!node.children) return node; // lá dạng { id, v }
  return { ...node, children: node.children.map(normalize) };
}

function layout(root) {
  const nodes = [];
  const edges = [];
  let leafX = 0;
  let maxDepth = 0;
  function walk(n, depth, parent) {
    maxDepth = Math.max(maxDepth, depth);
    const item = { n, depth };
    if (!n.children) {
      item.x = leafX++;
    } else {
      const xs = n.children.map((c) => walk(c, depth + 1, item).x);
      item.x = (xs[0] + xs[xs.length - 1]) / 2;
    }
    nodes.push(item);
    if (parent) edges.push([parent, item]);
    return item;
  }
  const rootItem = walk(root, 0, null);
  return { nodes, edges, leafCount: leafX, maxDepth, rootItem };
}

export default function AlphaBetaTree({ tree }) {
  const root = normalize(tree.root);
  const mm = !!tree.minimax;
  const blank = !!tree.blank; // chỉ vẽ cây đề bài, chưa giải
  const res = runAlphaBeta(root, mm);
  const value = res.value;
  const info = blank ? new Map() : res.info;
  const pruned = blank ? new Set() : res.pruned;
  const { nodes, edges, leafCount, maxDepth } = layout(root);

  // Đường đi tốt nhất: từ gốc chọn con (không bị cắt) có giá trị bằng giá trị nút
  const best = new Set(blank ? [] : [root]);
  let cur = root;
  while (!blank && cur.children) {
    const want = info.get(cur).value;
    const next = cur.children.find((c) => !pruned.has(c) && (c.children ? info.get(c)?.value : c.v) === want);
    if (!next) break;
    best.add(next);
    cur = next;
  }

  const GAP = tree.gap || 64;
  const LEVEL = 92;
  const PADX = 96;
  const width = PADX * 2 + (leafCount - 1) * GAP;
  const height = 50 + maxDepth * LEVEL + 40;
  const px = (it) => PADX + it.x * GAP;
  const py = (it) => 36 + it.depth * LEVEL;

  return (
    <div className="abt">
      {tree.caption && <div className="abt-caption">{tree.caption}</div>}
      <div className="abt-scroll">
        <svg viewBox={`0 0 ${width} ${height}`} className="abt-svg" style={{ minWidth: Math.min(width, 520) }}>
          {/* Nhãn tầng */}
          {Array.from({ length: maxDepth }, (_, d) => (
            <text key={d} x={8} y={36 + d * LEVEL + 4} className={d % 2 === 0 ? 'abt-lv abt-lv-max' : 'abt-lv abt-lv-min'}>
              {d % 2 === 0 ? 'MAX' : 'MIN'}
            </text>
          ))}

          {edges.map(([a, b], i) => {
            const isPruned = pruned.has(b.n);
            const isBest = best.has(a.n) && best.has(b.n);
            return (
              <g key={i}>
                <line
                  x1={px(a)}
                  y1={py(a) + 17}
                  x2={px(b)}
                  y2={py(b) - (b.n.children ? 17 : 14)}
                  className={isPruned ? 'abt-edge abt-edge-cut' : isBest ? 'abt-edge abt-edge-best' : 'abt-edge'}
                />
                {isPruned && !pruned.has(a.n) && (
                  <text x={(px(a) + px(b)) / 2 + 6} y={(py(a) + py(b)) / 2 + 4} className="abt-scissor">
                    ✂
                  </text>
                )}
              </g>
            );
          })}

          {nodes.map((it, i) => {
            const x = px(it);
            const y = py(it);
            const isPruned = pruned.has(it.n);
            const isBest = best.has(it.n);
            if (!it.n.children) {
              return (
                <g key={i} className={isPruned ? 'abt-leaf abt-leaf-cut' : isBest ? 'abt-leaf abt-leaf-best' : 'abt-leaf'}>
                  <rect x={x - 17} y={y - 14} width={34} height={28} rx={6} />
                  <text x={x} y={y + 5} textAnchor="middle">
                    {fmt(it.n.v)}
                  </text>
                  {it.n.id && (
                    <text x={x} y={y + 30} textAnchor="middle" className="abt-leaf-id">
                      {it.n.id}
                    </text>
                  )}
                </g>
              );
            }
            const inf = info.get(it.n);
            const isMax = it.depth % 2 === 0;
            const shown = inf ? (inf.cut ? `${isMax ? '≥' : '≤'}${fmt(inf.value)}` : fmt(inf.value)) : '';
            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={y}
                  r={17}
                  className={`abt-node ${isMax ? 'abt-node-max' : 'abt-node-min'} ${isPruned ? 'abt-node-cut' : ''} ${isBest ? 'abt-node-best' : ''}`}
                />
                <text x={x} y={y + 5} textAnchor="middle" className="abt-id">
                  {it.n.id}
                </text>
                {inf && !isPruned && mm && (
                  <>
                    <rect x={x + 20} y={y - 25} width={shown.length * 8 + 12} height={20} rx={5} className="abt-val-bg" />
                    <text x={x + 26} y={y - 11} className="abt-val">
                      {shown}
                    </text>
                  </>
                )}
                {inf && !isPruned && !mm && (
                  <>
                    <rect x={x + 20} y={y - 25} width={shown.length * 8 + 12} height={20} rx={5} className="abt-val-bg" />
                    <text x={x + 26} y={y - 11} className="abt-val">
                      {shown}
                    </text>
                    <text x={x - 22} y={y - 3} textAnchor="end" className={inf.alpha >= inf.beta ? 'abt-ab abt-ab-cut' : 'abt-ab'}>
                      α={fmt(inf.alpha)}
                    </text>
                    <text x={x - 22} y={y + 12} textAnchor="end" className={inf.alpha >= inf.beta ? 'abt-ab abt-ab-cut' : 'abt-ab'}>
                      β={fmt(inf.beta)}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="abt-legend">
        <span><i className="abt-lg abt-lg-max" /> Nút MAX</span>
        <span><i className="abt-lg abt-lg-min" /> Nút MIN</span>
        {!blank && <span><i className="abt-lg abt-lg-best" /> Nước đi tốt nhất (giá trị gốc = {fmt(value)})</span>}
        {!mm && !blank && <span><i className="abt-lg abt-lg-cut" /> ✂ Nhánh bị cắt tỉa</span>}
        {!mm && !blank && <span><b className="abt-ab-cut">α ≥ β</b> tại nút ⇒ cắt các con còn lại</span>}
      </div>
    </div>
  );
}
