import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  Shuffle,
  CheckCircle2,
  Eye,
  EyeOff,
  Printer,
  Award,
  XCircle
} from 'lucide-react';
import {
  getVKUExamPresets,
  getCustomExamPresets,
  generateRandomVKUExam,
  solveAStar,
  solveMinimaxAndAlphaBeta,
  buildDecisionTreeID3,
  predictDecisionTree,
  solveNaiveBayes
} from '../utils/aiAlgorithms';
import { AStarGraphSVG, GameTreeSVG, QueensBoard } from './Diagrams';
import RichSolution from './RichSolution';
import { renderMath, PuzzleBoards } from './MathText';

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderDecisionTreeText(node, indent = '') {
  if (node.type === 'leaf') {
    return `${indent}→ Play = ${node.label} (${node.count} mẫu)\n`;
  }
  let out = `${indent}[${node.attribute}] (E=${node.baseEntropy.toFixed(3)})\n`;
  for (const [val, child] of Object.entries(node.children)) {
    out += `${indent}  ├─ ${val}:\n`;
    out += renderDecisionTreeText(child, indent + '  │   ');
  }
  return out;
}

const TYPE_LABEL = {
  astar: 'A*',
  'alpha-beta': 'Alpha-Beta',
  minimax: 'Minimax',
  'decision-tree': 'Cây quyết định ID3',
  'naive-bayes': 'Naïve Bayes'
};

function QSolBtn({ shown, onClick, label }) {
  return (
    <button type="button" className="btn btn-sm no-print q-sol-btn" onClick={onClick} style={{ fontSize: 12.5, verticalAlign: 'middle' }}>
      {shown ? <EyeOff size={13} /> : <Eye size={13} />}
      {shown ? 'Ẩn lời giải' : 'Xem lời giải'}{label ? ` ${label}` : ''}
    </button>
  );
}

export default function ExamSimulator() {
  const presets = useMemo(() => getVKUExamPresets(), []);
  const customPresets = useMemo(() => getCustomExamPresets(), []);
  const [exam, setExam] = useState(presets[0]);
  const [showSolution, setShowSolution] = useState(false);
  // Xem lời giải riêng từng câu (nút chung ở trên vẫn mở tất cả)
  const [qSol, setQSol] = useState({ q1: false, q2: false, q3a: false, q3b: false });
  const toggleQ = (k) => {
    if (showSolution) {
      // đang mở tất cả: tắt nút chung, chỉ ẩn câu vừa bấm
      setShowSolution(false);
      setQSol({ q1: true, q2: true, q3a: true, q3b: true, [k]: false });
    } else {
      setQSol((o) => ({ ...o, [k]: !o[k] }));
    }
  };
  const s1 = showSolution || qSol.q1;
  const s2 = showSolution || qSol.q2;
  const s3a = showSolution || qSol.q3a;
  const s3b = showSolution || qSol.q3b;
  const [showAllCustom, setShowAllCustom] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(3600);
  const [timerRunning, setTimerRunning] = useState(false);

  // Student answers
  const [ansQ1, setAnsQ1] = useState('');
  const [ansQ2, setAnsQ2] = useState('');
  const [ansQ3a, setAnsQ3a] = useState('');
  const [ansQ3b, setAnsQ3b] = useState('');
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const loadExam = (newExam) => {
    setExam(newExam);
    setShowSolution(false);
    setQSol({ q1: false, q2: false, q3a: false, q3b: false });
    setChecked(false);
    setAnsQ1('');
    setAnsQ2('');
    setAnsQ3a('');
    setAnsQ3b('');
    setSecondsLeft(3600);
    setTimerRunning(false);
  };

  // Compute solutions dynamically
  const q1Sol = useMemo(() => {
    if (exam.q1.type === 'astar') return solveAStar(exam.q1.graph);
    if (exam.q1.type === 'alpha-beta') return solveMinimaxAndAlphaBeta(exam.q1.leaves);
    return null;
  }, [exam]);

  const q2Sol = useMemo(() => {
    if (exam.q2.type === 'minimax') return solveMinimaxAndAlphaBeta(exam.q2.leaves);
    return null;
  }, [exam]);

  const q3bSol = useMemo(() => {
    if (exam.q3b.type === 'decision-tree') {
      const tree = buildDecisionTreeID3(exam.q3b.dataset);
      const pred = predictDecisionTree(tree, exam.q3b.query);
      return { tree, pred };
    }
    if (exam.q3b.type === 'naive-bayes') {
      return solveNaiveBayes(exam.q3b.dataset, exam.q3b.query);
    }
    return null;
  }, [exam]);

  // Auto-check logic for objective parts
  const gradeReport = useMemo(() => {
    if (!checked) return null;
    const norm = (s) => s.toUpperCase().replace(/[^A-Z0-9-]/g, '');
    let q1Ok = false;
    if (exam.q1.type === 'astar') {
      const expected = q1Sol.path.join('');
      q1Ok = norm(ansQ1).replace(/-/g, '').includes(expected);
    } else if (exam.q1.type === 'alpha-beta') {
      const pruned = q1Sol.prunedNodes;
      const upper = ansQ1.toUpperCase();
      q1Ok = pruned.length === 0 ? upper.length > 0 : pruned.some((p) => upper.includes(p));
    }

    let q2Ok = true; // Minimax is checked
    if (exam.q2.type === 'minimax') {
      const expected = q2Sol.winningPath.join('');
      q2Ok = norm(ansQ2).replace(/-/g, '').includes(expected);
    }

    const q1Gradable = exam.q1.type === 'astar' || exam.q1.type === 'alpha-beta';

    let expectedQ3b = null;
    if (q3bSol) {
      expectedQ3b = exam.q3b.type === 'decision-tree' ? q3bSol.pred.prediction : q3bSol.prediction;
    }
    const q3bOk = expectedQ3b != null && ansQ3b.trim().toLowerCase() === String(expectedQ3b).toLowerCase();

    return { q1Ok, q2Ok, q3bOk, expectedQ3b, q1Gradable };
  }, [checked, exam, ansQ1, ansQ2, ansQ3b, q1Sol, q2Sol, q3bSol]);

  return (
    <div>
      <div className="page-header no-print">
        <h1>Luyện Đề Thi Chuẩn Format VKU (60 Phút — 3 Câu)</h1>
        <p>
          Bao gồm 3 đề thi gốc (TTNT_T1, Đề 2, TTNT_T3) và trình sinh đề mới ngẫu nhiên đúng cấu trúc đề thi cuối kỳ.
        </p>
      </div>

      {/* Controls */}
      <div className="card no-print exam-picker">
        <div className="exam-toolbar">
          <div className="exam-current">
            <span className="exam-current-label">Đang làm</span>
            <strong>{exam.code}</strong>
          </div>
          <div className="exam-toolbar-actions">
            <span className="badge badge-warning" style={{ fontSize: 13, padding: '6px 10px' }}>
              <Clock size={14} /> {formatTime(secondsLeft)}
            </span>
            <button className="btn btn-sm" onClick={() => setTimerRunning((r) => !r)}>
              {timerRunning ? 'Tạm dừng' : 'Bấm giờ 60p'}
            </button>
            <button className="btn btn-sm" onClick={() => setShowSolution((s) => !s)}>
              {showSolution ? <EyeOff size={14} /> : <Eye size={14} />}
              {showSolution ? 'Ẩn lời giải' : 'Xem lời giải'}
            </button>
            <button className="btn btn-sm" onClick={() => window.print()}>
              <Printer size={14} /> In đề
            </button>
          </div>
        </div>

        <div className="exam-group-title exam-group-original">Đề gốc đã ra thi</div>
        <div className="exam-grid">
          {presets.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`exam-card ${exam.id === p.id ? 'exam-card-active' : ''}`}
              onClick={() => loadExam(p)}
            >
              <span className="exam-card-no exam-card-no-original">{p.code.match(/Đề (\d+)/)?.[1] || '•'}</span>
              <span className="exam-card-text">
                <span className="exam-card-name">{p.code}</span>
                <span className="exam-card-topics">
                  {[p.q1, p.q2, p.q3b].map((q) => TYPE_LABEL[q.type] || null).filter(Boolean).join(' · ')}
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="exam-group-title exam-group-custom">
          Đề chế ôn tập ({customPresets.length} đề)
          <button className="btn btn-primary btn-sm" style={{ marginLeft: 'auto' }} onClick={() => loadExam(generateRandomVKUExam())}>
            <Shuffle size={14} /> Sinh đề ngẫu nhiên
          </button>
        </div>
        <div className="exam-grid">
          {(showAllCustom ? customPresets : customPresets.slice(0, 6)).map((p) => {
            const m = p.code.match(/^Đề chế (\d+)\s*\((.*)\)$/);
            return (
              <button
                key={p.id}
                type="button"
                className={`exam-card ${exam.id === p.id ? 'exam-card-active' : ''}`}
                onClick={() => loadExam(p)}
                title={p.code}
              >
                <span className="exam-card-no">{m ? m[1] : '•'}</span>
                <span className="exam-card-text">
                  <span className="exam-card-name">Đề chế {m ? m[1] : ''}</span>
                  <span className="exam-card-topics">{m ? m[2] : p.code}</span>
                </span>
              </button>
            );
          })}
        </div>
        {customPresets.length > 6 && (
          <button type="button" className="exam-more" onClick={() => setShowAllCustom((v) => !v)}>
            {showAllCustom ? 'Thu gọn danh sách đề ▲' : `Xem tất cả ${customPresets.length} đề chế ▼`}
          </button>
        )}
      </div>

      {/* VKU Exam Sheet */}
      <div className="exam-banner">
        <table className="exam-header-table">
          <tbody>
            <tr>
              <td style={{ width: '55%', textAlign: 'center' }}>
                <div style={{ fontSize: 12 }}>ĐẠI HỌC ĐÀ NẴNG</div>
                <div style={{ fontWeight: 800, fontSize: 13 }}>
                  TRƯỜNG ĐH CÔNG NGHỆ THÔNG TIN VÀ TRUYỀN THÔNG VIỆT - HÀN
                </div>
              </td>
              <td style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 800, fontSize: 13 }}>ĐỀ THI CUỐI KỲ HỌC PHẦN: TRÍ TUỆ NHÂN TẠO</div>
                <div style={{ fontSize: 12.5, marginTop: 4 }}>
                  <span
                    className={`badge ${exam.isOriginal ? 'badge-success' : 'badge-warning'}`}
                    style={{ marginRight: 6 }}
                  >
                    {exam.tag || (exam.isOriginal ? 'ĐỀ GỐC ĐÃ RA THI' : 'ĐỀ CHẾ')}
                  </span>
                  Mã đề: <strong>{exam.code}</strong> | Thời gian: <strong>{exam.duration}</strong>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div style={{ textAlign: 'center', fontStyle: 'italic', fontSize: 12.5, color: '#475569', marginBottom: 18 }}>
          (Ghi chú: Đề thi có 3 câu, sinh viên không sử dụng tài liệu khi làm bài)
        </div>

        {/* CAU 1 */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ margin: '0 0 8px', fontSize: 16, display: 'flex', alignItems: 'center', gap: 10 }}>Câu 1: <QSolBtn shown={s1} onClick={() => toggleQ('q1')} /></h3>
          <p style={{ margin: '0 0 12px', whiteSpace: 'pre-line' }}>{renderMath(exam.q1.prompt)}</p>
          {exam.q1.boards && <PuzzleBoards boards={exam.q1.boards} />}
          {exam.q1.queens && <div style={{ marginBottom: 12 }}>{exam.q1.queens.map((b, i) => <QueensBoard key={i} state={b.state} title={b.title} />)}</div>}

          {exam.q1.type === 'astar' && (
            <AStarGraphSVG
              graph={exam.q1.graph}
              highlightPath={s1 ? q1Sol.path : []}
            />
          )}

          {exam.q1.type !== 'astar' && exam.q1.graph && (
            <AStarGraphSVG
              graph={exam.q1.graph}
              highlightPath={s1 && exam.q1.solutionPath ? exam.q1.solutionPath : []}
            />
          )}

          {exam.q1.type === 'alpha-beta' && (
            <GameTreeSVG
              leafValues={exam.q1.leaves}
              nodeValues={q1Sol.abValues}
              prunedNodes={q1Sol.prunedNodes}
              winningPath={q1Sol.winningPath}
              s1={s1}
            />
          )}

          {exam.q1.type === 'ols' && (
            <div>
              <textarea
                className="input-field no-print"
                rows={3}
                value={ansQ1}
                onChange={(e) => setAnsQ1(e.target.value)}
                placeholder="Nhập phương trình hồi quy tuyến tính OLS..."
              />
              {s1 && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
                  <strong>1. Tính giá trị trung bình x̄, ȳ (n = 4):</strong>
                  <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5, marginTop: 4 }}>
                    <div>• x̄ = (1 + 2 + 3 + 4) / 4 = 10 / 4 = <strong>2.5</strong></div>
                    <div>• ȳ = (2 + 4 + 5 + 9) / 4 = 20 / 4 = <strong>5</strong></div>
                  </div>

                  <div style={{ marginTop: 8 }}><strong>2. Bảng tính các đại lượng trung gian:</strong></div>
                  <div style={{ overflowX: 'auto', margin: '6px 0' }}>
                    <table className="data-table" style={{ background: 'white' }}>
                      <thead>
                        <tr>
                          <th>i</th><th>xᵢ</th><th>yᵢ</th><th>xᵢ - x̄</th><th>yᵢ - ȳ</th><th>(xᵢ - x̄)(yᵢ - ȳ)</th><th>(xᵢ - x̄)²</th>
                        </tr>
                      </thead>
                      <tbody className="mono" style={{ fontSize: 12 }}>
                        <tr><td>1</td><td>1</td><td>2</td><td>-1.5</td><td>-3</td><td>4.5</td><td>2.25</td></tr>
                        <tr><td>2</td><td>2</td><td>4</td><td>-0.5</td><td>-1</td><td>0.5</td><td>0.25</td></tr>
                        <tr><td>3</td><td>3</td><td>5</td><td>0.5</td><td>0</td><td>0</td><td>0.25</td></tr>
                        <tr><td>4</td><td>4</td><td>9</td><td>1.5</td><td>4</td><td>6</td><td>2.25</td></tr>
                        <tr style={{ fontWeight: 700, background: '#f8fafc' }}><td>Tổng</td><td>—</td><td>—</td><td>—</td><td>—</td><td>∑ = 11</td><td>∑ = 5</td></tr>
                      </tbody>
                    </table>
                  </div>

                  <div style={{ marginTop: 8 }}><strong>3. Tính hệ số góc w₁ và hệ số chặn w₀:</strong></div>
                  <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5, marginTop: 4 }}>
                    <div>1. Hệ số góc (w₁) = ∑(xᵢ - x̄)(yᵢ - ȳ) / ∑(xᵢ - x̄)² = 11 / 5 = <strong>2.2</strong></div>
                    <div>2. Hệ số chặn (w₀) = ȳ - w₁·x̄ = 5 - 2.2 × 2.5 = 5 - 5.5 = <strong>-0.5</strong></div>
                  </div>
                  <div style={{ marginTop: 8, fontWeight: 800, color: '#065f46' }}>
                    4. Kết luận: Phương trình hồi quy tuyến tính cần tìm là ŷ = -0.5 + 2.2x.
                  </div>
                </div>
              )}
            </div>
          )}

          {exam.q1.type === 'bfs-dfs' && (
            <div>
              <textarea
                className="input-field no-print"
                rows={3}
                value={ansQ1}
                onChange={(e) => setAnsQ1(e.target.value)}
                placeholder="Nhập thứ tự duyệt BFS và DFS của bạn..."
              />
              {s1 && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
                  <strong>1. Tìm kiếm theo chiều rộng — BFS (Sử dụng hàng đợi Queue — FIFO)</strong>
                  <div style={{ fontSize: 12.5, margin: '4px 0 8px' }}>
                    • Nguyên tắc: Lấy nút ở đầu Queue ra kiểm tra; nếu chưa phải đích G thì mở rộng các nút con từ trái sang phải và thêm vào cuối Queue.
                  </div>
                  <div style={{ overflowX: 'auto', marginBottom: 10 }}>
                    <table className="data-table" style={{ background: 'white' }}>
                      <thead>
                        <tr>
                          <th>Bước</th><th>Nút lấy ra</th><th>Các nút con mở rộng</th><th>Hàng đợi Queue</th><th>Tập Explored</th><th>Ghi chú</th>
                        </tr>
                      </thead>
                      <tbody className="mono" style={{ fontSize: 12 }}>
                        <tr><td>0</td><td>—</td><td>Khởi tạo</td><td>[S]</td><td>∅</td><td>Bắt đầu tại gốc S</td></tr>
                        <tr><td>1</td><td><strong>S</strong></td><td>A, B</td><td>[A, B]</td><td>{'{S}'}</td><td>Mở rộng S</td></tr>
                        <tr><td>2</td><td><strong>A</strong></td><td>C, D</td><td>[B, C, D]</td><td>{'{S, A}'}</td><td>Mở rộng A</td></tr>
                        <tr><td>3</td><td><strong>B</strong></td><td>E, G</td><td>[C, D, E, G]</td><td>{'{S, A, B}'}</td><td>Mở rộng B</td></tr>
                        <tr><td>4</td><td><strong>C</strong></td><td>∅</td><td>[D, E, G]</td><td>{'{S, A, B, C}'}</td><td>C là nút lá</td></tr>
                        <tr><td>5</td><td><strong>D</strong></td><td>∅</td><td>[E, G]</td><td>{'{S, A, B, C, D}'}</td><td>D là nút lá</td></tr>
                        <tr><td>6</td><td><strong>E</strong></td><td>∅</td><td>[G]</td><td>{'{S, A, B, C, D, E}'}</td><td>E là nút lá</td></tr>
                        <tr><td>7</td><td style={{ color: '#059669' }}><strong>G</strong></td><td style={{ color: '#059669' }}>Đạt đích ⇒ Dừng</td><td>∅</td><td>{'{S, A, B, C, D, E, G}'}</td><td>Kết thúc tìm kiếm</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <div style={{ marginBottom: 12, fontWeight: 700 }}>
                    ⇒ Thứ tự BFS: S → A → B → C → D → E → G | Đường đi tìm được: S → B → G.
                  </div>

                  <strong>2. Tìm kiếm theo chiều sâu — DFS (Sử dụng ngăn xếp Stack — LIFO, ưu tiên trái trước)</strong>
                  <div style={{ fontSize: 12.5, margin: '4px 0 8px' }}>
                    • Nguyên tắc: Lấy nút ở đỉnh Stack (bên trái) ra kiểm tra; đẩy Phải vào trước, Trái vào sau để nút Trái nằm trên đỉnh Stack.
                  </div>
                  <div style={{ overflowX: 'auto', marginBottom: 10 }}>
                    <table className="data-table" style={{ background: 'white' }}>
                      <thead>
                        <tr>
                          <th>Bước</th><th>Nút lấy ra</th><th>Các nút con mở rộng</th><th>Ngăn xếp Stack</th><th>Tập Explored</th><th>Ghi chú</th>
                        </tr>
                      </thead>
                      <tbody className="mono" style={{ fontSize: 12 }}>
                        <tr><td>0</td><td>—</td><td>Khởi tạo</td><td>[S]</td><td>∅</td><td>Bắt đầu tại gốc S</td></tr>
                        <tr><td>1</td><td><strong>S</strong></td><td>A, B</td><td>[A, B]</td><td>{'{S}'}</td><td>Đẩy B rồi A để xét A trước</td></tr>
                        <tr><td>2</td><td><strong>A</strong></td><td>C, D</td><td>[C, D, B]</td><td>{'{S, A}'}</td><td>Đẩy D rồi C để xét C trước</td></tr>
                        <tr><td>3</td><td><strong>C</strong></td><td>∅</td><td>[D, B]</td><td>{'{S, A, C}'}</td><td>Nhánh cụt, quay lui sang D</td></tr>
                        <tr><td>4</td><td><strong>D</strong></td><td>∅</td><td>[B]</td><td>{'{S, A, C, D}'}</td><td>Nhánh cụt, quay lui sang B</td></tr>
                        <tr><td>5</td><td><strong>B</strong></td><td>E, G</td><td>[E, G]</td><td>{'{S, A, C, D, B}'}</td><td>Đẩy G rồi E để xét E trước</td></tr>
                        <tr><td>6</td><td><strong>E</strong></td><td>∅</td><td>[G]</td><td>{'{S, A, C, D, B, E}'}</td><td>Nhánh cụt, quay lui sang G</td></tr>
                        <tr><td>7</td><td style={{ color: '#059669' }}><strong>G</strong></td><td style={{ color: '#059669' }}>Đạt đích ⇒ Dừng</td><td>∅</td><td>{'{S, A, C, D, B, E, G}'}</td><td>Kết thúc tìm kiếm</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <div style={{ fontWeight: 700 }}>
                    ⇒ Thứ tự DFS: S → A → C → D → B → E → G | Đường đi tìm được: S → B → G.
                  </div>
                </div>
              )}
            </div>
          )}

          {exam.q1.type === 'ucs' && (
            <div>
              <input
                className="input-field no-print"
                value={ansQ1}
                onChange={(e) => setAnsQ1(e.target.value)}
                placeholder="Nhập đường đi UCS của bạn (VD: A-E-C-D)..."
              />
              {s1 && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
                  <div style={{ marginBottom: 6, color: '#065f46' }}>
                    <strong>Công thức cốt lõi:</strong> f(n) = g(n) (chi phí thực từ gốc đến n; luôn chọn đỉnh có g nhỏ nhất trong Open).
                  </div>
                  <strong>Bảng giải chi tiết Uniform-Cost Search (UCS):</strong>
                  <div style={{ overflowX: 'auto', marginTop: 8 }}>
                    <table className="data-table" style={{ background: 'white' }}>
                      <thead>
                        <tr>
                          <th>Bước</th>
                          <th>Đỉnh xét (min g)</th>
                          <th>Các đỉnh kề &amp; tính chi phí g(v) = g(u) + c(u, v)</th>
                          <th>Tập Open (xếp theo g tăng dần)</th>
                          <th>Tập Closed</th>
                          <th>Ghi chú đường đi</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>0</td>
                          <td>—</td>
                          <td className="mono" style={{ fontSize: 12, textAlign: 'left' }}>Khởi tạo tại A: g(A) = 0</td>
                          <td className="mono" style={{ fontSize: 12 }}>[A(0)]</td>
                          <td className="mono" style={{ fontSize: 12 }}>∅</td>
                          <td style={{ fontSize: 12 }}>Bắt đầu tại A</td>
                        </tr>
                        <tr>
                          <td>1</td>
                          <td className="mono" style={{ fontWeight: 700, color: '#4f46e5' }}>A(0)</td>
                          <td className="mono" style={{ fontSize: 12, textAlign: 'left' }}>
                            • B: g = 0 + 4 = <strong>4</strong><br />
                            • E: g = 0 + 6 = <strong>6</strong>
                          </td>
                          <td className="mono" style={{ fontSize: 12 }}>[B(4), E(6)]</td>
                          <td className="mono" style={{ fontSize: 12 }}>{'{A}'}</td>
                          <td className="mono" style={{ fontSize: 11.5, textAlign: 'left' }}>A → B (g=4),<br />A → E (g=6)</td>
                        </tr>
                        <tr>
                          <td>2</td>
                          <td className="mono" style={{ fontWeight: 700, color: '#4f46e5' }}>B(4)</td>
                          <td className="mono" style={{ fontSize: 12, textAlign: 'left' }}>• C: g = 4 + 6 = <strong>10</strong></td>
                          <td className="mono" style={{ fontSize: 12 }}>[E(6), C(10)]</td>
                          <td className="mono" style={{ fontSize: 12 }}>{'{A, B}'}</td>
                          <td className="mono" style={{ fontSize: 11.5, textAlign: 'left' }}>A → B → C (g=10)</td>
                        </tr>
                        <tr>
                          <td>3</td>
                          <td className="mono" style={{ fontWeight: 700, color: '#4f46e5' }}>E(6)</td>
                          <td className="mono" style={{ fontSize: 12, textAlign: 'left' }}>
                            • B: g = 6 + 3 = 9 (đã có trong Closed với g=4 &lt; 9 ⇒ bỏ qua)<br />
                            • C: g = 6 + 2 = <strong>8</strong> (tốt hơn 10 ⇒ cập nhật C)<br />
                            • D: g = 6 + 8 = <strong>14</strong>
                          </td>
                          <td className="mono" style={{ fontSize: 12 }}>[C(8), D(14)]</td>
                          <td className="mono" style={{ fontSize: 12 }}>{'{A, B, E}'}</td>
                          <td className="mono" style={{ fontSize: 11.5, textAlign: 'left' }}>Cập nhật A → E → C (g=8),<br />thêm A → E → D (g=14)</td>
                        </tr>
                        <tr>
                          <td>4</td>
                          <td className="mono" style={{ fontWeight: 700, color: '#4f46e5' }}>C(8)</td>
                          <td className="mono" style={{ fontSize: 12, textAlign: 'left' }}>• D: g = 8 + 2 = <strong>10</strong> (tốt hơn 14 ⇒ cập nhật D)</td>
                          <td className="mono" style={{ fontSize: 12 }}>[D(10)]</td>
                          <td className="mono" style={{ fontSize: 12 }}>{'{A, B, E, C}'}</td>
                          <td className="mono" style={{ fontSize: 11.5, textAlign: 'left' }}>Cập nhật A → E → C → D (g=10)</td>
                        </tr>
                        <tr>
                          <td>5</td>
                          <td className="mono" style={{ fontWeight: 700, color: '#059669' }}>D(10)</td>
                          <td className="mono" style={{ fontSize: 12, textAlign: 'left', color: '#059669' }}><strong>Đỉnh lấy ra là đích D ⇒ Dừng thuật toán</strong></td>
                          <td className="mono" style={{ fontSize: 12 }}>∅</td>
                          <td className="mono" style={{ fontSize: 12 }}>{'{A, B, E, C, D}'}</td>
                          <td style={{ fontSize: 12 }}>Kết thúc tìm kiếm</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div style={{ marginTop: 8, fontWeight: 800, color: '#065f46' }}>
                    ⇒ Đường đi ngắn nhất từ A đến D: A → E → C → D | Tổng chi phí tối thiểu: g(D) = 6 + 2 + 2 = 10.
                  </div>
                </div>
              )}
            </div>
          )}

          {exam.q1.type === 'theory-exercise' && (
            <div>
              <textarea
                className="input-field no-print"
                rows={3}
                value={ansQ1}
                onChange={(e) => setAnsQ1(e.target.value)}
                placeholder="Nhập câu trả lời của bạn..."
              />
              {s1 && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5', whiteSpace: 'pre-line' }}>
                  <strong>Lời giải chi tiết Câu 1:</strong>
                  {'\n'}
                  {exam.q1.solution ? <RichSolution sections={exam.q1.solution} /> : renderMath(exam.q1.answerKey)}
                </div>
              )}
            </div>
          )}

          <div className="no-print" style={{ marginTop: 10 }}>
            <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
              {exam.q1.type === 'astar'
                ? 'Nhập đường đi A* của bạn (VD: A-E-C-D):'
                : 'Nhập các nút/nhánh bị cắt tỉa Alpha-Beta (VD: K, G, N, O):'}
            </label>
            <input
              className="input-field"
              value={ansQ1}
              onChange={(e) => setAnsQ1(e.target.value)}
              placeholder={exam.q1.type === 'astar' ? 'VD: A-E-C-D' : 'VD: K, G (N, O)'}
            />
          </div>

          {s1 && exam.q1.type === 'astar' && (
            <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
              <div style={{ marginBottom: 6, color: '#065f46' }}>
                <strong>Công thức cốt lõi:</strong> f(n) = g(n) + h(n) (g(n): chi phí thực từ gốc đến n; h(n): ước lượng từ n đến đích).
              </div>
              <strong>Bảng giải chi tiết A*:</strong>
              <div style={{ overflowX: 'auto', marginTop: 8 }}>
                <table className="data-table" style={{ background: 'white' }}>
                  <thead>
                    <tr>
                      <th>Bước</th>
                      <th>Đỉnh xét (min f)</th>
                      <th>Các đỉnh kề &amp; tính f(v) = g(v) + h(v)</th>
                      <th>Tập Open (xếp theo f tăng dần)</th>
                      <th>Tập Closed</th>
                      <th>Ghi chú đường đi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>0</td>
                      <td>—</td>
                      <td className="mono" style={{ fontSize: 12, textAlign: 'left' }}>
                        Khởi tạo tại {exam.q1.graph.start}: f({exam.q1.graph.start}) = 0 + {exam.q1.graph.nodes.find((n) => n.id === exam.q1.graph.start)?.h ?? 0} = <strong>{exam.q1.graph.nodes.find((n) => n.id === exam.q1.graph.start)?.h ?? 0}</strong>
                      </td>
                      <td className="mono" style={{ fontSize: 12 }}>
                        [{exam.q1.graph.start}({exam.q1.graph.nodes.find((n) => n.id === exam.q1.graph.start)?.h ?? 0})]
                      </td>
                      <td className="mono" style={{ fontSize: 12 }}>∅</td>
                      <td style={{ fontSize: 12 }}>Bắt đầu tại {exam.q1.graph.start}</td>
                    </tr>
                    {q1Sol.steps.map((st) => (
                      <tr key={st.step}>
                        <td>{st.step}</td>
                        <td className="mono" style={{ fontWeight: 700, color: st.isGoal ? '#059669' : '#4f46e5' }}>
                          {st.picked.node}({st.picked.f})
                        </td>
                        <td className="mono" style={{ fontSize: 12, textAlign: 'left' }}>
                          {st.isGoal
                            ? <strong style={{ color: '#059669' }}>Đạt đỉnh đích {st.picked.node}! (Dừng)</strong>
                            : st.generated.map((c, idx) => (
                                <div key={idx}>
                                  • {c.node}: g = {c.parentG} + {c.w} = {c.g} ⇒ f({c.node}) = {c.g} + {c.h} = <strong>{c.f}</strong>
                                </div>
                              ))}
                        </td>
                        <td className="mono" style={{ fontSize: 12 }}>
                          [{st.frontierAfter.map((c) => `${c.node}(${c.f})`).join(', ')}]
                        </td>
                        <td className="mono" style={{ fontSize: 12 }}>
                          {'{'}{(st.closedAfter || []).join(', ')}{'}'}
                        </td>
                        <td className="mono" style={{ fontSize: 11.5, textAlign: 'left' }}>
                          {st.isGoal
                            ? `${st.picked.path.join(' → ')} (g=${st.picked.g})`
                            : st.generated.map((c, idx) => (
                                <div key={idx}>{c.path.join(' → ')} (g={c.g})</div>
                              ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: 8, fontWeight: 800 }}>
                ⇒ Đường đi tối ưu: {q1Sol.path.join(' - ')} (Tổng chi phí g = {q1Sol.cost})
              </div>
            </div>
          )}

          {s1 && exam.q1.type === 'alpha-beta' && (
            <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#dc2626', background: '#fef2f2' }}>
              <div style={{ marginBottom: 6, color: '#991b1b' }}>
                <strong>Quy tắc cốt lõi:</strong> Nút MAX cập nhật α = max(α, v); Nút MIN cập nhật β = min(β, v); Cắt tỉa khi α ≥ β.
              </div>
              <strong>Lời giải chi tiết Alpha-Beta:</strong>
              {q1Sol.logs.map((l, i) => (
                <div key={i}>{l}</div>
              ))}
              <div style={{ marginTop: 4, fontWeight: 800 }}>
                ⇒ Các nhánh/nút bị cắt tỉa: {q1Sol.prunedNodes.join(', ') || 'Không có'} | Giá trị gốc A = {q1Sol.abValues.A}
              </div>
            </div>
          )}
        </div>

        <hr style={{ border: 'none', borderTop: '1px dashed #cbd5e1', margin: '20px 0' }} />

        {/* CAU 2 */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ margin: '0 0 8px', fontSize: 16, display: 'flex', alignItems: 'center', gap: 10 }}>Câu 2: <QSolBtn shown={s2} onClick={() => toggleQ('q2')} /></h3>
          <p style={{ margin: '0 0 12px', whiteSpace: 'pre-line' }}>{renderMath(exam.q2.prompt)}</p>
          {exam.q2.boards && <PuzzleBoards boards={exam.q2.boards} />}
          {exam.q2.queens && <div style={{ marginBottom: 12 }}>{exam.q2.queens.map((b, i) => <QueensBoard key={i} state={b.state} title={b.title} />)}</div>}


          {exam.q2.type === 'minimax' && (
            <div>
              <GameTreeSVG
                leafValues={exam.q2.leaves}
                nodeValues={q2Sol.minimaxValues}
                winningPath={q2Sol.winningPath}
                s2={s2}
              />
              <div className="no-print" style={{ marginTop: 10 }}>
                <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>
                  Nhập dãy trạng thái để người chơi MAX thắng (VD: A-B-D-I):
                </label>
                <input
                  className="input-field"
                  value={ansQ2}
                  onChange={(e) => setAnsQ2(e.target.value)}
                  placeholder="VD: A-B-D-I"
                />
              </div>
              {s2 && (() => {
                const lv = exam.q2.leaves;
                const mv = q2Sol.minimaxValues;
                const pickMax = (a, b, na, nb) => (a >= b ? na : nb);
                const pickMin = (a, b, na, nb) => (a <= b ? na : nb);
                return (
                  <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
                    <strong>1. Nguyên tắc tính giá trị các nút trạng thái:</strong>
                    <div style={{ paddingLeft: 12, fontSize: 13 }}>
                      • Thuật toán Minimax duyệt từ tầng nút lá đi ngược lên nút gốc:<br />
                      • Tại tầng <strong>MAX</strong>: Giá trị nút cha bằng giá trị lớn nhất (max) của các nút con trực tiếp.<br />
                      • Tại tầng <strong>MIN</strong>: Giá trị nút cha bằng giá trị nhỏ nhất (min) của các nút con trực tiếp.
                    </div>

                    <div style={{ marginTop: 8 }}><strong>2. Tính giá trị từng tầng từ dưới lên trên:</strong></div>
                    <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5 }}>
                      <div style={{ marginTop: 4 }}><strong>Tầng 3 (Lượt người chơi MAX — gồm D, E, F, G):</strong></div>
                      <div>• Value(D) = max(Value(H), Value(I)) = max({lv[0]}, {lv[1]}) = <strong>{mv.D}</strong> (chọn nhánh {pickMax(lv[0], lv[1], 'H', 'I')})</div>
                      <div>• Value(E) = max(Value(J), Value(K)) = max({lv[2]}, {lv[3]}) = <strong>{mv.E}</strong> (chọn nhánh {pickMax(lv[2], lv[3], 'J', 'K')})</div>
                      <div>• Value(F) = max(Value(L), Value(M)) = max({lv[4]}, {lv[5]}) = <strong>{mv.F}</strong> (chọn nhánh {pickMax(lv[4], lv[5], 'L', 'M')})</div>
                      <div>• Value(G) = max(Value(N), Value(O)) = max({lv[6]}, {lv[7]}) = <strong>{mv.G}</strong> (chọn nhánh {pickMax(lv[6], lv[7], 'N', 'O')})</div>

                      <div style={{ marginTop: 6 }}><strong>Tầng 2 (Lượt người chơi MIN — gồm B, C):</strong></div>
                      <div>• Value(B) = min(Value(D), Value(E)) = min({mv.D}, {mv.E}) = <strong>{mv.B}</strong> (chọn nhánh {pickMin(mv.D, mv.E, 'D', 'E')})</div>
                      <div>• Value(C) = min(Value(F), Value(G)) = min({mv.F}, {mv.G}) = <strong>{mv.C}</strong> (chọn nhánh {pickMin(mv.F, mv.G, 'F', 'G')})</div>

                      <div style={{ marginTop: 6 }}><strong>Tầng 1 / Nút gốc (Lượt người chơi MAX — nút A):</strong></div>
                      <div>• Value(A) = max(Value(B), Value(C)) = max({mv.B}, {mv.C}) = <strong>{mv.A}</strong> (chọn nhánh {pickMax(mv.B, mv.C, 'B', 'C')})</div>
                    </div>

                    <div style={{ marginTop: 8 }}><strong>3. Kết luận giá trị các nút và dãy trạng thái tối ưu:</strong></div>
                    <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5 }}>
                      • D = {mv.D}, E = {mv.E}, F = {mv.F}, G = {mv.G} | B = {mv.B}, C = {mv.C} | A = {mv.A}
                    </div>
                    <div style={{ fontWeight: 800, marginTop: 4, color: '#065f46' }}>
                      ⇒ Dãy trạng thái tối ưu để người chơi MAX thắng (đạt giá trị lớn nhất = {mv.A}): {q2Sol.winningPath.join(' → ')}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
                {exam.q2.type === 'ga' && (
            <div>
              <textarea
                className="input-field no-print"
                rows={3}
                value={ansQ2}
                onChange={(e) => setAnsQ2(e.target.value)}
                placeholder="Nhập kết quả từng bước (Selection, Crossover, Mutation)..."
              />
              {s2 && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
                  <div style={{ marginBottom: 6, color: '#065f46' }}>
                    <strong>Công thức cốt lõi:</strong> f(x) = ∑ bᵢ (tổng số bit 1 trong chuỗi nhị phân).
                  </div>
                  <strong>1. Đánh giá độ thích nghi (Evaluation):</strong>
                  <div style={{ overflowX: 'auto', margin: '8px 0' }}>
                    <table className="data-table" style={{ background: 'white', maxWidth: 480 }}>
                      <thead>
                        <tr>
                          <th>Cá thể</th>
                          <th>Chuỗi nhiễm sắc thể (x)</th>
                          <th>Độ thích nghi f(x)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td><strong>P1</strong></td><td className="mono">110100</td><td><strong>3</strong></td></tr>
                        <tr><td><strong>P2</strong></td><td className="mono">101011</td><td><strong>4</strong></td></tr>
                        <tr><td><strong>P3</strong></td><td className="mono">011010</td><td><strong>3</strong></td></tr>
                        <tr><td><strong>P4</strong></td><td className="mono">001101</td><td><strong>3</strong></td></tr>
                      </tbody>
                    </table>
                  </div>

                  <div style={{ marginTop: 6 }}><strong>2. Chọn lọc (Selection):</strong></div>
                  <div style={{ paddingLeft: 12, fontSize: 13 }}>
                    • Cá thể 1: <strong>P2 = 101011</strong> với f(P2) = 4 (tốt nhất).<br />
                    • Cá thể 2: Chọn cá thể có f(x) = 3 theo thứ tự ưu tiên từ đầu quần thể là <strong>P1 = 110100</strong> với f(P1) = 3.
                  </div>

                  <div style={{ marginTop: 6 }}><strong>3. Lai ghép 1 điểm cắt (Single-point Crossover):</strong></div>
                  <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5 }}>
                    • Điểm cắt giữa (3 bit đầu | 3 bit cuối): Bố (P2): 101 | 011 ; Mẹ (P1): 110 | 100<br />
                    • Con thứ nhất (C1): 101 + 100 = <strong>101100</strong> (f(C1) = 3)<br />
                    • Con thứ hai (C2): 110 + 011 = <strong>110011</strong> (f(C2) = 4)
                  </div>

                  <div style={{ marginTop: 6 }}><strong>4. Đột biến (Mutation):</strong></div>
                  <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5 }}>
                    • Đảo bit cuối (vị trí 6) của C1 (0 → 1): 101100 → <strong>C1&apos; = 101101</strong> (f(C1&apos;) = 4).
                  </div>

                  <div style={{ marginTop: 8, fontWeight: 800, color: '#065f46' }}>
                    5. Kết luận thế hệ mới: Hai cá thể con thu được là C1&apos; = 101101 (f = 4) và C2 = 110011 (f = 4).
                  </div>
                </div>
              )}
            </div>
          )}

          {exam.q2.type === 'theory-exercise' && (
            <div>
              <textarea
                className="input-field no-print"
                rows={3}
                value={ansQ2}
                onChange={(e) => setAnsQ2(e.target.value)}
                placeholder="Nhập lời giải của bạn..."
              />
              {s2 && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5', whiteSpace: 'pre-line' }}>
                  <strong>Lời giải chi tiết Câu 2:</strong>
                  {'\n'}
                  {exam.q2.solution ? <RichSolution sections={exam.q2.solution} /> : renderMath(exam.q2.answerKey)}
                </div>
              )}
            </div>
          )}
  </div>

        <hr style={{ border: 'none', borderTop: '1px dashed #cbd5e1', margin: '20px 0' }} />

        {/* CAU 3 */}
        <div>
          <h3 style={{ margin: '0 0 8px', fontSize: 16 }}>Câu 3:</h3>
          <p style={{ margin: '0 0 8px', whiteSpace: 'pre-line' }}>
            <strong>a.</strong> {renderMath(exam.q3a.prompt)}{' '}
            <QSolBtn shown={s3a} onClick={() => toggleQ('q3a')} label="Câu 3a" />
          </p>
          <div className="no-print" style={{ marginBottom: 10 }}>
            <textarea
              className="input-field"
              rows={3}
              value={ansQ3a}
              onChange={(e) => setAnsQ3a(e.target.value)}
              placeholder="Tóm tắt khái niệm và nêu 2 bài toán..."
            />
          </div>
          {s3a && (
            <div className="formula-box" style={{ whiteSpace: 'pre-line', marginBottom: 14 }}>
              <strong>Đáp án gợi ý Câu 3a:</strong>
              {'\n'}
              {exam.q3a.solution ? <RichSolution sections={exam.q3a.solution} /> : renderMath(exam.q3a.answerKey)}
            </div>
          )}

          <p style={{ margin: '12px 0 10px', whiteSpace: 'pre-line' }}>
            <strong>b.</strong> {renderMath(exam.q3b.prompt)}{' '}
            <QSolBtn shown={s3b} onClick={() => toggleQ('q3b')} label="Câu 3b" />
          </p>
          {exam.q3b.boards && <PuzzleBoards boards={exam.q3b.boards} />}
          {exam.q3b.queens && <div style={{ marginBottom: 12 }}>{exam.q3b.queens.map((b, i) => <QueensBoard key={i} state={b.state} title={b.title} />)}</div>}

          {exam.q3b.type === 'nb-laplace' ? (
            <div>
              <div style={{ overflowX: 'auto', marginBottom: 12 }}>
                <table className="data-table">
                  <thead>
                    <tr><th>Day</th><th>Outlook</th><th>Humidity</th><th>Wind</th><th>Play</th></tr>
                  </thead>
                  <tbody>
                    {exam.q3b.dataset.map((r) => (
                      <tr key={r.Day}>
                        <td>{r.Day}</td><td>{r.Outlook}</td><td>{r.Humidity}</td><td>{r.Wind}</td>
                        <td style={{ fontWeight: 700, color: r.Play === 'Yes' ? '#059669' : '#dc2626' }}>{r.Play}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <textarea
                className="input-field no-print"
                rows={2}
                value={ansQ3b}
                onChange={(e) => setAnsQ3b(e.target.value)}
                placeholder="Nhập kết quả P(Overcast | No) có làm trơn Laplace..."
              />
              {s3b && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
                  <strong>1. Công thức làm trơn Laplace (với hệ số làm trơn α = 1):</strong>
                  <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5, marginTop: 4 }}>
                    P(X = x | Y = y) = (N(X = x, Y = y) + 1) / (N(Y = y) + |V|)<br />
                    • N(X = x, Y = y): số mẫu có thuộc tính X = x và nhãn Y = y.<br />
                    • N(Y = y): tổng số mẫu thuộc nhãn Y = y.<br />
                    • |V|: số lượng giá trị phân biệt của thuộc tính X (đề cho |V| = 3: Sunny, Overcast, Rain).
                  </div>
                  <div style={{ marginTop: 8 }}><strong>2. Thống kê số lượng từ bảng dữ liệu (10 mẫu):</strong></div>
                  <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5 }}>
                    • Tổng số mẫu có nhãn Play = No: N(No) = <strong>4</strong> (gồm Day 1, Day 4, Day 6, Day 8).<br />
                    • Số mẫu có đồng thời Outlook = Overcast và Play = No: N(Overcast, No) = <strong>0</strong> (vì các ngày Overcast là Day 2, 5, 9 đều có nhãn Yes).<br />
                    • Số giá trị phân biệt của thuộc tính Outlook: |V| = <strong>3</strong>.
                  </div>
                  <div style={{ marginTop: 8 }}><strong>3. Thay số và tính kết quả:</strong></div>
                  <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5 }}>
                    P(Outlook = Overcast | Play = No) = (0 + 1) / (4 + 3) = 1 / 7 ≈ <strong>0.1429</strong>.
                  </div>
                  <div style={{ marginTop: 6, fontWeight: 800, color: '#065f46' }}>
                    ⇒ Kết luận: Xác suất cần tìm sau khi áp dụng làm trơn Laplace là P(Overcast | No) = 1/7 ≈ 0.1429 (14.29%).
                  </div>
                </div>
              )}
            </div>
          ) : exam.q3b.type === 'knn' ? (
            <div>
              <textarea
                className="input-field no-print"
                rows={3}
                value={ansQ3b}
                onChange={(e) => setAnsQ3b(e.target.value)}
                placeholder="Nhập khoảng cách và nhãn dự đoán KNN..."
              />
              {s3b && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
                  <strong>1. Tính khoảng cách Euclid từ X(5, 6) đến từng mẫu huấn luyện:</strong>
                  <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5, marginTop: 4 }}>
                    <div>• Công thức: d(A, B) = √((x₁ - x₂)² + (y₁ - y₂)²)</div>
                    <div>• d(X, M1) = √((5-1)² + (6-2)²) = √(4² + 4²) = √32 ≈ <strong>5.66</strong> (Rớt)</div>
                    <div>• d(X, M2) = √((5-2)² + (6-3)²) = √(3² + 3²) = √18 ≈ <strong>4.24</strong> (Rớt)</div>
                    <div>• d(X, M3) = √((5-6)² + (6-5)²) = √((-1)² + 1²) = √2 ≈ <strong>1.41</strong> (Đậu)</div>
                    <div>• d(X, M4) = √((5-7)² + (6-7)²) = √((-2)² + (-1)²) = √5 ≈ <strong>2.24</strong> (Đậu)</div>
                  </div>

                  <div style={{ marginTop: 8 }}><strong>2. Sắp xếp khoảng cách tăng dần và chọn k = 3 láng giềng gần nhất:</strong></div>
                  <div style={{ overflowX: 'auto', margin: '6px 0' }}>
                    <table className="data-table" style={{ background: 'white', maxWidth: 480 }}>
                      <thead>
                        <tr><th>Hạng</th><th>Mẫu</th><th>Khoảng cách d(X, Mᵢ)</th><th>Nhãn lớp</th></tr>
                      </thead>
                      <tbody className="mono" style={{ fontSize: 12 }}>
                        <tr><td>1</td><td>M3(6, 5)</td><td>√2 ≈ 1.41</td><td style={{ color: '#059669', fontWeight: 700 }}>Đậu</td></tr>
                        <tr><td>2</td><td>M4(7, 7)</td><td>√5 ≈ 2.24</td><td style={{ color: '#059669', fontWeight: 700 }}>Đậu</td></tr>
                        <tr><td>3</td><td>M2(2, 3)</td><td>√18 ≈ 4.24</td><td style={{ color: '#dc2626', fontWeight: 700 }}>Rớt</td></tr>
                        <tr><td>4</td><td>M1(1, 2)</td><td>√32 ≈ 5.66</td><td style={{ color: '#dc2626' }}>Rớt</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <div style={{ fontSize: 12.5 }}>⇒ Ba láng giềng gần nhất với X(5, 6) là <strong>M3, M4, M2</strong>.</div>

                  <div style={{ marginTop: 8 }}><strong>3. Bỏ phiếu đa số (Majority Voting) và kết luận:</strong></div>
                  <div style={{ paddingLeft: 12, fontSize: 12.5 }}>
                    • Số mẫu thuộc lớp Đậu: <strong>2 phiếu</strong> (M3, M4) | Số mẫu thuộc lớp Rớt: <strong>1 phiếu</strong> (M2).
                  </div>
                  <div style={{ marginTop: 4, fontWeight: 800, color: '#065f46' }}>
                    ⇒ Kết luận: Vì lớp Đậu chiếm đa số (2 &gt; 1), thuật toán KNN dự đoán nhãn của X(5, 6) là Đậu.
                  </div>
                </div>
              )}
            </div>
          ) : exam.q3b.type === 'reg-metrics' ? (
            <div>
              <textarea
                className="input-field no-print"
                rows={3}
                value={ansQ3b}
                onChange={(e) => setAnsQ3b(e.target.value)}
                placeholder="Nhập kết quả MAE, MSE, RMSE..."
              />
              {s3b && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
                  <strong>1. Tính giá trị dự đoán ŷᵢ và sai số từng điểm dữ liệu (n = 4):</strong>
                  <div style={{ overflowX: 'auto', margin: '8px 0' }}>
                    <table className="data-table" style={{ background: 'white' }}>
                      <thead>
                        <tr>
                          <th>i</th><th>xᵢ</th><th>yᵢ (Thực tế)</th><th>ŷᵢ = 2xᵢ + 1 (Dự đoán)</th><th>Sai số tuyệt đối |yᵢ - ŷᵢ|</th><th>Bình phương sai số (yᵢ - ŷᵢ)²</th>
                        </tr>
                      </thead>
                      <tbody className="mono" style={{ fontSize: 12 }}>
                        <tr><td>1</td><td>1</td><td>3</td><td>2(1) + 1 = 3</td><td>|3 - 3| = 0</td><td>0² = 0</td></tr>
                        <tr><td>2</td><td>2</td><td>4</td><td>2(2) + 1 = 5</td><td>|4 - 5| = 1</td><td>(-1)² = 1</td></tr>
                        <tr><td>3</td><td>3</td><td>8</td><td>2(3) + 1 = 7</td><td>|8 - 7| = 1</td><td>1² = 1</td></tr>
                        <tr><td>4</td><td>4</td><td>9</td><td>2(4) + 1 = 9</td><td>|9 - 9| = 0</td><td>0² = 0</td></tr>
                        <tr style={{ fontWeight: 700, background: '#f8fafc' }}><td>Tổng</td><td>—</td><td>—</td><td>—</td><td>∑ = 2</td><td>∑ = 2</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <strong>2. Tính các độ đo sai số MAE, MSE và RMSE:</strong>
                  <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5, marginTop: 4 }}>
                    <div>1. MAE = (1/n) ∑ |yᵢ - ŷᵢ| = (0 + 1 + 1 + 0) / 4 = 2 / 4 = <strong>0.5</strong></div>
                    <div>2. MSE = (1/n) ∑ (yᵢ - ŷᵢ)² = (0 + 1 + 1 + 0) / 4 = 2 / 4 = <strong>0.5</strong></div>
                    <div>3. RMSE = √MSE = √0.5 = √2 / 2 ≈ <strong>0.7071</strong></div>
                  </div>
                  <div style={{ marginTop: 8, fontWeight: 800, color: '#065f46' }}>
                    ⇒ Kết luận: MAE = 0.5, MSE = 0.5, RMSE ≈ 0.7071.
                  </div>
                </div>
              )}
            </div>
          ) : exam.q3b.type === 'f1' ? (
            <div>
              <textarea
                className="input-field no-print"
                rows={3}
                value={ansQ3b}
                onChange={(e) => setAnsQ3b(e.target.value)}
                placeholder="Nhập kết quả Accuracy, Precision, Recall, F1-score..."
              />
              {s3b && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
                  <strong>1. Tổng số mẫu:</strong> N = TP + FP + FN + TN = 40 + 10 + 5 + 45 = <strong>100</strong>.<br /><br />
                  <strong>2. Tính toán từng chỉ số:</strong>
                  <div className="mono" style={{ paddingLeft: 12, fontSize: 12.5, marginTop: 4 }}>
                    <div>1. Độ chính xác tổng thể (Accuracy) = (TP + TN) / N = (40 + 45) / 100 = 85 / 100 = <strong>0.85</strong> (85.00%)</div>
                    <div>2. Độ chính xác lớp Dương (Precision) = TP / (TP + FP) = 40 / (40 + 10) = 40 / 50 = <strong>0.80</strong> (80.00%)</div>
                    <div>3. Độ phủ / Độ nhạy (Recall) = TP / (TP + FN) = 40 / (40 + 5) = 40 / 45 = 8 / 9 ≈ <strong>0.8889</strong> (88.89%)</div>
                    <div>4. Điểm cân bằng (F1-score) = 2 × (Precision × Recall) / (Precision + Recall) = 2 × (0.8 × 8/9) / (0.8 + 8/9) = 16 / 19 ≈ <strong>0.8421</strong> (84.21%)</div>
                  </div>
                  <div style={{ marginTop: 10 }}><strong>3. Bảng tổng hợp kết quả:</strong></div>
                  <div style={{ overflowX: 'auto', marginTop: 6 }}>
                    <table className="data-table" style={{ background: 'white', maxWidth: 580 }}>
                      <thead>
                        <tr>
                          <th>Chỉ số</th>
                          <th>Công thức</th>
                          <th>Kết quả thập phân</th>
                          <th>Phần trăm</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td><strong>Accuracy</strong></td><td className="mono">(TP + TN) / (TP + FP + FN + TN)</td><td className="mono">0.85</td><td>85.00%</td></tr>
                        <tr><td><strong>Precision</strong></td><td className="mono">TP / (TP + FP)</td><td className="mono">0.80</td><td>80.00%</td></tr>
                        <tr><td><strong>Recall</strong></td><td className="mono">TP / (TP + FN)</td><td className="mono">0.8889</td><td>88.89%</td></tr>
                        <tr><td><strong>F1-score</strong></td><td className="mono">2 × Precision × Recall / (Precision + Recall)</td><td className="mono">0.8421</td><td>84.21%</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ) : exam.q3b.type === 'kmeans' ? (
            <div>
              <table className="data-table" style={{ maxWidth: 420, marginBottom: 12 }}>
                <thead>
                  <tr>
                    <th>Điểm</th>
                    <th>X</th>
                    <th>Y</th>
                  </tr>
                </thead>
                <tbody>
                  {exam.q3b.points.map((p) => (
                    <tr key={p.id}>
                      <td><strong>{p.id}</strong></td>
                      <td>{p.x}</td>
                      <td>{p.y}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <textarea
                className="input-field no-print"
                rows={3}
                value={ansQ3b}
                onChange={(e) => setAnsQ3b(e.target.value)}
                placeholder="Nhập kết quả phân cụm và tâm cụm mới..."
              />
              {s3b && (() => {
                const { points, c1, c2 } = exam.q3b;
                const rows = points.map((p) => {
                  const d1Sq = (p.x - c1.x) ** 2 + (p.y - c1.y) ** 2;
                  const d2Sq = (p.x - c2.x) ** 2 + (p.y - c2.y) ** 2;
                  const d1 = Math.sqrt(d1Sq);
                  const d2 = Math.sqrt(d2Sq);
                  const cluster = d1 <= d2 ? 1 : 2;
                  return { p, d1Sq, d2Sq, d1, d2, cluster };
                });
                const g1 = rows.filter((r) => r.cluster === 1).map((r) => r.p);
                const g2 = rows.filter((r) => r.cluster === 2).map((r) => r.p);
                const avg = (arr, k) => (arr.reduce((s, p) => s + p[k], 0) / arr.length).toFixed(2);
                return (
                  <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5' }}>
                    <div style={{ marginBottom: 6, color: '#065f46' }}>
                      <strong>Công thức cốt lõi:</strong> {renderMath('d(P, C) = √((x − x_C)² + (y − y_C)²)  |  Tâm cụm mới C_j = ((Σx_i)/m, (Σy_i)/m), m = số điểm trong cụm j.')}
                    </div>
                    <strong>Bước 1 — Tính khoảng cách Euclid từ mỗi điểm tới c1({c1.x}, {c1.y}) và c2({c2.x}, {c2.y}) và gán cụm:</strong>
                    <div style={{ overflowX: 'auto', margin: '8px 0' }}>
                      <table className="data-table" style={{ background: 'white' }}>
                        <thead>
                          <tr>
                            <th>Điểm</th>
                            <th>Tọa độ</th>
                            <th>Khoảng cách tới c1({c1.x}, {c1.y})</th>
                            <th>Khoảng cách tới c2({c2.x}, {c2.y})</th>
                            <th>Cụm được gán</th>
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map((r) => (
                            <tr key={r.p.id}>
                              <td><strong>{r.p.id}</strong></td>
                              <td>({r.p.x}, {r.p.y})</td>
                              <td className="mono" style={{ fontSize: 12 }}>
                                √(({r.p.x}-{c1.x})² + ({r.p.y}-{c1.y})²) = √{r.d1Sq} ≈ <strong>{r.d1.toFixed(2)}</strong>
                              </td>
                              <td className="mono" style={{ fontSize: 12 }}>
                                √(({r.p.x}-{c2.x})² + ({r.p.y}-{c2.y})²) = √{r.d2Sq} ≈ <strong>{r.d2.toFixed(2)}</strong>
                              </td>
                              <td style={{ fontWeight: 700, color: r.cluster === 1 ? '#4f46e5' : '#059669' }}>
                                Cụm {r.cluster}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <strong>Bước 2 — Cập nhật tâm cụm mới:</strong>
                    <div className="mono" style={{ marginTop: 4 }}>
                      • Cụm 1 = {'{'}{g1.map((p) => p.id).join(', ')}{'}'} ⇒ c1&apos; = ({g1.map((p) => p.x).join('+')}/{g1.length}, {g1.map((p) => p.y).join('+')}/{g1.length}) = <strong>({avg(g1, 'x')}, {avg(g1, 'y')})</strong>
                    </div>
                    <div className="mono">
                      • Cụm 2 = {'{'}{g2.map((p) => p.id).join(', ')}{'}'} ⇒ c2&apos; = ({g2.map((p) => p.x).join('+')}/{g2.length}, {g2.map((p) => p.y).join('+')}/{g2.length}) = <strong>({avg(g2, 'x')}, {avg(g2, 'y')})</strong>
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : exam.q3b.type === 'theory-exercise' ? (
            <div>
              <textarea
                className="input-field no-print"
                rows={3}
                value={ansQ3b}
                onChange={(e) => setAnsQ3b(e.target.value)}
                placeholder="Nhập kết quả tính toán của bạn..."
              />
              {s3b && (
                <div className="formula-box" style={{ marginTop: 10, borderLeftColor: '#059669', background: '#ecfdf5', whiteSpace: 'pre-line' }}>
                  <strong>Lời giải chi tiết Câu 3b:</strong>
                  {'\n'}
                  {exam.q3b.solution ? <RichSolution sections={exam.q3b.solution} /> : renderMath(exam.q3b.answerKey)}
                </div>
              )}
            </div>
          ) : (
            <>
              <div style={{ overflowX: 'auto', marginBottom: 12 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Outlook</th>
                  {exam.q3b.dataset.some((r) => r.Temp) && <th>Temp</th>}
                  <th>Humidity</th>
                  <th>Wind</th>
                  <th>Play tennis</th>
                </tr>
              </thead>
              <tbody>
                {exam.q3b.dataset.map((r) => (
                  <tr key={r.Day}>
                    <td>{r.Day}</td>
                    <td>{r.Outlook}</td>
                    {exam.q3b.dataset.some((x) => x.Temp) && <td>{r.Temp}</td>}
                    <td>{r.Humidity}</td>
                    <td>{r.Wind}</td>
                    <td style={{ fontWeight: 700, color: r.Play === 'Yes' ? '#059669' : '#dc2626' }}>
                      {r.Play}
                    </td>
                  </tr>
                ))}
                <tr style={{ background: '#fef9c3', fontWeight: 700 }}>
                  <td>{exam.q3b.dataset.length + 1} (Cần dự đoán)</td>
                  <td>{exam.q3b.query.Outlook || '—'}</td>
                  {exam.q3b.dataset.some((r) => r.Temp) && <td>{exam.q3b.query.Temp || '—'}</td>}
                  <td>{exam.q3b.query.Humidity || '—'}</td>
                  <td>{exam.q3b.query.Wind || '—'}</td>
                  <td style={{ color: '#b45309' }}>???</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="no-print" style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 13.5, fontWeight: 700 }}>Dự đoán của bạn cho Play tennis:</span>
            {['Yes', 'No'].map((opt) => (
              <button
                key={opt}
                className={`tab-btn ${ansQ3b === opt ? 'active' : ''}`}
                onClick={() => setAnsQ3b(opt)}
              >
                {opt}
              </button>
            ))}
          </div>

          {s3b && exam.q3b.type === 'decision-tree' && (
            <div className="formula-box" style={{ borderLeftColor: '#059669', background: '#ecfdf5' }}>
              <div style={{ marginBottom: 6, color: '#065f46' }}>
                <strong>Công thức cốt lõi:</strong> {renderMath('H(S) = −Σ p_i · log_2(p_i)  |  Gain(S, A) = H(S) − Σ_{v∈Values(A)} (|S_v| / |S|) · H(S_v).')}
              </div>
              <strong>Lời giải chi tiết Cây quyết định (ID3):</strong>
              <div className="mono" style={{ marginTop: 6, fontSize: 12.5 }}>
                <div>
                  <strong>1. Entropy của tập gốc S</strong> ({q3bSol.tree.counts.Yes || 0} Yes, {q3bSol.tree.counts.No || 0} No, tổng {exam.q3b.dataset.length} mẫu):
                </div>
                <div style={{ paddingLeft: 12 }}>
                  H(S) = −({q3bSol.tree.counts.Yes || 0}/{exam.q3b.dataset.length})·log₂({q3bSol.tree.counts.Yes || 0}/{exam.q3b.dataset.length}) − ({q3bSol.tree.counts.No || 0}/{exam.q3b.dataset.length})·log₂({q3bSol.tree.counts.No || 0}/{exam.q3b.dataset.length}) ≈ <strong>{q3bSol.tree.baseEntropy.toFixed(3)}</strong>
                </div>

                <div style={{ marginTop: 8 }}>
                  <strong>2. Tính Gain(S, A) cho từng thuộc tính:</strong>
                </div>
                {q3bSol.tree.gains.map((g) => (
                  <div key={g.attr} style={{ marginTop: 6, paddingLeft: 12 }}>
                    <div>• Với <strong>{g.attr}</strong>:</div>
                    {Object.entries(g.branchDetails).map(([val, bd]) => (
                      <div key={val} style={{ paddingLeft: 14 }}>
                        - {val} ({bd.yes} Yes, {bd.no} No): H({val}) = {bd.entropy.toFixed(3)}
                      </div>
                    ))}
                    <div style={{ paddingLeft: 14 }}>
                      Gain(S, {g.attr}) = {q3bSol.tree.baseEntropy.toFixed(3)} - (
                      {Object.entries(g.branchDetails)
                        .map(([, bd]) => `${bd.total}/${exam.q3b.dataset.length}·${bd.entropy.toFixed(3)}`)
                        .join(' + ')}
                      ) = <strong>{g.ig.toFixed(3)}</strong>
                    </div>
                  </div>
                ))}

                <div style={{ marginTop: 8, fontWeight: 700, color: '#065f46' }}>
                  ⇒ Vì Gain(S, {q3bSol.tree.attribute}) = {q3bSol.tree.gains[0].ig.toFixed(3)} đạt giá trị lớn nhất nên <strong>{q3bSol.tree.attribute}</strong> được chọn làm nút gốc đầu tiên.
                </div>
              </div>

              <div style={{ whiteSpace: 'pre-wrap', marginTop: 10 }}>
                <strong>3. Cấu trúc cây quyết định:</strong>
                {'\n'}
                {renderDecisionTreeText(q3bSol.tree)}
              </div>
              <div style={{ fontWeight: 800, marginTop: 4 }}>
                ⇒ Dự đoán ngày 14 ({q3bSol.pred.path.join(' → ')}): Play tennis = {q3bSol.pred.prediction}
              </div>
            </div>
          )}

          {s3b && exam.q3b.type === 'naive-bayes' && (
            <div className="formula-box" style={{ borderLeftColor: '#059669', background: '#ecfdf5' }}>
              <div style={{ marginBottom: 6, color: '#065f46' }}>
                <strong>Công thức cốt lõi:</strong> {renderMath('P(c | X) ∝ P(c) · ∏_i P(x_i | c).')}
              </div>
              <strong>Lời giải chi tiết Naïve Bayes:</strong>
              <div className="mono" style={{ marginTop: 6, fontSize: 12.5 }}>
                <div>Play = Yes : {q3bSol.yesCount} mẫu</div>
                <div>Play = No : {q3bSol.noCount} mẫu</div>
                <div style={{ marginBottom: 6 }}>
                  P(Yes) = {q3bSol.yesCount}/{q3bSol.total} = {q3bSol.pYesPrior.toFixed(4)} ; P(No) = {q3bSol.noCount}/{q3bSol.total} = {q3bSol.pNoPrior.toFixed(4)}
                </div>

                {q3bSol.featureProbs.map((f) => (
                  <div key={`y-${f.feat}`}>
                    P({f.val} | Yes) = {f.yesCount}/{f.yesTotal} ≈ {f.pGivenYes.toFixed(4)}
                  </div>
                ))}
                <div style={{ marginTop: 4 }}>
                  {q3bSol.featureProbs.map((f) => (
                    <div key={`n-${f.feat}`}>
                      P({f.val} | No) = {f.noCount}/{f.noTotal} ≈ {f.pGivenNo.toFixed(4)}
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 8 }}>
                  <strong>* Trường hợp Yes:</strong> P(Yes) · {q3bSol.featureProbs.map((f) => `P(${f.val} | Yes)`).join(' · ')}
                  <div style={{ paddingLeft: 16 }}>
                    = {q3bSol.yesCount}/{q3bSol.total} · {q3bSol.featureProbs.map((f) => `${f.yesCount}/${f.yesTotal}`).join(' · ')} ≈ <strong>{q3bSol.scoreYes.toFixed(4)}</strong>
                  </div>
                </div>

                <div style={{ marginTop: 6 }}>
                  <strong>* Trường hợp No:</strong> P(No) · {q3bSol.featureProbs.map((f) => `P(${f.val} | No)`).join(' · ')}
                  <div style={{ paddingLeft: 16 }}>
                    = {q3bSol.noCount}/{q3bSol.total} · {q3bSol.featureProbs.map((f) => `${f.noCount}/${f.noTotal}`).join(' · ')} ≈ <strong>{q3bSol.scoreNo.toFixed(4)}</strong>
                  </div>
                </div>

                <div style={{ fontWeight: 800, marginTop: 8, color: '#065f46' }}>
                  Vì {Math.max(q3bSol.scoreYes, q3bSol.scoreNo).toFixed(4)} {'>'} {Math.min(q3bSol.scoreYes, q3bSol.scoreNo).toFixed(4)} nên y<sub>new</sub> = {q3bSol.prediction} ({q3bSol.prediction === 'Yes' ? 'Nên chơi Tennis' : 'Không nên chơi Tennis'}).
                </div>
              </div>
            </div>
          )}
            </>
          )}
        </div>

        {/* Grading Bar */}
        <div className="no-print" style={{ marginTop: 22, paddingTop: 16, borderTop: '1px solid #e2e8f0', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <button
            className="btn btn-success"
            onClick={() => {
              setChecked(true);
              setShowSolution(true);
            }}
          >
            <Award size={16} /> Chấm bài & Hiện lời giải chi tiết
          </button>

          {gradeReport && (
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 13.5, fontWeight: 600 }}>
              {gradeReport.q1Gradable && (
                <span className={`badge ${gradeReport.q1Ok ? 'badge-success' : 'badge-danger'}`}>
                  {gradeReport.q1Ok ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  Câu 1: {gradeReport.q1Ok ? 'Đúng' : 'Xem lại lời giải'}
                </span>
              )}
              {exam.q2.type === 'minimax' && (
                <span className={`badge ${gradeReport.q2Ok ? 'badge-success' : 'badge-danger'}`}>
                  {gradeReport.q2Ok ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  Câu 2: {gradeReport.q2Ok ? 'Đúng' : 'Xem lại lời giải'}
                </span>
              )}
              {gradeReport.expectedQ3b != null && (
                <span className={`badge ${gradeReport.q3bOk ? 'badge-success' : 'badge-danger'}`}>
                  {gradeReport.q3bOk ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  Câu 3b ({gradeReport.expectedQ3b}): {gradeReport.q3bOk ? 'Đúng' : 'Sai / Chưa chọn'}
                </span>
              )}
              <span className="badge badge-warning">Phần tự luận: tự đối chiếu với lời giải chi tiết bên trên</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
