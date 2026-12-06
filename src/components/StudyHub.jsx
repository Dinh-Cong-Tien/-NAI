import React, { useEffect, useMemo, useState } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  RotateCw,
  ChevronDown,
  ChevronRight,
  BookOpenText,
  Lightbulb,
  Sigma,
  ListTree,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Check,
  Star,
  Type
} from 'lucide-react';
import { SLIDE_CHAPTERS } from '../data/slidesKnowledge';
import { SYLLABUS_TOPICS, SYLLABUS_REQUIREMENT } from '../data/syllabusKnowledge';
import { TEACHER_EXAMPLES, TOPIC_POINTS, TEACHER_NOTE, TEACHER_FOCUS } from '../data/teacherReview';
import { renderMath } from './MathText';
import { splitExample, parseExamples, structureBody } from '../utils/exampleFormat';
import AlphaBetaTree from './AlphaBetaTree';
import { AStarGraphSVG, QueensBoard } from './Diagrams';
import { useLearned, useFontSize, itemKey, topicProgress } from '../utils/studyProgress';

// ---------------------------------------------------------------------------
// Tiện ích dữ liệu
// ---------------------------------------------------------------------------

// Lấy mục kiến thức số `num` của chương `chapterId` (heading bắt đầu bằng "num.")
function findKeyPoint(chapterId, num) {
  const ch = SLIDE_CHAPTERS.find((c) => c.id === chapterId);
  if (!ch) return null;
  return ch.keyPoints.find((kp) => kp.heading.startsWith(`${num}.`)) || null;
}

const stripNumber = (h) => h.replace(/^\d+\.\s*/, '');
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

// Gom các khối (lý thuyết + ví dụ) của một ý đề cương
function buildBlocks(item, teacherExamples = []) {
  const theory = (item.refs || [])
    .map(([chId, num]) => {
      const kp = findKeyPoint(chId, num);
      return kp ? { kp, heading: stripNumber(kp.heading), variant: 'theory' } : null;
    })
    .filter(Boolean);
  const examples = (item.examples || []).map((ex) => ({
    kp: ex,
    heading: ex.heading.replace(/^[a-z]\)\s*/, ''),
    variant: 'example'
  }));
  const teacher = teacherExamples.map((ex) => ({ kp: ex, heading: ex.heading, variant: 'teacher' }));
  return [...theory, ...teacher, ...examples];
}

// Tách "Thuật ngữ: giải thích" để in đậm phần thuật ngữ.
function splitTerm(text) {
  const idx = text.indexOf(': ');
  if (idx <= 0 || idx > 90) return null;
  const term = text.slice(0, idx);
  // Cho phép tiền tố đánh số "1. " hoặc "a. " ở đầu thuật ngữ
  const core = term.replace(/^[a-z0-9]\.\s/i, '');
  if (/[.;"⇒=]|, /.test(core)) return null;
  const open = (term.match(/\(/g) || []).length;
  const close = (term.match(/\)/g) || []).length;
  if (open !== close) return null;
  return [term, text.slice(idx + 2)];
}

// ---------------------------------------------------------------------------
// Thành phần hiển thị
// ---------------------------------------------------------------------------

function ItemText({ text }) {
  if (typeof text !== 'string') return text;
  const [main, example] = splitExample(text);
  const parts = splitTerm(main);
  const blocks = structureBody(parts ? parts[1] : main);
  let lead = blocks[0].type === 'p' ? blocks.shift().text : null;
  // Không có thuật ngữ & đoạn dẫn ⇒ lấy ý đầu tiên làm dòng chính để chấm đầu dòng không bị trống
  if (!parts && !lead && blocks[0]?.type === 'ul') {
    const [first, ...rest] = blocks[0].items;
    lead = first;
    if (rest.length) blocks[0] = { ...blocks[0], items: rest };
    else blocks.shift();
  }
  return (
    <>
      {parts && <strong className="kb-term">{renderMath(parts[0])}:</strong>}
      {parts && lead && ' '}
      {lead && renderMath(lead)}
      {blocks.map((b, i) =>
        b.type === 'p' ? (
          <div key={i} className="kb-para">
            {renderMath(b.text)}
          </div>
        ) : (
          React.createElement(
            b.type,
            { key: i, className: `kb-sub kb-sub-${b.type}` },
            b.items.map((t, j) => {
              const tp = splitTerm(t);
              return (
                <li key={j}>
                  {tp ? (
                    <>
                      <strong className="kb-sub-term">{renderMath(tp[0])}:</strong> {renderMath(tp[1])}
                    </>
                  ) : (
                    renderMath(t)
                  )}
                </li>
              );
            })
          )
        )
      )}
      {example &&
        parseExamples(example).map((ex, i) => (
          <div key={i} className="kb-ex">
            <div className="kb-ex-head">
              <span className="kb-example-tag">Ví dụ</span>
              {ex.title && <strong className="kb-ex-title">{renderMath(ex.title)}</strong>}
              {ex.text && <span className="kb-ex-text">{renderMath(ex.text)}</span>}
            </div>
            {ex.rows && (
              <div className="kb-ex-rows">
                {ex.rows.map((r, j) =>
                  r.key ? (
                    <React.Fragment key={j}>
                      <span className="kb-ex-key">{renderMath(r.key)}</span>
                      <span className="kb-ex-sep">{r.sep}</span>
                      <span className="kb-ex-val">{renderMath(r.value)}</span>
                    </React.Fragment>
                  ) : (
                    <span key={j} className="kb-ex-full">
                      {renderMath(r.value)}
                    </span>
                  )
                )}
              </div>
            )}
          </div>
        ))}
    </>
  );
}

function DataTable({ table }) {
  return (
    <div className="kb-table-wrap">
      <table className="data-table kb-table">
        <thead>
          <tr>
            {table.columns.map((c, ci) => (
              <th key={ci}>{renderMath(c)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((cell, ci) => (
                <td key={ci}>{renderMath(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Một khối kiến thức có thể thu gọn
function KnowledgeBlock({ id, label, block, open, onToggle }) {
  const { kp, heading, variant } = block;
  const isTeacher = variant === 'teacher';
  const isExample = variant === 'example' || isTeacher;
  return (
    <div id={id} className={`kb-block ${isExample ? 'kb-block-example' : ''} ${isTeacher ? 'kb-block-teacher' : ''}`}>
      <button type="button" className="kb-block-head" onClick={onToggle} aria-expanded={open}>
        <span className="kb-block-letter">{label}</span>
        <span className="kb-block-title">{renderMath(heading)}</span>
        <span className={`kb-chip ${isExample ? 'kb-chip-example' : ''} ${isTeacher ? 'kb-chip-teacher' : ''}`}>
          {isTeacher ? (
            <>
              <Star size={12} /> Bài mẫu cô cho
            </>
          ) : isExample ? (
            <>
              <Lightbulb size={12} /> Ví dụ giải sẵn
            </>
          ) : (
            <>
              <BookOpenText size={12} /> Lý thuyết
            </>
          )}
        </span>
        {open ? <ChevronDown size={18} className="kb-chevron" /> : <ChevronRight size={18} className="kb-chevron" />}
      </button>

      {open && (
        <div className="kb-block-body">
          {kp.items && (
            <ul className="kb-list">
              {kp.items.map((item, j) => (
                <li key={j}>
                  <ItemText text={item} />
                </li>
              ))}
            </ul>
          )}
          {kp.blocks &&
            kp.blocks.map((b, bi) => (
              <div key={bi} className="kb-tblock">
                {b.title && <div className="kb-tblock-title">{b.title}</div>}
                {b.items && (
                  <ul className="kb-list">
                    {b.items.map((item, j) => (
                      <li key={j}>
                        <ItemText text={item} />
                      </li>
                    ))}
                  </ul>
                )}
                {b.graph && <AStarGraphSVG graph={b.graph} />}
                {b.queens && <QueensBoard state={b.queens} />}
                {b.tree && <AlphaBetaTree tree={b.tree} />}
                {b.table && <DataTable table={b.table} />}
              </div>
            ))}
          {kp.tree && <AlphaBetaTree tree={kp.tree} />}
          {kp.table && <DataTable table={kp.table} />}
          {kp.note && <div className="kb-note">{renderMath(kp.note)}</div>}
          {kp.conclusion && (
            <div className="kb-conclusion">
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Kết luận:</strong> {renderMath(kp.conclusion)}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Flashcards({ cards, prefix, flipped, toggleFlip }) {
  return (
    <div className="kb-flash-grid">
      {cards.map((fc, idx) => {
        const key = `${prefix}-${idx}`;
        const isFlipped = !!flipped[key];
        return (
          <button
            type="button"
            key={key}
            onClick={() => toggleFlip(key)}
            className={`kb-flash ${isFlipped ? 'kb-flash-on' : ''}`}
          >
            <div className="kb-flash-head">
              <span>{isFlipped ? 'ĐÁP ÁN' : `CÂU ${idx + 1} · nhấn để lật`}</span>
              <RotateCw size={13} />
            </div>
            <div className={isFlipped ? 'kb-flash-a' : 'kb-flash-q'}>{renderMath(isFlipped ? fc.a : fc.q)}</div>
          </button>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Trang chính
// ---------------------------------------------------------------------------

export default function StudyHub() {
  const [topicId, setTopicId] = useState(
    () => new URLSearchParams(window.location.search).get('topic') || SYLLABUS_TOPICS[0].id
  );
  const [flipped, setFlipped] = useState({});
  const [openState, setOpenState] = useState({}); // key -> bool (ghi đè mặc định)
  const [learned, toggleLearned] = useLearned();
  const [fontSize, setFontSize] = useFontSize();
  const [activeSec, setActiveSec] = useState(null);

  const topic = SYLLABUS_TOPICS.find((t) => t.id === topicId) || SYLLABUS_TOPICS[0];
  const topicNo = topic.title.split('.')[0];
  const topicName = topic.title.replace(/^\d+\.\s*/, '');
  const chapters = topic.chapters.map((id) => SLIDE_CHAPTERS.find((c) => c.id === id)).filter(Boolean);
  const formulas = chapters.flatMap((c) => c.formulas);
  const cards = chapters.flatMap((c) => c.flashcards);

  // Danh sách mục (ý đề cương + kiến thức nền) với các khối bên trong
  const sections = useMemo(() => {
    const list = topic.items.map((it, i) => ({
      key: `${topic.id}-${i}`,
      number: `${topicNo}.${i + 1}`,
      title: it.title,
      blocks: buildBlocks(it, TEACHER_EXAMPLES[topic.id]?.[i] || []),
      support: false
    }));
    if (topic.support) {
      list.push({
        key: `${topic.id}-support`,
        number: '+',
        title: topic.support.title,
        blocks: buildBlocks(topic.support),
        support: true
      });
    }
    return list;
  }, [topic, topicNo]);

  const blockKey = (sec, j) => `${sec.key}-${j}`;
  const isOpen = (sec, j) => openState[blockKey(sec, j)] ?? !sec.support; // kiến thức nền mặc định thu gọn
  const toggle = (sec, j) => setOpenState((p) => ({ ...p, [blockKey(sec, j)]: !isOpen(sec, j) }));
  const setAll = (value) => {
    const next = {};
    sections.forEach((sec) => sec.blocks.forEach((_, j) => (next[blockKey(sec, j)] = value)));
    setOpenState((p) => ({ ...p, ...next }));
  };
  const toggleFlip = (key) => setFlipped((prev) => ({ ...prev, [key]: !prev[key] }));

  const jumpTo = (id, sec, j) => {
    if (sec && j !== undefined && !isOpen(sec, j)) toggle(sec, j);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const changeTopic = (id) => {
    setTopicId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Làm nổi mục đang đọc trong mục lục
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.kb-main [data-sec]'));
    if (!els.length || typeof IntersectionObserver === 'undefined') return undefined;
    const visible = new Map();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.dataset.sec, e.isIntersecting ? e.boundingClientRect.top : null));
        const tops = [...visible.entries()].filter(([, t]) => t !== null).sort((a, b) => a[1] - b[1]);
        if (tops.length) setActiveSec(tops[0][0]);
      },
      { rootMargin: '-10% 0px -55% 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [topic.id]);

  const topicIndex = SYLLABUS_TOPICS.findIndex((t) => t.id === topic.id);
  const prevTopic = SYLLABUS_TOPICS[topicIndex - 1];
  const nextTopic = SYLLABUS_TOPICS[topicIndex + 1];
  const allItems = SYLLABUS_TOPICS.reduce((n, t) => n + t.items.length, 0);
  const allDone = SYLLABUS_TOPICS.reduce((n, t) => n + topicProgress(t, learned).done, 0);
  const cur = topicProgress(topic, learned);

  return (
    <div>
      <div className="page-header">
        <h1>Kiến thức ôn thi Trí tuệ nhân tạo</h1>
        <p>
          <strong>Yêu cầu:</strong> {SYLLABUS_REQUIREMENT}
        </p>
        <div className="kb-teacher-note">
          <Star size={15} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{TEACHER_NOTE}</span>
        </div>
        <div className="kb-overall">
          <div className="kb-overall-text">
            Tiến độ ôn tập: <strong>{allDone}/{allItems}</strong> ý đã học
          </div>
          <div className="kb-bar">
            <div className="kb-bar-fill" style={{ width: `${(allDone / allItems) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Chọn phần đề cương */}
      <div className="kb-topic-grid">
        {SYLLABUS_TOPICS.map((t) => {
          const no = t.title.split('.')[0];
          const name = t.title.replace(/^\d+\.\s*/, '');
          const exCount = t.items.reduce((s, it, ii) => s + (it.examples?.length || 0) + (TEACHER_EXAMPLES[t.id]?.[ii]?.length || 0), 0);
          const pr = topicProgress(t, learned);
          return (
            <button
              type="button"
              key={t.id}
              className={`kb-topic ${t.id === topic.id ? 'kb-topic-active' : ''}`}
              onClick={() => changeTopic(t.id)}
            >
              <span className="kb-topic-no">{no}</span>
              <span className="kb-topic-text">
                <span className="kb-topic-name">{name}</span>
                <span className="kb-topic-meta">
                  {pr.done === pr.total ? '✓ Đã học xong' : `${pr.done}/${pr.total} ý đã học`}
                  {TOPIC_POINTS[t.id] ? ` · ${TOPIC_POINTS[t.id]} điểm` : ''}
                  {exCount ? ` · ${exCount} ví dụ` : ''}
                </span>
                <span className="kb-bar kb-bar-sm">
                  <span className="kb-bar-fill" style={{ width: `${(pr.done / pr.total) * 100}%` }} />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="kb-layout">
        {/* ============ NỘI DUNG ============ */}
        <div className={`kb-main kb-fs-${fontSize}`}>
          <div className="card kb-topic-header" id="kb-top">
            <div className="kb-topic-header-no">
              Phần {topicNo}
              {TOPIC_POINTS[topic.id] ? <span className="kb-points"> · {TOPIC_POINTS[topic.id]} điểm trong đề</span> : null}
            </div>
            <h2>{topicName}</h2>
            <div className="kb-source">Nguồn slide: {chapters.map((c) => c.sourceFile).join(' • ')}</div>
            {TEACHER_FOCUS[topic.id] && (
              <div className="kb-focus">
                <div className="kb-focus-title">
                  <Star size={15} /> Cô dặn trong buổi ôn tập
                </div>
                <ul>
                  {TEACHER_FOCUS[topic.id].map((t, i) => (
                    <li key={i}>{renderMath(t)}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="kb-need">
              {topic.items.map((it, i) => (
                <button
                  type="button"
                  key={i}
                  className={`kb-need-item ${learned[itemKey(topic.id, i)] ? 'kb-need-done' : ''}`}
                  onClick={() => jumpTo(`sec-${topic.id}-${i}`)}
                >
                  <span className="kb-need-no">
                    {topicNo}.{i + 1}
                  </span>
                  <span style={{ flex: 1 }}>{it.title}</span>
                  {learned[itemKey(topic.id, i)] && <Check size={16} className="kb-need-check" />}
                </button>
              ))}
            </div>
          </div>

          {sections.map((sec) => (
            <section
              key={sec.key}
              id={`sec-${sec.key}`}
              data-sec={sec.key}
              className={`kb-section ${sec.support ? 'kb-section-support' : ''} ${learned[sec.key] ? 'kb-section-done' : ''}`}
            >
              <div className="kb-section-head">
                <span className="kb-section-no">{sec.number}</span>
                <div style={{ flex: 1 }}>
                  <h3>{sec.title}</h3>
                  <div className="kb-section-meta">
                    {sec.support
                      ? 'Không nằm trực tiếp trong đề cương — đọc thêm để hiểu nền tảng'
                      : `${sec.blocks.filter((b) => b.variant === 'theory').length} phần lý thuyết${
                          sec.blocks.some((b) => b.variant === 'example')
                            ? ` · ${sec.blocks.filter((b) => b.variant === 'example').length} ví dụ giải sẵn`
                            : ''
                        }${
                          sec.blocks.some((b) => b.variant === 'teacher')
                            ? ` · ${sec.blocks.filter((b) => b.variant === 'teacher').length} bài mẫu cô cho`
                            : ''
                        }`}
                  </div>
                </div>
                {!sec.support && (
                  <button
                    type="button"
                    className={`kb-learn-btn ${learned[sec.key] ? 'kb-learn-on' : ''}`}
                    onClick={() => toggleLearned(sec.key)}
                  >
                    <Check size={14} /> {learned[sec.key] ? 'Đã học' : 'Đánh dấu đã học'}
                  </button>
                )}
              </div>
              <div className="kb-section-body">
                {sec.blocks.map((b, j) => (
                  <KnowledgeBlock
                    key={j}
                    id={`blk-${sec.key}-${j}`}
                    label={LETTERS[j]}
                    block={b}
                    open={isOpen(sec, j)}
                    onToggle={() => toggle(sec, j)}
                  />
                ))}
              </div>
            </section>
          ))}

          <section id={`sec-${topic.id}-formulas`} data-sec={`${topic.id}-formulas`} className="kb-section">
            <div className="kb-section-head">
              <span className="kb-section-no">
                <Sigma size={16} />
              </span>
              <div>
                <h3>Công thức &amp; Ghi nhớ nhanh</h3>
                <div className="kb-section-meta">{formulas.length} công thức của phần {topicNo}</div>
              </div>
            </div>
            <div className="kb-formula-grid">
              {formulas.map((f, idx) => (
                <div key={idx} className="formula-box kb-formula">
                  {renderMath(f)}
                </div>
              ))}
            </div>
          </section>

          <section id={`sec-${topic.id}-cards`} data-sec={`${topic.id}-cards`} className="kb-section">
            <div className="kb-section-head">
              <span className="kb-section-no">
                <HelpCircle size={16} />
              </span>
              <div>
                <h3>Flashcards tự kiểm tra</h3>
                <div className="kb-section-meta">{cards.length} câu hỏi — nhấn vào thẻ để xem đáp án</div>
              </div>
            </div>
            <Flashcards cards={cards} prefix={`syl-${topic.id}`} flipped={flipped} toggleFlip={toggleFlip} />
          </section>

          <div className="kb-pager">
            {prevTopic ? (
              <button type="button" className="kb-pager-btn" onClick={() => changeTopic(prevTopic.id)}>
                <ArrowLeft size={16} />
                <span>
                  <small>Phần trước</small>
                  {prevTopic.title}
                </span>
              </button>
            ) : (
              <span />
            )}
            {nextTopic && (
              <button type="button" className="kb-pager-btn kb-pager-next" onClick={() => changeTopic(nextTopic.id)}>
                <span>
                  <small>Phần tiếp theo</small>
                  {nextTopic.title}
                </span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>

        {/* ============ MỤC LỤC ============ */}
        <aside className="kb-toc">
          <div className="kb-toc-inner">
            <div className="kb-toc-title">
              <ListTree size={15} /> Mục lục phần {topicNo}
            </div>
            <div className="kb-toc-progress">
              <span>
                Đã học {cur.done}/{cur.total} ý
              </span>
              <div className="kb-bar kb-bar-sm">
                <div className="kb-bar-fill" style={{ width: `${(cur.done / cur.total) * 100}%` }} />
              </div>
            </div>
            <div className="kb-toc-font">
              <Type size={13} /> Cỡ chữ
              {[
                ['s', 'Nhỏ'],
                ['m', 'Vừa'],
                ['l', 'Lớn']
              ].map(([v, label]) => (
                <button
                  type="button"
                  key={v}
                  className={fontSize === v ? 'kb-font-on' : ''}
                  onClick={() => setFontSize(v)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="kb-toc-actions">
              <button type="button" onClick={() => setAll(true)}>
                Mở tất cả
              </button>
              <button type="button" onClick={() => setAll(false)}>
                Thu gọn tất cả
              </button>
            </div>
            <nav>
              {sections.map((sec) => (
                <div key={sec.key} className="kb-toc-group">
                  <button
                    type="button"
                    className={`kb-toc-sec ${activeSec === sec.key ? 'kb-toc-active' : ''}`}
                    onClick={() => jumpTo(`sec-${sec.key}`)}
                  >
                    <span className="kb-toc-no">{sec.number}</span>
                    <span style={{ flex: 1 }}>{sec.title}</span>
                    {learned[sec.key] && <Check size={14} className="kb-need-check" />}
                  </button>
                  {activeSec === sec.key && sec.blocks.map((b, j) => (
                    <button
                      type="button"
                      key={j}
                      className={`kb-toc-blk ${b.variant === 'example' ? 'kb-toc-ex' : ''}`}
                      onClick={() => jumpTo(`blk-${sec.key}-${j}`, sec, j)}
                    >
                      <span className="kb-toc-clamp">
                        {LETTERS[j]}. {renderMath(b.heading)}
                      </span>
                    </button>
                  ))}
                </div>
              ))}
              <div className="kb-toc-group">
                <button
                  type="button"
                  className={`kb-toc-sec ${activeSec === `${topic.id}-formulas` ? 'kb-toc-active' : ''}`}
                  onClick={() => jumpTo(`sec-${topic.id}-formulas`)}
                >
                  <span className="kb-toc-no">Σ</span>
                  <span>Công thức &amp; Ghi nhớ nhanh</span>
                </button>
                <button
                  type="button"
                  className={`kb-toc-sec ${activeSec === `${topic.id}-cards` ? 'kb-toc-active' : ''}`}
                  onClick={() => jumpTo(`sec-${topic.id}-cards`)}
                >
                  <span className="kb-toc-no">?</span>
                  <span>Flashcards tự kiểm tra</span>
                </button>
              </div>
            </nav>
            <button type="button" className="kb-toc-top" onClick={() => jumpTo('kb-top')}>
              <ArrowUp size={13} /> Lên đầu trang
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
