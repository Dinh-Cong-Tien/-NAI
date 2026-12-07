import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Question } from '../components/Blocks';

export default function Exams({ exams, title, sub, initial }) {
  const [id, setId] = useState(initial && exams.some((e) => e.id === initial) ? initial : exams[0].id);
  const [all, setAll] = useState(null);
  const ex = exams.find((e) => e.id === id);
  const select = (nid) => {
    setId(nid);
    setAll({ v: false });
    const u = new URL(window.location.href);
    u.searchParams.set('de', nid);
    window.history.replaceState(null, '', u);
  };
  const total = ex.questions.reduce((s, q) => s + Number(q.points), 0);
  return (
    <div>
      <h1 className="page-title">{title}</h1>
      <p className="page-sub">{sub}</p>
      <div className="tabs tabs-exam">
        {exams.map((e) => (
          <button key={e.id} type="button" className={`tab ${e.id === id ? 'tab-on' : ''}`} onClick={() => select(e.id)}>
            <span>
              <b>{e.title}</b>
              <small>{e.sub}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="exam-bar">
        <div>
          <b>{ex.title}</b> — {ex.questions.length} câu, tổng {total} điểm. Tự làm trước rồi bấm "Xem lời giải" ở từng câu.
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setAll((a) => ({ v: !(a && a.v) }))}>
          {all && all.v ? <EyeOff size={15} /> : <Eye size={15} />}
          {all && all.v ? 'Ẩn tất cả lời giải' : 'Hiện tất cả lời giải'}
        </button>
      </div>
      {ex.questions.map((q) => (
        <Question key={`${ex.id}-${q.no}`} q={q} all={all} />
      ))}
    </div>
  );
}
