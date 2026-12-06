import React, { useState } from 'react';
import {
  BrainCircuit,
  LayoutDashboard,
  BookOpen,
  FlaskConical,
  FileCheck2,
  Target,
  CheckCircle2,
  ArrowRight,
  Star,
  FilePlus2
} from 'lucide-react';
import StudyHub from './components/StudyHub';
import AlgorithmLab from './components/AlgorithmLab';
import ExamSimulator from './components/ExamSimulator';
import StudyRoadmap from './components/StudyRoadmap';
import FocusReview from './components/FocusReview';
import NewExam from './components/NewExam';

export default function App() {
  const [page, setPage] = useState(() => new URLSearchParams(window.location.search).get('page') || 'dashboard');

  // Mở trang Kiến thức tại đúng phần đề cương
  const openTopic = (topicId) => {
    window.history.replaceState(null, '', `?page=study&topic=${topicId}`);
    setPage('study');
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <BrainCircuit size={22} />
          </div>
          <div>
            <div className="brand-title">AI Exam Prep</div>
            <div className="brand-sub">VKU • Trí Tuệ Nhân Tạo</div>
          </div>
        </div>

        <button
          className={`nav-btn ${page === 'dashboard' ? 'active' : ''}`}
          onClick={() => setPage('dashboard')}
        >
          <LayoutDashboard size={17} /> Tổng quan & Format Đề
        </button>
        <button
          className={`nav-btn ${page === 'study' ? 'active' : ''}`}
          onClick={() => setPage('study')}
        >
          <BookOpen size={17} /> Kiến thức ôn thi
        </button>
        <button
          className={`nav-btn ${page === 'focus' ? 'active' : ''}`}
          onClick={() => setPage('focus')}
        >
          <Star size={17} /> Trọng tâm vd.pdf
        </button>
        <button
          className={`nav-btn ${page === 'lab' ? 'active' : ''}`}
          onClick={() => setPage('lab')}
        >
          <FlaskConical size={17} /> Phòng Lab Thuật Toán
        </button>
        <button
          className={`nav-btn ${page === 'exam' ? 'active' : ''}`}
          onClick={() => setPage('exam')}
        >
          <FileCheck2 size={17} /> Luyện Đề Thi VKU
        </button>
        <button
          className={`nav-btn ${page === 'newexam' ? 'active' : ''}`}
          onClick={() => setPage('newexam')}
        >
          <FilePlus2 size={17} /> Đề mới (6 câu)
        </button>
      </aside>

      <main className="main-content">
        {page === 'focus' && <FocusReview />}
        {page === 'newexam' && <NewExam />}
        {page === 'dashboard' && (
          <div>
            <div className="page-header">
              <h1>Hệ thống Ôn tập & Luyện đề Thi Cuối kỳ AI (VKU)</h1>
              <p>
                Tổng hợp kiến thức theo đề cương ôn thi (6 phần, 7 bộ slide) và mô phỏng chính xác cấu trúc 3 đề thi cuối kỳ VKU (60 phút — 3 câu).
              </p>
            </div>

            <StudyRoadmap onOpenTopic={openTopic} />

            <h3 style={{ margin: '0 0 12px', fontSize: 17 }}>Cấu trúc đề thi (60 phút — 3 câu)</h3>
            <div className="grid-3" style={{ marginBottom: 20 }}>
              <div className="card">
                <span className="badge badge-danger" style={{ marginBottom: 8 }}>
                  <Target size={12} /> Câu 1 & 2 (Tìm kiếm / Trò chơi)
                </span>
                <h3 style={{ margin: '4px 0 8px', fontSize: 16 }}>A*, Minimax & Alpha-Beta</h3>
                <p style={{ fontSize: 13.5, color: '#475569', margin: 0 }}>
                  Chiếm 60–65% số điểm đề thi: Giải thuật toán A* tìm đường A→D, cắt tỉa Alpha-Beta / điền Minimax.
                </p>
              </div>
              <div className="card">
                <span className="badge badge-primary" style={{ marginBottom: 8 }}>
                  <CheckCircle2 size={12} /> Câu 3a (Lý thuyết ML)
                </span>
                <h3 style={{ margin: '4px 0 8px', fontSize: 16 }}>Supervised vs Unsupervised Learning</h3>
                <p style={{ fontSize: 13.5, color: '#475569', margin: 0 }}>
                  Nắm chắc định nghĩa và nêu 2 bài toán điển hình: Regression & Classification (Supervised) hoặc Clustering & Association (Unsupervised).
                </p>
              </div>
              <div className="card">
                <span className="badge badge-success" style={{ marginBottom: 8 }}>
                  <FileCheck2 size={12} /> Câu 3b (Bài tập bảng dữ liệu)
                </span>
                <h3 style={{ margin: '4px 0 8px', fontSize: 16 }}>Decision Tree (ID3) & Naïve Bayes</h3>
                <p style={{ fontSize: 13.5, color: '#475569', margin: 0 }}>
                  Tính Entropy, Information Gain để dựng cây quyết định (Đề 1) hoặc tính xác suất Naïve Bayes (Đề 2, Đề 3) dự đoán ngày thứ 14.
                </p>
              </div>
            </div>

            <div className="card" style={{ marginBottom: 20 }}>
              <h3 style={{ margin: '0 0 12px', fontSize: 17 }}>Ma trận đối chiếu 3 Đề thi VKU</h3>
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Đề thi</th>
                      <th>Câu 1</th>
                      <th>Câu 2</th>
                      <th>Câu 3a</th>
                      <th>Câu 3b</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Đề 1 (TTNT_T1)</strong></td>
                      <td>Cắt tỉa Alpha–Beta</td>
                      <td>Minimax (thay Mạng ngữ nghĩa — không còn thi)</td>
                      <td>Supervised Learning (Regression & Classification)</td>
                      <td>Cây quyết định (Play Tennis 13 ngày)</td>
                    </tr>
                    <tr>
                      <td><strong>Đề 2 (Cuối kỳ)</strong></td>
                      <td>Thuật toán A* (A → D)</td>
                      <td>Minimax (thay Mạng ngữ nghĩa — không còn thi)</td>
                      <td>Unsupervised Learning (Clustering & ...)</td>
                      <td>Naïve Bayes (4 thuộc tính, ngày 14)</td>
                    </tr>
                    <tr>
                      <td><strong>Đề 3 (TTNT_T3)</strong></td>
                      <td>Thuật toán A* (A → D)</td>
                      <td>Minimax & Dãy trạng thái thắng</td>
                      <td>Unsupervised Learning</td>
                      <td>Naïve Bayes (3 thuộc tính)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
                <button className="btn btn-primary" onClick={() => setPage('exam')}>
                  Vào Luyện Đề Chuẩn Format <ArrowRight size={15} />
                </button>
                <button className="btn" onClick={() => setPage('lab')}>
                  Mở Phòng Lab Mô Phỏng
                </button>
                <button className="btn" onClick={() => setPage('study')}>
                  Học kiến thức theo đề cương
                </button>
              </div>
            </div>
          </div>
        )}

        {page === 'study' && <StudyHub />}
        {page === 'lab' && <AlgorithmLab />}
        {page === 'exam' && <ExamSimulator />}
      </main>
    </div>
  );
}
