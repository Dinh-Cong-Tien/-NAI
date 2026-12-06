import React from 'react';
import { ArrowRight, Route } from 'lucide-react';
import { SYLLABUS_TOPICS } from '../data/syllabusKnowledge';
import { useLearned, topicProgress } from '../utils/studyProgress';

// Lộ trình ôn tập theo 6 phần đề cương, kèm tiến độ đã học (đọc từ localStorage).
export default function StudyRoadmap({ onOpenTopic }) {
  const [learned] = useLearned();
  const total = SYLLABUS_TOPICS.reduce((n, t) => n + t.items.length, 0);
  const done = SYLLABUS_TOPICS.reduce((n, t) => n + topicProgress(t, learned).done, 0);
  const nextTopic = SYLLABUS_TOPICS.find((t) => topicProgress(t, learned).done < t.items.length) || SYLLABUS_TOPICS[0];

  return (
    <div className="card" style={{ marginBottom: 20 }}>
      <div className="roadmap-head">
        <div>
          <h3 style={{ margin: 0, fontSize: 17, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Route size={18} color="#4f46e5" /> Lộ trình ôn tập theo đề cương
          </h3>
          <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
            Đã học <strong>{done}/{total}</strong> ý · đánh dấu "Đã học" ở từng ý trong trang Kiến thức
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => onOpenTopic(nextTopic.id)}>
          {done === 0 ? 'Bắt đầu học' : 'Học tiếp'}: Phần {nextTopic.title.split('.')[0]} <ArrowRight size={15} />
        </button>
      </div>
      <div className="kb-bar" style={{ margin: '12px 0 16px' }}>
        <div className="kb-bar-fill" style={{ width: `${(done / total) * 100}%` }} />
      </div>

      <div className="roadmap-grid">
        {SYLLABUS_TOPICS.map((t) => {
          const pr = topicProgress(t, learned);
          const no = t.title.split('.')[0];
          return (
            <button type="button" key={t.id} className="roadmap-item" onClick={() => onOpenTopic(t.id)}>
              <span className={`kb-topic-no ${pr.done === pr.total ? 'roadmap-no-done' : ''}`}>{no}</span>
              <span className="kb-topic-text">
                <span className="kb-topic-name">{t.title.replace(/^\d+\.\s*/, '')}</span>
                <span className="roadmap-items">{t.items.map((it) => it.title.split(':')[0]).join(' · ')}</span>
                <span className="kb-topic-meta">
                  {pr.done === pr.total ? '✓ Đã học xong' : `${pr.done}/${pr.total} ý đã học`}
                </span>
                <span className="kb-bar kb-bar-sm">
                  <span className="kb-bar-fill" style={{ width: `${(pr.done / pr.total) * 100}%` }} />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
