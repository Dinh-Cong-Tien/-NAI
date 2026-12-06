import { renderMath } from './MathText';

// Hiển thị lời giải có cấu trúc: mỗi phần gồm tiêu đề, bảng từng bước, các gạch đầu dòng và kết luận.
// sections: [{ title, table?: { columns, rows }, bullets?: [], groups?: [{ heading, text?, bullets? }], conclusion? }]
function Bullets({ items }) {
  return (
    <ul style={{ margin: '6px 0 0', paddingLeft: 22 }}>
      {items.map((b, i) => (
        <li key={i} style={{ margin: '3px 0' }}>{renderMath(b)}</li>
      ))}
    </ul>
  );
}

export default function RichSolution({ sections }) {
  return (
    <div>
      {sections.map((s, si) => (
        <div key={si} style={{ marginTop: si === 0 ? 6 : 16 }}>
          {s.title && <div style={{ fontWeight: 800, color: '#065f46', marginBottom: 6 }}>{renderMath(s.title)}</div>}

          {s.table && (
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table" style={{ background: 'white' }}>
                <thead>
                  <tr>
                    {s.table.columns.map((c, i) => (
                      <th key={i}>{renderMath(c)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r, ri) => (
                    <tr key={ri}>
                      {r.map((cell, ci) => (
                        <td key={ci} className={ci >= 2 ? 'mono' : undefined} style={ci === 1 ? { fontWeight: 700 } : undefined}>
                          {renderMath(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {s.bullets && <Bullets items={s.bullets} />}

          {s.groups &&
            s.groups.map((g, gi) => (
              <div key={gi} style={{ marginTop: 8 }}>
                {g.heading && <strong>{renderMath(g.heading)}</strong>}
                {g.text && <div style={{ marginTop: 3 }}>{renderMath(g.text)}</div>}
                {g.bullets && <Bullets items={g.bullets} />}
                {g.formula &&
                  [].concat(g.formula).map((f, fi) => (
                    <div key={fi} style={{ textAlign: 'center', margin: '8px 0', fontSize: 15.5, fontWeight: 600 }}>
                      {renderMath(f)}
                    </div>
                  ))}
              </div>
            ))}

          {s.conclusion && (
            <div style={{ marginTop: 8, fontWeight: 700 }}>
              <strong>Kết luận:</strong> {renderMath(s.conclusion)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
