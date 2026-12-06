import React, { useState, useMemo } from 'react';
import { Play, Shuffle, StepForward, RotateCcw } from 'lucide-react';
import {
  EXAM2_ASTAR,
  EXAM3_ASTAR,
  solveAStar,
  generateRandomAStarGraph,
  EXAM1_LEAVES,
  EXAM3_LEAVES,
  solveMinimaxAndAlphaBeta,
  generateRandomGameLeaves,
  TENNIS_DATASET_EXAM1,
  TENNIS_DATASET_EXAM2_3,
  buildDecisionTreeID3,
  predictDecisionTree,
  solveNaiveBayes
} from '../utils/aiAlgorithms';
import { AStarGraphSVG, GameTreeSVG } from './Diagrams';

export default function AlgorithmLab() {
  const [labTab, setLabTab] = useState('astar');

  // A* State
  const [astarGraph, setAstarGraph] = useState(EXAM2_ASTAR);
  const [astarStepIdx, setAstarStepIdx] = useState(99);
  const astarResult = useMemo(() => solveAStar(astarGraph), [astarGraph]);
  const visibleAstarSteps = astarResult.steps.slice(0, astarStepIdx);

  // Minimax / Alpha-Beta State
  const [leaves, setLeaves] = useState(EXAM1_LEAVES);
  const [modeAB, setModeAB] = useState('alphabeta');
  const gameResult = useMemo(() => solveMinimaxAndAlphaBeta(leaves), [leaves]);

  // ML State (ID3 & Naive Bayes)
  const [mlDatasetKey, setMlDatasetKey] = useState('de1');
  const [mlQuery, setMlQuery] = useState({
    Outlook: 'Overcast',
    Temp: 'Mild',
    Humidity: 'Normal',
    Wind: 'Weak'
  });
  const mlRows = mlDatasetKey === 'de1' ? TENNIS_DATASET_EXAM1 : TENNIS_DATASET_EXAM2_3;
  const id3Tree = useMemo(() => buildDecisionTreeID3(mlRows), [mlRows]);
  const id3Pred = useMemo(() => predictDecisionTree(id3Tree, mlQuery), [id3Tree, mlQuery]);
  const nbResult = useMemo(() => solveNaiveBayes(mlRows, mlQuery), [mlRows, mlQuery]);

  return (
    <div>
      <div className="page-header">
        <h1>Phòng Lab Mô phỏng Thuật toán Trực quan</h1>
        <p>Thực hành từng bước các thuật toán trọng tâm có trong đề thi VKU (A*, Minimax / Alpha-Beta, ID3 & Naïve Bayes).</p>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${labTab === 'astar' ? 'active' : ''}`} onClick={() => setLabTab('astar')}>
          1. Thuật toán A*
        </button>
        <button className={`tab-btn ${labTab === 'game' ? 'active' : ''}`} onClick={() => setLabTab('game')}>
          2. Minimax & Alpha-Beta
        </button>
        <button className={`tab-btn ${labTab === 'ml' ? 'active' : ''}`} onClick={() => setLabTab('ml')}>
          3. Cây Quyết Định (ID3) & Naïve Bayes
        </button>
      </div>

      {labTab === 'astar' && (
        <div className="card">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            <button className="btn btn-sm" onClick={() => { setAstarGraph(EXAM2_ASTAR); setAstarStepIdx(99); }}>
              Nạp Đề 2
            </button>
            <button className="btn btn-sm" onClick={() => { setAstarGraph(EXAM3_ASTAR); setAstarStepIdx(99); }}>
              Nạp Đề 3
            </button>
            <button className="btn btn-sm btn-primary" onClick={() => { setAstarGraph(generateRandomAStarGraph()); setAstarStepIdx(1); }}>
              <Shuffle size={14} /> Sinh đồ thị ngẫu nhiên
            </button>
            <button className="btn btn-sm" onClick={() => setAstarStepIdx(1)}>
              <RotateCcw size={14} /> Bước 1
            </button>
            <button
              className="btn btn-sm"
              onClick={() => setAstarStepIdx((s) => Math.min(astarResult.steps.length, s + 1))}
            >
              <StepForward size={14} /> Bước tiếp
            </button>
            <button className="btn btn-sm btn-success" onClick={() => setAstarStepIdx(99)}>
              <Play size={14} /> Chạy hết
            </button>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <AStarGraphSVG
                graph={astarGraph}
                highlightPath={astarStepIdx >= astarResult.steps.length ? astarResult.path : []}
              />
              {astarStepIdx >= astarResult.steps.length && (
                <div className="formula-box" style={{ borderLeftColor: '#059669', background: '#ecfdf5' }}>
                  <strong>Kết luận đường đi tối ưu:</strong> {astarResult.path.join(' → ')} (Tổng chi phí g = {astarResult.cost})
                </div>
              )}
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Bước</th>
                    <th>Chọn mở rộng</th>
                    <th>Sinh các nút con</th>
                    <th>Tập biên (Open) còn lại</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleAstarSteps.map((st) => (
                    <tr key={st.step}>
                      <td>{st.step}</td>
                      <td className="mono" style={{ fontWeight: 700, color: st.isGoal ? '#059669' : '#4f46e5' }}>
                        {st.picked.node}(g={st.picked.g}, f={st.picked.f})
                      </td>
                      <td className="mono" style={{ fontSize: 12 }}>
                        {st.isGoal
                          ? 'ĐẠT ĐÍCH!'
                          : st.generated.map((c) => `${c.node}(g=${c.g},f=${c.f})`).join(', ') || '—'}
                      </td>
                      <td className="mono" style={{ fontSize: 11.5 }}>
                        {st.frontierAfter.map((c) => `${c.node}(${c.f})`).join(', ') || '∅'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {labTab === 'game' && (
        <div className="card">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14, alignItems: 'center' }}>
            <button className="btn btn-sm" onClick={() => { setLeaves(EXAM1_LEAVES); setModeAB('alphabeta'); }}>
              Đề 1 (Alpha-Beta)
            </button>
            <button className="btn btn-sm" onClick={() => { setLeaves(EXAM3_LEAVES); setModeAB('minimax'); }}>
              Đề 3 (Minimax)
            </button>
            <button className="btn btn-sm btn-primary" onClick={() => setLeaves(generateRandomGameLeaves())}>
              <Shuffle size={14} /> Sinh cây ngẫu nhiên
            </button>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
              <button
                className={`tab-btn ${modeAB === 'alphabeta' ? 'active' : ''}`}
                onClick={() => setModeAB('alphabeta')}
              >
                Cắt tỉa Alpha-Beta
              </button>
              <button
                className={`tab-btn ${modeAB === 'minimax' ? 'active' : ''}`}
                onClick={() => setModeAB('minimax')}
              >
                Minimax đầy đủ
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 8, marginBottom: 14 }}>
            {['H', 'I', 'J', 'K', 'L', 'M', 'N', 'O'].map((name, idx) => (
              <div key={name}>
                <label style={{ fontSize: 12, fontWeight: 700, display: 'block', textAlign: 'center' }}>{name}</label>
                <input
                  type="number"
                  className="input-field"
                  style={{ textAlign: 'center', padding: '6px 4px' }}
                  value={leaves[idx]}
                  onChange={(e) => {
                    const next = [...leaves];
                    next[idx] = Number(e.target.value);
                    setLeaves(next);
                  }}
                />
              </div>
            ))}
          </div>

          <GameTreeSVG
            leafValues={leaves}
            nodeValues={modeAB === 'alphabeta' ? gameResult.abValues : gameResult.minimaxValues}
            prunedNodes={modeAB === 'alphabeta' ? gameResult.prunedNodes : []}
            winningPath={gameResult.winningPath}
            showSolution={true}
          />

          <div className="grid-2" style={{ marginTop: 14 }}>
            <div className="formula-box" style={{ margin: 0 }}>
              <strong>Kết quả:</strong>
              <div>Giá trị nút gốc A = {gameResult.minimaxValues.A}</div>
              <div>Dãy trạng thái MAX thắng: {gameResult.winningPath.join(' → ')}</div>
              {modeAB === 'alphabeta' && (
                <div style={{ color: '#dc2626', marginTop: 4 }}>
                  Các nút/nhánh bị cắt tỉa: {gameResult.prunedNodes.length > 0 ? gameResult.prunedNodes.join(', ') : 'Không có'}
                </div>
              )}
            </div>
            <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12.5, maxHeight: 170, overflowY: 'auto' }}>
              <strong>Diễn giải từng bước Alpha-Beta:</strong>
              {gameResult.logs.map((l, i) => (
                <div key={i} style={{ marginTop: 3, color: l.includes('✂') ? '#dc2626' : '#334155', fontWeight: l.includes('✂') ? 700 : 400 }}>
                  {l}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {labTab === 'ml' && (
        <div className="card">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14, alignItems: 'center' }}>
            <button
              className={`tab-btn ${mlDatasetKey === 'de1' ? 'active' : ''}`}
              onClick={() => setMlDatasetKey('de1')}
            >
              Dữ liệu Đề 1 (Day 1 = Cool)
            </button>
            <button
              className={`tab-btn ${mlDatasetKey === 'de23' ? 'active' : ''}`}
              onClick={() => setMlDatasetKey('de23')}
            >
              Dữ liệu Đề 2 & 3 (Day 1 = Mild)
            </button>
          </div>

          <div className="grid-2" style={{ marginBottom: 16 }}>
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Outlook</th>
                    <th>Temp</th>
                    <th>Humidity</th>
                    <th>Wind</th>
                    <th>Play</th>
                  </tr>
                </thead>
                <tbody>
                  {mlRows.map((r) => (
                    <tr key={r.Day}>
                      <td>{r.Day}</td>
                      <td>{r.Outlook}</td>
                      <td>{r.Temp}</td>
                      <td>{r.Humidity}</td>
                      <td>{r.Wind}</td>
                      <td style={{ fontWeight: 700, color: r.Play === 'Yes' ? '#059669' : '#dc2626' }}>{r.Play}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h4 style={{ margin: '0 0 8px' }}>Mẫu Ngày thứ 14 cần dự đoán:</h4>
              <div className="grid-2" style={{ gap: 8, marginBottom: 12 }}>
                {[
                  ['Outlook', ['Overcast', 'Sunny', 'Rain']],
                  ['Temp', ['Mild', 'Hot', 'Cool']],
                  ['Humidity', ['Normal', 'High']],
                  ['Wind', ['Weak', 'Strong']]
                ].map(([k, opts]) => (
                  <div key={k}>
                    <label style={{ fontSize: 12, fontWeight: 700 }}>{k}</label>
                    <select
                      className="input-field"
                      value={mlQuery[k]}
                      onChange={(e) => setMlQuery((q) => ({ ...q, [k]: e.target.value }))}
                    >
                      {opts.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <div className="formula-box">
                <strong>1. Entropy & Information Gain tại nút gốc (ID3):</strong>
                <div>E(S) = {id3Tree.baseEntropy?.toFixed(4)}</div>
                {id3Tree.gains?.map((g) => (
                  <div key={g.attr}>
                    IG(S, {g.attr}) = {g.ig.toFixed(4)} {g.attr === id3Tree.attribute ? '← CHỌN LÀM GỐC' : ''}
                  </div>
                ))}
                <div style={{ marginTop: 6, color: '#059669', fontWeight: 700 }}>
                  Dự đoán Decision Tree: {id3Pred.prediction} ({id3Pred.path.join(' → ')})
                </div>
              </div>

              <div className="formula-box" style={{ borderLeftColor: '#059669' }}>
                <strong>2. Mô hình Naïve Bayes:</strong>
                <div>
                  P(Yes) = {nbResult.yesCount}/{nbResult.total} = {nbResult.pYesPrior.toFixed(4)} | P(No) = {nbResult.noCount}/{nbResult.total} = {nbResult.pNoPrior.toFixed(4)}
                </div>
                {nbResult.featureProbs.map((f) => (
                  <div key={f.feat}>
                    P({f.val}|Yes)={f.yesCount}/{f.yesTotal} | P({f.val}|No)={f.noCount}/{f.noTotal}
                  </div>
                ))}
                <div style={{ marginTop: 6 }}>
                  Tích Yes = {nbResult.scoreYes.toFixed(5)} vs Tích No = {nbResult.scoreNo.toFixed(5)}
                </div>
                <div style={{ color: '#059669', fontWeight: 700 }}>
                  ⇒ Chọn y<sub>new</sub> = {nbResult.prediction}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
