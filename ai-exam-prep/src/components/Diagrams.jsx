import React from 'react';

export function AStarGraphSVG({ graph, highlightPath = [] }) {
  const nodeMap = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));
  const pathEdges = new Set();
  for (let i = 0; i < highlightPath.length - 1; i++) {
    pathEdges.add(`${highlightPath[i]}->${highlightPath[i + 1]}`);
  }

  return (
    <svg viewBox="0 0 530 245" className="svg-canvas" style={{ maxHeight: 270 }}>
      <defs>
        <marker
          id="arrow-default"
          markerWidth="8"
          markerHeight="8"
          refX="22"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
        </marker>
        <marker
          id="arrow-active"
          markerWidth="8"
          markerHeight="8"
          refX="22"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 Z" fill="#059669" />
        </marker>
      </defs>

      {graph.edges.map((e, idx) => {
        const u = nodeMap[e.from];
        const v = nodeMap[e.to];
        if (!u || !v) return null;
        const isPath = pathEdges.has(`${e.from}->${e.to}`) || (graph.undirected && pathEdges.has(`${e.to}->${e.from}`));
        const t = e.t ?? 0.5; // vị trí nhãn trọng số dọc theo cung
        const mx = u.x + (v.x - u.x) * t;
        const my = u.y + (v.y - u.y) * t;
        const dx = v.x - u.x;
        const dy = v.y - u.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = (-dy / len) * 12;
        const ny = (dx / len) * 12;

        return (
          <g key={idx}>
            <line
              x1={u.x}
              y1={u.y}
              x2={v.x}
              y2={v.y}
              stroke={isPath ? '#059669' : '#94a3b8'}
              strokeWidth={isPath ? 3 : 1.8}
              markerEnd={graph.undirected ? undefined : isPath ? 'url(#arrow-active)' : 'url(#arrow-default)'}
            />
            {e.w !== undefined && (<>
            <rect
              x={mx + nx - 11}
              y={my + ny - 10}
              width="22"
              height="18"
              rx="4"
              fill="white"
              stroke={isPath ? '#059669' : '#e2e8f0'}
            />
            <text
              x={mx + nx}
              y={my + ny + 3}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill={isPath ? '#059669' : '#334155'}
            >
              {e.w}
            </text>
            </>)}
          </g>
        );
      })}

      {graph.nodes.map((n) => {
        const inPath = highlightPath.includes(n.id);
        return (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r="20"
              fill={inPath ? '#ecfdf5' : '#ffffff'}
              stroke={inPath ? '#059669' : '#334155'}
              strokeWidth={inPath ? 2.8 : 2}
            />
            <text
              x={n.x}
              y={n.y + 5}
              textAnchor="middle"
              fontSize="14"
              fontWeight="800"
              fill="#0f172a"
            >
              {n.id}
            </text>
            {n.id === graph.goal && (
              <circle cx={n.x} cy={n.y} r="16" fill="none" stroke={inPath ? '#059669' : '#334155'} strokeWidth="1.2" />
            )}
            {n.h !== undefined && n.h !== null && (
              <text
                x={n.x}
                y={n.y + 34}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="600"
                fill="#4f46e5"
                stroke="#ffffff"
                strokeWidth="4"
                paintOrder="stroke"
              >
                {graph.hName || 'h'}={n.h}
              </text>
            )}
            {(n.id === graph.start || n.id === graph.goal) && (
              <text
                x={n.x}
                y={n.y - 26}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                stroke="#ffffff"
                strokeWidth="4"
                paintOrder="stroke"
                fill={n.id === graph.start ? '#4f46e5' : '#dc2626'}
              >
                {n.id === graph.start ? 'Bắt đầu' : 'Đích'}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function GameTreeSVG({
  leafValues,
  nodeValues = null,
  prunedNodes = [],
  winningPath = [],
  showSolution = false
}) {
  const leafNames = ['H', 'I', 'J', 'K', 'L', 'M', 'N', 'O'];
  const coords = {
    A: { x: 310, y: 38, role: 'MAX' },
    B: { x: 165, y: 108, role: 'MIN' },
    C: { x: 455, y: 108, role: 'MIN' },
    D: { x: 92, y: 182, role: 'MAX' },
    E: { x: 238, y: 182, role: 'MAX' },
    F: { x: 382, y: 182, role: 'MAX' },
    G: { x: 528, y: 182, role: 'MAX' },
    H: { x: 55, y: 256 },
    I: { x: 129, y: 256 },
    J: { x: 201, y: 256 },
    K: { x: 275, y: 256 },
    L: { x: 345, y: 256 },
    M: { x: 419, y: 256 },
    N: { x: 491, y: 256 },
    O: { x: 565, y: 256 }
  };

  const edges = [
    ['A', 'B'],
    ['A', 'C'],
    ['B', 'D'],
    ['B', 'E'],
    ['C', 'F'],
    ['C', 'G'],
    ['D', 'H'],
    ['D', 'I'],
    ['E', 'J'],
    ['E', 'K'],
    ['F', 'L'],
    ['F', 'M'],
    ['G', 'N'],
    ['G', 'O']
  ];

  const prunedSet = new Set(showSolution ? prunedNodes : []);
  const winEdges = new Set();
  if (showSolution && winningPath.length > 1) {
    for (let i = 0; i < winningPath.length - 1; i++) {
      winEdges.add(`${winningPath[i]}->${winningPath[i + 1]}`);
    }
  }

  return (
    <svg viewBox="0 0 620 305" className="svg-canvas" style={{ maxHeight: 320 }}>
      {/* Role labels */}
      <text x="16" y="42" fontSize="12" fontWeight="700" fill="#4f46e5">MAX</text>
      <text x="16" y="112" fontSize="12" fontWeight="700" fill="#d97706">MIN</text>
      <text x="16" y="186" fontSize="12" fontWeight="700" fill="#4f46e5">MAX</text>

      {edges.map(([u, v]) => {
        const isPruned = prunedSet.has(v) || prunedSet.has(u);
        const isWin = winEdges.has(`${u}->${v}`);
        return (
          <g key={`${u}-${v}`}>
            <line
              x1={coords[u].x}
              y1={coords[u].y}
              x2={coords[v].x}
              y2={coords[v].y}
              stroke={isPruned ? '#dc2626' : isWin ? '#059669' : '#94a3b8'}
              strokeWidth={isWin ? 3 : 1.8}
              strokeDasharray={isPruned ? '5,4' : undefined}
            />
            {isPruned && (
              <text
                x={(coords[u].x + coords[v].x) / 2}
                y={(coords[u].y + coords[v].y) / 2}
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill="#dc2626"
              >
                ✂
              </text>
            )}
          </g>
        );
      })}

      {Object.entries(coords).map(([id, pos]) => {
        const leafIdx = leafNames.indexOf(id);
        const isLeaf = leafIdx !== -1;
        const isPruned = prunedSet.has(id);
        const isWin = showSolution && winningPath.includes(id);
        const val = showSolution && nodeValues ? nodeValues[id] : undefined;

        return (
          <g key={id}>
            <circle
              cx={pos.x}
              cy={pos.y}
              r="18"
              fill={isPruned ? '#fef2f2' : isWin ? '#ecfdf5' : '#ffffff'}
              stroke={isPruned ? '#dc2626' : isWin ? '#059669' : '#334155'}
              strokeWidth={isWin || isPruned ? 2.4 : 1.8}
            />
            <text
              x={pos.x}
              y={pos.y + 5}
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="800"
              fill={isPruned ? '#dc2626' : '#0f172a'}
            >
              {id}
            </text>
            {isLeaf && (
              <text
                x={pos.x}
                y={pos.y + 34}
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#0f172a"
              >
                {leafValues[leafIdx]}
              </text>
            )}
            {!isLeaf && val !== undefined && !isPruned && (
              <rect
                x={pos.x + 19}
                y={pos.y - 12}
                width="26"
                height="20"
                rx="5"
                fill="#eef2ff"
                stroke="#4f46e5"
              />
            )}
            {!isLeaf && val !== undefined && !isPruned && (
              <text
                x={pos.x + 32}
                y={pos.y + 2}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill="#4f46e5"
              >
                {val}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// Bàn cờ 4-Queens (hoặc n-Queens): state[c] = hàng của quân hậu ở cột c+1, hàng 1 ở trên cùng.
// showAttacks: vẽ đoạn đỏ nối các cặp quân hậu tấn công nhau.
export function QueensBoard({ state, title, showAttacks = false, highlightCol }) {
  const n = state.length;
  const cell = 48, pad = 26;
  const W = pad + n * cell + 8, H = 22 + n * cell + pad;
  const top = 22;
  const cx = (c) => pad + c * cell + cell / 2;
  const cy = (r) => top + (r - 1) * cell + cell / 2;
  const pairs = [];
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++)
      if (state[i] === state[j] || Math.abs(state[i] - state[j]) === j - i) pairs.push([i, j]);
  return (
    <div style={{ display: 'inline-block', margin: '6px 14px 6px 0', textAlign: 'center', verticalAlign: 'top' }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
        <text x={W / 2} y={14} textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">
          {title || `S = (${state.join(',')})`}
        </text>
        {Array.from({ length: n }).map((_, r) =>
          Array.from({ length: n }).map((__, c) => (
            <rect key={`${r}-${c}`} x={pad + c * cell} y={top + r * cell} width={cell} height={cell}
              fill={highlightCol === c + 1 ? ((r + c) % 2 ? '#fde68a' : '#fef3c7') : ((r + c) % 2 ? '#b8c4d6' : '#eef2f7')} />
          ))
        )}
        <rect x={pad} y={top} width={n * cell} height={n * cell} fill="none" stroke="#475569" strokeWidth="1.5" />
        {Array.from({ length: n }).map((_, k) => (
          <g key={k} fontSize="11.5" fill="#475569" fontWeight="600">
            <text x={pad - 9} y={top + k * cell + cell / 2 + 4} textAnchor="middle">{k + 1}</text>
            <text x={pad + k * cell + cell / 2} y={top + n * cell + 16} textAnchor="middle">{k + 1}</text>
          </g>
        ))}
        {showAttacks && pairs.map(([i, j]) => (
          <line key={`${i}-${j}`} x1={cx(i)} y1={cy(state[i])} x2={cx(j)} y2={cy(state[j])}
            stroke="#dc2626" strokeWidth="2.2" strokeDasharray="5 3" opacity="0.85" />
        ))}
        {state.map((r, c) => (
          <text key={c} x={cx(c)} y={cy(r) + 10} textAnchor="middle" fontSize="30" fill="#111827"
            stroke="#ffffff" strokeWidth="1.2" paintOrder="stroke">♛</text>
        ))}
      </svg>
      <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>
        Cột 1 → {n} (dưới), hàng 1 ở trên cùng{highlightCol ? ` · cột ${highlightCol} tô vàng = cột xét di chuyển` : ''}{showAttacks ? ` · nét đỏ = cặp tấn công, h = ${pairs.length}` : ''}
      </div>
    </div>
  );
}
