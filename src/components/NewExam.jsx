import React, { useState } from 'react';
import { Eye, EyeOff, PencilLine, BookOpenText } from 'lucide-react';
import { renderMath } from './MathText';
import { Formula, Table, Bullets, Answer, Tip } from './FocusReview';
import { AStarGraphSVG, QueensBoard } from './Diagrams';
import AlphaBetaTree from './AlphaBetaTree';
import { NEW_EXAMS } from '../data/newExams';

// MỤC RIÊNG: Đề mới (6 câu) — đề và lời giải chi tiết. Mọi con số đã được tính lại.

const M = (t) => renderMath(t);

/* ---------- Khung một câu hỏi ---------- */
function Question({ no, topic, points, problem, showAll, children }) {
  const [open, setOpen] = useState(false);
  const shown = showAll || open;
  return (
    <div className="ne-q">
      <div className="ne-q-head">
        <span className="ne-q-no">Câu {no}</span>
        <span className="ne-q-topic">{topic}</span>
        <span className="ne-q-pts">{points} điểm</span>
      </div>
      <div className="fr-problem">
        <div className="fr-label">
          <PencilLine size={14} /> Đề bài
        </div>
        {typeof problem === 'function' ? problem(shown) : problem}
      </div>
      <button type="button" className="ne-toggle" onClick={() => setOpen(!shown)}>
        {shown ? <EyeOff size={15} /> : <Eye size={15} />} {shown ? 'Ẩn lời giải' : 'Xem lời giải'}
      </button>
      {shown && (
        <div className="ne-sol">
          <div className="fr-label fr-label-sol">
            <BookOpenText size={14} /> Lời giải chi tiết
          </div>
          {children}
        </div>
      )}
    </div>
  );
}

function Part({ label, points, children }) {
  return (
    <div className="ne-part">
      <div className="ne-part-title">
        {label} {points && <span className="ne-part-pts">({points} điểm)</span>}
      </div>
      {children}
    </div>
  );
}

/* ---------- Dữ liệu hình vẽ ---------- */
const Q2_GRAPH = {
  start: 'S',
  goal: 'G',
  nodes: [
    { id: 'S', h: 7, x: 60, y: 125 },
    { id: 'A', h: 5, x: 200, y: 50 },
    { id: 'B', h: 4, x: 200, y: 195 },
    { id: 'C', h: 2, x: 350, y: 50 },
    { id: 'D', h: 3, x: 350, y: 195 },
    { id: 'G', h: 0, x: 480, y: 125 }
  ],
  edges: [
    { from: 'S', to: 'A', w: 3 },
    { from: 'S', to: 'B', w: 2 },
    { from: 'A', to: 'C', w: 4 },
    { from: 'A', to: 'D', w: 2, t: 0.28 },
    { from: 'B', to: 'C', w: 1, t: 0.28 },
    { from: 'B', to: 'D', w: 5 },
    { from: 'C', to: 'G', w: 3 },
    { from: 'D', to: 'G', w: 4 }
  ]
};

const Q5_ROOT = {
  id: 'A',
  children: [
    { id: 'B', children: [{ id: 'D', v: 5 }, { id: 'E', v: 8 }] },
    { id: 'C', children: [{ id: 'F', v: 3 }, { id: 'G', v: 9 }, { id: 'H', v: 1 }] }
  ]
};

function ColorGraph() {
  const pts = { X_1: [60, 110], X_2: [200, 110], X_3: [130, 25] };
  const lab = { X_1: ['X', '1'], X_2: ['X', '2'], X_3: ['X', '3'] };
  const edges = [
    ['X_1', 'X_2'],
    ['X_2', 'X_3'],
    ['X_1', 'X_3']
  ];
  return (
    <div className="ne-cgraph">
      <svg viewBox="0 0 260 140" style={{ width: 260, maxWidth: '100%' }}>
        {edges.map(([a, b], i) => (
          <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#64748b" strokeWidth="2" />
        ))}
        {Object.entries(pts).map(([k, [x, y]]) => (
          <g key={k}>
            <circle cx={x} cy={y} r="19" fill="#fff" stroke="#334155" strokeWidth="2" />
            <text x={x - 2} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
              {lab[k][0]}
              <tspan fontSize="10" dy="4">
                {lab[k][1]}
              </tspan>
            </text>
          </g>
        ))}
      </svg>
      <div className="ne-cgraph-cap">Đồ thị ràng buộc: mỗi cạnh là một ràng buộc “khác màu”.</div>
    </div>
  );
}

/* ==================== TRANG ==================== */
/* ==================== ĐỀ MẪU: ROBOT CỨU HỘ HẦM ==================== */
function RobotExam({ showAll }) {
  return (
    <div>
      {/* ===== CÂU 1 ===== */}
      <Question
        no={1}
        topic="Tác tử thông minh — PEAS & môi trường"
        points="1.5"
        showAll={showAll}
        problem={
          <>
            <p>
              Cho kịch bản hệ thống thông minh: <b>“Robot kiểm tra và cứu hộ tự động trong hầm đường bộ”</b>. Robot có nhiệm vụ di chuyển dọc theo hệ thống
              hầm ngầm, quét phát hiện các vết nứt cấu trúc hoặc rò rỉ khí độc, phát tín hiệu cảnh báo khẩn cấp, hỗ trợ định vị vị trí nạn nhân và tự động trở
              về trạm dừng kỹ thuật khi hoàn thành nhiệm vụ hoặc pin yếu.
            </p>
            <ol className="ne-reqs">
              <li>
                <b>(0.75 điểm)</b> Hãy mô tả chi tiết 4 thành phần trong mô hình PEAS của Robot kiểm tra và cứu hộ hầm ngầm này: P (Performance Measure — Độ đo
                hiệu quả), E (Environment — Môi trường), A (Actuators — Cơ cấu tác động), S (Sensors — Cảm biến).
              </li>
              <li>
                <b>(0.75 điểm)</b> Phân tích và chỉ rõ tính chất môi trường hoạt động của Robot theo 3 cặp đặc trưng sau (có giải thích ngắn gọn): Quan sát được
                toàn phần (Fully Observable) hay một phần (Partially Observable)? Cho trước (Deterministic) hay Ngẫu nhiên (Stochastic)? Tĩnh (Static) hay Động
                (Dynamic)?
              </li>
            </ol>
          </>
        }
      >
        <Part label="1) Mô hình PEAS" points="0.75">
          <Table
            columns={['Thành phần', 'Mô tả cho Robot cứu hộ hầm ngầm']}
            rows={[
              [
                'P — Performance Measure',
                'Phát hiện đúng và đủ vết nứt, rò rỉ khí độc (ít báo sót, ít báo nhầm); thời gian phát cảnh báo nhanh; định vị nạn nhân chính xác; quét phủ hết chiều dài hầm; an toàn (không va chạm xe, người, vật cản); tiết kiệm pin và về được trạm dừng kỹ thuật trước khi hết pin.'
              ],
              [
                'E — Environment',
                'Hệ thống hầm đường bộ ngầm: mặt đường, tường, trần hầm (có thể nứt), ánh sáng yếu, khói bụi, khí độc; xe cộ và người lưu thông; nạn nhân; vật cản, đất đá đổ; trạm dừng kỹ thuật (trạm sạc); trung tâm điều hành nhận cảnh báo.'
              ],
              [
                'A — Actuators',
                'Động cơ, bánh xe hoặc bánh xích và bộ lái để di chuyển, rẽ, dừng; đèn và còi báo động; bộ phát tín hiệu không dây gửi cảnh báo khẩn cấp và tọa độ nạn nhân về trung tâm; loa để hướng dẫn nạn nhân; cơ cấu tự cắm sạc tại trạm.'
              ],
              [
                'S — Sensors',
                'Camera (thường và hồng ngoại hoặc nhiệt để thấy nạn nhân trong khói, tối); cảm biến khí độc (CO, CH₄, …); LiDAR, siêu âm để đo khoảng cách, tránh vật cản và quét vết nứt; micro thu tiếng kêu cứu; bộ mã hóa bánh xe, cảm biến quán tính để tự định vị; cảm biến mức pin.'
              ]
            ]}
          />
          <Tip>Mẹo nhớ: P = “thế nào là làm TỐT?”, E = “làm việc Ở ĐÂU, gặp gì?”, A = “dùng gì để TÁC ĐỘNG?”, S = “dùng gì để CẢM NHẬN?”.</Tip>
        </Part>

        <Part label="2) Tính chất môi trường" points="0.75">
          <Table
            columns={['Cặp đặc trưng', 'Kết luận', 'Giải thích ngắn gọn']}
            rows={[
              [
                'Fully / Partially Observable',
                'Partially Observable (quan sát một phần)',
                'Cảm biến chỉ thấy khu vực gần robot; khói bụi, bóng tối, đất đá che khuất; không biết trước toàn bộ hầm, vị trí nạn nhân hay khí độc ở đoạn chưa quét.'
              ],
              [
                'Deterministic / Stochastic',
                'Stochastic (ngẫu nhiên)',
                'Kết quả hành động không chắc chắn: bánh xe có thể trượt, đường bị chặn bất ngờ, khí độc lan, cấu trúc có thể sụt thêm, xe cộ và người di chuyển khó đoán.'
              ],
              [
                'Static / Dynamic',
                'Dynamic (động)',
                'Môi trường thay đổi ngay cả khi robot đang suy nghĩ: xe chạy, nạn nhân di chuyển, khí lan rộng, pin giảm dần.'
              ]
            ]}
          />
          <Answer>
            Môi trường của robot: <b>Partially Observable — Stochastic — Dynamic</b>.
          </Answer>
        </Part>
      </Question>

      {/* ===== CÂU 2 ===== */}
      <Question
        no={2}
        topic="Tìm kiếm có thông tin — A*"
        points="2.0"
        showAll={showAll}
        problem={
          <>
            <p>
              Cho đồ thị biểu diễn không gian trạng thái tìm kiếm từ trạng thái xuất phát S đến trạng thái mục tiêu G. Chi phí đường đi thực tế c(u, v) giữa các
              đỉnh kề nhau và giá trị hàm ước lượng h(n) tại mỗi đỉnh được cho trong bảng dưới đây:
            </p>
            <Table
              columns={['Đỉnh n', 'Giá trị h(n)', 'Các cạnh xuất phát từ n và chi phí c(u, v)']}
              rows={[
                ['S', '7', '(S, A): 3, (S, B): 2'],
                ['A', '5', '(A, C): 4, (A, D): 2'],
                ['B', '4', '(B, C): 1, (B, D): 5'],
                ['C', '2', '(C, G): 3'],
                ['D', '3', '(D, G): 4'],
                ['G', '0', 'Đích']
              ]}
            />
            <div className="ne-figcap">Hình vẽ đồ thị tương ứng với bảng (số trên cung = c(u, v), số dưới đỉnh = h(n)):</div>
            <AStarGraphSVG graph={Q2_GRAPH} highlightPath={showAll ? ['S', 'B', 'C', 'G'] : []} />
            <ol className="ne-reqs">
              <li>
                <b>(1.5 điểm)</b> Áp dụng thuật toán A* Search để tìm đường đi từ S đến G. Trình bày chi tiết từng bước phát triển nút, ghi rõ trạng thái của tập
                OPEN (kèm giá trị g(n), h(n), f(n) = g(n) + h(n)) và tập CLOSED.
              </li>
              <li>
                <b>(0.5 điểm)</b> Cho biết đường đi tối ưu tìm được và tổng chi phí g(G) tương ứng.
              </li>
            </ol>
          </>
        }
      >
        <Part label="1) Chạy A*" points="1.5">
          <Formula>f(n) = g(n) + h(n) — luôn lấy ra khỏi OPEN nút có f nhỏ nhất; kiểm tra đích khi LẤY RA, không phải khi sinh.</Formula>
          <Table
            columns={['Bước', 'Nút lấy ra (f nhỏ nhất)', 'Sinh nút con: g, h, f', 'OPEN sau bước — n(g, h, f)', 'CLOSED']}
            rows={[
              ['0', '—', 'Khởi tạo: g(S) = 0, h(S) = 7, f(S) = 7', 'S(0, 7, 7)', '∅'],
              ['1', 'S (f = 7)', 'A: g = 0 + 3 = 3, h = 5, f = 8; B: g = 0 + 2 = 2, h = 4, f = 6', 'B(2, 4, 6), A(3, 5, 8)', '{S}'],
              ['2', 'B (f = 6)', 'C: g = 2 + 1 = 3, h = 2, f = 5; D: g = 2 + 5 = 7, h = 3, f = 10', 'C(3, 2, 5), A(3, 5, 8), D(7, 3, 10)', '{S, B}'],
              ['3', 'C (f = 5)', 'G: g = 3 + 3 = 6, h = 0, f = 6', 'G(6, 0, 6), A(3, 5, 8), D(7, 3, 10)', '{S, B, C}'],
              ['4', 'G (f = 6)', 'G là đích ⇒ DỪNG', 'A(3, 5, 8), D(7, 3, 10)', '{S, B, C, G}']
            ]}
            highlight={[4]}
          />
        </Part>
        <Part label="2) Kết quả" points="0.5">
          <Answer>
            Đường đi tối ưu: <b>S → B → C → G</b>, tổng chi phí <b>g(G) = 2 + 1 + 3 = 6</b>.
          </Answer>
          <Table
            columns={['Kiểm tra các đường đi khác', 'Chi phí']}
            rows={[
              ['S → A → D → G', '3 + 2 + 4 = 9'],
              ['S → A → C → G', '3 + 4 + 3 = 10'],
              ['S → B → D → G', '2 + 5 + 4 = 11'],
              ['S → B → C → G', '2 + 1 + 3 = 6 (nhỏ nhất)']
            ]}
            highlight={[3]}
          />
          <Tip warn>
            Lưu ý thêm: chi phí thật từ S đến G là 6 nhưng h(S) = 7 &gt; 6, nên nói chặt chẽ thì h không admissible tại S. Kết quả vẫn tối ưu vì S là nút gốc,
            được mở rộng ngay đầu tiên. Các đỉnh còn lại đều có h(n) ≤ chi phí thật: A 5 ≤ 6, B 4 ≤ 4, C 2 ≤ 3, D 3 ≤ 4.
          </Tip>
        </Part>
      </Question>

      {/* ===== CÂU 3 ===== */}
      <Question
        no={3}
        topic="Monte Carlo Tree Search — UCT"
        points="1.5"
        showAll={showAll}
        problem={
          <ol className="ne-reqs">
            <li>
              <b>(0.75 điểm)</b> Nêu tên và giải thích ngắn gọn mục đích của <b>4 bước chính</b> trong thuật toán Tìm kiếm cây Monte Carlo (Monte Carlo Tree Search
              — MCTS).
            </li>
            <li>
              <b>(0.75 điểm)</b> Trong giai đoạn <b>Selection</b> của MCTS, xét nút cha N đã trải qua {M('N_{visits} = 50')} lượt duyệt. Nút N hiện có 2 nút con{' '}
              {M('C_1')} và {M('C_2')} với số liệu ghi nhận như sau:
              <ul className="fr-list">
                <li>Nút {M('C_1')}: số lần duyệt {M('n_1 = 35')}, số trận thắng {M('w_1 = 21')}.</li>
                <li>Nút {M('C_2')}: số lần duyệt {M('n_2 = 15')}, số trận thắng {M('w_2 = 10')}.</li>
              </ul>
              Sử dụng công thức UCT (Upper Confidence Bound applied to Trees):
              <Formula>{M('UCT(S_i) = w_i / n_i + c · √( ln N_{visits} / n_i )')}</Formula>
              với hằng số khám phá c = √2 ≈ 1.414. Hãy tính giá trị UCT({M('C_1')}) và UCT({M('C_2')}), từ đó cho biết nút con nào sẽ được thuật toán chọn để đi
              tiếp. (Cho biết ln(50) ≈ 3.9120)
            </li>
          </ol>
        }
      >
        <Part label="1) 4 bước của MCTS" points="0.75">
          <Table
            columns={['Bước', 'Làm gì', 'Mục đích']}
            rows={[
              ['1. Selection (Chọn)', 'Từ gốc, đi xuống cây bằng cách chọn nút con có UCT lớn nhất cho tới một nút chưa mở rộng hết.', 'Cân bằng khai thác (nút đang thắng nhiều) và khám phá (nút ít được thử).'],
              ['2. Expansion (Mở rộng)', 'Thêm một (hoặc vài) nút con mới vào cây tại nút vừa chọn.', 'Phát triển dần cây tìm kiếm sang nước đi chưa thử.'],
              ['3. Simulation / Playout (Mô phỏng)', 'Từ nút mới, chơi ngẫu nhiên đến hết ván.', 'Ước lượng nhanh giá trị nút mà không cần hàm đánh giá.'],
              ['4. Backpropagation (Lan truyền ngược)', 'Cập nhật số lần duyệt n và số trận thắng w cho mọi nút trên đường từ nút mới về gốc.', 'Thống kê chính xác dần để lần Selection sau chọn tốt hơn.']
            ]}
          />
        </Part>
        <Part label="2) Tính UCT" points="0.75">
          <Bullets
            items={[
              'UCT(C_1) = 21/35 + 1.414 · √(3.9120 / 35) = 0.6 + 1.414 · √0.11177 = 0.6 + 1.414 · 0.3343 = 0.6 + 0.4728 ≈ 1.0728',
              'UCT(C_2) = 10/15 + 1.414 · √(3.9120 / 15) = 0.6667 + 1.414 · √0.2608 = 0.6667 + 1.414 · 0.5107 = 0.6667 + 0.7222 ≈ 1.3889'
            ]}
          />
          <Answer>
            UCT({M('C_2')}) ≈ 1.3889 &gt; UCT({M('C_1')}) ≈ 1.0728 ⇒ thuật toán chọn <b>nút {M('C_2')}</b> để đi tiếp.
          </Answer>
          <Tip>
            Giải thích: {M('C_2')} vừa có tỉ lệ thắng cao hơn (0.667 &gt; 0.6), vừa ít được duyệt hơn (15 &lt; 35) nên phần khám phá lớn hơn (0.722 &gt; 0.473).
          </Tip>
        </Part>
      </Question>

      {/* ===== CÂU 4 ===== */}
      <Question
        no={4}
        topic="CSP — Backtracking + Forward Checking"
        points="1.5"
        showAll={showAll}
        problem={
          <>
            <p>
              Xét bài toán tô màu bản đồ cho 3 khu vực {M('X_1, X_2, X_3')}:
            </p>
            <ul className="fr-list">
              <li>
                <b>Tập biến:</b> V = {'{'}
                {M('X_1, X_2, X_3')}
                {'}'}
              </li>
              <li>
                <b>Miền giá trị:</b> {M('D_1 = D_2 = D_3')} = {'{'}Đỏ, Xanh, Vàng{'}'}
              </li>
              <li>
                <b>Ràng buộc:</b> Hai khu vực kề nhau không được tô cùng màu: {M('X_1')} kề {M('X_2')} ⇒ {M('X_1 ≠ X_2')}; {M('X_2')} kề {M('X_3')} ⇒{' '}
                {M('X_2 ≠ X_3')}; {M('X_1')} kề {M('X_3')} ⇒ {M('X_1 ≠ X_3')}.
              </li>
            </ul>
            <ColorGraph />
            <p>
              <b>Yêu cầu:</b> Trình bày quá trình chạy thuật toán Backtracking search kết hợp kỹ thuật Forward checking để tìm 1 lời giải cho bài toán. Giả sử thứ
              tự chọn biến là {M('X_1 → X_2 → X_3')} và thứ tự chọn màu là Đỏ → Xanh → Vàng.
            </p>
          </>
        }
      >
        <Formula>Forward Checking: mỗi khi gán một biến, xóa giá trị vừa gán khỏi miền của các biến CHƯA GÁN kề với nó; miền nào rỗng ⇒ quay lui ngay.</Formula>
        <Table
          columns={['Bước', 'Hành động', 'D(X_1)', 'D(X_2)', 'D(X_3)']}
          rows={[
            ['0', 'Khởi tạo', '{Đỏ, Xanh, Vàng}', '{Đỏ, Xanh, Vàng}', '{Đỏ, Xanh, Vàng}'],
            ['1', 'Gán X_1 = Đỏ (màu đầu tiên). FC: xóa Đỏ khỏi D(X_2), D(X_3) vì X_2, X_3 kề X_1', 'Đỏ', '{Xanh, Vàng}', '{Xanh, Vàng}'],
            ['2', 'Gán X_2 = Xanh (màu đầu tiên còn trong miền). FC: xóa Xanh khỏi D(X_3) vì X_3 kề X_2', 'Đỏ', 'Xanh', '{Vàng}'],
            ['3', 'Gán X_3 = Vàng (giá trị duy nhất còn lại). Đã gán đủ 3 biến ⇒ DỪNG', 'Đỏ', 'Xanh', 'Vàng']
          ]}
          highlight={[3]}
        />
        <Bullets
          items={[
            'Sau mỗi bước không có miền nào bị rỗng ⇒ không phải quay lui (backtrack) lần nào.',
            'Kiểm tra: X_1 ≠ X_2 (Đỏ ≠ Xanh), X_2 ≠ X_3 (Xanh ≠ Vàng), X_1 ≠ X_3 (Đỏ ≠ Vàng) ⇒ thỏa mãn mọi ràng buộc.'
          ]}
        />
        <Answer>
          Lời giải: <b>{M('X_1')} = Đỏ, {M('X_2')} = Xanh, {M('X_3')} = Vàng</b>.
        </Answer>
      </Question>

      {/* ===== CÂU 5 ===== */}
      <Question
        no={5}
        topic="Game đối kháng — Minimax & Alpha-Beta"
        points="1.5"
        showAll={showAll}
        problem={
          <>
            <p>Cho cây trò chơi 2 người chơi tổng bằng 0 có cấu trúc như sau:</p>
            <ul className="fr-list">
              <li>Nút gốc A là nút MAX.</li>
              <li>Nút A có 2 nút con là B và C (tầng nút MIN).</li>
              <li>Nút B có 2 nút lá: D = 5, E = 8.</li>
              <li>Nút C có 3 nút lá: F = 3, G = 9, H = 1.</li>
            </ul>
            <AlphaBetaTree tree={{ blank: true, caption: 'Hình vẽ cây trò chơi của đề', root: Q5_ROOT, gap: 72 }} />
            <ol className="ne-reqs">
              <li>
                <b>(0.75 điểm)</b> Tính giá trị Minimax tại các nút B, C và nút gốc A. Cho biết người chơi MAX sẽ chọn nước đi sang nút con nào.
              </li>
              <li>
                <b>(0.75 điểm)</b> Thực hiện thuật toán Alpha-Beta Pruning duyệt các nút từ trái sang phải. Trình bày chi tiết các giá trị (α, β) được cập nhật
                tại từng bước. Cho biết có nhánh/nút lá nào bị cắt tỉa hay không và giải thích rõ điều kiện cắt tỉa.
              </li>
            </ol>
          </>
        }
      >
        <Part label="1) Minimax" points="0.75">
          <Bullets items={['B (MIN) = min(5, 8) = 5', 'C (MIN) = min(3, 9, 1) = 1', 'A (MAX) = max(5, 1) = 5']} />
          <AlphaBetaTree tree={{ minimax: true, caption: 'Giá trị Minimax', root: Q5_ROOT, gap: 72 }} />
          <Answer>
            A = 5 ⇒ MAX chọn nước đi sang <b>nút B</b>.
          </Answer>
        </Part>
        <Part label="2) Alpha-Beta (trái → phải)" points="0.75">
          <Table
            columns={['Bước', 'Nút đang xét', 'Cập nhật', '(α, β) tại nút']}
            rows={[
              ['1', 'A (MAX)', 'Khởi tạo', '(−∞, +∞)'],
              ['2', 'B (MIN)', 'Nhận (α, β) từ A', '(−∞, +∞)'],
              ['3', 'Lá D = 5', 'Tại B: β = min(+∞, 5) = 5. α < β ⇒ xét tiếp', '(−∞, 5)'],
              ['4', 'Lá E = 8', 'Tại B: β = min(5, 8) = 5 ⇒ B = 5, trả về A', '(−∞, 5)'],
              ['5', 'A (MAX)', 'α = max(−∞, 5) = 5', '(5, +∞)'],
              ['6', 'C (MIN)', 'Nhận (α, β) từ A', '(5, +∞)'],
              ['7', 'Lá F = 3', 'Tại C: β = min(+∞, 3) = 3 ⇒ α = 5 ≥ β = 3 ⇒ CẮT G, H', '(5, 3)'],
              ['8', 'A (MAX)', 'C trả về ≤ 3; α = max(5, 3) = 5 ⇒ A = 5', '(5, +∞)']
            ]}
            highlight={[6]}
          />
          <AlphaBetaTree tree={{ caption: 'Cây sau khi chạy Alpha-Beta', root: Q5_ROOT, gap: 72 }} />
          <Answer>
            Có cắt tỉa: <b>2 nút lá G = 9 và H = 1</b> (thuộc nhánh C) bị cắt. A = 5, MAX vẫn chọn B, giống kết quả Minimax.
          </Answer>
          <Tip>
            Điều kiện cắt tỉa: tại một nút, nếu <b>α ≥ β</b> thì bỏ qua các con còn lại. Ở đây C là nút MIN, sau lá F thì C ≤ 3. MAX ở A đã chắc chắn có 5 từ
            nhánh B (α = 5), nên MAX không bao giờ chọn C. Dù G, H có giá trị bao nhiêu thì C cũng chỉ nhỏ hơn hoặc bằng 3, nên không cần xét.
          </Tip>
        </Part>
      </Question>

      {/* ===== CÂU 6 ===== */}
      <Question
        no={6}
        topic="Học máy — Naïve Bayes"
        points="2.0"
        showAll={showAll}
        problem={
          <>
            <p>
              Cho tập dữ liệu huấn luyện gồm 6 hồ sơ ứng viên tuyển dụng với 2 thuộc tính dự báo: <b>KinhNghiem</b> ({'{'}Cao, Thấp{'}'}) và <b>BangCap</b> (
              {'{'}Tốt, Trung bình{'}'}), cùng thuộc tính phân lớp <b>TuyenDung</b> ({'{'}Nhận, Từ chối{'}'}):
            </p>
            <Table
              columns={['STT', 'KinhNghiem', 'BangCap', 'TuyenDung']}
              rows={[
                ['1', 'Cao', 'Tốt', 'Nhận'],
                ['2', 'Cao', 'Tốt', 'Nhận'],
                ['3', 'Thấp', 'Trung bình', 'Nhận'],
                ['4', 'Thấp', 'Trung bình', 'Từ chối'],
                ['5', 'Thấp', 'Tốt', 'Từ chối'],
                ['6', 'Cao', 'Trung bình', 'Từ chối']
              ]}
            />
            <p>
              <b>Yêu cầu:</b> Sử dụng thuật toán phân lớp Naive Bayes:
            </p>
            <ol className="ne-reqs">
              <li>
                <b>(1.0 điểm)</b> Tính xác suất tiên định P(Nhận), P(Từ chối) và tất cả các xác suất có điều kiện P(KinhNghiem | TuyenDung), P(BangCap |
                TuyenDung) cần thiết cho mẫu hồ sơ mới X = (KinhNghiem = Cao, BangCap = Tốt).
              </li>
              <li>
                <b>(1.0 điểm)</b> Tính điểm số xác suất hậu định chưa chuẩn hóa P(X | Nhận)·P(Nhận) và P(X | Từ chối)·P(Từ chối). Từ đó chuẩn hóa thành xác suất
                phần trăm (%) và đưa ra kết luận phân lớp cho hồ sơ X.
              </li>
            </ol>
          </>
        }
      >
        <Part label="1) Xác suất tiên định & có điều kiện" points="1.0">
          <Formula>Lớp dự đoán = argmax P(c) · P(KinhNghiem = Cao | c) · P(BangCap = Tốt | c)</Formula>
          <Bullets
            items={[
              'Lớp Nhận: hồ sơ 1, 2, 3 ⇒ 3 hồ sơ. Lớp Từ chối: hồ sơ 4, 5, 6 ⇒ 3 hồ sơ.',
              'P(Nhận) = 3/6 = 0.5; P(Từ chối) = 3/6 = 0.5'
            ]}
          />
          <Table
            columns={['Xác suất có điều kiện', 'Đếm', 'Giá trị']}
            rows={[
              ['P(KinhNghiem = Cao | Nhận)', 'Hồ sơ 1, 2 trong 3 hồ sơ Nhận', '2/3 ≈ 0.6667'],
              ['P(BangCap = Tốt | Nhận)', 'Hồ sơ 1, 2 trong 3 hồ sơ Nhận', '2/3 ≈ 0.6667'],
              ['P(KinhNghiem = Cao | Từ chối)', 'Hồ sơ 6 trong 3 hồ sơ Từ chối', '1/3 ≈ 0.3333'],
              ['P(BangCap = Tốt | Từ chối)', 'Hồ sơ 5 trong 3 hồ sơ Từ chối', '1/3 ≈ 0.3333']
            ]}
          />
        </Part>
        <Part label="2) Điểm hậu định & kết luận" points="1.0">
          <Bullets
            items={[
              'P(X | Nhận) · P(Nhận) = 2/3 · 2/3 · 0.5 = 4/9 · 0.5 = 2/9 ≈ 0.2222',
              'P(X | Từ chối) · P(Từ chối) = 1/3 · 1/3 · 0.5 = 1/9 · 0.5 = 1/18 ≈ 0.0556',
              'Tổng = 2/9 + 1/18 = 5/18 ≈ 0.2778',
              'P(Nhận | X) = 0.2222 / 0.2778 = 0.8 = 80%; P(Từ chối | X) = 0.0556 / 0.2778 = 0.2 = 20%'
            ]}
          />
          <Answer>
            80% &gt; 20% ⇒ hồ sơ X = (Cao, Tốt) được phân lớp <b>Nhận</b>.
          </Answer>
        </Part>
      </Question>
    </div>
  );
}

/* ==================== 6 ĐỀ MỚI (sinh từ dữ liệu newExams.js) ==================== */
// Hỗ trợ <b>…</b>, &lt; &gt; trong chuỗi; phần còn lại đi qua renderMath (chỉ số dưới/trên).
function Rich({ text }) {
  const s = String(text).replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const parts = s.split(/(<b>[\s\S]*?<\/b>)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('<b>') ? <b key={i}>{M(p.slice(3, -4))}</b> : <React.Fragment key={i}>{M(p)}</React.Fragment>
      )}
    </>
  );
}

function RichTable({ columns, rows, highlight = [] }) {
  return (
    <div className="fr-table-wrap">
      <table className="data-table fr-table">
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={i}>
                <Rich text={c} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className={highlight.includes(ri) ? 'fr-row-hl' : ''}>
              {r.map((c, ci) => (
                <td key={ci}>
                  <Rich text={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Blocks({ blocks, solved }) {
  return blocks.map((b, i) => {
    switch (b.t) {
      case 'p':
        return (
          <p key={i}>
            <Rich text={b.text} />
          </p>
        );
      case 'caption':
        return (
          <div key={i} className="ne-figcap">
            <Rich text={b.text} />
          </div>
        );
      case 'list':
        return (
          <ul key={i} className="fr-list">
            {b.items.map((t, j) => (
              <li key={j}>
                <Rich text={t} />
              </li>
            ))}
          </ul>
        );
      case 'reqs':
        return (
          <ol key={i} className="ne-reqs">
            {b.items.map((t, j) => (
              <li key={j}>
                <Rich text={t} />
              </li>
            ))}
          </ol>
        );
      case 'table':
        return <RichTable key={i} {...b} />;
      case 'graph':
        return <AStarGraphSVG key={i} graph={b.graph} highlightPath={solved ? b.path : []} />;
      case 'tree':
        return <AlphaBetaTree key={i} tree={b.tree} />;
      case 'board':
        return (
          <div key={i} style={{ margin: '8px 0' }}>
            {b.boards.map((x, j) => (
              <QueensBoard key={j} state={x.state} title={x.title} showAttacks={x.attacks} highlightCol={x.col} />
            ))}
          </div>
        );
      case 'formula':
        return (
          <Formula key={i}>
            <Rich text={b.text} />
          </Formula>
        );
      case 'answer':
        return (
          <Answer key={i}>
            <Rich text={b.text} />
          </Answer>
        );
      case 'tip':
        return (
          <Tip key={i} warn={b.warn}>
            <Rich text={b.text} />
          </Tip>
        );
      case 'part':
        return (
          <Part key={i} label={b.label} points={b.points}>
            <Blocks blocks={b.blocks} solved={solved} />
          </Part>
        );
      default:
        return null;
    }
  });
}

function DataQuestion({ q, showAll }) {
  return (
    <Question no={q.no} topic={q.topic} points={q.points} showAll={showAll} problem={(shown) => <Blocks blocks={q.problem} solved={shown} />}>
      <Blocks blocks={q.solution} solved />
    </Question>
  );
}

function DataExam({ exam, showAll }) {
  return (
    <div>
      {exam.questions.map((q) => (
        <DataQuestion key={q.no} q={q} showAll={showAll} />
      ))}
    </div>
  );
}

const EXAM_TABS = [
  { id: 'robot', short: 'Đề mẫu', sub: 'Robot cứu hộ hầm', types: ['A*', 'MCTS', 'Backtracking + FC', 'Minimax & Alpha-Beta', 'Naïve Bayes'] },
  ...NEW_EXAMS
];

export default function NewExam() {
  const [showAll, setShowAll] = useState(false);
  const [tab, setTab] = useState(() => new URLSearchParams(window.location.search).get('de') || 'robot');
  const cur = EXAM_TABS.find((t) => t.id === tab) || EXAM_TABS[0];

  return (
    <div className="fr ne">
      <div className="page-header">
        <h1>Đề mới — 6 câu (đề + lời giải chi tiết)</h1>
        <p>
          Mỗi đề 6 câu theo đúng 6 chương thi và thang điểm cô dặn: Tác tử thông minh 1.5 · Tìm kiếm 2 · Tìm kiếm cục bộ / MCTS 1.5 · CSP 1.5 · Game đối kháng
          1.5 · Học máy 2. Các dạng bài trong vd.pdf được chia đều cho các đề.
        </p>
      </div>

      <div className="fr-tabs ne-tabs">
        {EXAM_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`fr-tab ${t.id === cur.id ? 'fr-tab-active' : ''}`}
            onClick={() => {
              setTab(t.id);
              window.scrollTo({ top: 0 });
            }}
          >
            <span>
              <span className="fr-tab-label">
                {t.short}: {t.sub}
              </span>
              <span className="fr-tab-sub">{t.types.join(' · ')}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="ne-bar">
        <span>
          <b>{cur.id === 'robot' ? 'Đề mẫu: Robot kiểm tra và cứu hộ hầm đường bộ' : cur.title}</b> — tự làm trước, sau đó bấm “Xem lời giải” ở từng câu để đối chiếu.
        </span>
        <button type="button" className="ne-toggle ne-toggle-all" onClick={() => setShowAll(!showAll)}>
          {showAll ? <EyeOff size={15} /> : <Eye size={15} />} {showAll ? 'Ẩn tất cả lời giải' : 'Hiện tất cả lời giải'}
        </button>
      </div>

      <div key={cur.id}>{cur.id === 'robot' ? <RobotExam showAll={showAll} /> : <DataExam exam={cur} showAll={showAll} />}</div>
    </div>
  );
}
