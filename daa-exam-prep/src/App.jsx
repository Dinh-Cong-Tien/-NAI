import React, { useState } from 'react';
import { LayoutGrid, BookOpen, FileText, PencilLine, FlaskConical, Binary, Layers } from 'lucide-react';
import Overview from './pages/Overview';
import Knowledge from './pages/Knowledge';
import Exams from './pages/Exams';
import Lab from './pages/Lab';
import { ORIGINAL_EXAMS, PRACTICE_EXAMS } from './data/exams';
import { SIMILAR_EXAMS } from './data/similar';

const NAV = [
  { id: 'overview', label: 'Tổng quan & Format đề', icon: LayoutGrid },
  { id: 'knowledge', label: 'Kiến thức theo chương', icon: BookOpen },
  { id: 'original', label: 'Đề gốc (2 đề)', icon: FileText },
  { id: 'similar', label: `Đề tương tự đề gốc (${SIMILAR_EXAMS.length} đề)`, icon: Layers },
  { id: 'practice', label: `Luyện đề (${PRACTICE_EXAMS.length} đề)`, icon: PencilLine },
  { id: 'lab', label: 'Phòng Lab thuật toán', icon: FlaskConical },
];

const readParams = () => Object.fromEntries(new URL(window.location.href).searchParams.entries());

export default function App() {
  const [params, setParams] = useState(readParams);
  const page = NAV.some((n) => n.id === params.page) ? params.page : 'overview';
  const go = (p, extra = {}) => {
    const u = new URL(window.location.href);
    u.search = '';
    u.searchParams.set('page', p);
    Object.entries(extra).forEach(([k, v]) => u.searchParams.set(k, v));
    window.history.pushState(null, '', u);
    setParams(readParams());
    window.scrollTo(0, 0);
  };
  React.useEffect(() => {
    const on = () => setParams(readParams());
    window.addEventListener('popstate', on);
    return () => window.removeEventListener('popstate', on);
  }, []);
  return (
    <div className="app">
      <aside className="side">
        <div className="brand">
          <div className="brand-ic">
            <Binary size={22} />
          </div>
          <div>
            <b>DAA Exam Prep</b>
            <small>Phân tích thiết kế & Giải thuật</small>
          </div>
        </div>
        <nav>
          {NAV.map((n) => (
            <button key={n.id} type="button" className={`nav ${page === n.id ? 'nav-on' : ''}`} onClick={() => go(n.id)}>
              <n.icon size={18} />
              {n.label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="main" key={page + (params.ch || '') + (params.de || '')}>
        {page === 'overview' && <Overview go={go} />}
        {page === 'knowledge' && <Knowledge initial={params.ch} />}
        {page === 'original' && <Exams exams={ORIGINAL_EXAMS} initial={params.de} title="Đề gốc" sub="Hai đề thi mẫu, giữ nguyên đề tiếng Anh, có dịch và lời giải chi tiết từng câu." />}
        {page === 'similar' && <Exams exams={SIMILAR_EXAMS} initial={params.de} title={`Đề tương tự đề gốc (${SIMILAR_EXAMS.length} đề)`} sub="Giữ nguyên dạng câu hỏi của 2 đề gốc, chỉ đổi dữ liệu / chi tiết nhỏ. Đề tương tự 1–3 theo đề gốc 1, đề tương tự 4–6 theo đề gốc 2." />}
        {page === 'practice' && <Exams exams={PRACTICE_EXAMS} initial={params.de} title={`Luyện đề (${PRACTICE_EXAMS.length} đề)`} sub="Đề luyện tập đúng format 4 câu (2 + 2 + 2 + 4 điểm). Câu 3 xoay vòng Tham lam / QHĐ, câu 4 xoay vòng Chia để trị / Quay lui." />}
        {page === 'lab' && <Lab />}
      </main>
    </div>
  );
}
