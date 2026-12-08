import React from 'react';
import { ClipboardList, Layers, Target } from 'lucide-react';
import { DataTable } from '../components/Blocks';
import { CHAPTERS } from '../data/knowledge';
import { PRACTICE_EXAMS } from '../data/exams';

export default function Overview({ go }) {
  return (
    <div>
      <h1 className="page-title">Tổng quan & format đề thi</h1>
      <p className="page-sub">Môn Phân tích thiết kế & Giải thuật — đề tự luận 4 câu, tổng 10 điểm.</p>

      <div className="card">
        <div className="card-title">
          <ClipboardList size={19} /> Cấu trúc đề thi
        </div>
        <DataTable
          head={['Câu', 'Nội dung', 'Điểm', 'Dạng bài thường gặp']}
          rows={[
            ['1', 'Đánh giá độ phức tạp', '<b>2</b>', 'Đếm phép toán của đoạn mã giả (tốt nhất/xấu nhất), dùng O, Ω, Θ, so sánh với một lớp cho trước (vd O(n²log n)), sắp xếp các lớp độ phức tạp.'],
            ['2', 'Đệ quy, độ phức tạp', '<b>2</b>', 'Thiết kế thuật toán đệ quy, lập & giải hệ thức truy hồi, khử đệ quy, chứng minh biểu thức theo big O…, ước lượng lý thuyết hoặc thực nghiệm (cho chạy n = 1, 2, …, 8), viết code đo thời gian chạy.'],
            ['3', 'Áp dụng 1 trong 2: <b>Tham lam</b> hoặc <b>Quy hoạch động</b>', '<b>2</b>', 'Kruskal, ba lô (thuê xe), đổi tiền, mã Huffman, Dijkstra / Tích n ma trận, dãy con chung dài nhất, hệ số nhị thức.'],
            ['4', 'Áp dụng 1 trong 2: <b>Chia để trị</b> hoặc <b>Quay lui</b>', '<b>4</b>', 'QuickSort, tích 2 ma trận / Liệt kê dãy nhị phân, 8 hậu, tập con k phần tử, mê cung (phân tích 4 bước + thuật toán + cây trạng thái).'],
          ]}
        />
      </div>

      <div className="card">
        <div className="card-title">
          <Layers size={19} /> Các chương & bài giải mẫu
        </div>
        <div className="grid3">
          {CHAPTERS.map((c) => (
            <button key={c.id} type="button" className="chip-card" onClick={() => go('knowledge', { ch: c.id })}>
              <span className="chip-no">{c.no}</span>
              <b>{c.title}</b>
              <small>{c.exam}</small>
              <small className="mut">{c.examples.length ? `${c.examples.length} bài giải mẫu từng bước` : 'Bản chất độ phức tạp · ý tưởng giải thuật · các problem'}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">
          <Target size={19} /> Gợi ý ôn tập
        </div>
        <ol className="bl">
          <li>Học kỹ chương 1–2 trước: Câu 1 + Câu 2 chiếm 4 điểm và luôn có. Thuộc các tổng Σi, Σi², số lần lặp log₂n, định lý Master, 4 hệ thức đệ quy cơ bản.</li>
          <li>Mỗi chương còn lại làm <b>ít nhất 2 bài từng bước</b>: Chia để trị (QuickSort, tích 2 ma trận), QHĐ (tích n ma trận, LCS, hệ số nhị thức), Tham lam (Kruskal, ba lô/thuê xe, đổi tiền, Huffman, Dijkstra), Quay lui (dãy nhị phân, 8 hậu, tập con k phần tử, mê cung).</li>
          <li>Câu quay lui luôn trình bày đủ: <b>4 bước phân tích</b> → thủ tục Try(i) → cây không gian trạng thái → danh sách nghiệm.</li>
          <li>Làm hết <b>2 đề gốc + {PRACTICE_EXAMS.length} đề luyện</b> (mỗi câu có nút "Xem lời giải" riêng), rồi dùng <b>Phòng Lab</b> để tự đổi dữ liệu và kiểm tra đáp án.</li>
        </ol>
        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={() => go('original')}>Làm đề gốc</button>
          <button type="button" className="btn btn-ghost" onClick={() => go('practice')}>Làm {PRACTICE_EXAMS.length} đề luyện tập</button>
          <button type="button" className="btn btn-ghost" onClick={() => go('lab')}>Mở Phòng Lab</button>
        </div>
      </div>
    </div>
  );
}
