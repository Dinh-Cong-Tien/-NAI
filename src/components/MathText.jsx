// Hiển thị công thức viết dạng chữ cho dễ đọc:
//   a^b, a^(…)  → số mũ (superscript)      VD: b^d, e^(−ΔE/T), 3^10
//   a_b, a_{…}  → chỉ số dưới (subscript)  VD: T_t, p_i, E_train, w_mới, argmax_{s∈S}
// Mã đề kiểu TTNT_T1 (từ viết hoa ≥ 2 chữ trước "_") được giữ nguyên.
// Ký tự "_" đứng riêng (ô trống của 8-puzzle) được giữ nguyên.

// Nhóm trong ngoặc cho phép lồng 1 cấp: (w+1), (−ΔE/T), (C*/ε)
const PAREN = String.raw`\((?:[^()]|\([^()]*\))*\)`;
const TOKEN_RE = new RegExp(
  String.raw`\^(${PAREN}|\{[^}]+\}|[\p{L}\d∞]+)|(?<=[\p{L}\d)∏∑])(?<!\p{Lu}{2})_(\{[^}]+\}|[\p{L}\d]+(?![\p{L}]))`,
  'gu'
);

function strip(group) {
  if ((group.startsWith('(') && group.endsWith(')')) || (group.startsWith('{') && group.endsWith('}'))) {
    return group.slice(1, -1);
  }
  return group;
}

export function renderMath(text) {
  if (typeof text !== 'string' || (!text.includes('^') && !text.includes('_'))) return text;
  const out = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN_RE)) {
    // Tên định danh kiểu transition_model, ax5_azbw: từ trước "_" ≥ 3 ký tự và sau "_" ≥ 4 ký tự ⇒ giữ nguyên
    if (m[2] !== undefined && !m[2].startsWith('{') && m[2].length >= 4) {
      const base = text.slice(0, m.index).match(/[\p{L}\d]*$/u)[0];
      if (base.length >= 3) continue;
    }
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(<sup key={key++}>{renderMath(strip(m[1]))}</sup>);
    } else {
      out.push(<sub key={key++}>{renderMath(strip(m[2]))}</sub>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function MathText({ children }) {
  return <>{renderMath(children)}</>;
}

// Lưới 3x3 cho bài 8-puzzle. grid: mảng 3 hàng, ô trống = 0 hoặc null.
export function PuzzleBoards({ boards }) {
  return (
    <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap', margin: '6px 0 12px' }}>
      {boards.map((b, i) => (
        <div key={i} style={{ textAlign: 'center' }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>{b.label}</div>
          <table style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
            <tbody>
              {b.grid.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      style={{
                        width: 38,
                        height: 38,
                        border: '2px solid #334155',
                        textAlign: 'center',
                        fontWeight: 800,
                        fontSize: 17,
                        background: cell ? '#ffffff' : '#cbd5e1'
                      }}
                    >
                      {cell || ''}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
