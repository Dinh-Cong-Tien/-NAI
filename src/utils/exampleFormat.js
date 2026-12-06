// Phân tích đoạn "VD ..." trong một dòng lý thuyết thành cấu trúc rõ ràng để hiển thị:
//   [{ title, rows: [{ key, value }] | null, text }]
// - Nhiều ví dụ nối bằng ". VD ..." được tách thành nhiều ví dụ riêng.
// - Tiêu đề ngắn đứng trước ":" hoặc " — " (VD "xe:", "Taxi —") được tách ra.
// - Thân ví dụ có nhiều ý ngăn cách bằng ";" được tách thành từng dòng; mỗi dòng
//   dạng "Khóa: ...", "Khóa = ..." hoặc "Trái → Phải" được tách thành cặp khóa – giá trị.

function splitKey(part) {
  const r = splitKeyRaw(part);
  if (!r || /⇒/.test(r.key)) return null;
  return r;
}

function splitKeyRaw(part) {
  let m = /^([^:=→]{1,40}?):\s+(.+)$/.exec(part);
  if (m) return { key: m[1].trim(), sep: ':', value: m[2].trim() };
  m = /^([^:=→]{1,40}?)\s=\s(.+)$/.exec(part);
  if (m) return { key: m[1].trim(), sep: '=', value: m[2].trim() };
  m = /^([^:=→]{1,40}?)\s→\s(.+)$/.exec(part);
  if (m) return { key: m[1].trim(), sep: '→', value: m[2].trim() };
  return null;
}

function parseOne(raw) {
  let text = raw.trim().replace(/\.$/, '');
  let title = null;
  const lead = /^([^:—=[\]()]{1,40}?)(?::|\s—)\s+(.+)$/.exec(text);
  if (lead) {
    title = lead[1].trim();
    text = lead[2].trim();
  }
  const parts = text.split(/;\s+/).map((p) => p.trim()).filter(Boolean);
  // "A = x, B = y" (không có ";") ⇒ tách theo dấu phẩy nếu mọi phần đều dạng Khóa = giá trị
  if (parts.length === 1 && !/⇒/.test(text)) {
    const commaParts = text.split(/,\s+(?=[^,=]{1,30}\s=\s)/);
    if (commaParts.length >= 2 && commaParts.every((p) => splitKey(p))) {
      return { title, rows: commaParts.map(splitKey), text: null };
    }
  }
  if (parts.length >= 2) {
    const rows = parts.map((p) => splitKey(p) || { key: null, sep: null, value: p });
    return { title, rows, text: null };
  }
  return { title, rows: null, text };
}

export function parseExamples(exampleText) {
  return exampleText
    .split(/\.\s+VD(?: slide)?:?\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(parseOne);
}

// Tách phần "VD ..." nằm giữa câu: trả về [phần chính, phần ví dụ | null]
export function splitExample(text) {
  const re = /(?:\s—\s|(?<=[.;])\s)VD(?: slide)?:?\s/g;
  let m;
  while ((m = re.exec(text))) {
    if (m.index < 15) continue;
    const before = text.slice(0, m.index);
    const depth = (before.match(/\(/g) || []).length - (before.match(/\)/g) || []).length;
    if (depth > 0) continue; // "VD" nằm trong ngoặc ⇒ giữ nguyên trong câu
    return [before.trim(), text.slice(m.index + m[0].length).trim()];
  }
  return [text, null];
}

// ---------------------------------------------------------------------------
// Chia một đoạn lý thuyết dài thành các khối dễ đọc:
//   { type: 'p', text } | { type: 'ol', items } | { type: 'ul', items }
// - "(1) ... (2) ... (3) ..." ⇒ danh sách đánh số
// - Nhiều câu ⇒ câu đầu làm đoạn dẫn, các câu sau thành gạch đầu dòng
// - Nhiều ý ngăn cách bằng ";" ⇒ gạch đầu dòng
// Chỉ tách ở "mức ngoài cùng" (không nằm trong ngoặc / dấu nháy).

function depthAt(text, end) {
  let d = 0;
  let q = false;
  for (let i = 0; i < end; i++) {
    const c = text[i];
    if (c === '"') q = !q;
    else if (c === '(' || c === '[' || c === '{') d++;
    else if (c === ')' || c === ']' || c === '}') d = Math.max(0, d - 1);
  }
  return q ? d + 1 : d;
}

function topSplit(text, re) {
  const out = [];
  let last = 0;
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  let m;
  while ((m = g.exec(text))) {
    if (m[0].length === 0) {
      g.lastIndex++;
      continue;
    }
    if (depthAt(text, m.index) !== 0) continue;
    out.push(text.slice(last, m.index));
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out.map((t) => t.trim()).filter(Boolean);
}

const SENTENCE_RE = /(?<=[.?!])\s+(?=[\p{Lu}])/u;
const cleanItem = (t) =>
  t
    .replace(/\s*(?:[;,]|—|\bvà|\bhoặc)\s*$/u, '')
    .replace(/(?<!\.)\.$/, '')
    .trim()
    // Viết hoa chữ đầu nếu là một từ thường (không phải tên biến như x_i, h₁, p = …)
    .replace(/^(\p{Ll})(?=\p{Ll}+\s(?![=≤≥<>]))/u, (c) => c.toUpperCase());

function splitEnum(text) {
  const re = /\((\d+)\)\s+/g;
  const marks = [];
  let m;
  while ((m = re.exec(text))) {
    if (depthAt(text, m.index) !== 0) continue;
    if (Number(m[1]) !== marks.length + 1) continue;
    marks.push({ start: m.index, end: m.index + m[0].length });
  }
  if (marks.length < 2) return null;
  const lead = text.slice(0, marks[0].start).replace(/\s*[—:]\s*$/, '').trim();
  const items = marks.map((mk, i) => text.slice(mk.end, i + 1 < marks.length ? marks[i + 1].start : text.length).trim());
  // Phần đuôi của ý cuối: sau " — " hoặc câu mới
  let tail = '';
  const lastItem = items[items.length - 1];
  const cut = topSplit(lastItem, /(?<=\?)\s—\s|\s—\s(?=và\s)/);
  if (cut.length > 1) {
    items[items.length - 1] = cut[0];
    tail = cut.slice(1).join(' — ');
  } else {
    const sents = topSplit(lastItem, SENTENCE_RE);
    if (sents.length > 1) {
      items[items.length - 1] = sents[0];
      tail = sents.slice(1).join(' ');
    }
  }
  const blocks = [];
  if (lead) blocks.push({ type: 'p', text: lead.endsWith(':') ? lead : lead + ':' });
  blocks.push({ type: 'ol', items: items.map(cleanItem).filter(Boolean) });
  if (tail) blocks.push({ type: 'p', text: tail.replace(/^và\s+/u, '').replace(/^\p{Ll}/u, (c) => c.toUpperCase()) });
  return blocks;
}

function semiItems(text) {
  return topSplit(text, /;\s+/).map(cleanItem).filter(Boolean);
}

export function structureBody(text) {
  if (typeof text !== 'string' || text.length < 110) return [{ type: 'p', text }];
  const en = splitEnum(text);
  if (en) return en;
  const sents = topSplit(text, SENTENCE_RE);
  if (sents.length >= 3) {
    const items = [];
    sents.slice(1).forEach((s) => {
      const parts = semiItems(s);
      if (parts.length >= 3) items.push(...parts);
      else items.push(cleanItem(s));
    });
    const head = semiItems(sents[0]);
    if (head.length >= 2) return [{ type: 'ul', items: [...head, ...items] }];
    return [{ type: 'p', text: sents[0] }, { type: 'ul', items }];
  }
  if (sents.length === 2) {
    const tail = semiItems(sents[1]);
    return [
      { type: 'p', text: sents[0] },
      tail.length >= 2 ? { type: 'ul', items: tail } : { type: 'p', text: sents[1] }
    ];
  }
  const parts = semiItems(text);
  if (parts.length >= 2) return [{ type: 'ul', items: parts }];
  return [{ type: 'p', text }];
}
