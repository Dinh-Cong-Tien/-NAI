import React, { useState } from 'react';
import { Star, BookOpenText, PencilLine, CheckCircle2, Lightbulb, AlertTriangle, Eye, EyeOff } from 'lucide-react';
import { renderMath } from './MathText';

// MỤC MỚI: Trọng tâm vd.pdf
//  • Intelligent Agents — nhồi kiến thức, dễ hiểu, dễ nhớ.
//  • AC-3, Decision Tree, Naïve Bayes, Linear Regression — Lý thuyết trước, sau đó giải chi tiết từng ví dụ trong vd.pdf.
// Mọi con số đã được tính lại bằng code.

const M = (t) => renderMath(t);

/* ---------- Khối giao diện dùng chung ---------- */
function Card({ title, icon, tone = 'theory', children }) {
  return (
    <div className={`fr-card fr-${tone}`}>
      {title && (
        <div className="fr-card-title">
          {icon}
          <span>{title}</span>
        </div>
      )}
      {children}
    </div>
  );
}

function Formula({ children }) {
  return <div className="fr-formula">{children}</div>;
}

function Table({ columns, rows, highlight }) {
  return (
    <div className="fr-table-wrap">
      <table className="data-table fr-table">
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={i}>{M(c)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className={highlight && highlight.includes(ri) ? 'fr-row-hl' : ''}>
              {r.map((cell, ci) => (
                <td key={ci}>{M(String(cell))}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Bullets({ items }) {
  return (
    <ul className="fr-list">
      {items.map((t, i) => (
        <li key={i}>{M(t)}</li>
      ))}
    </ul>
  );
}

function Steps({ steps }) {
  return (
    <ol className="fr-steps">
      {steps.map((s, i) => (
        <li key={i}>
          <div className="fr-step-title">{M(s.title)}</div>
          {s.lines && <Bullets items={s.lines} />}
          {s.table && <Table {...s.table} />}
        </li>
      ))}
    </ol>
  );
}

function Answer({ children }) {
  return (
    <div className="fr-answer">
      <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
      <div>{children}</div>
    </div>
  );
}

function Tip({ children, warn }) {
  return (
    <div className={`fr-tip ${warn ? 'fr-tip-warn' : ''}`}>
      {warn ? <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} /> : <Lightbulb size={16} style={{ flexShrink: 0, marginTop: 2 }} />}
      <div>{children}</div>
    </div>
  );
}

function Example({ no, title, problem, children }) {
  return (
    <div className="fr-example">
      <div className="fr-example-head">
        <span className="fr-example-no">Ví dụ {no}</span>
        <span className="fr-example-title">{M(title)}</span>
      </div>
      <div className="fr-problem">
        <div className="fr-label">
          <PencilLine size={14} /> Đề (trong vd.pdf)
        </div>
        {problem}
      </div>
      <div className="fr-label fr-label-sol">
        <BookOpenText size={14} /> Lời giải chi tiết
      </div>
      {children}
    </div>
  );
}

/* ==================== 1. INTELLIGENT AGENTS ==================== */
function AgentDiagram() {
  return (
    <div className="fr-diagram">
      <div className="fr-env">
        MÔI TRƯỜNG
        <span>(Environment)</span>
      </div>
      <div className="fr-arrow">
        percepts →<small>cảm nhận</small>
      </div>
      <div className="fr-agent">
        <div className="fr-agent-part fr-s">Sensors<small>mắt, tai — NHẬN VÀO</small></div>
        <div className="fr-agent-brain">Agent program<small>hàm tác tử: chuỗi cảm nhận → hành động</small></div>
        <div className="fr-agent-part fr-a">Actuators<small>tay, chân, miệng — TÁC ĐỘNG RA</small></div>
      </div>
      <div className="fr-arrow">
        actions →<small>hành động</small>
      </div>
      <div className="fr-env">
        MÔI TRƯỜNG
        <span>(thay đổi theo hành động)</span>
      </div>
    </div>
  );
}

const PEAS_Q = [
  { k: 'P', name: 'Performance measure', vi: 'Tiêu chí đánh giá', q: 'Làm TỐT là thế nào? (đo được)', ex: 'an toàn, nhanh, tiết kiệm, chính xác, lợi nhuận…', color: '#dc2626' },
  { k: 'E', name: 'Environment', vi: 'Môi trường', q: 'Tác tử hoạt động Ở ĐÂU, gặp những gì?', ex: 'đường sá, xe khác, người đi bộ, thời tiết…', color: '#16a34a' },
  { k: 'A', name: 'Actuators', vi: 'Bộ phận hành động', q: 'Tác tử TÁC ĐỘNG bằng gì?', ex: 'vô lăng, phanh, máy bơm, van, màn hình hiển thị, loa…', color: '#2563eb' },
  { k: 'S', name: 'Sensors', vi: 'Bộ phận cảm biến', q: 'Tác tử NHẬN BIẾT bằng gì?', ex: 'camera, GPS, cảm biến độ ẩm, micro, màn hình cảm ứng…', color: '#9333ea' }
];

const ENV_PAIRS = [
  {
    pair: 'Fully observable  ↔  Partially observable',
    q: 'Cảm biến có thấy TOÀN BỘ trạng thái cần thiết không?',
    left: 'Thấy hết (cờ vua, ô chữ)',
    right: 'Thấy một phần (taxi, poker, robot cảm biến tầm ngắn)',
    clue: '"cảm biến có phạm vi giới hạn", "không thấy", "che khuất", "bài úp" ⇒ Partially'
  },
  {
    pair: 'Single-agent  ↔  Multi-agent',
    q: 'Có tác tử KHÁC ảnh hưởng đến kết quả không?',
    left: 'Một mình (ô chữ, phân tích ảnh)',
    right: 'Nhiều tác tử cạnh tranh/hợp tác (cờ vua, taxi, đèn giao thông phối hợp)',
    clue: '"nhiều bộ điều khiển", "phối hợp", "đối thủ", "xe khác" ⇒ Multi'
  },
  {
    pair: 'Deterministic  ↔  Stochastic',
    q: 'Biết trạng thái + hành động thì kết quả có CHẮC CHẮN không?',
    left: 'Chắc chắn (cờ vua, ô chữ)',
    right: 'Có yếu tố ngẫu nhiên/khó đoán (xúc xắc, giao thông, bệnh nhân)',
    clue: '"khó dự đoán", "ngẫu nhiên", "xúc xắc", "thay đổi bất ngờ" ⇒ Stochastic'
  },
  {
    pair: 'Episodic  ↔  Sequential',
    q: 'Quyết định HIỆN TẠI có ảnh hưởng TƯƠNG LAI không?',
    left: 'Từng lượt độc lập (phân loại ảnh, gắp linh kiện)',
    right: 'Ảnh hưởng về sau (cờ, lái xe, điều chỉnh đèn)',
    clue: '"ảnh hưởng đến tình trạng tiếp theo", "các bước sau" ⇒ Sequential'
  },
  {
    pair: 'Static  ↔  Dynamic',
    q: 'Môi trường có THAY ĐỔI trong lúc tác tử đang suy nghĩ không?',
    left: 'Đứng yên (ô chữ, poker); Semi: cờ có đồng hồ',
    right: 'Thay đổi liên tục (taxi, robot giữa người đi lại)',
    clue: '"con người/vật thể có thể thay đổi vị trí", "lưu lượng thay đổi" ⇒ Dynamic'
  },
  {
    pair: 'Discrete  ↔  Continuous',
    q: 'Trạng thái/hành động/thời gian là đếm được hay liên tục?',
    left: 'Hữu hạn, đếm được (cờ, ô chữ)',
    right: 'Liên tục (tốc độ, góc lái, nhiệt độ)',
    clue: '"tốc độ", "vị trí", "nhiệt độ", "góc" ⇒ Continuous'
  }
];

const AGENT_TYPES = [
  { name: 'Simple Reflex', vi: 'Phản xạ đơn giản', how: 'Chỉ nhìn cảm nhận HIỆN TẠI, dùng luật if–then: a = f(p). Không có bộ nhớ.', ex: 'Robot hút bụi: bẩn thì hút, sạch thì đi sang ô kia.', memo: '"Thấy là làm"' },
  { name: 'Model-based Reflex', vi: 'Phản xạ dựa trên mô hình', how: 'Có TRẠNG THÁI bên trong (bộ nhớ) để theo dõi phần không quan sát được: a = f(p, s).', ex: 'Robot hút bụi nhớ ô nào đã dọn.', memo: '"Có trí nhớ"' },
  { name: 'Goal-based', vi: 'Dựa trên mục tiêu', how: 'Có ĐÍCH cần đạt; tìm kiếm/lập kế hoạch chuỗi hành động tới đích; đánh giá bằng chi phí.', ex: 'Giải puzzle, tìm đường bằng A*.', memo: '"Có đích đến"' },
  { name: 'Utility-based', vi: 'Dựa trên lợi ích', how: 'Dùng hàm hữu dụng U(s) để chọn hành động có lợi ích kỳ vọng lớn nhất khi nhiều mục tiêu xung đột/bất định.', ex: 'Taxi cân nhắc nhanh – an toàn – rẻ.', memo: '"Đến đích tốt nhất"' },
  { name: 'Learning', vi: 'Có khả năng học', how: '4 phần: Performance element (chọn hành động), Critic (đánh giá), Learning element (cải tiến), Problem generator (khám phá). Cả 4 loại trên đều nâng cấp thành Learning agent được.', ex: 'Tác tử tự cải thiện nhờ phản hồi.', memo: '"Càng làm càng giỏi"' }
];

const QUIZ = [
  { q: 'Màn hình HIỂN THỊ chẩn đoán là Sensor hay Actuator?', a: 'Actuator — tác tử dùng nó để tác động (đưa thông tin) ra ngoài.' },
  { q: 'Màn hình CẢM ỨNG để bệnh nhân nhập triệu chứng là gì?', a: 'Sensor — tác tử dùng nó để nhận thông tin vào.' },
  { q: 'Robot vệ sinh có cảm biến tầm ngắn, người đi lại liên tục ⇒ 2 đặc tính?', a: 'Partially Observable (không thấy toàn bộ) và Dynamic (môi trường thay đổi khi robot đang xử lý).' },
  { q: 'Nhiều đèn giao thông phối hợp, quyết định ảnh hưởng về sau, lưu lượng khó đoán ⇒ 3 đặc tính?', a: 'Multi-agent, Sequential, Stochastic.' },
  { q: 'Môi trường khó nhất gồm những đặc tính nào?', a: 'Partially observable, Multi-agent, Stochastic, Sequential, Dynamic, Continuous (VD: taxi tự hành).' },
  { q: 'Bước ĐẦU TIÊN khi thiết kế một tác tử là gì?', a: 'Xác định PEAS đầy đủ nhất có thể.' },
  { q: 'Tác tử hợp lý (rational agent) chọn hành động thế nào?', a: 'Chọn hành động được kỳ vọng tối đa hóa thước đo hiệu năng, dựa trên chuỗi cảm nhận và tri thức có sẵn.' },
  { q: 'Agent = ? + ?', a: 'Agent = Architecture (thiết bị có cảm biến, bộ chấp hành) + Program (chương trình cài đặt hàm tác tử).' }
];

function QuizCard({ q, a }) {
  const [show, setShow] = useState(false);
  return (
    <button type="button" className={`fr-quiz ${show ? 'fr-quiz-open' : ''}`} onClick={() => setShow((v) => !v)}>
      <div className="fr-quiz-q">
        {show ? <EyeOff size={15} /> : <Eye size={15} />} {q}
      </div>
      {show ? <div className="fr-quiz-a">{a}</div> : <div className="fr-quiz-hint">Bấm để xem đáp án</div>}
    </button>
  );
}

function AgentsTab() {
  return (
    <>
      <Card title="1. Tác tử là gì? — nhớ bằng 1 hình" icon={<Star size={17} />}>
        <AgentDiagram />
        <div className="fr-grid-2">
          <div>
            <Bullets
              items={[
                'Agent (tác tử): thực thể CẢM NHẬN môi trường qua Sensors và TÁC ĐỘNG lên môi trường qua Actuators.',
                'Agent function (hàm tác tử): ánh xạ chuỗi cảm nhận → hành động.'
              ]}
            />
            <div className="fr-func">
              <div className="fr-func-title">VD: Robot hút bụi 2 ô A, B</div>
              <div className="fr-func-head">
                <span>Cảm nhận [vị trí, trạng thái]</span>
                <span />
                <span>Hành động</span>
              </div>
              {[
                ['A', 'Dirty', 'Suck', 'hút bụi'],
                ['A', 'Clean', 'Right', 'sang phải (qua ô B)'],
                ['B', 'Dirty', 'Suck', 'hút bụi'],
                ['B', 'Clean', 'Left', 'sang trái (qua ô A)']
              ].map(([loc, st, act, vi]) => (
                <div key={loc + st} className="fr-func-row">
                  <span className="fr-func-in">
                    [{loc}, <b className={st === 'Dirty' ? 'fr-dirty' : 'fr-clean'}>{st}</b>]
                  </span>
                  <span className="fr-func-arrow">→</span>
                  <span className="fr-func-out">
                    <b>{act}</b> <small>({vi})</small>
                  </span>
                </div>
              ))}
              <div className="fr-func-note">Quy luật: ô đang bẩn thì hút; ô sạch thì di chuyển sang ô còn lại.</div>
            </div>
            <Bullets items={['Agent program: cài đặt cụ thể của hàm tác tử, chạy trên Architecture ⇒ Agent = Architecture + Program.']} />
          </div>
          <Bullets
            items={[
              'Rational agent (tác tử hợp lý): chọn hành động được kỳ vọng TỐI ĐA HÓA thước đo hiệu năng, dựa trên chuỗi cảm nhận và tri thức có sẵn.',
              'Autonomous agent (tác tử tự trị): dựa vào KINH NGHIỆM của chính nó, không chỉ dựa vào tri thức người thiết kế cài sẵn.',
              'Bước đầu tiên khi thiết kế tác tử: xác định PEAS đầy đủ nhất có thể.'
            ]}
          />
        </div>
      </Card>

      <Card title="2. PEAS — 4 câu hỏi là làm được bài" icon={<Star size={17} />}>
        <div className="fr-peas">
          {PEAS_Q.map((p) => (
            <div key={p.k} className="fr-peas-item" style={{ borderTopColor: p.color }}>
              <div className="fr-peas-k" style={{ background: p.color }}>
                {p.k}
              </div>
              <div className="fr-peas-name">{p.name}</div>
              <div className="fr-peas-vi">{p.vi}</div>
              <div className="fr-peas-q">❓ {p.q}</div>
              <div className="fr-peas-ex">VD: {p.ex}</div>
            </div>
          ))}
        </div>
        <Tip>
          <b>Mẹo nhớ A và S:</b> <b>S = giác quan</b> (mắt, tai, da — thứ đưa thông tin VÀO tác tử); <b>A = tay chân, miệng</b> (thứ tác tử dùng để
          làm thay đổi bên NGOÀI). Màn hình <i>hiển thị</i> là A, màn hình <i>cảm ứng</i>/bàn phím/micro là S.
        </Tip>
        <Tip warn>
          <b>Lỗi hay mất điểm:</b> ghi P chung chung như "tốt", "hiệu quả" ⇒ phải ghi tiêu chí ĐO ĐƯỢC (độ ẩm phù hợp, tiết kiệm nước, an toàn, thời gian…);
          nhầm A với S; liệt kê quá ít (mỗi ô nên có 3–4 ý).
        </Tip>
        <h4 className="fr-h4">Bài mẫu cô cho trong vd.pdf — Hệ thống tưới cây thông minh</h4>
        <Table
          columns={['Thành phần', 'Nội dung']}
          rows={[
            ['P — Performance Measure', 'Đảm bảo độ ẩm phù hợp, tiết kiệm nước và điện'],
            ['E — Environment', 'Vườn cây, đất, nguồn nước, thời tiết'],
            ['A — Actuators', 'Máy bơm, van nước, hệ thống tưới'],
            ['S — Sensors', 'Cảm biến độ ẩm, nhiệt độ, lượng mưa']
          ]}
        />
        <h4 className="fr-h4">Các bảng PEAS trong bài giảng (nên thuộc để áp dụng)</h4>
        <Table
          columns={['Tác tử', 'P', 'E', 'A', 'S']}
          rows={[
            ['Taxi tự hành', 'An toàn, nhanh, đúng luật, thoải mái, tối đa lợi nhuận', 'Đường sá, xe khác, cảnh sát, người đi bộ, khách, thời tiết', 'Vô lăng, ga, phanh, xi-nhan, còi, màn hình, giọng nói', 'Camera, radar, đồng hồ tốc độ, GPS, cảm biến động cơ, gia tốc kế, micro, màn hình cảm ứng'],
            ['Chẩn đoán y khoa', 'Bệnh nhân khỏe, giảm chi phí, tránh kiện tụng', 'Bệnh nhân, bệnh viện, nhân viên', 'Hiển thị câu hỏi, xét nghiệm, chẩn đoán, điều trị', 'Nhập triệu chứng & kết quả qua màn hình cảm ứng/giọng nói'],
            ['Phân tích ảnh vệ tinh', 'Phân loại đúng ảnh', 'Đường truyền ảnh từ vệ tinh', 'Hiển thị kết quả phân loại', 'Mảng điểm ảnh màu (camera)'],
            ['Robot gắp linh kiện', 'Tỷ lệ linh kiện vào đúng thùng', 'Băng chuyền, linh kiện, thùng', 'Cánh tay khớp nối, bàn kẹp', 'Camera, cảm biến góc khớp'],
            ['Điều khiển lọc dầu', 'Độ tinh khiết, sản lượng, an toàn', 'Nhà máy, nguyên liệu, người vận hành', 'Van, bơm, bộ gia nhiệt, màn hình', 'Cảm biến nhiệt độ, áp suất, hóa chất'],
            ['Gia sư tiếng Anh', 'Tối đa điểm của học viên', 'Học viên, đơn vị kiểm tra', 'Hiển thị bài tập, gợi ý, sửa lỗi', 'Bàn phím nhập bài làm']
          ]}
        />
      </Card>

      <Card title="3. Phân loại môi trường — 6 cặp, mỗi cặp 1 câu hỏi" icon={<Star size={17} />}>
        <div className="fr-env-grid">
          {ENV_PAIRS.map((e, i) => (
            <div key={i} className="fr-env-card">
              <div className="fr-env-pair">
                {i + 1}. {e.pair}
              </div>
              <div className="fr-env-q">❓ {e.q}</div>
              <div className="fr-env-lr">
                <span className="fr-env-left">{e.left}</span>
                <span className="fr-env-right">{e.right}</span>
              </div>
              <div className="fr-env-clue">🔎 Dấu hiệu trong đề: {e.clue}</div>
            </div>
          ))}
        </div>
        <Tip>
          <b>Câu thần chú môi trường KHÓ NHẤT</b> (taxi tự hành): <b>Partially – Multi – Stochastic – Sequential – Dynamic – Continuous</b>. Gặp đề
          "tác tử ngoài đời thực" thì thường rơi vào vế bên phải.
        </Tip>
        <h4 className="fr-h4">Cách trình bày cô dùng (2 bài mẫu trong vd.pdf)</h4>
        <div className="fr-grid-2">
          <div className="fr-mini">
            <b>Robot vệ sinh tòa nhà</b> — cảm biến phạm vi giới hạn; con người, vật thể thay đổi vị trí.
            <Bullets
              items={[
                'Partially Observable: Robot không quan sát được toàn bộ môi trường.',
                'Dynamic: Môi trường có thể thay đổi trong khi robot đang xử lý thông tin.'
              ]}
            />
          </div>
          <div className="fr-mini">
            <b>Quản lý giao thông thông minh</b> — nhiều bộ điều khiển phối hợp; quyết định ảnh hưởng về sau; lưu lượng khó đoán.
            <Bullets
              items={[
                'Multi-agent: Nhiều tác tử cùng phối hợp điều khiển giao thông.',
                'Sequential: Quyết định hiện tại ảnh hưởng đến trạng thái tương lai.',
                'Stochastic: Kết quả hành động chịu ảnh hưởng của các yếu tố khó dự đoán.'
              ]}
            />
          </div>
        </div>
        <Tip>Công thức trả lời 1 ý = <b>KẾT LUẬN</b> + <b>":"</b> + <b>1 câu lý do bám vào chi tiết của đề</b>.</Tip>
        <h4 className="fr-h4">Bảng phân loại môi trường trong bài giảng</h4>
        <Table
          columns={['Môi trường', 'Observable', 'Agents', 'Deterministic', 'Episodic', 'Static', 'Discrete']}
          rows={[
            ['Giải ô chữ', 'Fully', 'Single', 'Deterministic', 'Sequential', 'Static', 'Discrete'],
            ['Cờ vua có đồng hồ', 'Fully', 'Multi', 'Deterministic', 'Sequential', 'Semi', 'Discrete'],
            ['Poker', 'Partially', 'Multi', 'Stochastic', 'Sequential', 'Static', 'Discrete'],
            ['Backgammon', 'Fully', 'Multi', 'Stochastic', 'Sequential', 'Static', 'Discrete'],
            ['Lái taxi', 'Partially', 'Multi', 'Stochastic', 'Sequential', 'Dynamic', 'Continuous'],
            ['Chẩn đoán y khoa', 'Partially', 'Single', 'Stochastic', 'Sequential', 'Dynamic', 'Continuous'],
            ['Phân tích ảnh', 'Fully', 'Single', 'Deterministic', 'Episodic', 'Semi', 'Continuous'],
            ['Robot gắp linh kiện', 'Partially', 'Single', 'Stochastic', 'Episodic', 'Dynamic', 'Continuous'],
            ['Điều khiển lọc dầu', 'Partially', 'Single', 'Stochastic', 'Sequential', 'Dynamic', 'Continuous'],
            ['Gia sư tiếng Anh', 'Partially', 'Multi', 'Stochastic', 'Sequential', 'Dynamic', 'Discrete']
          ]}
        />
      </Card>

      <Card title="4. Năm loại tác tử — từ đơn giản đến thông minh" icon={<Star size={17} />}>
        <div className="fr-ladder">
          {AGENT_TYPES.map((t, i) => (
            <div key={i} className="fr-ladder-item">
              <div className="fr-ladder-no">{i + 1}</div>
              <div className="fr-ladder-body">
                <div className="fr-ladder-name">
                  {t.name} <span>— {t.vi}</span> <em>{t.memo}</em>
                </div>
                <div>{M(t.how)}</div>
                <div className="fr-ladder-ex">VD: {t.ex}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="5. Tự kiểm tra nhanh (bấm vào thẻ để xem đáp án)" icon={<Star size={17} />}>
        <div className="fr-quiz-grid">
          {QUIZ.map((c, i) => (
            <QuizCard key={i} {...c} />
          ))}
        </div>
      </Card>
    </>
  );
}

/* ==================== 2. AC-3 ==================== */
function AC3Tab() {
  return (
    <>
      <Card title="Lý thuyết: Arc Consistency (nhất quán cung)" icon={<BookOpenText size={17} />}>
        <Bullets
          items={[
            'Cung (X, Y) là một cạnh CÓ HƯỚNG của đồ thị ràng buộc. Mỗi ràng buộc giữa X và Y cho 2 cung: (X, Y) và (Y, X).',
            'Cung (X, Y) nhất quán ⇔ với MỌI giá trị x ∈ D(X) đều tồn tại ít nhất một y ∈ D(Y) thỏa ràng buộc giữa X và Y (y gọi là giá trị hỗ trợ của x).',
            'Nếu x không có giá trị hỗ trợ nào trong D(Y) ⇒ xóa x khỏi D(X). Chỉ xóa ở biến ĐẦU cung (X), không đụng tới D(Y).'
          ]}
        />
        <Formula>
          REVISE(X, Y): revised ← false; với mỗi x ∈ D(X): nếu không có y ∈ D(Y) thỏa ràng buộc ⇒ xóa x khỏi D(X), revised ← true; trả về revised.
        </Formula>
        <h4 className="fr-h4">Thuật toán AC-3</h4>
        <Steps
          steps={[
            { title: 'Bước 1: Đưa TẤT CẢ các cung (cả hai chiều) vào hàng đợi.' },
            { title: 'Bước 2: Lấy cung (X_i, X_j) ở đầu hàng đợi, gọi REVISE(X_i, X_j).' },
            {
              title: 'Bước 3: Nếu D(X_i) bị thay đổi:',
              lines: [
                'Nếu D(X_i) rỗng ⇒ trả về FALSE (bài toán vô nghiệm).',
                'Ngược lại, thêm lại vào hàng đợi các cung (X_k, X_i) với mọi láng giềng X_k của X_i, TRỪ X_j (vì miền X_i nhỏ lại nên các biến trỏ vào X_i phải kiểm tra lại).'
              ]
            },
            { title: 'Bước 4: Lặp đến khi hàng đợi rỗng ⇒ trả về TRUE; các miền còn lại là miền đã rút gọn.' }
          ]}
        />
        <Tip>
          Độ phức tạp: O(c·d³) với c là số ràng buộc (cung), d là kích thước miền lớn nhất. AC-3 chỉ RÚT GỌN miền, chưa chắc tìm ra lời giải; thường
          dùng kèm Backtracking (MAC).
        </Tip>
        <Tip warn>
          Mẹo làm bài: với ràng buộc dạng phương trình/bất phương trình, chỉ cần hỏi "giá trị x này có cặp được với giá trị nào bên kia không?". Ghi bảng
          gồm cột Cung – Giá trị bị xóa – Miền sau rút gọn – Cung thêm lại vào hàng đợi.
        </Tip>
      </Card>

      <Example
        no={1}
        title="A + 1 = B, B + 1 = C, D(A) = D(B) = D(C) = {1, 2, 3, 4, 5}"
        problem={
          <Bullets
            items={[
              'Cho CSP gồm ba biến A, B, C: D(A) = D(B) = D(C) = {1, 2, 3, 4, 5}.',
              'Các ràng buộc: A + 1 = B, B + 1 = C.',
              'Áp dụng AC-3 với hàng đợi ban đầu (A,B), (B,A), (B,C), (C,B).'
            ]}
          />
        }
      >
        <Bullets items={['Đồ thị ràng buộc: A —(A + 1 = B)— B —(B + 1 = C)— C. Láng giềng: A: {B}; B: {A, C}; C: {B}.']} />
        <Table
          columns={['Lần', 'Xét cung', 'Kiểm tra', 'Xóa', 'Miền sau rút gọn', 'Thêm vào hàng đợi', 'Hàng đợi còn lại']}
          rows={[
            ['1', '(A,B)', 'A = 5 cần B = 6 ∉ D(B)', '5', 'D(A) = {1, 2, 3, 4}', '(không có — A chỉ có láng giềng B)', '(B,A), (B,C), (C,B)'],
            ['2', '(B,A)', 'B = 1 cần A = 0 ∉ D(A)', '1', 'D(B) = {2, 3, 4, 5}', '(C,B) — đã có sẵn', '(B,C), (C,B)'],
            ['3', '(B,C)', 'B = 5 cần C = 6 ∉ D(C)', '5', 'D(B) = {2, 3, 4}', '(A,B)', '(C,B), (A,B)'],
            ['4', '(C,B)', 'C = 1 cần B = 0, C = 2 cần B = 1: không có trong D(B)', '1, 2', 'D(C) = {3, 4, 5}', '(không có)', '(A,B)'],
            ['5', '(A,B)', 'A = 4 cần B = 5 ∉ D(B) = {2, 3, 4}', '4', 'D(A) = {1, 2, 3}', '(không có)', 'rỗng ⇒ dừng']
          ]}
        />
        <Tip>
          Trong vd.pdf cô ghi gọn "D(A) = 4, D(B) = 5, D(B) = 4, D(C) = 5, D(A) = 3" — đó là <b>giá trị lớn nhất còn lại</b> sau mỗi lần REVISE. Khi
          làm bài nên ghi cả tập hợp như bảng trên.
        </Tip>
        <Answer>
          <b>Kết quả cuối cùng:</b> D(A) = {'{1, 2, 3}'}, D(B) = {'{2, 3, 4}'}, D(C) = {'{3, 4, 5}'}. Kiểm tra: mỗi A có B = A + 1, mỗi B có C = B + 1 ⇒
          mọi cung đều nhất quán.
        </Answer>
      </Example>

      <Example
        no={2}
        title="X < Y, Y < Z, D(X) = D(Y) = D(Z) = {1, 2, 3, 4}"
        problem={
          <Bullets
            items={['Cho CSP gồm ba biến X, Y, Z: D(X) = D(Y) = D(Z) = {1, 2, 3, 4}. Các ràng buộc: X < Y, Y < Z.', 'Áp dụng AC-3 để rút gọn miền giá trị.']}
          />
        }
      >
        <Bullets items={['Hàng đợi ban đầu: (X,Y), (Y,X), (Y,Z), (Z,Y). Láng giềng: X: {Y}; Y: {X, Z}; Z: {Y}.']} />
        <Table
          columns={['Lần', 'Xét cung', 'Kiểm tra', 'Xóa', 'Miền sau rút gọn', 'Thêm vào hàng đợi', 'Hàng đợi còn lại']}
          rows={[
            ['1', '(X,Y)', 'X = 4: không có Y > 4', '4', 'D(X) = {1, 2, 3}', '(không có)', '(Y,X), (Y,Z), (Z,Y)'],
            ['2', '(Y,X)', 'Y = 1: không có X < 1', '1', 'D(Y) = {2, 3, 4}', '(Z,Y) — đã có sẵn', '(Y,Z), (Z,Y)'],
            ['3', '(Y,Z)', 'Y = 4: không có Z > 4', '4', 'D(Y) = {2, 3}', '(X,Y)', '(Z,Y), (X,Y)'],
            ['4', '(Z,Y)', 'Z = 1, 2: không có Y < Z trong {2, 3}', '1, 2', 'D(Z) = {3, 4}', '(không có)', '(X,Y)'],
            ['5', '(X,Y)', 'X = 3: không có Y > 3 trong {2, 3}', '3', 'D(X) = {1, 2}', '(không có)', 'rỗng ⇒ dừng']
          ]}
        />
        <Answer>
          <b>Kết quả:</b> D(X) = {'{1, 2}'}, D(Y) = {'{2, 3}'}, D(Z) = {'{3, 4}'}. Mỗi giá trị còn lại đều có giá trị hỗ trợ tương ứng trên các cung ràng
          buộc (VD X = 2 có Y = 3; Y = 3 có Z = 4).
        </Answer>
      </Example>
    </>
  );
}

/* ==================== 3. DECISION TREE ==================== */
function DTTab() {
  return (
    <>
      <Card title="Lý thuyết: Cây quyết định ID3 — Entropy & Information Gain" icon={<BookOpenText size={17} />}>
        <Bullets
          items={[
            'Cây quyết định: mỗi nút trong là một thuộc tính, mỗi nhánh là một giá trị của thuộc tính, mỗi lá là một nhãn lớp.',
            'ID3 xây cây từ trên xuống: tại mỗi nút chọn thuộc tính có Information Gain LỚN NHẤT để chia; dừng khi nút thuần (một lớp) hoặc hết thuộc tính (lấy nhãn đa số).'
          ]}
        />
        <Formula>{M('Entropy(S) = −Σ_i p_i·log_2 p_i     (p_i = tỉ lệ mẫu thuộc lớp i trong S)')}</Formula>
        <Formula>{M('Gain(S, A) = Entropy(S) − Σ_v (|S_v| / |S|)·Entropy(S_v)')}</Formula>
        <Bullets
          items={[
            'Entropy đo độ "lộn xộn": tập thuần (toàn một lớp) ⇒ Entropy = 0; 2 lớp chia đều 50/50 ⇒ Entropy = 1 (lớn nhất với 2 lớp).',
            'Gain = Entropy trước khi chia − trung bình có trọng số Entropy sau khi chia. Gain càng lớn ⇒ thuộc tính chia càng "sạch".'
          ]}
        />
        <h4 className="fr-h4">Bảng giá trị hay dùng (thuộc để tính nhanh)</h4>
        <Table
          columns={['Tỉ lệ 2 lớp', 'Phép tính', 'Entropy']}
          rows={[
            ['4 / 0', '0 (tập thuần)', '0'],
            ['2 / 2', '−(1/2)log_2(1/2) − (1/2)log_2(1/2) = 0.5 + 0.5', '1'],
            ['3 / 1', '−(3/4)log_2(3/4) − (1/4)log_2(1/4) = 0.311 + 0.5', '0.811'],
            ['5 / 3', '−(5/8)log_2(5/8) − (3/8)log_2(3/8) = 0.424 + 0.531', '0.954'],
            ['1 / 1', 'như 2 / 2', '1']
          ]}
        />
        <Tip>
          log_2 x = ln x / ln 2. Các giá trị: log_2(1/4) = −2; log_2(3/4) ≈ −0.415; log_2(5/8) ≈ −0.678; log_2(3/8) ≈ −1.415. Quy ước 0·log_2 0 = 0.
        </Tip>
        <Steps
          steps={[
            { title: 'Bước 1: Tính Entropy(S) của toàn tập theo nhãn.' },
            { title: 'Bước 2: Với mỗi thuộc tính A: chia S theo từng giá trị v, đếm số mẫu mỗi lớp, tính Entropy(S_v).' },
            { title: 'Bước 3: Tính Gain(S, A) = Entropy(S) − Σ (|S_v|/|S|)·Entropy(S_v).' },
            { title: 'Bước 4: Chọn thuộc tính có Gain lớn nhất làm nút gốc (bằng nhau thì theo thứ tự thuộc tính/đề quy định). Lặp lại cho từng nhánh chưa thuần.' }
          ]}
        />
      </Card>

      <Example
        no={1}
        title="Dự đoán kết quả học tập — chọn nút gốc theo ID3"
        problem={
          <>
            <Table
              columns={['TT', 'Chăm học', 'Làm bài tập', 'Kết quả']}
              rows={[
                ['1', 'Có', 'Có', 'Đậu'],
                ['2', 'Có', 'Có', 'Đậu'],
                ['3', 'Có', 'Không', 'Đậu'],
                ['4', 'Có', 'Không', 'Đậu'],
                ['5', 'Không', 'Có', 'Đậu'],
                ['6', 'Không', 'Có', 'Rớt'],
                ['7', 'Không', 'Không', 'Rớt'],
                ['8', 'Không', 'Không', 'Rớt']
              ]}
            />
            <div>Xác định thuộc tính phù hợp nhất để chọn làm nút gốc theo ID3.</div>
          </>
        }
      >
        <Steps
          steps={[
            {
              title: 'Bước 1 — Entropy của toàn tập S (8 mẫu: 5 Đậu, 3 Rớt)',
              lines: ['Entropy(S) = −(5/8)·log_2(5/8) − (3/8)·log_2(3/8) = 0.424 + 0.531 ≈ 0.954.']
            },
            {
              title: 'Bước 2 — Thuộc tính "Chăm học"',
              table: {
                columns: ['Giá trị', 'Các dòng', 'Đậu', 'Rớt', 'Entropy'],
                rows: [
                  ['Có', '1, 2, 3, 4', '4', '0', '0 (thuần)'],
                  ['Không', '5, 6, 7, 8', '1', '3', '−(1/4)log_2(1/4) − (3/4)log_2(3/4) ≈ 0.811']
                ]
              },
              lines: ['Gain(Chăm học) = 0.954 − (4/8)·0 − (4/8)·0.811 = 0.954 − 0.406 ≈ 0.549.']
            },
            {
              title: 'Bước 3 — Thuộc tính "Làm bài tập"',
              table: {
                columns: ['Giá trị', 'Các dòng', 'Đậu', 'Rớt', 'Entropy'],
                rows: [
                  ['Có', '1, 2, 5, 6', '3', '1', '≈ 0.811'],
                  ['Không', '3, 4, 7, 8', '2', '2', '1']
                ]
              },
              lines: ['Gain(Làm bài tập) = 0.954 − (4/8)·0.811 − (4/8)·1 = 0.954 − 0.906 ≈ 0.049.']
            },
            {
              title: 'Bước 4 — So sánh',
              lines: ['Gain(Chăm học) ≈ 0.549 > Gain(Làm bài tập) ≈ 0.049.']
            }
          ]}
        />
        <Answer>
          <b>Chọn "Chăm học" làm nút gốc.</b> Nhánh Chăm học = Có ⇒ lá <b>Đậu</b> (thuần). Nhánh Chăm học = Không (1 Đậu, 3 Rớt) tiếp tục chia theo
          "Làm bài tập": Không ⇒ <b>Rớt</b> (dòng 7, 8); Có ⇒ còn 1 Đậu (dòng 5), 1 Rớt (dòng 6), hết thuộc tính ⇒ hòa, lấy nhãn đa số/ghi chú hòa.
        </Answer>
      </Example>

      <Example
        no={2}
        title="Dự đoán mua sản phẩm — hai thuộc tính có Gain bằng nhau"
        problem={
          <>
            <Table
              columns={['TT', 'Giá thấp', 'Đánh giá tốt', 'Mua']}
              rows={[
                ['1', 'Có', 'Có', 'Có'],
                ['2', 'Có', 'Có', 'Có'],
                ['3', 'Có', 'Không', 'Không'],
                ['4', 'Có', 'Không', 'Có'],
                ['5', 'Không', 'Có', 'Có'],
                ['6', 'Không', 'Có', 'Không'],
                ['7', 'Không', 'Không', 'Không'],
                ['8', 'Không', 'Không', 'Không']
              ]}
            />
            <div>Tính Entropy và Information Gain của từng thuộc tính. Chọn nút gốc.</div>
          </>
        }
      >
        <Steps
          steps={[
            { title: 'Bước 1 — Entropy(S): 4 Có, 4 Không', lines: ['Entropy(S) = −(4/8)log_2(4/8) − (4/8)log_2(4/8) = 1.'] },
            {
              title: 'Bước 2 — Thuộc tính "Giá thấp"',
              table: {
                columns: ['Giá trị', 'Các dòng', 'Mua = Có', 'Mua = Không', 'Entropy'],
                rows: [
                  ['Có', '1, 2, 3, 4', '3 (1, 2, 4)', '1 (3)', '≈ 0.811'],
                  ['Không', '5, 6, 7, 8', '1 (5)', '3 (6, 7, 8)', '≈ 0.811']
                ]
              },
              lines: ['Gain(Giá thấp) = 1 − (4/8)·0.811 − (4/8)·0.811 = 1 − 0.811 ≈ 0.189.']
            },
            {
              title: 'Bước 3 — Thuộc tính "Đánh giá tốt"',
              table: {
                columns: ['Giá trị', 'Các dòng', 'Mua = Có', 'Mua = Không', 'Entropy'],
                rows: [
                  ['Có', '1, 2, 5, 6', '3 (1, 2, 5)', '1 (6)', '≈ 0.811'],
                  ['Không', '3, 4, 7, 8', '1 (4)', '3 (3, 7, 8)', '≈ 0.811']
                ]
              },
              lines: ['Gain(Đánh giá tốt) = 1 − 0.811 ≈ 0.189.']
            }
          ]}
        />
        <Answer>
          Hai thuộc tính có Information Gain bằng nhau (≈ 0.189). Có thể chọn một trong hai làm nút gốc; nếu ưu tiên theo thứ tự thuộc tính thì{' '}
          <b>chọn Giá thấp</b> (đúng như hướng dẫn của cô).
        </Answer>
      </Example>
    </>
  );
}

/* ==================== 4. NAIVE BAYES ==================== */
function NBTab() {
  return (
    <>
      <Card title="Lý thuyết: Phân lớp Naïve Bayes" icon={<BookOpenText size={17} />}>
        <Formula>{M('Định lý Bayes: P(y | x) = P(x | y)·P(y) / P(x)')}</Formula>
        <Bullets
          items={[
            'P(y): xác suất tiên nghiệm của lớp y (tỉ lệ mẫu thuộc lớp y). P(x | y): khả năng (likelihood) gặp mẫu x khi biết lớp y.',
            '"Ngây thơ" (naive): giả định các thuộc tính ĐỘC LẬP có điều kiện với nhau khi biết nhãn ⇒ P(x_1, …, x_n | y) = ∏_i P(x_i | y).',
            'P(x) giống nhau cho mọi lớp nên khi so sánh có thể bỏ qua.'
          ]}
        />
        <Formula>{M('Lớp dự đoán = argmax_y  P(y)·∏_i P(x_i | y)')}</Formula>
        <Steps
          steps={[
            { title: 'Bước 1: Tính xác suất tiên nghiệm P(y) cho từng lớp = số mẫu lớp y / tổng số mẫu.' },
            { title: 'Bước 2: Với từng thuộc tính của mẫu cần dự đoán, tính P(x_i | y) = số mẫu lớp y có giá trị x_i / số mẫu lớp y.' },
            { title: 'Bước 3: Nhân lại: điểm(y) = P(y)·∏ P(x_i | y) cho từng lớp.' },
            { title: 'Bước 4: Chọn lớp có điểm lớn nhất. (Muốn ra xác suất thật thì chuẩn hóa: chia mỗi điểm cho tổng các điểm.)' }
          ]}
        />
        <Tip>
          Học (learning) chỉ là ĐẾM TẦN SUẤT trong tập huấn luyện — không xây mô hình hay siêu phẳng. Nên lập bảng đếm cho từng lớp trước rồi mới nhân
          để khỏi nhầm.
        </Tip>
      </Card>

      <Example
        no={1}
        title="Dự đoán khách hàng mua hàng khi Khuyến mãi = Có, Thành viên = Có"
        problem={
          <>
            <Table
              columns={['TT', 'Khuyến mãi', 'Thành viên', 'Mua hàng']}
              rows={[
                ['1', 'Có', 'Có', 'Có'],
                ['2', 'Có', 'Không', 'Có'],
                ['3', 'Không', 'Có', 'Có'],
                ['4', 'Có', 'Có', 'Có'],
                ['5', 'Không', 'Không', 'Không'],
                ['6', 'Không', 'Có', 'Không'],
                ['7', 'Có', 'Không', 'Không'],
                ['8', 'Không', 'Không', 'Không']
              ]}
            />
            <div>Dự đoán khách hàng có mua hàng không khi Khuyến mãi = Có, Thành viên = Có.</div>
          </>
        }
      >
        <Steps
          steps={[
            {
              title: 'Bước 1 — Xác suất tiên nghiệm',
              lines: ['Mua = Có: dòng 1, 2, 3, 4 ⇒ P(Có) = 4/8 = 0.5.', 'Mua = Không: dòng 5, 6, 7, 8 ⇒ P(Không) = 4/8 = 0.5.']
            },
            {
              title: 'Bước 2 — Xác suất có điều kiện',
              table: {
                columns: ['', 'Lớp Mua = Có (4 mẫu)', 'Lớp Mua = Không (4 mẫu)'],
                rows: [
                  ['P(Khuyến mãi = Có | lớp)', '3/4 (dòng 1, 2, 4)', '1/4 (dòng 7)'],
                  ['P(Thành viên = Có | lớp)', '3/4 (dòng 1, 3, 4)', '1/4 (dòng 6)']
                ]
              }
            },
            {
              title: 'Bước 3 — Nhân lại',
              lines: ['Điểm(Có) = P(Có)·P(KM = Có | Có)·P(TV = Có | Có) = 0.5 × 3/4 × 3/4 = 0.28125.', 'Điểm(Không) = 0.5 × 1/4 × 1/4 = 0.03125.']
            },
            {
              title: 'Bước 4 — Chuẩn hóa (không bắt buộc)',
              lines: ['P(Có | x) = 0.28125 / (0.28125 + 0.03125) = 0.28125 / 0.3125 = 0.9; P(Không | x) = 0.1.']
            }
          ]}
        />
        <Answer>
          0.28125 &gt; 0.03125 ⇒ <b>Dự đoán: khách hàng MUA HÀNG (Có)</b>, với xác suất khoảng 90%.
        </Answer>
      </Example>
    </>
  );
}

/* ==================== 5. LINEAR REGRESSION ==================== */
function LRTab() {
  return (
    <>
      <Card title="Lý thuyết: Hồi quy tuyến tính — phương pháp bình phương tối thiểu" icon={<BookOpenText size={17} />}>
        <Formula>{M('Mô hình: ŷ = θ_0 + θ_1·x')}</Formula>
        <Bullets
          items={[
            'Mục tiêu: tìm θ_0 (hệ số chặn) và θ_1 (độ dốc) sao cho tổng bình phương sai số giữa y thật và ŷ dự đoán là NHỎ NHẤT (Least Squares; hàm mất mát MSE).',
            'Hồi quy là bài toán học có giám sát, nhãn y là số liên tục.'
          ]}
        />
        <Formula>{M('θ_1 = Σ(x_i − x̄)(y_i − ȳ) / Σ(x_i − x̄)²        θ_0 = ȳ − θ_1·x̄')}</Formula>
        <Formula>{M('x̄ = (1/s)Σx_i,  ȳ = (1/s)Σy_i   (s = số mẫu HUẤN LUYỆN)')}</Formula>
        <Formula>{M('MAE = (1/m)Σ|y_i − ŷ_i|        MSE = (1/m)Σ(y_i − ŷ_i)²   (m = số mẫu KIỂM TRA)')}</Formula>
        <Tip warn>
          <b>Cô dặn:</b> θ_0, θ_1 tính trên <b>tập huấn luyện</b> (s mẫu); MAE, MSE tính trên <b>tập kiểm tra</b> (m mẫu). Đừng lấy cả 6 mẫu để tính θ.
        </Tip>
        <Steps
          steps={[
            { title: 'Bước 1: Tính x̄, ȳ trên tập huấn luyện.' },
            { title: 'Bước 2: Lập bảng x_i − x̄, y_i − ȳ, tích (x_i − x̄)(y_i − ȳ), bình phương (x_i − x̄)²; cộng 2 cột cuối.' },
            { title: 'Bước 3: θ_1 = tổng cột tích / tổng cột bình phương; θ_0 = ȳ − θ_1·x̄ ⇒ viết mô hình.' },
            { title: 'Bước 4: Dự đoán ŷ cho các mẫu kiểm tra; tính |y − ŷ| và (y − ŷ)² ⇒ MAE, MSE.' }
          ]}
        />
        <Tip>MAE cho biết trung bình lệch bao nhiêu đơn vị; MSE phạt mạnh sai số lớn (do bình phương). Cả hai càng nhỏ càng tốt.</Tip>
      </Card>

      <Example
        no={1}
        title="Thời gian học (x) và điểm số (y): 4 mẫu đầu huấn luyện, 2 mẫu cuối kiểm tra"
        problem={
          <>
            <Table
              columns={['Mẫu', 'Thời gian học (x)', 'Điểm số (y)']}
              rows={[
                ['1', '1', '3'],
                ['2', '2', '4'],
                ['3', '3', '6'],
                ['4', '4', '7'],
                ['5', '5', '9'],
                ['6', '6', '10']
              ]}
              highlight={[4, 5]}
            />
            <div>Sử dụng 4 mẫu đầu làm tập huấn luyện và 2 mẫu cuối (tô màu) làm tập kiểm tra. a. Xây dựng mô hình hồi quy tuyến tính. b. Dự đoán hai mẫu kiểm tra. c. Tính MAE và MSE.</div>
          </>
        }
      >
        <Steps
          steps={[
            {
              title: 'a) Bước 1 — Trung bình trên tập huấn luyện (s = 4)',
              lines: ['x̄ = (1 + 2 + 3 + 4)/4 = 10/4 = 2.5;  ȳ = (3 + 4 + 6 + 7)/4 = 20/4 = 5.']
            },
            {
              title: 'a) Bước 2 — Bảng tính',
              table: {
                columns: ['x_i', 'y_i', 'x_i − x̄', 'y_i − ȳ', '(x_i − x̄)(y_i − ȳ)', '(x_i − x̄)²'],
                rows: [
                  ['1', '3', '−1.5', '−2', '3', '2.25'],
                  ['2', '4', '−0.5', '−1', '0.5', '0.25'],
                  ['3', '6', '0.5', '1', '0.5', '0.25'],
                  ['4', '7', '1.5', '2', '3', '2.25'],
                  ['', '', '', 'Tổng', '7', '5']
                ]
              }
            },
            {
              title: 'a) Bước 3 — Hệ số',
              lines: ['θ_1 = 7 / 5 = 1.4.', 'θ_0 = ȳ − θ_1·x̄ = 5 − 1.4 × 2.5 = 5 − 3.5 = 1.5.', 'Mô hình: ŷ = 1.5 + 1.4x.']
            },
            {
              title: 'b) Dự đoán hai mẫu kiểm tra & c) sai số (m = 2)',
              table: {
                columns: ['x', 'y thực tế', 'Dự đoán ŷ', '|y − ŷ|', '(y − ŷ)²'],
                rows: [
                  ['5', '9', '1.5 + 1.4×5 = 8.5', '0.5', '0.25'],
                  ['6', '10', '1.5 + 1.4×6 = 9.9', '0.1', '0.01']
                ]
              },
              lines: ['MAE = (0.5 + 0.1)/2 = 0.3.', 'MSE = (0.25 + 0.01)/2 = 0.13.']
            }
          ]}
        />
        <Answer>
          <b>Mô hình ŷ = 1.5 + 1.4x</b>; dự đoán ŷ(5) = 8.5, ŷ(6) = 9.9; <b>MAE = 0.3, MSE = 0.13</b> (khớp hướng dẫn của cô).
        </Answer>
      </Example>
    </>
  );
}

/* ==================== Trang chính ==================== */
const TABS = [
  { id: 'agents', label: 'Intelligent Agents', sub: 'Nhồi kiến thức, dễ nhớ', el: AgentsTab },
  { id: 'ac3', label: 'Arc Consistency & AC-3', sub: 'Lý thuyết + 2 ví dụ', el: AC3Tab },
  { id: 'dt', label: 'Decision Tree (ID3)', sub: 'Lý thuyết + 2 ví dụ', el: DTTab },
  { id: 'nb', label: 'Naïve Bayes', sub: 'Lý thuyết + 1 ví dụ', el: NBTab },
  { id: 'lr', label: 'Linear Regression', sub: 'Lý thuyết + 1 ví dụ', el: LRTab }
];

export default function FocusReview() {
  const [tab, setTab] = useState(() => new URLSearchParams(window.location.search).get('fr') || 'agents');
  const cur = TABS.find((t) => t.id === tab) || TABS[0];
  const El = cur.el;
  return (
    <div className="fr">
      <div className="page-header">
        <h1>Trọng tâm vd.pdf — Lý thuyết & giải chi tiết</h1>
        <p>
          Tổng hợp riêng các phần trong file bài mẫu cô gửi: Intelligent Agents (nhồi kiến thức) và 4 phần AC-3, Decision Tree, Naïve Bayes, Linear
          Regression (lý thuyết trước, sau đó giải từng ví dụ).
        </p>
      </div>
      <div className="fr-tabs">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            className={`fr-tab ${t.id === cur.id ? 'fr-tab-active' : ''}`}
            onClick={() => {
              setTab(t.id);
              window.scrollTo({ top: 0 });
            }}
          >
            <span className="fr-tab-no">{i + 1}</span>
            <span>
              <span className="fr-tab-label">{t.label}</span>
              <span className="fr-tab-sub">{t.sub}</span>
            </span>
          </button>
        ))}
      </div>
      <El />
    </div>
  );
}

// Dùng lại các khối giao diện cho mục "Đề mới (6 câu)"
export { Card, Formula, Table, Bullets, Steps, Answer, Tip };
