import React from 'react';

// ---------------- Bàn cờ nhỏ (n hậu) ----------------
export function MiniBoard({ n, cols, cell = 10, x = 0, y = 0, deadLast = false }) {
  const els = [];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      els.push(<rect key={`${r}-${c}`} x={x + c * cell} y={y + r * cell} width={cell} height={cell} fill={(r + c) % 2 ? '#cbd5e1' : '#f8fafc'} />);
  cols.forEach((c, r) => {
    const last = r === cols.length - 1;
    const cx = x + (c - 1) * cell + cell / 2;
    const cy = y + r * cell + cell / 2;
    if (deadLast && last)
      els.push(
        <g key={`q${r}`} stroke="#dc2626" strokeWidth={cell / 5}>
          <line x1={cx - cell / 3} y1={cy - cell / 3} x2={cx + cell / 3} y2={cy + cell / 3} />
          <line x1={cx + cell / 3} y1={cy - cell / 3} x2={cx - cell / 3} y2={cy + cell / 3} />
        </g>,
      );
    else els.push(<circle key={`q${r}`} cx={cx} cy={cy} r={cell * 0.36} fill="#1e293b" />);
  });
  els.push(<rect key="b" x={x} y={y} width={n * cell} height={n * cell} fill="none" stroke="#475569" strokeWidth="1" />);
  return <g>{els}</g>;
}

export function Board({ n, cols, title }) {
  const cell = 40;
  const pad = 22;
  const W = pad + n * cell + 6;
  const H = n * cell + pad + 20;
  return (
    <div className="viz-inline">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {Array.from({ length: n }).map((_, r) =>
          Array.from({ length: n }).map((__, c) => <rect key={`${r}${c}`} x={pad + c * cell} y={18 + r * cell} width={cell} height={cell} fill={(r + c) % 2 ? '#cbd5e1' : '#f8fafc'} />),
        )}
        <rect x={pad} y={18} width={n * cell} height={n * cell} fill="none" stroke="#475569" />
        {Array.from({ length: n }).map((_, k) => (
          <g key={k} fontSize="11" fill="#64748b" fontWeight="600">
            <text x={pad - 8} y={18 + k * cell + cell / 2 + 4} textAnchor="middle">{k + 1}</text>
            <text x={pad + k * cell + cell / 2} y={12} textAnchor="middle">{k + 1}</text>
          </g>
        ))}
        {cols.map((c, r) => (
          <text key={r} x={pad + (c - 1) * cell + cell / 2} y={18 + r * cell + cell / 2 + 10} textAnchor="middle" fontSize="28">♛</text>
        ))}
      </svg>
      {title && <div className="viz-cap">{title}</div>}
    </div>
  );
}

// ---------------- Cây (cây trạng thái, cây đệ quy, cây Huffman) ----------------
const STATUS = {
  ok: { fill: '#ffffff', stroke: '#6366f1' },
  sol: { fill: '#dcfce7', stroke: '#16a34a' },
  dead: { fill: '#fef2f2', stroke: '#dc2626' },
  leaf: { fill: '#f1f5f9', stroke: '#94a3b8' },
  deadEnd: { fill: '#fff7ed', stroke: '#ea580c' },
};

export function TreeSVG({ root, kind, n, caption, edgeFromLabel }) {
  const isQ = kind === 'queens';
  const cell = isQ ? (n <= 4 ? 13 : 10) : 0;
  const size = (node) => {
    if (isQ) return { w: n * cell + 8, h: n * cell + 8 };
    const len = Math.max(String(node.label).length, node.sub ? String(node.sub).length : 0);
    return { w: Math.max(30, len * 7.4 + 16), h: node.sub ? 38 : 26 };
  };
  const gapX = isQ ? 8 : 10;
  const gapY = isQ ? 26 : 30;
  // độ cao mỗi tầng
  const levelH = [];
  (function lv(nd, d) {
    const s = size(nd);
    levelH[d] = Math.max(levelH[d] || 0, s.h);
    (nd.children || []).forEach((c) => lv(c, d + 1));
  })(root, 0);
  const levelY = [];
  let acc = 8;
  levelH.forEach((h, d) => {
    levelY[d] = acc;
    acc += h + gapY;
  });
  const totalH = acc - gapY + 8;
  let cursor = 8;
  const placed = [];
  function layout(nd, d) {
    const s = size(nd);
    const kids = nd.children || [];
    let x;
    if (!kids.length) {
      x = cursor + s.w / 2;
      cursor += s.w + gapX;
    } else {
      const xs = kids.map((c) => layout(c, d + 1));
      x = (xs[0].x + xs[xs.length - 1].x) / 2;
      // tránh chồng khi nút cha rộng hơn
      if (x - s.w / 2 < 8) x = 8 + s.w / 2;
    }
    const me = { nd, x, y: levelY[d], w: s.w, h: s.h, d, kids: [] };
    me.kids = kids.map((c) => placed.find((p) => p.nd === c));
    placed.push(me);
    return me;
  }
  layout(root, 0);
  const totalW = Math.max(cursor, ...placed.map((p) => p.x + p.w / 2 + 8));
  const edges = [];
  placed.forEach((p) =>
    p.kids.forEach((k) => {
      const x1 = p.x;
      const y1 = p.y + p.h;
      const x2 = k.x;
      const y2 = k.y;
      edges.push(
        <g key={`${p.x}-${k.x}-${k.y}`}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={k.nd.status === 'dead' ? '#fca5a5' : '#94a3b8'} strokeWidth="1.3" strokeDasharray={k.nd.status === 'dead' ? '3 3' : undefined} />
          {(k.nd.edge || (edgeFromLabel && k.nd.label !== 'Gốc')) && (
            <text x={(x1 + x2) / 2 + (x2 < x1 ? -6 : 6)} y={(y1 + y2) / 2 + 4} fontSize="11" fill="#b45309" fontWeight="700" textAnchor="middle">
              {k.nd.edge || String(k.nd.label).slice(-1)}
            </text>
          )}
        </g>,
      );
    }),
  );
  const nodes = placed.map((p, i) => {
    const st = STATUS[p.nd.deadEnd && p.nd.status === 'ok' ? 'deadEnd' : p.nd.status || 'ok'];
    if (isQ) {
      const bx = p.x - (n * cell) / 2;
      const by = p.y + 4;
      return (
        <g key={i}>
          <rect x={p.x - p.w / 2} y={p.y} width={p.w} height={p.h} rx="4" fill={st.fill} stroke={st.stroke} strokeWidth={p.nd.status === 'ok' && !p.nd.deadEnd ? 1.2 : 2.2} />
          <MiniBoard n={n} cols={p.nd.cols} cell={cell} x={bx} y={by} deadLast={p.nd.status === 'dead'} />
        </g>
      );
    }
    return (
      <g key={i}>
        <rect x={p.x - p.w / 2} y={p.y} width={p.w} height={p.h} rx="7" fill={st.fill} stroke={st.stroke} strokeWidth="1.6" />
        <text x={p.x} y={p.y + (p.nd.sub ? 16 : 17)} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1e293b" fontFamily="JetBrains Mono, monospace">
          {p.nd.label}
        </text>
        {p.nd.sub && (
          <text x={p.x} y={p.y + 31} textAnchor="middle" fontSize="11" fill="#64748b" fontFamily="JetBrains Mono, monospace">
            {p.nd.sub}
          </text>
        )}
      </g>
    );
  });
  return (
    <div className="viz">
      <div className="viz-scroll">
        <svg width={totalW} height={totalH} viewBox={`0 0 ${totalW} ${totalH}`}>
          {edges}
          {nodes}
        </svg>
      </div>
      {caption && <div className="viz-cap">{caption}</div>}
    </div>
  );
}

// ---------------- Đồ thị có trọng số ----------------
export function GraphSVG({ g, hl = [], caption }) {
  const xs = g.nodes.map((n) => n.x);
  const ys = g.nodes.map((n) => n.y);
  const W = Math.max(...xs) + 40;
  const H = Math.max(...ys) + 40;
  const pos = Object.fromEntries(g.nodes.map((n) => [n.id, n]));
  const hs = new Set(hl);
  const R = 17;
  return (
    <div className="viz viz-inline">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#64748b" />
          </marker>
          <marker id="arrh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#ea580c" />
          </marker>
        </defs>
        {g.edges.map((e, i) => {
          const a = pos[e.u];
          const b = pos[e.v];
          const on = hs.has(`${e.u}-${e.v}`) || hs.has(`${e.v}-${e.u}`);
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const L = Math.hypot(dx, dy);
          const x1 = a.x + (dx / L) * R;
          const y1 = a.y + (dy / L) * R;
          const x2 = b.x - (dx / L) * (R + (g.directed ? 2 : 0));
          const y2 = b.y - (dy / L) * (R + (g.directed ? 2 : 0));
          const t = e.t ?? 0.5;
          const mx = a.x + dx * t;
          const my = a.y + dy * t;
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? '#ea580c' : '#94a3b8'} strokeWidth={on ? 4 : 1.8} markerEnd={g.directed ? `url(#${on ? 'arrh' : 'arr'})` : undefined} />
              {e.w !== undefined && (
                <>
                  <rect x={mx - 11} y={my - 9} width="22" height="18" rx="4" fill="#fff" stroke={on ? '#ea580c' : '#cbd5e1'} />
                  <text x={mx} y={my + 4.5} textAnchor="middle" fontSize="12" fontWeight="700" fill={on ? '#c2410c' : '#334155'}>
                    {e.w}
                  </text>
                </>
              )}
            </g>
          );
        })}
        {g.nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={R} fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
            <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="#312e81">
              {n.id}
            </text>
          </g>
        ))}
      </svg>
      {caption && <div className="viz-cap">{caption}</div>}
    </div>
  );
}

// ---------------- Mê cung ----------------
export function Maze({ grid, start, end, visit, path, dead = [], caption }) {
  const onPath = new Set((path || []).map(([r, c]) => `${r},${c}`));
  const deadS = new Set(dead);
  return (
    <div className="viz viz-inline">
      <table className="maze">
        <tbody>
          <tr>
            <td className="maze-h" />
            {grid[0].map((_, c) => (
              <td key={c} className="maze-h">{c + 1}</td>
            ))}
          </tr>
          {grid.map((row, r) => (
            <tr key={r}>
              <td className="maze-h">{r + 1}</td>
              {row.map((v, c) => {
                const k = `${r},${c}`;
                const isS = r === start[0] && c === start[1];
                const isE = r === end[0] && c === end[1];
                const cls = v === 1 ? 'wall' : onPath.has(k) ? 'path' : deadS.has(k) ? 'dead' : '';
                return (
                  <td key={c} className={`maze-c ${cls}`}>
                    {isS ? 'S' : isE ? 'E' : ''}
                    {visit && visit[r][c] && <span className="maze-n">{visit[r][c]}</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <div className="viz-cap">{caption}</div>}
    </div>
  );
}

// ---------------- Ma trận ----------------
export function Mats({ items }) {
  return (
    <div className="mats">
      {items.map((it, i) => (
        <div key={i} className="mat-wrap">
          <span className="mat-label">{it.label} =</span>
          <table className={`mat ${it.hl ? 'mat-hl' : ''}`}>
            <tbody>
              {it.m.map((row, r) => (
                <tr key={r}>
                  {row.map((v, c) => (
                    <td key={c}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
