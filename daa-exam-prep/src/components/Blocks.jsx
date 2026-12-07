import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lightbulb, CheckCircle2, AlertTriangle } from 'lucide-react';
import { TreeSVG, GraphSVG, Maze, Mats, Board } from './Viz';

export const Rich = ({ html, as: Tag = 'span', className }) => <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;

export function DataTable({ head, rows, caption, center }) {
  return (
    <div className="tbl-wrap">
      <table className={`tbl ${center ? 'tbl-center' : ''}`}>
        {head && (
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i}>
                  <Rich html={h} />
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((c, j) => {
                const obj = c && typeof c === 'object';
                return (
                  <td key={j} className={obj && c.hl ? `cell-${c.hl}` : ''}>
                    <Rich html={obj ? c.v : String(c)} />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <div className="viz-cap">{caption}</div>}
    </div>
  );
}

export function Code({ code, title }) {
  return (
    <div className="code">
      {title && <div className="code-title">{title}</div>}
      <pre>{code}</pre>
    </div>
  );
}

export function Blocks({ blocks }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'p':
            return <Rich key={i} as="p" html={b.html} className="bp" />;
          case 'h':
            return (
              <h4 key={i} className="bh">
                {b.text}
              </h4>
            );
          case 'list':
            return (
              <ul key={i} className="bl">
                {b.items.map((t, j) => (
                  <Rich key={j} as="li" html={t} />
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={i} className="bl">
                {b.items.map((t, j) => (
                  <Rich key={j} as="li" html={t} />
                ))}
              </ol>
            );
          case 'code':
            return <Code key={i} code={b.code} title={b.title} />;
          case 'table':
            return <DataTable key={i} {...b} />;
          case 'formula':
            return <Rich key={i} as="div" html={b.html} className="formula" />;
          case 'answer':
            return (
              <div key={i} className="answer">
                <CheckCircle2 size={17} />
                <Rich html={b.html} />
              </div>
            );
          case 'tip':
            return (
              <div key={i} className="tip">
                <Lightbulb size={16} />
                <Rich html={b.html} />
              </div>
            );
          case 'warn':
            return (
              <div key={i} className="warn">
                <AlertTriangle size={16} />
                <Rich html={b.html} />
              </div>
            );
          case 'part':
            return (
              <div key={i} className="part">
                <div className="part-title">
                  <span>{b.label}</span>
                  {b.points && <span className="pts">{b.points} điểm</span>}
                </div>
                <Blocks blocks={b.blocks} />
              </div>
            );
          case 'row':
            return (
              <div key={i} className="brow">
                <Blocks blocks={b.blocks} />
              </div>
            );
          case 'mats':
            return <Mats key={i} items={b.items} />;
          case 'tree':
            return <TreeSVG key={i} {...b} />;
          case 'graph':
            return <GraphSVG key={i} g={b.g} hl={b.hl} caption={b.caption} />;
          case 'maze':
            return <Maze key={i} {...b} />;
          case 'board':
            return <Board key={i} n={b.n} cols={b.cols} title={b.title} />;
          case 'boards':
            return (
              <div key={i} className="brow">
                {b.items.map((x, j) => (
                  <Board key={j} n={x.n} cols={x.cols} title={x.title} />
                ))}
              </div>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

// Một câu hỏi: đề + nút "Xem lời giải" riêng.
export function Question({ q, all }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (all) setOpen(all.v);
  }, [all]);
  const shown = open;
  return (
    <div className="q">
      <div className="q-head">
        <span className="q-no">Câu {q.no}</span>
        <span className="q-topic">{q.topic}</span>
        <span className="q-pts">{q.points} điểm</span>
      </div>
      <div className="q-body">
        <Blocks blocks={q.prompt} />
      </div>
      <button type="button" className={`btn ${shown ? 'btn-ghost' : 'btn-primary'}`} onClick={() => setOpen((o) => !o)}>
        {shown ? <EyeOff size={15} /> : <Eye size={15} />}
        {shown ? 'Ẩn lời giải' : 'Xem lời giải'}
      </button>
      {shown && (
        <div className="sol">
          <div className="sol-title">Lời giải chi tiết</div>
          <Blocks blocks={typeof q.solution === 'function' ? q.solution() : q.solution} />
        </div>
      )}
    </div>
  );
}
