import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight } from 'lucide-react';
import { CHAPTERS } from '../data/knowledge';
import { Blocks } from '../components/Blocks';

function Example({ ex, idx }) {
  const [open, setOpen] = useState(idx === 0);
  return (
    <div className="ex">
      <button type="button" className="ex-head" onClick={() => setOpen((o) => !o)}>
        {open ? <ChevronDown size={17} /> : <ChevronRight size={17} />}
        <span>{ex.title}</span>
      </button>
      {open && (
        <div className="ex-body">
          <div className="ex-prompt">
            <div className="lbl">Đề bài</div>
            <Blocks blocks={ex.prompt} />
          </div>
          <div className="sol">
            <div className="sol-title">Lời giải từng bước</div>
            <Blocks blocks={ex.solution} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function Knowledge({ initial }) {
  const [cid, setCid] = useState(initial || 'c0');
  const ch = CHAPTERS.find((c) => c.id === cid) || CHAPTERS[0];
  const select = (id) => {
    setCid(id);
    const u = new URL(window.location.href);
    u.searchParams.set('ch', id);
    window.history.replaceState(null, '', u);
  };
  return (
    <div>
      <h1 className="page-title">Kiến thức theo chương</h1>
      <p className="page-sub">Mỗi chương gồm lý thuyết cần nhớ và các bài giải mẫu từng bước. Bấm vào tiêu đề ví dụ để mở/đóng.</p>
      <div className="tabs">
        {CHAPTERS.map((c) => (
          <button key={c.id} type="button" className={`tab ${c.id === cid ? 'tab-on' : ''}`} onClick={() => select(c.id)}>
            <span className="tab-no">{c.no}</span>
            <span>
              <b>{c.title}</b>
              <small>{c.examples.length ? `${c.examples.length} bài giải mẫu` : 'Tóm tắt cần nắm'}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="card">
        <div className="ch-head">
          <BookOpen size={20} />
          <div>
            <h2>
              {ch.id === 'c0' ? ch.title : `Chương ${ch.no}. ${ch.title}`}
            </h2>
            <div className="ch-exam">Trong đề thi: {ch.exam}</div>
          </div>
        </div>
        <p className="ch-sum">{ch.summary}</p>
        {ch.sections.map((s, i) => (
          <section key={i} className="sec">
            <h3>{s.title}</h3>
            <Blocks blocks={s.blocks} />
          </section>
        ))}
      </div>
      {ch.examples.length > 0 && <h3 className="ex-list-title">Bài giải mẫu chương {ch.no}</h3>}
      {ch.examples.map((ex, i) => (
        <Example key={`${cid}-${i}`} ex={ex} idx={i} />
      ))}
    </div>
  );
}
