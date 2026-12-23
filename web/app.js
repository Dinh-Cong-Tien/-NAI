(() => {
'use strict';
/* ================= helpers ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const hasKanji = s => /[一-龯々]/.test(s || '');
const clean = s => String(s || '').replace(/（[^）]*）|\([^)]*\)/g, '').replace(/[～〜|]/g, '').trim();
const app = $('#app');
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200); }

/* ================= storage ================= */
const KEY = 'ontn_v1';
const blank = () => ({ vocab: {}, skills: {}, listen: {}, read: {}, ltf: {}, wrong: {}, exams: [], unlock: false, lv2: 1 });
let P = (() => { try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return blank(); } })();
if (!P.lv2) { P.listen = {}; P.lv2 = 1; } // điểm nghe cũ (trắc nghiệm) không còn tính
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
function record(kind, key, pct) {
  const box = P[kind]; const prev = box[key] || 0;
  box[key] = Math.max(prev, pct); save(); updateLock();
  return pct > prev;
}

/* ================= kana ================= */
const RM = {};
(() => {
  Object.assign(RM, { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お' });
  const rows = { k: 'かきくけこ', s: 'さしすせそ', t: 'たちつてと', n: 'なにぬねの', h: 'はひふへほ', m: 'まみむめも', r: 'らりるれろ', g: 'がぎぐげご', z: 'ざじずぜぞ', d: 'だぢづでど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ' };
  for (const r in rows) 'aiueo'.split('').forEach((v, i) => RM[r + v] = rows[r][i]);
  Object.assign(RM, { ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ', si: 'し', ti: 'ち', tu: 'つ', hu: 'ふ', zi: 'じ', di: 'ぢ', du: 'づ', la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ', xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', xtu: 'っ', ltu: 'っ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ', fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', vu: 'ゔ', she: 'しぇ', che: 'ちぇ', je: 'じぇ' });
  const yo = { k: 'き', g: 'ぎ', n: 'に', h: 'ひ', m: 'み', r: 'り', b: 'び', p: 'ぴ', s: 'し', t: 'ち', z: 'じ', j: 'じ', c: 'ち', d: 'ぢ' };
  for (const k in yo) { RM[k + 'ya'] = yo[k] + 'ゃ'; RM[k + 'yu'] = yo[k] + 'ゅ'; RM[k + 'yo'] = yo[k] + 'ょ'; }
  Object.assign(RM, { sha: 'しゃ', shu: 'しゅ', sho: 'しょ', cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', ja: 'じゃ', ju: 'じゅ', jo: 'じょ' });
})();
function toKana(s) {
  s = s.toLowerCase(); let out = '', i = 0;
  while (i < s.length) {
    const c = s[i], nx = s[i + 1];
    if (!/[a-z\-']/.test(c)) { out += c; i++; continue; }
    if (c === '-') { out += 'ー'; i++; continue; }
    if (c === 'n') {
      if (nx === "'") { out += 'ん'; i += 2; continue; }
      if (nx === 'n') { out += 'ん'; i += /[aiueoy]/.test(s[i + 2] || '') ? 1 : 2; continue; }
      if (!nx || !/[aiueoy]/.test(nx)) { out += 'ん'; i++; continue; }
    }
    if (c === nx && /[bcdfghjkmpqrstvwxyz]/.test(c)) { out += 'っ'; i++; continue; }
    let m = false;
    for (const L of [3, 2, 1]) { const k = s.substr(i, L); if (RM[k]) { out += RM[k]; i += L; m = true; break; } }
    if (!m) { out += c; i++; }
  }
  return out;
}
const kataToHira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
function norm(s) {
  s = String(s || '').normalize('NFKC');
  if (/[a-z]/i.test(s)) s = toKana(s);
  s = kataToHira(s);
  s = s.replace(/\([^)]*\)/g, '').replace(/[\s、。,.!?・「」『』~〜\-_"'：:;；|]/g, '');
  return s.toLowerCase();
}
const VOW = {};
[['あ','あかさたなはまやらわがざだばぱぁゃ'],['い','いきしちにひみりぎじぢびぴぃ'],['う','うくすつぬふむゆるぐずづぶぷぅゅ'],['え','えけせてねへめれげぜでべぺぇ'],['お','おこそとのほもよろをごぞどぼぽぉょ']].forEach(([v, cs]) => cs.split('').forEach(c => VOW[c] = v));
const loose = s => s.replace(/(.)ー/g, (m, c) => c + (VOW[c] || 'ー'));
const same = (a, b) => { a = norm(a); b = norm(b); return !!b && (a === b || loose(a) === loose(b) || a.replace(/^わたしは/, '') === b.replace(/^わたしは/, '')); };
const normVi = s => String(s || '').toLowerCase().normalize('NFC').replace(/[.,!?;:()"'…]/g, '').replace(/\s+/g, ' ').trim();
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
const simil = (a, b) => { const L = Math.max(a.length, b.length); return L ? Math.round((1 - lev(a, b) / L) * 100) : 0; };

/* ================= speech ================= */
let jaVoice = null;
function loadVoices() { if (!('speechSynthesis' in window)) return; const vs = speechSynthesis.getVoices(); jaVoice = vs.find(v => /ja[-_]JP/i.test(v.lang)) || vs.find(v => /^ja/i.test(v.lang)) || null; }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(t, rate) {
  if (!('speechSynthesis' in window)) { toast('Trình duyệt không hỗ trợ đọc tiếng Nhật'); return; }
  if (!jaVoice) loadVoices();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean(t)); u.lang = 'ja-JP'; if (jaVoice) u.voice = jaVoice; u.rate = rate || 0.9;
  speechSynthesis.speak(u);
  if (!jaVoice && !speak._warned) { speak._warned = true; toast('Chưa thấy giọng đọc tiếng Nhật – hãy cài "Japanese" trong Windows Settings › Speech'); }
}
const spk = t => `<button class="spk" data-say="${esc(clean(t))}" title="Nghe phát âm">🔊</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { e.stopPropagation(); speak(b.dataset.say); } });

/* ================= data ================= */
const W = VOCAB.map((r, i) => ({ id: 'v' + i, u: r[0], kana: r[1], kanji: r[2], vi: r[3], se: false }));
const SE = SE_VOCAB.map((r, i) => ({ id: 's' + i, u: r[0], kana: r[2], kanji: r[1], vi: r[3], se: true, star: !!r[4] }));
const ALLW = [...W, ...SE];
const main = w => (w.se ? w.kanji : (hasKanji(w.kanji) ? w.kanji : w.kana));
const sub = w => (hasKanji(main(w)) && clean(w.kana) !== clean(main(w)) ? w.kana : '');
// Âm Hán Việt từng chữ: 大使館 → 大 ĐẠI · 使 SỨ · 館 QUÁN
const hvLine = s => {
  const H = window.HV || {}, out = []; let prev = '';
  for (const c of s) { const h = c === '々' ? prev : H[c]; if (h) out.push(`<span><b>${c}</b> ${h}</span>`); if (H[c]) prev = H[c]; }
  return out.length ? `<div class="hv">${out.join('<i>·</i>')}</div>` : '';
};
const full = w =>sub(w) ? `${main(w)}（${clean(w.kana)}）` : main(w);
const VUNITS = ['18', '19', '20', '21', '22', '23', '24', 'Sup'];
const uLabel = u => u === 'Sup' ? 'Sup Unit' : u === 'SE' ? 'Từ vựng SE' : 'Unit ' + u;
const SENT = SENTENCES.map((r, i) => ({ id: i, u: r[0], vi: r[1], chunks: r[2].split('|'), ja: r[2].replace(/\|/g, ''), kana: r[3], alt: r[4] || [] }));
const SUNITS = [...new Set(SENT.map(s => s.u))];
const KJ = KANJI.map(r => ({ k: r[0], r: r[1], vi: r[2], d: r[3] }));
const KJX = W.filter(w => hasKanji(w.kanji) && !/[～（(]/.test(w.kanji + w.kana)).map(w => ({ k: w.kanji, r: w.kana, vi: w.vi, d: null }));

/* distractors */
function distract(correct, pool, n = 3) {
  const out = []; const seen = new Set([correct]);
  for (const x of shuffle(pool)) { if (!x || seen.has(x)) continue; seen.add(x); out.push(x); if (out.length >= n) break; }
  return out;
}
function mcq(correct, wrongs) { const opts = shuffle([correct, ...wrongs]); return { opts, ans: opts.indexOf(correct) }; }

/* ================= question builders ================= */
/* ---- Giải thích vì sao các đáp án còn lại sai ---- */
const WHY_OV = {
  'とても': 'rất (dùng với câu khẳng định)', 'なに': 'cái gì', 'いつ': 'khi nào', 'どれ': 'cái nào', 'いつも': 'lúc nào cũng',
  '枚': 'lượng từ đếm vật mỏng, phẳng (giấy, áo…)', '本': 'lượng từ đếm vật dài (chai, bút…)', '台': 'lượng từ đếm máy móc, xe', '冊': 'lượng từ đếm sách, vở',
  'はず': 'chắc chắn là ~ (dự đoán)', 'わけ': 'lý do / có nghĩa là', 'くせ': 'tật, thói quen xấu',
  '息を吸って': 'hít thở', '足を踏んで': 'giẫm lên chân', '葉を包んで': 'gói lá',
  'すぎました': '(V-すぎる) làm ~ quá mức', '込んだ': '(V-込む) ~ vào trong', '出した': '(V-出す) bỗng bắt đầu ~', '出して': '(V-出す) bỗng bắt đầu ~',
  '終わった': '(V-終わる) làm xong ~', '終わりました': '(V-終わる) làm xong ~', '終わって': '(V-終わる) làm xong ~',
  'を交換する': 'đổi / thay ~', 'を入力する': 'nhập ~', 'を入力して': 'nhập ~', 'を訪問する': 'đến thăm ~', 'を繋ぐ': 'nối ~',
  'を壊して': 'làm hỏng ~', 'を壊す': 'làm hỏng ~', 'を間違えて': 'nhầm ~', 'を間違える': 'nhầm ~', 'を破る': 'phá vỡ ~',
  'てみて': '(V-てみる) thử làm ~', 'てあげて': '(V-てあげる) làm ~ cho người khác', 'てあげます': '(V-てあげる) làm ~ cho người khác', 'てもらいます': '(V-てもらう) được người khác làm ~ cho',
  'ておく': '(V-ておく) làm sẵn ~', 'てしまう': '(V-てしまう) lỡ ~ / ~ mất rồi', '詳しくない': 'không rành, không am hiểu',
  'しかってくれました': 'đã mắng (cho)', 'ほえてくれました': 'đã sủa (cho)', 'ころんでくれました': 'đã ngã (cho)',
  'すって': 'hút / hít', 'ふんで': 'giẫm', 'ついで': 'rót', 'つがれて': 'được rót',
  'さいています': 'đang nở (hoa)', 'さいている': 'đang nở (hoa)', 'さかない': 'không nở (hoa)', 'さく': 'nở (hoa)',
  '育ちました': 'lớn lên', '育ちます': 'lớn lên', 'チェックイン': 'làm thủ tục check-in', 'うごいている': 'đang chuyển động',
};
const cpre = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };
function wordOf(s) {
  let best = null, bs = 0;
  for (const w of ALLW) for (const f of [clean(main(w)), clean(w.kana)]) {
    if (!f) continue; if (f === s) return w;
    const c = cpre(s, f); if ((c >= 2 || (c >= 1 && hasKanji(s[0]))) && c > bs) { bs = c; best = w; }
  }
  return best;
}
const meanOf = s => { if (WHY_OV[s]) return WHY_OV[s]; const w = wordOf(s); return w ? `${full(w)} – ${w.vi}` : ''; };
const whyWord = o => { const m = meanOf(o); return m ? `nghĩa là “${esc(m)}”, không hợp với nghĩa của câu.` : 'không hợp với nghĩa / ngữ pháp của câu.'; };
function readDiff(r, v) {
  const tag = c => `<b class="jp">${esc(c)}</b>`;
  const other = ALLW.find(w => clean(w.kana) === v);
  if (other) return `là cách đọc của từ <span class="jp">${esc(full(other))}</span> (${esc(other.vi)}). Đọc đúng: ${tag(r)}.`;
  const lng = c => c === 'う' || c === 'い' ? `trường âm ${tag(c)}` : c === 'っ' ? `âm ngắt ${tag('っ')}` : c === 'ん' ? `âm ${tag('ん')}` : tag(c);
  if (v.length === r.length - 1) for (let i = 0; i < r.length; i++) if (r.slice(0, i) + r.slice(i + 1) === v) return `thiếu ${lng(r[i])}. Đọc đúng: ${tag(r)}.`;
  if (v.length === r.length + 1) for (let i = 0; i < v.length; i++) if (v.slice(0, i) + v.slice(i + 1) === r) return `thừa ${lng(v[i])}. Đọc đúng: ${tag(r)}.`;
  if (v.length === r.length) {
    const d = [...r].map((c, i) => c !== v[i] ? i : -1).filter(i => i >= 0);
    if (d.length === 1) { const a = r[d[0]], b = v[d[0]];
      const kind = DK[a] === b ? 'nhầm âm đục / âm trong' : PK[a] === b ? 'nhầm âm bán đục' : 'ゃゅょ'.includes(a) && 'ゃゅょ'.includes(b) ? 'nhầm âm ghép' : 'sai âm';
      return `${kind}: ${tag(a)} → ${tag(b)}. Đọc đúng: ${tag(r)}.`; }
  }
  return `đọc sai. Đọc đúng: ${tag(r)}.`;
}
function kanjiDiff(right, wrong) {
  const H = window.HV || {}, a = [...right], b = [...wrong], out = [];
  b.forEach((c, i) => { if (c !== a[i]) out.push(`chữ <b class="jp">${esc(c)}</b>${H[c] ? ' (' + H[c] + ')' : ''} trông giống nhưng không phải <b class="jp">${esc(a[i] || '')}</b>${H[a[i]] ? ' (' + H[a[i]] + ')' : ''}`); });
  return out.length ? out.join('; ') + '.' : 'viết sai.';
}
function qVocab(w, type, pool) {
  const same = pool.filter(x => x !== w);
  const glob = (w.se ? SE : W).filter(x => x !== w);
  const fill = (f, n = 3) => { let d = distract(f(w), same.map(f)); if (d.length < n) d = d.concat(distract(f(w), glob.map(f).filter(x => !d.includes(x)), n - d.length)); return d; };
  const subTxt = sub(w) ? `<div class="small jp">${esc(clean(w.kana))}</div>` : '';
  if (type === 'read' && !hasKanji(main(w))) type = 'jp2vi';
  if (type === 'jp2vi') {
    const m = mcq(w.vi, fill(x => x.vi));
    return { kind: 'mcq', why: o => { const x = ALLW.find(y => y.vi === o); return x ? `là nghĩa của từ <span class="jp">${esc(full(x))}</span>.` : ''; }, tag: 'Chọn nghĩa đúng', say: w.kana, prompt: `<div><span class="jp">${esc(main(w))}</span>${subTxt}</div>`, ...m, wid: w.id, review: `${full(w)} = ${w.vi}` };
  }
  if (type === 'vi2jp') {
    const m = mcq(main(w), fill(main));
    return { kind: 'mcq', why: o => { const x = ALLW.find(y => main(y) === o); return x ? `nghĩa là “${esc(x.vi)}”.` : ''; }, tag: 'Chọn từ tiếng Nhật', prompt: esc(w.vi), ...m, wid: w.id, review: `${w.vi} = ${full(w)}`, explain: `<span class="jp">${esc(full(w))}</span> ${spk(w.kana)}` };
  }
  if (type === 'read') {
    const kpool = (same.filter(x => hasKanji(main(x))).length >= 3 ? same.filter(x => hasKanji(main(x))) : glob.filter(x => hasKanji(main(x))));
    const m = mcq(clean(w.kana), distract(clean(w.kana), kpool.map(x => clean(x.kana))));
    return { kind: 'mcq', why: o => readDiff(clean(w.kana), o), tag: 'Chọn cách đọc đúng', prompt: `<span class="jp huge">${esc(main(w))}</span>`, ...m, wid: w.id, review: `${full(w)} – ${w.vi}`, explain: `Nghĩa: ${esc(w.vi)} ${spk(w.kana)}` };
  }
  // type
  return { kind: 'input', tag: 'Gõ cách đọc tiếng Nhật (hiragana/romaji)', prompt: esc(w.vi), accept: [clean(w.kana), clean(main(w))], show: full(w), say: null, wid: w.id, sayAfter: w.kana, review: `${w.vi} = ${full(w)}` };
}
/* ---- Từ vựng dạng câu (kiểu đề thi): từ in đậm → chọn cách đọc; từ không có kanji → điền chỗ trống ---- */
const exKey = w => w.u + ':' + clean(main(w));
const exOf = w => ((w.se ? window.SEEX : window.VEX) || {})[exKey(w)];
function parseEx(s, w) {
  const m = s.match(/\{([^}|]+)(?:\|([^}]+))?\}/);
  return { surface: m[1], reading: m[2] || clean(w.kana), before: s.slice(0, m.index), after: s.slice(m.index + m[0].length) };
}
const DK = {}, PK = {};
'かが きぎ くぐ けげ こご さざ しじ すず せぜ そぞ ただ ちぢ つづ てで とど はば ひび ふぶ へべ ほぼ'.split(' ').forEach(p => { DK[p[0]] = p[1]; DK[p[1]] = p[0]; });
'はぱ ひぴ ふぷ へぺ ほぽ ばぱ びぴ ぶぷ べぺ ぼぽ'.split(' ').forEach(p => { PK[p[0]] = p[1]; PK[p[1]] = p[0]; });
function readingVariants(r, surface) {
  let pre = 0; while (pre < r.length && pre < surface.length && r[pre] === surface[pre]) pre++;
  let suf = 0; while (suf < r.length - pre && suf < surface.length - pre && r[r.length - 1 - suf] === surface[surface.length - 1 - suf]) suf++;
  const A = r.slice(0, pre), Z = r.slice(r.length - suf), c = [...r.slice(pre, r.length - suf)];
  const out = new Set();
  const add = arr => { const v = A + arr.join('') + Z; if (arr.length && v !== r) out.add(v); };
  const rep = (i, x) => { const a = c.slice(); a[i] = x; add(a); };
  const del = i => { const a = c.slice(); a.splice(i, 1); add(a); };
  const ins = (i, x) => { const a = c.slice(); a.splice(i, 0, x); add(a); };
  c.forEach((ch, i) => {
    if (DK[ch]) rep(i, DK[ch]);
    if (PK[ch]) rep(i, PK[ch]);
    if (ch === 'う' && i > 0 && ['う', 'お'].includes(VOW[c[i - 1]])) del(i);
    if (ch === 'い' && i > 0 && VOW[c[i - 1]] === 'え') del(i);
    if (VOW[ch] === 'お' && !'うんっゃゅょ'.includes(c[i + 1] || 'x')) ins(i + 1, 'う');
    if ('ゅょ'.includes(ch)) { rep(i, ch === 'ゅ' ? 'ょ' : 'ゅ'); if (c[i + 1] !== 'う') ins(i + 1, 'う'); }
    if (ch === 'っ' || ch === 'ん') del(i);
    if (i > 0 && 'かきくけこさしすせそたちてとぱぴぷぺぽ'.includes(ch) && !'っんうい'.includes(c[i - 1])) ins(i, 'っ');
  });
  if (out.size < 3) c.forEach((ch, i) => { // đổi nguyên âm trong cùng hàng (わか → わけ…)
    const row = ROWS.find(r => r.includes(ch)); if (!row) return;
    [...row].filter(x => x !== ch).forEach(x => rep(i, x));
  });
  return [...out];
}
const ROWS = ['あいうえお', 'かきくけこ', 'がぎぐげご', 'さしすせそ', 'ざじずぜぞ', 'たちつてと', 'だぢづでど', 'なにぬねの', 'はひふへほ', 'ばびぶべぼ', 'ぱぴぷぺぽ', 'まみむめも', 'らりるれろ', 'やゆよ'];
function pickVariants(r, surface) {
  const all = readingVariants(r, surface);
  const pri = shuffle(all.filter(v => Math.abs(v.length - r.length) <= 1));
  return pri.slice(0, 3);
}
function qCtx(w, pool) {
  const ex = exOf(w);
  if (!ex) return qVocab(w, hasKanji(main(w)) ? 'read' : 'jp2vi', pool);
  const p = parseEx(ex, w), plain = p.before + p.surface + p.after;
  const explain = `<span class="jp">${esc(plain)}</span> ${spk(plain)}<div class="mt small"><span class="jp">${esc(full(w))}</span>: ${esc(w.vi)}</div>`;
  if (hasKanji(p.surface)) {
    let wr = pickVariants(p.reading, p.surface);
    if (wr.length < 3) wr = wr.concat(distract(p.reading, pool.map(x => clean(x.kana)).filter(x => !wr.includes(x)), 3 - wr.length));
    const m = mcq(p.reading, wr);
    return { kind: 'mcq', why: o => readDiff(p.reading, o), tag: 'Chọn cách đọc đúng của từ gạch chân', prompt: `<span class="jp">${esc(p.before)}<u class="tgt">${esc(p.surface)}</u>${esc(p.after)}</span>`, ...m, optClass: 'jp', wid: w.id, explain, review: `${plain} → ${p.surface}（${p.reading}）` };
  }
  const kanaOnly = x => x !== w && !hasKanji(clean(main(x)));
  let cand = pool.filter(kanaOnly).map(x => clean(main(x)));
  if (cand.filter(x => x !== p.surface).length < 3) cand = cand.concat((w.se ? SE : W).filter(kanaOnly).map(x => clean(main(x))));
  const m = mcq(p.surface, distract(p.surface, cand));
  return { kind: 'mcq', why: whyWord, tag: 'Chọn từ thích hợp điền vào chỗ trống', prompt: `<span class="jp">${esc(p.before)}<b class="tgt">（　　　）</b>${esc(p.after)}</span>`, ...m, optClass: 'jp', wid: w.id, explain, review: `${plain}（${p.surface}）` };
}
const genCtx = (pool, n) => sample(pool, Math.min(n, pool.length)).map(w => qCtx(w, pool));
function genVocab(pool, n, types) {
  return sample(pool, Math.min(n, pool.length)).map(w => qVocab(w, types[Math.random() * types.length | 0], pool));
}
function qGrammar(g) {
  const m = mcq(g[3][0], g[3].slice(1));
  return { kind: 'mcq', why: o => `không phù hợp ngữ pháp trong câu này — ở đây phải dùng <b class="jp">${esc(g[3][0])}</b>.`, tag: `Ngữ pháp · ${uLabel(g[0])} · ${g[1]}`, prompt: `<span class="jp">${esc(g[2]).replace('（　）', '<b style="color:var(--accent)">（　　）</b>')}</span>`, ...m, explain: esc(g[4]) + `<div class="jp mt">→ ${esc(g[2].replace('（　）', g[3][0]))} ${spk(g[2].replace('（　）', g[3][0]))}</div>`, review: g[2].replace('（　）', `【${g[3][0]}】`) };
}
function qPattern(g) {
  const m = mcq(g[2], distract(g[2], GRAMMAR.map(x => x[2])));
  return { kind: 'mcq', why: o => { const x = GRAMMAR.find(y => y[2] === o); return x ? `là ý nghĩa của mẫu <span class="jp">${esc(x[1])}</span>.` : ''; }, tag: 'Mẫu ngữ pháp → ý nghĩa', prompt: `<span class="jp">${esc(g[1])}</span>`, ...m, explain: `Ví dụ: <span class="jp">${esc(g[3])}</span> ${spk(g[3])}<br>${esc(g[4])}`, review: `${g[1]}: ${g[2]}` };
}
function qJ2V(s) {
  const same = SENT.filter(x => x.u === s.u && x !== s);
  const m = mcq(s.vi, distract(s.vi, same.map(x => x.vi)));
  return { kind: 'mcq', why: o => { const x = SENT.find(y => y.vi === o); return x ? `là nghĩa của câu khác: <span class="jp">${esc(x.ja)}</span>.` : ''; }, tag: 'Dịch Nhật → Việt', say: s.ja, prompt: `<span class="jp">${esc(s.ja)}</span>`, ...m, review: `${s.ja} = ${s.vi}` };
}
function qJ2Vfree(s) { return { kind: 'selfvi', tag: 'Tự dịch Nhật → Việt', say: s.ja, prompt: `<span class="jp">${esc(s.ja)}</span>`, model: s.vi, review: `${s.ja} = ${s.vi}` }; }
function sentAccept(s) { return [s.ja, s.kana, ...s.alt]; }
function qArrange(s) { return { kind: 'arrange', tag: 'Sắp xếp thành câu tiếng Nhật', prompt: esc(s.vi), chunks: s.chunks, accept: [s.ja], show: s.ja, sayAfter: s.ja, review: `${s.vi} = ${s.ja}` }; }
function qV2Jfree(s) { return { kind: 'free', tag: 'Tự viết câu tiếng Nhật', prompt: esc(s.vi), accept: sentAccept(s), show: s.ja, kana: s.kana, sayAfter: s.ja, review: `${s.vi} = ${s.ja}` }; }
function qKRead(k) { return { kind: 'input', tag: 'Viết cách đọc (hiragana)', prompt: `<span class="jp huge">${esc(k.k)}</span>`, accept: [k.r], show: `${k.k}（${k.r}）– ${k.vi}`, sayAfter: k.r, review: `${k.k} = ${k.r} (${k.vi})` }; }
function qKPick(k, pool) {
  const wr = k.d ? k.d : distract(k.k, pool.map(x => x.k));
  const m = mcq(k.k, wr);
  return { kind: 'mcq', why: o => kanjiDiff(k.k, o), tag: 'Chọn chữ Hán đúng', prompt: `<span class="jp">${esc(k.r)}</span> <span class="small">(${esc(k.vi)})</span>`, ...m, optClass: 'jp', explain: `<span class="jp">${esc(k.k)}（${esc(k.r)}）</span>`, review: `${k.r} = ${k.k}` };
}
function qKDraw(k) { return { kind: 'draw', tag: 'Viết tay chữ Hán', prompt: `<span class="jp">${esc(k.r)}</span> <span class="small">(${esc(k.vi)})</span>`, target: k.k, show: `${k.k}（${k.r}）`, review: `${k.r} = ${k.k}` }; }
/* ---- Cách dùng từ & Điền kanji (dữ liệu usage.js / ksim.js) ---- */
const USE = [...(window.USAGE || []).map(r => [W, r]), ...(window.SE_USAGE || []).map(r => [SE, r])].map(([L, r], i) => { const m = r[1].match(/\{([^}|]+)(?:\|([^}]+))?\}/); return { id: i, w: L[r[0]], surface: m[1], reading: m[2] || m[1], before: r[1].slice(0, m.index), after: r[1].slice(m.index + m[0].length), d: r.slice(2, 5), vi: r[5] }; });
const KFILL = USE.filter(x => hasKanji(x.surface));
const useExplain = x => { const plain = x.before + x.surface + x.after; return `<span class="jp">${esc(plain)}</span> ${spk(plain)}<div class="mt small">${esc(x.vi)}</div><div class="mt small"><span class="jp">${esc(full(x.w))}</span>: ${esc(x.w.vi)}</div>${hvLine(x.surface)}`; };
function qUsage(x) {
  const m = mcq(x.surface, x.d);
  return { kind: 'mcq', why: whyWord, tag: 'Chọn từ thích hợp điền vào chỗ trống', prompt: `<span class="jp">${esc(x.before)}<b class="tgt">（　　　）</b>${esc(x.after)}</span>`, ...m, optClass: 'jp', wid: x.w.id, explain: useExplain(x), review: `${x.before}【${x.surface}】${x.after}` };
}
function kanjiFakes(s) {
  const S = window.KSIM || {}, cs = [...s], pos = cs.map((c, i) => S[c] ? i : -1).filter(i => i >= 0), out = new Set();
  for (const i of shuffle(pos)) for (const c of shuffle(S[cs[i]])) { if (out.size >= 3) break; const a = cs.slice(); a[i] = c; const v = a.join(''); if (v !== s) { out.add(v); break; } }
  let guard = 0;
  while (out.size < 3 && guard++ < 50) { const i = pos[Math.random() * pos.length | 0]; const a = cs.slice(); a[i] = S[cs[i]][Math.random() * 3 | 0]; if (pos.length > 1 && Math.random() < .5) { const j = pos[Math.random() * pos.length | 0]; a[j] = S[cs[j]][Math.random() * 3 | 0]; } const v = a.join(''); if (v !== s) out.add(v); }
  return [...out].slice(0, 3);
}
function qKFill(x) {
  const m = mcq(x.surface, kanjiFakes(x.surface));
  return { kind: 'mcq', why: o => kanjiDiff(x.surface, o), tag: 'Chọn cách viết kanji đúng của từ gạch chân', prompt: `<span class="jp">${esc(x.before)}<u class="tgt">${esc(x.reading)}</u>${esc(x.after)}</span>`, ...m, optClass: 'jp', wid: x.w.id, explain: useExplain(x), review: `${x.reading} → ${x.surface}` };
}
function qListen(it, kind) {
  if (kind === 'word') {
    const m = mcq(it.vi, distract(it.vi, W.map(x => x.vi)));
    return { kind: 'mcq', why: o => { const x = ALLW.find(y => y.vi === o); return x ? `là nghĩa của từ <span class="jp">${esc(full(x))}</span>.` : ''; }, tag: 'Nghe và chọn nghĩa', autoSay: it.kana, prompt: `<button class="btn dark" data-say="${esc(clean(it.kana))}">🔊 Nghe lại</button>`, ...m, explain: `<span class="jp">${esc(full(it))}</span>`, review: `${full(it)} = ${it.vi}` };
  }
  const m = mcq(it.vi, distract(it.vi, SENT.map(x => x.vi)));
  return { kind: 'mcq', why: o => { const x = SENT.find(y => y.vi === o); return x ? `là nghĩa của câu khác: <span class="jp">${esc(x.ja)}</span>.` : ''; }, tag: 'Nghe câu và chọn nghĩa', autoSay: it.ja, prompt: `<button class="btn dark" data-say="${esc(it.ja)}">🔊 Nghe lại</button>`, ...m, explain: `<span class="jp">${esc(it.ja)}</span>`, review: `${it.ja} = ${it.vi}` };
}

/* ================= question renderer ================= */
let keyHandler = null;
document.addEventListener('keydown', e => keyHandler && keyHandler(e));
const fbHtml = (ok, extra) => `<div class="fb ${ok ? 'ok' : 'bad'}">${ok ? '✓ Chính xác!' : '✗ Chưa đúng.'} ${extra || ''}</div>`;

function whyHtml(q) {
  if (!q.why) return '';
  const li = q.opts.map((o, k) => { if (k === q.ans) return ''; const r = q.why(o); return r ? `<li><b>${'ABCD'[k]}. <span class="${q.optClass || ''}">${esc(o)}</span></b> — ${r}</li>` : ''; }).join('');
  return li ? `<div class="why"><div class="why-h">Vì sao không chọn các đáp án còn lại?</div><ul>${li}</ul></div>` : '';
}
function renderQ(q, card, opt = {}) {
  const exam = !!opt.exam;
  card.innerHTML = `${q.tag && !opt.noTag ? `<div class="qtag">${q.tag}</div>` : ''}<div class="qprompt">${opt.num ? `<span class="qn">${opt.num}.</span>` : ''}${q.say ? spk(q.say) : ''}${q.prompt}</div><div class="qbody"></div><div class="fbw"></div><div class="qfoot"></div>`;
  const body = $('.qbody', card), fbw = $('.fbw', card), foot = $('.qfoot', card);
  const ctl = { done: false, answered: () => true };
  const end = (ok, extra) => {
    if (ctl.done) return; ctl.done = true; ctl.ok = ok;
    if (exam) return;
    fbw.innerHTML = fbHtml(ok, extra); foot.innerHTML = '';
    if (q.sayAfter && !ok) speak(q.sayAfter);
    opt.onResult && opt.onResult(ok, foot);
  };
  const ansLine = () => q.show ? `<div class="mt">Đáp án: <span class="jp" style="font-size:18px">${esc(q.show)}</span> ${q.sayAfter ? spk(q.sayAfter) : ''}</div>` : '';
  const selfBtns = (cb) => { foot.innerHTML = `<button class="btn ok" data-s="1">✓ Tôi làm đúng</button><button class="btn" data-s="0">✗ Chưa đúng</button><span class="kbd">tự chấm theo đáp án mẫu</span>`; $$('[data-s]', foot).forEach(b => b.onclick = () => cb(b.dataset.s === '1')); };

  if (q.kind === 'mcq') {
    body.innerHTML = `<div class="opts">${q.opts.map((o, k) => `<button class="opt ${q.optClass || ''}" data-k="${k}"><span class="k">${'ABCD'[k] || k + 1}</span><span class="${q.optClass || ''}">${esc(o)}</span></button>`).join('')}</div>`;
    const btns = $$('.opt', body); ctl.sel = -1;
    ctl.answered = () => ctl.sel >= 0;
    ctl.grade = () => ctl.sel === q.ans;
    ctl.reveal = () => btns.forEach((x, k) => { x.disabled = true; if (k === q.ans) x.classList.add('right'); else if (k === ctl.sel) x.classList.add('wrong'); });
    btns.forEach(b => b.onclick = () => {
      if (ctl.done) return; ctl.sel = +b.dataset.k;
      if (exam) { btns.forEach(x => x.classList.toggle('sel', x === b)); return; }
      const ok = ctl.grade(); ctl.reveal(); end(ok, (q.explain ? `<div class="mt">${q.explain}</div>` : '') + whyHtml(q));
    });
    ctl.key = n => btns[n - 1] && btns[n - 1].click();
    if (q.autoSay) setTimeout(() => speak(q.autoSay), 250);
  }
  else if (q.kind === 'input' || q.kind === 'free') {
    body.innerHTML = `<input class="inp big" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.kind === 'free' ? 'Gõ câu tiếng Nhật (IME hoặc romaji)…' : 'Gõ hiragana hoặc romaji (trường âm katakana: dùng dấu -)…'}"><div class="preview"></div>`;
    const inp = $('input', body), pv = $('.preview', body);
    inp.oninput = () => { pv.textContent = /[a-z]/i.test(inp.value) ? '→ ' + toKana(inp.value) : ''; };
    ctl.answered = () => inp.value.trim() !== '';
    ctl.value = () => inp.value;
    ctl.grade = () => q.accept.some(a => same(a, inp.value));
    ctl.reveal = () => { inp.disabled = true; inp.style.borderColor = ctl.grade() ? 'var(--ok)' : 'var(--bad)'; if (exam) fbw.innerHTML = `<div class="small">${ctl.grade() ? '✓' : '✗'} Đáp án: <span class="jp">${esc(q.show)}</span></div>`; };
    const check = () => {
      if (ctl.done || !inp.value.trim()) { inp.focus(); return; }
      const ok = ctl.grade(); ctl.reveal();
      if (ok || q.kind === 'input') return end(ok, ansLine());
      const best = Math.max(...q.accept.map(a => simil(norm(a), norm(inp.value))));
      fbw.innerHTML = `<div class="fb info">Bạn viết: <span class="jp">${esc(inp.value)}</span><br>Đáp án mẫu: <span class="jp" style="font-size:18px">${esc(q.show)}</span> ${spk(q.show)}<br><span class="small jp">${esc(q.kana || '')}</span><div class="small mt">Độ giống đáp án mẫu: <b>${best}%</b>. Tiếng Nhật có nhiều cách viết đúng — hãy tự so sánh rồi chấm.</div></div>`;
      selfBtns(ok2 => { fbw.innerHTML = ''; end(ok2, ansLine()); });
    };
    if (!exam) { foot.innerHTML = `<button class="btn pri">Kiểm tra</button>`; $('button', foot).onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(); } }; setTimeout(() => inp.focus(), 30); }
    ctl.enter = check;
  }
  else if (q.kind === 'arrange') {
    body.innerHTML = `<div class="chips ans"></div><div class="chips pool"></div>`;
    const ansEl = $('.ans', body), poolEl = $('.pool', body);
    let order = shuffle(q.chunks.map((c, i) => i));
    if (q.chunks.length > 1 && order.every((v, i) => v === i)) order = order.reverse();
    const picked = [];
    const draw = () => {
      ansEl.innerHTML = picked.map((i, p) => `<button class="chip" data-p="${p}">${esc(q.chunks[i])}</button>`).join('') || '<span class="small" style="padding:8px">Bấm các cụm bên dưới theo đúng thứ tự…</span>';
      poolEl.innerHTML = order.map(i => `<button class="chip ${picked.includes(i) ? 'used' : ''}" data-i="${i}">${esc(q.chunks[i])}</button>`).join('');
      $$('[data-p]', ansEl).forEach(b => b.onclick = () => { if (ctl.done) return; picked.splice(+b.dataset.p, 1); draw(); });
      $$('[data-i]', poolEl).forEach(b => b.onclick = () => { if (ctl.done) return; const i = +b.dataset.i; if (!picked.includes(i)) { picked.push(i); draw(); } });
      if (ctl.done) $$('.chip', body).forEach(b => b.disabled = true);
    };
    draw();
    ctl.answered = () => picked.length > 0;
    ctl.value = () => picked.map(i => q.chunks[i]).join('');
    ctl.grade = () => picked.length === q.chunks.length && q.accept.some(a => same(a, ctl.value()));
    ctl.reveal = () => { ansEl.style.borderColor = ctl.grade() ? 'var(--ok)' : 'var(--bad)'; $$('.chip', body).forEach(b => b.disabled = true); if (exam) fbw.innerHTML = `<div class="small">${ctl.grade() ? '✓' : '✗'} Đáp án: <span class="jp">${esc(q.show)}</span></div>`; };
    const check = () => { if (ctl.done) return; if (picked.length < q.chunks.length) { toast('Hãy dùng hết các cụm từ'); return; } const ok = ctl.grade(); ctl.reveal(); end(ok, ansLine()); };
    if (!exam) { foot.innerHTML = `<button class="btn pri">Kiểm tra</button><button class="btn" data-r>Xóa hết</button>`; $('.pri', foot).onclick = check; $('[data-r]', foot).onclick = () => { picked.length = 0; draw(); }; }
    ctl.enter = check;
  }
  else if (q.kind === 'vifree') {
    body.innerHTML = `<textarea class="inp" rows="2" style="width:100%;font-size:16px" placeholder="Viết bản dịch tiếng Việt…"></textarea>`;
    const ta = $('textarea', body);
    ctl.score = null;
    ctl.answered = () => ta.value.trim() !== '';
    ctl.auto = () => { const s = viScore(ta.value, q.model); return s >= 0.75 ? 1 : s >= 0.45 ? 0.5 : 0; };
    ctl.grade = () => (ctl.score != null ? ctl.score : ctl.auto()) >= 1;
    const drawFb = () => {
      const pct = Math.round(viScore(ta.value, q.model) * 100);
      fbw.innerHTML = `<div class="fb info">Bản dịch mẫu: <b>${esc(q.model)}</b><div class="small mt">Độ giống bản mẫu: ${ta.value.trim() ? pct + '%' : '(bỏ trống)'} · Điểm câu này: <b>${ctl.score === 1 ? 'đúng' : ctl.score === 0.5 ? '½' : 'sai'}</b></div>
        <div class="row mt">${[[1, '✓ Đúng'], [0.5, '½ Đúng một nửa'], [0, '✗ Sai']].map(([v, t]) => `<button class="btn sm ${ctl.score === v ? 'dark' : ''}" data-v="${v}">${t}</button>`).join('')}<span class="kbd">Chấm lại nếu bạn dịch đúng ý nhưng khác chữ</span></div></div>`;
      $$('[data-v]', fbw).forEach(b => b.onclick = () => { ctl.score = +b.dataset.v; drawFb(); opt.onChange && opt.onChange(); });
    };
    ctl.reveal = () => { ta.disabled = true; if (ctl.score == null) ctl.score = ta.value.trim() ? ctl.auto() : 0; drawFb(); };
  }
  else if (q.kind === 'selfvi') {
    body.innerHTML = `<textarea class="inp" rows="2" style="width:100%;font-size:16px" placeholder="Viết bản dịch tiếng Việt của bạn…"></textarea>`;
    const ta = $('textarea', body);
    const reveal = () => {
      if (ctl.done) return; ta.disabled = true;
      const s = ta.value.trim() ? simil(normVi(ta.value), normVi(q.model)) : 0;
      fbw.innerHTML = `<div class="fb info">Bản dịch mẫu: <b>${esc(q.model)}</b>${ta.value.trim() ? `<div class="small mt">Độ giống bản mẫu: ${s}% — tự chấm theo ý nghĩa.</div>` : ''}</div>`;
      selfBtns(ok => { fbw.innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}">Bản dịch mẫu: <b>${esc(q.model)}</b></div>`; ctl.done = true; ctl.ok = ok; foot.innerHTML = ''; opt.onResult && opt.onResult(ok, foot); });
    };
    foot.innerHTML = `<button class="btn pri">Xem đáp án</button>`; $('button', foot).onclick = reveal;
    ctl.enter = reveal; setTimeout(() => ta.focus(), 30);
  }
  else if (q.kind === 'draw') {
    const len = q.target.length;
    const cw = len <= 2 ? 300 : Math.min(640, 120 * len), ch = len <= 2 ? 300 : 170;
    body.innerHTML = `<div class="drawwrap"><div class="cv" style="width:${cw}px;height:${ch}px;background-size:${cw / Math.max(2, Math.min(len, 5))}px ${ch / 2}px"><div class="ghost hide" style="font-size:${Math.min(ch * 0.8, cw / len * 0.88)}px">${esc(q.target)}</div><canvas></canvas></div><div class="answ"></div></div>
      <div class="row mt"><button class="btn sm" data-c>🧽 Xóa</button><button class="btn sm" data-g>👻 Hiện mẫu mờ để tô</button></div>`;
    const cv = $('canvas', body), ctx = cv.getContext('2d'), dpr = window.devicePixelRatio || 1;
    cv.width = cw * dpr; cv.height = ch * dpr; cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
    ctx.scale(dpr, dpr); ctx.lineWidth = Math.max(5, ch / 45); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#222';
    let dr = false;
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.onpointerdown = e => { dr = true; cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + .1, y + .1); ctx.stroke(); };
    cv.onpointermove = e => { if (!dr) return; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); };
    cv.onpointerup = cv.onpointercancel = () => dr = false;
    $('[data-c]', body).onclick = () => ctx.clearRect(0, 0, cw, ch);
    $('[data-g]', body).onclick = () => $('.ghost', body).classList.toggle('hide');
    const reveal = () => { if (ctl.done) return; $('.answ', body).innerHTML = `<div class="small">Đáp án</div><div class="ansbox">${esc(q.target)}</div>`; selfBtns(ok => { ctl.done = true; ctl.ok = ok; foot.innerHTML = ''; fbw.innerHTML = fbHtml(ok, `<span class="jp">${esc(q.show)}</span>`); opt.onResult && opt.onResult(ok, foot); }); };
    foot.innerHTML = `<button class="btn pri">Xem đáp án</button>`; $('button', foot).onclick = reveal; ctl.enter = reveal;
  }
  return ctl;
}

/* ================= practice runner ================= */
function runQuiz(el, cfg) {
  // cfg: {title, gen:()=>questions, rec:{kind,key,pass}, back:fn}
  let qs = cfg.gen(), i = 0, score = 0, wrongs = [], wpos = [], hist = [];
  keyHandler = e => { if (e.key !== 'Enter' || e.repeat || !el.isConnected) return; const t = e.target; if (t && t.matches && t.matches('textarea, input:not(:disabled), button')) return; const n = $('[data-next]', el); if (n) { e.preventDefault(); n.click(); } };
  if (cfg.resume) { i = cfg.resume.i; score = cfg.resume.score; wpos = cfg.resume.wrong.slice(); wrongs = wpos.map(p => qs[p]).filter(Boolean); }
  const persistNow = () => { if (!cfg.persist) return; P.resume = P.resume || {}; if (i >= qs.length) delete P.resume[cfg.persist.key]; else P.resume[cfg.persist.key] = { idxs: cfg.persist.idxs, i, score, wrong: wpos.slice() }; save(); };
  // khung câu hỏi: k = câu đang xem; nút ← / → để xem lại các câu đã làm
  const frame = k => {
    el.innerHTML = `<div class="quiz"><div class="qhead"><button class="btn sm" data-back>← Thoát</button><span>${cfg.title}</span><span>Câu ${k + 1}/${qs.length} · ✓ ${score}</span></div><div class="bar"><i style="width:${i / qs.length * 100}%"></i></div>${k < i ? '<div class="pill warn" style="margin-bottom:8px">Đang xem lại câu đã làm</div>' : ''}<div class="qcard"></div>
      <div class="row qnav"><button class="btn" data-prev ${hist[k - 1] ? '' : 'disabled'}>← Câu trước</button><span class="spacer"></span>${k < i ? '<button class="btn" data-fwd>Câu sau →</button>' : ''}</div></div>`;
    $('[data-back]', el).onclick = cfg.back;
    $('[data-prev]', el).onclick = () => past(k - 1);
    const f = $('[data-fwd]', el); if (f) f.onclick = () => (k + 1 < i ? past(k + 1) : show());
    return $('.qcard', el);
  };
  const freeze = card => $$('button:not([data-say]), input, textarea', card).forEach(b => b.disabled = true);
  const past = k => { if (!hist[k]) return; const card = frame(k); card.innerHTML = hist[k]; freeze(card); };
  const nextBtn = foot => { foot.innerHTML = `<button class="btn dark" data-next>${i + 1 < qs.length ? 'Câu tiếp →' : 'Xem kết quả'} <span class="kbd" style="color:inherit;opacity:.75">Enter ↵</span></button>`; $('[data-next]', foot).onclick = () => { i++; show(); }; };
  const show = () => {
    if (i >= qs.length) return finish();
    const q = qs[i], card = frame(i);
    if (hist[i]) { card.innerHTML = hist[i]; freeze(card); nextBtn($('.qfoot', card)); return; }
    renderQ(q, card, {
      onResult: (ok, foot) => {
        if (ok) score++; else wrongs.push(q);
        if (!ok) wpos.push(i);
        i++; persistNow(); i--;
        if (q.wid) { if (ok) { if (P.wrong[q.wid]) { P.wrong[q.wid]--; if (P.wrong[q.wid] <= 0) delete P.wrong[q.wid]; } } else P.wrong[q.wid] = (P.wrong[q.wid] || 0) + 1; save(); }
        $$('input', card).forEach(x => x.setAttribute('value', x.value)); $$('textarea', card).forEach(x => x.textContent = x.value);
        foot.innerHTML = ''; hist[i] = card.innerHTML;
        $('.qhead span:last-child', el).textContent = `Câu ${i + 1}/${qs.length} · ✓ ${score}`;
        nextBtn(foot);
      }
    });
  };
  const finish = () => {
    const pct = Math.round(score / qs.length * 100);
    let recMsg = '';
    if (cfg.rec) {
      const better = record(cfg.rec.kind, cfg.rec.key, pct);
      recMsg = pct >= cfg.rec.pass ? `<p class="pill ok">Đạt yêu cầu (≥ ${cfg.rec.pass}%) — đã đánh dấu hoàn thành ✓</p>` : `<p class="pill warn">Cần ≥ ${cfg.rec.pass}% để hoàn thành phần này</p>`;
      if (better && pct > 0) recMsg += ` <span class="small">· Kỷ lục mới!</span>`;
    }
    el.innerHTML = `<div class="quiz"><div class="card result"><div class="small">${cfg.title}</div><div class="score ${pct >= (cfg.rec ? cfg.rec.pass : 70) ? 'ok' : 'bad'}">${pct}%</div><p>${score}/${qs.length} câu đúng</p>${recMsg}
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" data-again>Làm lại (đề mới)</button>${wrongs.length ? '<button class="btn" data-retry>Làm lại các câu sai</button>' : ''}<button class="btn" data-back>Quay lại</button></div>
      ${wrongs.length ? `<div class="review"><h3>Các câu sai (${wrongs.length})</h3>${wrongs.map(w => `<div class="it jp">${esc(w.review || '')}</div>`).join('')}</div>` : ''}</div></div>`;
    $('[data-again]', el).onclick = () => { qs = cfg.gen(); i = 0; score = 0; wrongs = []; wpos = []; hist = []; persistNow(); show(); };
    const rt = $('[data-retry]', el); if (rt) rt.onclick = () => { const w = wrongs.slice(); qs = shuffle(w.map(q => q.kind === 'mcq' ? Object.assign({}, q, mcqReshuffle(q)) : q)); i = 0; score = 0; wrongs = []; wpos = []; hist = []; cfg = Object.assign({}, cfg, { rec: null, persist: null, title: cfg.title + ' – câu sai' }); show(); };
    $('[data-back]', el).onclick = cfg.back;
  };
  show();
}
function mcqReshuffle(q) { const c = q.opts[q.ans]; const opts = shuffle(q.opts); return { opts, ans: opts.indexOf(c) }; }

/* ================= progress / gate ================= */
const SKILLS = [
  { key: 'listen', name: '🎧 Nghe', pass: 75 },
  { key: 'grammar', name: '📐 Ngữ pháp', pass: 70 },
  { key: 'jp2vi', name: '🗾 Dịch Nhật → Việt', pass: 70 },
  { key: 'vi2jp', name: '📝 Dịch Việt → Nhật', pass: 70 },
  { key: 'kanji', name: '✍️ Kanji', pass: 70 },
  { key: 'particle', name: '🧷 Trợ từ', pass: 70, opt: true },
  { key: 'read', name: '📖 Đọc hiểu SE', pass: 70, opt: true },
  { key: 'speak', name: '🗣 Luyện nói', pass: 100, opt: true },
];
function listenPct() { return Math.round(LISTENING.reduce((a, l) => a + (P.listen[l.id] || 0), 0) / LISTENING.length); }
function vocabStatus() { return [...VUNITS, 'SE'].map(k => ({ k, label: uLabel(k), best: P.vocab[k] || 0, ok: (P.vocab[k] || 0) >= 80 })); }
function skillStatus() { return SKILLS.map(s => { const best = s.key === 'listen' ? listenPct() : (P.skills[s.key] || 0); return { ...s, best, ok: s.key === 'listen' ? LISTENING.every(l => (P.listen[l.id] || 0) >= 75) : best >= s.pass }; }); }
const step1Done = () => vocabStatus().every(x => x.ok);
const step2Done = () => skillStatus().every(x => x.ok || x.opt);
const unlocked = () => P.unlock || (step1Done() && step2Done());
function updateLock() { const li = $('#lockIcon'); if (li) li.textContent = unlocked() ? '' : '🔒'; }
const pill = (best, ok) => `<span class="pill ${ok ? 'ok' : best ? 'warn' : ''}">${ok ? '✓ ' : ''}${best ? best + '%' : 'chưa làm'}</span>`;

/* ================= router ================= */
let cleanup = [];
function go() {
  cleanup.forEach(f => f()); cleanup = []; keyHandler = null;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const r = (location.hash.slice(1) || 'home').split('/')[0];
  $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r));
  ({ home: viewHome, vocab: viewVocab, skills: viewSkills, exam: viewExam }[r] || viewHome)();
  updateLock(); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', go);
// bấm link trỏ tới đúng trang hiện tại (vd. "Đề thi thử" khi đang làm đề) vẫn phải quay về trang đó
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && !e.defaultPrevented && a.getAttribute('href') === (location.hash || '#home')) { e.preventDefault(); go(); }
});

/* ================= HOME ================= */
function viewHome() {
  const vs = vocabStatus(), ss = skillStatus().filter(x => !x.opt);
  const vDone = vs.filter(x => x.ok).length, sDone = ss.filter(x => x.ok).length;
  const ex = P.exams; const bestEx = ex.length ? Math.max(...ex.map(e => e.total)) : null;
  app.innerHTML = `
  <h1>Ôn thi cuối kỳ tiếng Nhật <span class="jp" style="color:var(--accent)">期末試験</span></h1>
  <p class="sub">Unit 13 – 24 & Sup Unit · ${W.length} từ vựng + ${SE.length} từ SE · ${GRAMMAR.length} mẫu ngữ pháp · ${SENT.length} câu dịch · ${KJ.length} kanji · ${LISTENING.length} bài nghe</p>
  <div class="grid g3">
    <a class="card step" href="#vocab"><div class="num">BƯỚC 1</div><h3>📚 Ôn luyện từ vựng</h3>
      <div class="small">Flashcard, trắc nghiệm, gõ từ. Hoàn thành khi mỗi unit đạt ≥ 80% bài kiểm tra.</div>
      <div class="bar"><i style="width:${vDone / vs.length * 100}%"></i></div><div class="small">${vDone}/${vs.length} phần hoàn thành</div>
      <ul class="checklist">${vs.map(x => `<li><span>${x.label}</span>${pill(x.best, x.ok)}</li>`).join('')}</ul></a>
    <a class="card step" href="#skills"><div class="num">BƯỚC 2</div><h3>🎯 Luyện từng kỹ năng</h3>
      <div class="small">Nghe · Ngữ pháp · Dịch câu 2 chiều · Viết kanji. Mỗi kỹ năng có bài kiểm tra riêng.</div>
      <div class="bar"><i style="width:${sDone / ss.length * 100}%"></i></div><div class="small">${sDone}/${ss.length} kỹ năng hoàn thành</div>
      <ul class="checklist">${ss.map(x => `<li><span>${x.name}</span>${pill(x.best, x.ok)}</li>`).join('')}</ul></a>
    <a class="card step ${unlocked() ? '' : 'locked'}" href="#exam"><div class="num">BƯỚC 3</div><h3>${unlocked() ? '📝' : '🔒'} Đề thi thử tổng hợp</h3>
      <div class="small">Đề gộp đủ 5 phần như đề thật: Nghe · Từ vựng · Kanji · Ngữ pháp · Dịch câu. 100 điểm, 45 phút, mỗi lần một đề mới.</div>
      <p>${unlocked() ? '<span class="pill ok">Đã mở khóa</span>' : '<span class="pill">Mở khi xong Bước 1 và 2</span>'}</p>
      <div class="small">Số lần thi: <b>${ex.length}</b>${bestEx !== null ? ` · Điểm cao nhất: <b>${bestEx}/100</b>` : ''}</div></a>
  </div>
  <h2>Mẹo sử dụng</h2>
  <div class="card small">
    • Gõ tiếng Nhật: dùng bộ gõ Microsoft IME, <b>hoặc gõ romaji</b> (vd. <code>kuukou</code> → くうこう) — web tự chuyển.<br>
    • Nút 🔊 đọc phát âm bằng giọng tiếng Nhật của máy (Windows: Settings › Time & language › Speech › thêm Japanese nếu chưa có).<br>
    • Câu trả lời sai trong phần từ vựng được lưu vào <b>"Từ sai"</b> để ôn lại.<br>
    • Tiến độ được lưu trong trình duyệt này. <button class="btn sm" id="reset">Xóa toàn bộ tiến độ</button>
  </div>`;
  $('#reset').onclick = () => { if (confirm('Xóa toàn bộ tiến độ, điểm và lịch sử thi?')) { P = blank(); save(); go(); } };
}

/* ================= VOCAB ================= */
const VS = { unit: '18', mode: 'list', sub: 'all' };
function viewVocab() {
  keyHandler = null;
  const wrongN = ALLW.filter(w => P.wrong[w.id]).length;
  const units = [...VUNITS, 'SE', 'all', 'wrong'];
  const lbl = k => k === 'all' ? 'Tất cả' : k === 'wrong' ? `Từ sai (${wrongN})` : uLabel(k);
  const pool = k => k === 'SE' ? SE : k === 'all' ? ALLW : k === 'wrong' ? ALLW.filter(w => P.wrong[w.id]) : W.filter(w => w.u === k);
  const words = pool(VS.unit);
  const modes = [['list', '📋 Danh sách'], ['flash', '🃏 Flashcard'], ['mcq', '✅ Trắc nghiệm (dạng đề)'], ['mean', '🔤 Trắc nghiệm nghĩa'], ['kanji', '🈴 Kanji'], ['type', '⌨️ Gõ từ'], ['test', '🏁 Kiểm tra unit']];
  const testable = !['all', 'wrong'].includes(VS.unit);
  app.innerHTML = `<h1>① Ôn luyện từ vựng</h1><p class="sub">Chọn unit, học bằng danh sách/flashcard rồi làm <b>Kiểm tra unit</b> (≥ 80% để hoàn thành).</p>
    <div class="tabs">${units.map(k => `<button class="tab ${VS.unit === k ? 'on' : ''}" data-u="${k}">${lbl(k)}${P.vocab[k] >= 80 ? ' ✓' : ''}</button>`).join('')}</div>
    <div class="tabs big">${modes.filter(m => testable || m[0] !== 'test').map(m => `<button class="tab ${VS.mode === m[0] ? 'on' : ''}" data-m="${m[0]}">${m[1]}</button>`).join('')}</div>
    <div id="vbody"></div>`;
  $$('[data-u]').forEach(b => b.onclick = () => { VS.unit = b.dataset.u; if (!testable && VS.mode === 'test') VS.mode = 'list'; viewVocab(); });
  $$('[data-m]').forEach(b => b.onclick = () => { VS.mode = b.dataset.m; viewVocab(); });
  if (!testable && VS.mode === 'test') VS.mode = 'list';
  const el = $('#vbody');
  if (!words.length) { el.innerHTML = `<div class="card">Chưa có từ nào ở đây. ${VS.unit === 'wrong' ? 'Các từ bạn trả lời sai sẽ xuất hiện ở đây.' : ''}</div>`; return; }
  const back = () => viewVocab();
  if (VS.mode === 'list') return vocabList(el, words);
  if (VS.mode === 'flash') return flashcards(el, words);
  const types = VS.mode === 'type' ? ['type'] : ['jp2vi', 'vi2jp', 'read'];
  const vk = `v-${VS.mode}-${VS.unit}`, ul = VS.unit === 'all' ? 'tất cả (Unit + SE)' : VS.unit === 'wrong' ? 'từ sai' : uLabel(VS.unit);
  if (VS.mode === 'kanji') return vocabKanji(el, words, ul);
  if (VS.mode === 'use') { VS.mode = 'mcq'; VS.sub = 'use'; }
  if (VS.mode === 'mcq') {
    const ids = new Set(words.map(w => w.id));
    const isK = w => { const ex = exOf(w); return ex ? hasKanji(parseEx(ex, w).surface) : hasKanji(main(w)); };
    const kanji = [...words.filter(isK).map(w => ({ w })), ...KFILL.filter(x => ids.has(x.w.id)).map(k => ({ k })), ...KJ.filter(j => VS.unit === 'all' || words.some(w => w.kanji === j.k || main(w) === j.k)).flatMap(j => [{ j, t: 'pick' }, { j, t: 'read' }])];
    const use = [...words.filter(w => !isK(w)).map(w => ({ w })), ...USE.filter(x => ids.has(x.w.id)).map(x => ({ x }))];
    const subs = { all: ['📚 Tổng hợp', [...kanji, ...use], 'Trộn tất cả: đọc kanji, điền kanji, chọn từ điền vào chỗ trống, cách dùng từ.'], use: ['🧩 Cách dùng từ', use, 'Đọc câu, chọn từ thích hợp điền vào chỗ trống (A–D).'], kanji: ['🈴 Luyện kanji', kanji, 'Chọn cách đọc của từ kanji gạch chân, chọn cách viết kanji đúng, cùng 20 chữ kanji trọng tâm (chọn chữ Hán đúng / viết cách đọc).'] };
    if (!subs[VS.sub]) VS.sub = 'all';
    const [nm, list, desc] = subs[VS.sub];
    const bar = document.createElement('div'); bar.className = 'tabs'; bar.innerHTML = Object.entries(subs).map(([k, v]) => `<button class="tab ${VS.sub === k ? 'on' : ''}" data-sub="${k}">${v[0]} (${v[1].length})</button>`).join('');
    const box = document.createElement('div'); el.append(bar, box);
    $$('[data-sub]', bar).forEach(b => b.onclick = () => { VS.sub = b.dataset.sub; viewVocab(); });
    if (!list.length) { box.innerHTML = '<div class="card">Phần này chưa có câu cho nhóm từ đã chọn.</div>'; return; }
    return startCard(box, { title: `✅ Trắc nghiệm dạng đề · ${nm} – ${ul} (${list.length} câu)`, desc: desc + ' Câu sai được lưu vào "Từ sai".', list, n: 20, make: it => it.j ? (it.t === 'pick' ? qKPick(it.j, KJ) : qKRead(it.j)) : it.k ? qKFill(it.k) : it.x ? qUsage(it.x) : qCtx(it.w, words), run: nm, back, key: VS.sub === 'all' ? vk + '-all' : VS.sub === 'use' ? 'v-use2-' + VS.unit : 'v-kj-' + VS.unit });
  }
  if (VS.mode === 'mean') return startCard(el, { title: `🔤 Trắc nghiệm nghĩa – ${ul} (${words.length} từ)`, desc: 'Luyện nghĩa: Nhật → Việt và Việt → Nhật.', list: words, n: 20, make: w => qVocab(w, Math.random() < .5 ? 'jp2vi' : 'vi2jp', words), run: 'Trắc nghiệm nghĩa', back, key: vk });
  if (VS.mode === 'type') return startCard(el, { title: `⌨️ Gõ từ – ${ul} (${words.length} từ)`, desc: 'Nhìn nghĩa tiếng Việt, gõ từ tiếng Nhật (hiragana hoặc romaji).', list: words, n: 15, make: w => qVocab(w, 'type', words), run: 'Gõ từ', back, key: vk });
  if (VS.mode === 'test') {
    const n = Math.min(20, words.length);
    el.innerHTML = `<div class="card"><h3>🏁 Kiểm tra ${uLabel(VS.unit)}</h3><p>${n} câu dạng đề thi (cho cả câu, chọn cách đọc A–D của từ gạch chân / chọn từ điền vào chỗ trống). Đạt <b>≥ 80%</b> để hoàn thành phần này.</p><p>Điểm cao nhất: ${pill(P.vocab[VS.unit] || 0, (P.vocab[VS.unit] || 0) >= 80)}</p><button class="btn pri" id="go">Bắt đầu kiểm tra</button></div>`;
    $('#go').onclick = () => runQuiz(el, { title: `Kiểm tra ${uLabel(VS.unit)}`, gen: () => genCtx(words, n), rec: { kind: 'vocab', key: VS.unit, pass: 80 }, back });
  }
}
function vocabStart(el, words, name, gen, back, desc) {
  el.innerHTML = `<div class="card"><h3>${name} – ${words.length} từ</h3>${desc ? `<p>${desc}</p>` : ''}<p class="small">Mỗi lượt lấy ngẫu nhiên tối đa ${name === 'Gõ từ' ? 15 : 20} câu. Câu sai sẽ được lưu vào "Từ sai".</p><button class="btn pri" id="go">Bắt đầu</button></div>`;
  $('#go').onclick = () => runQuiz(el, { title: name, gen, back });
}
function vocabKanji(el, words, ul) {
  const items = words.filter(w => hasKanji(main(w))).map(w => ({ w, k: clean(main(w)).replace(/[〜～]/g, ''), r: clean(w.kana).replace(/[〜～]/g, ''), vi: w.vi }));
  if (!items.length) { el.innerHTML = '<div class="card">Nhóm từ này không có từ nào viết bằng kanji.</div>'; return; }
  const subs = [['table', '📋 Bảng kanji'], ['read', '👁 Đọc kanji'], ['pick', '✍️ Chọn kanji'], ['draw', '🖊 Viết tay']];
  if (!subs.some(x => x[0] === VS.ksub)) VS.ksub = 'table';
  const bar = document.createElement('div'); bar.className = 'tabs'; bar.innerHTML = subs.map(([k, n]) => `<button class="tab ${VS.ksub === k ? 'on' : ''}" data-ks="${k}">${n}</button>`).join('');
  const box = document.createElement('div'); el.append(bar, box);
  $$('[data-ks]', bar).forEach(b => b.onclick = () => { VS.ksub = b.dataset.ks; viewVocab(); });
  const back = () => viewVocab(), key = s => `vk-${s}-${VS.unit}`;
  if (VS.ksub === 'table') {
    box.innerHTML = `<div class="row" style="margin-bottom:10px"><span class="small">${items.length} từ có kanji – ${ul}</span><span class="spacer"></span><label class="small"><input type="checkbox" id="kh"> Che cách đọc & nghĩa (tự kiểm tra)</label></div><table class="t"><thead><tr><th style="width:40px">#</th><th>Kanji</th><th>Cách đọc</th><th>Âm Hán Việt</th><th>Nghĩa</th><th style="width:44px"></th></tr></thead><tbody id="ktb"></tbody></table>`;
    const draw = () => { const h = $('#kh').checked; const hid = s => h ? `<span class="small reveal" style="cursor:pointer">[bấm]</span><span class="hide">${s}</span>` : s;
      $('#ktb').innerHTML = items.map((x, i) => `<tr><td class="small">${i + 1}</td><td class="jp" style="font-size:24px"><b>${esc(x.k)}</b></td><td class="jp">${hid(esc(x.r))}</td><td class="small">${hvLine(x.k).replace(/<\/?div[^>]*>/g, '')}</td><td>${hid(esc(x.vi))}</td><td>${spk(x.r)}</td></tr>`).join('');
      $$('.reveal', $('#ktb')).forEach(r => r.onclick = () => { r.nextElementSibling.classList.remove('hide'); r.remove(); }); };
    $('#kh').onchange = draw; draw(); return;
  }
  const make = {
    read: x => { const m = mcq(x.r, distract(x.r, items.map(y => y.r).filter(r => r !== x.r))); return { kind: 'mcq', why: o => readDiff(x.r, o), tag: 'Chọn cách đọc đúng', prompt: `<span class="jp huge">${esc(x.k)}</span>`, ...m, optClass: 'jp', explain: `<span class="jp">${esc(x.k)}（${esc(x.r)}）</span> ${spk(x.r)} — ${esc(x.vi)}${hvLine(x.k)}`, wid: x.w.id, review: `${x.k} = ${x.r}` }; },
    pick: x => { let f = kanjiFakes(x.k); if (f.length < 3) f = f.concat(distract(x.k, items.map(y => y.k).filter(k => k !== x.k && !f.includes(k)), 3 - f.length)); const m = mcq(x.k, f); return { kind: 'mcq', why: o => kanjiDiff(x.k, o), tag: 'Chọn cách viết kanji đúng', prompt: `<span class="jp">${esc(x.r)}</span> <span class="small">(${esc(x.vi)})</span>`, ...m, optClass: 'jp', explain: `<span class="jp">${esc(x.k)}（${esc(x.r)}）</span> ${spk(x.r)}${hvLine(x.k)}`, wid: x.w.id, review: `${x.r} = ${x.k}` }; },
    draw: x => qKDraw(x),
  }[VS.ksub];
  const t = { read: ['👁 Đọc kanji', 'Nhìn kanji, chọn cách đọc đúng (A–D).'], pick: ['✍️ Chọn kanji', 'Nhìn cách đọc + nghĩa, chọn cách viết kanji đúng — phương án sai dùng chữ Hán trông giống nhau.'], draw: ['🖊 Viết tay', 'Nhìn cách đọc, tự viết tay chữ Hán rồi so với đáp án.'] }[VS.ksub];
  return startCard(box, { title: `${t[0]} – ${ul} (${items.length} từ)`, desc: t[1], list: items, n: 20, make, run: t[0], back, key: key(VS.ksub) });
}
function vocabList(el, words) {
  el.innerHTML = `<div class="row" style="margin-bottom:10px"><input class="inp" id="q" placeholder="Tìm từ (Nhật / Việt)…" style="flex:1;max-width:340px"><label class="small"><input type="checkbox" id="hideVi"> Che nghĩa (tự kiểm tra)</label><span class="spacer"></span><span class="small">${words.length} từ</span></div>
    <table class="t"><thead><tr><th style="width:40px">#</th><th>Từ vựng</th><th>Cách đọc</th><th>Nghĩa</th><th style="width:60px">Unit</th><th style="width:44px"></th></tr></thead><tbody id="tb"></tbody></table>`;
  const draw = () => {
    const q = norm($('#q').value), qv = normVi($('#q').value), hide = $('#hideVi').checked;
    $('#tb').innerHTML = words.filter(w => !q && !qv || norm(w.kana + w.kanji).includes(q) && q || normVi(w.vi).includes(qv)).map((w, i) => `<tr><td class="small">${i + 1}</td><td class="jp">${w.star ? '<span class="star" title="Quan trọng (tô vàng trong tài liệu)">★</span> ' : ''}${esc(main(w))}</td><td class="jp">${esc(sub(w))}</td><td>${hide ? `<span class="small reveal" style="cursor:pointer">[bấm để xem]</span><span class="hide">${esc(w.vi)}</span>` : esc(w.vi)}${P.wrong[w.id] ? ' <span class="pill bad">sai ' + P.wrong[w.id] + '</span>' : ''}</td><td class="small">${w.se ? 'SE ' : ''}${w.u}</td><td>${spk(w.kana)}</td></tr>`).join('');
    $$('.reveal', $('#tb')).forEach(r => r.onclick = () => { r.nextElementSibling.classList.remove('hide'); r.remove(); });
  };
  $('#q').oninput = draw; $('#hideVi').onchange = draw; draw();
}
function flashcards(el, words) {
  let order = words.slice(), i = 0, rev = false, flipped = false;
  const draw = () => {
    const w = order[i], sx = window.scrollX, sy = window.scrollY;
    const hv = hvLine(main(w));
    const front = rev ? `<div class="vi">${esc(w.vi)}</div>` : `<div class="main">${esc(main(w))}</div>`;
    const backS = rev
      ? `<div class="main">${esc(main(w))}</div>${sub(w) ? `<div class="kana">${esc(clean(w.kana))}</div>` : ''}${hv}`
      : `${sub(w) ? `<div class="kana big">${esc(clean(w.kana))}</div>` : `<div class="kana big">${esc(main(w))}</div>`}<div class="vi">${esc(w.vi)}</div>${hv}`;
    el.innerHTML = `<div class="flash"><div class="row" style="margin-bottom:10px"><button class="btn sm" id="shuf">🔀 Trộn</button><button class="btn sm" id="dir">${rev ? 'Việt → Nhật' : 'Nhật → Việt'} ⇄</button><span class="spacer"></span><span class="small">${i + 1}/${order.length}</span></div>
      <div class="fc ${flipped ? 'flip' : ''}" id="fc"><div class="fc-in"><div class="fc-f">${front}<div class="hint">Bấm hoặc Space để lật</div></div><div class="fc-b">${backS}<div class="hint">${w.star ? '★ quan trọng · ' : ''}${uLabel(w.se ? 'SE' : w.u)}${w.se ? ' ' + w.u : ''}</div></div></div></div>
      <div class="row" style="justify-content:center"><button class="btn" id="say" data-say="${esc(clean(w.kana))}" title="Nghe phát âm (phím A)">🔊 Nghe <span class="kbd">A</span></button><button class="btn" id="prev">← Trước</button><button class="btn" id="bad" style="color:var(--bad)">✗ Chưa nhớ</button><button class="btn ok" id="good">✓ Nhớ rồi</button><button class="btn" id="next">Sau →</button></div>
      <p class="kbd" style="text-align:center">A: nghe phát âm · Space: lật · ←/→: chuyển · 1: chưa nhớ · 2: nhớ rồi</p></div>`;
    $('#fc').onclick = () => { flipped = !flipped; $('#fc').classList.toggle('flip', flipped); };
    $('#prev').onclick = () => move(-1); $('#next').onclick = () => move(1);
    $('#bad').onclick = () => { P.wrong[w.id] = (P.wrong[w.id] || 0) + 1; save(); move(1); };
    $('#good').onclick = () => { if (P.wrong[w.id]) { delete P.wrong[w.id]; save(); } move(1); };
    $('#shuf').onclick = () => { order = shuffle(order); i = 0; flipped = false; draw(); };
    $('#dir').onclick = () => { rev = !rev; flipped = false; draw(); };
    window.scrollTo(sx, sy);
  };
  const move = d => { i = (i + d + order.length) % order.length; flipped = false; draw(); if (i === 0 && d > 0) toast('Đã hết một vòng 🎉'); };
  keyHandler = e => { if (e.target.tagName === 'INPUT') return; if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'a' || e.key === 'A') { e.preventDefault(); speak($('#say').dataset.say); } else if (e.key === ' ') { e.preventDefault(); $('#fc').click(); } else if (e.key === 'ArrowRight') { e.preventDefault(); move(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); } else if (e.key === '1') $('#bad').click(); else if (e.key === '2') $('#good').click(); };
  draw();
}

/* ================= SKILLS ================= */
const SS = { tab: 'listen', mode: null, unit: 'all', ext: false };
function viewSkills() {
  keyHandler = null;
  const st = skillStatus();
  app.innerHTML = `<h1>② Luyện từng kỹ năng</h1><p class="sub">Mỗi kỹ năng có phần luyện tập và một <b>bài kiểm tra</b> để đánh dấu hoàn thành.</p>
    <div class="tabs big">${st.map(s => `<button class="tab ${SS.tab === s.key ? 'on' : ''}" data-t="${s.key}">${s.name}${s.ok ? ' ✓' : ''}</button>`).join('')}</div><div id="sbody"></div>`;
  $$('[data-t]').forEach(b => b.onclick = () => { SS.tab = b.dataset.t; SS.mode = null; SS.unit = 'all'; viewSkills(); });
  const el = $('#sbody');
  ({ listen: skListen, grammar: skGrammar, jp2vi: skJ2V, vi2jp: skV2J, kanji: skKanji, particle: skParticle, read: skRead, speak: skSpeak })[SS.tab](el);
}
function modeTabs(el, modes, def) {
  if (!SS.mode || !modes.some(m => m[0] === SS.mode)) SS.mode = def;
  const box = document.createElement('div');
  box.innerHTML = `<div class="tabs">${modes.map(m => `<button class="tab ${SS.mode === m[0] ? 'on' : ''}" data-mm="${m[0]}">${m[1]}</button>`).join('')}</div><div class="mb"></div>`;
  el.appendChild(box);
  $$('[data-mm]', box).forEach(b => b.onclick = () => { SS.mode = b.dataset.mm; viewSkills(); });
  return $('.mb', box);
}
function unitTabs(el, units) {
  const box = document.createElement('div'); box.className = 'row'; box.style.marginBottom = '12px';
  box.innerHTML = `<span class="small">Unit:</span>${['all', ...units].map(u => `<button class="tab ${SS.unit === u ? 'on' : ''}" data-uu="${u}">${u === 'all' ? 'Tất cả' : u}</button>`).join('')}`;
  el.appendChild(box);
  $$('[data-uu]', box).forEach(b => b.onclick = () => { SS.unit = b.dataset.uu; viewSkills(); });
}
function testCard(el, key, desc, start) {
  const s = skillStatus().find(x => x.key === key);
  el.innerHTML = `<div class="card"><h3>🏁 Bài kiểm tra: ${s.name}</h3><p>${desc} Đạt <b>≥ ${s.pass}%</b> để hoàn thành.</p><p>Điểm cao nhất: ${pill(s.best, s.ok)}</p><button class="btn pri" id="go">Bắt đầu</button></div>`;
  $('#go').onclick = start;
}
// Thẻ bắt đầu luyện tập: ngẫu nhiên n câu, hoặc làm TẤT CẢ (mỗi câu đúng 1 lần, lưu tiến độ để làm tiếp)
function startCard(el, o) {
  P.resume = P.resume || {};
  const N = o.list.length, key = o.key ? `${o.key}:${N}` : null, sv = key && P.resume[key];
  el.innerHTML = `<div class="card"><h3>${o.title}</h3>${o.desc ? `<p class="small">${o.desc}</p>` : ''}<div class="row">
      ${N > o.n ? `<button class="btn pri" data-go="r">▶ Ngẫu nhiên ${o.n} câu</button>` : ''}
      <button class="btn ${N > o.n ? 'dark' : 'pri'}" data-go="a">📚 Làm tất cả ${N} câu (không trùng)</button>
      ${sv ? `<button class="btn ok" data-go="c">⏯ Tiếp tục bài "tất cả" — câu ${sv.i + 1}/${N}, đúng ${sv.score}</button>` : ''}</div>
      ${N > o.n ? '<p class="small mt">"Làm tất cả" đi lần lượt hết mọi câu theo thứ tự trộn, không lặp lại. Thoát giữa chừng vẫn được lưu để làm tiếp.</p>' : ''}</div>`;
  $$('[data-go]', el).forEach(b => b.onclick = () => {
    const m = b.dataset.go;
    if (m === 'r') return runQuiz(el, { title: o.run, gen: () => shuffle(o.list).slice(0, o.n).map(o.make), back: o.back });
    let idxs = m === 'c' ? sv.idxs : shuffle([...Array(N).keys()]), first = true;
    const persist = key ? { key, idxs } : null;
    const gen = () => { if (!first) idxs = shuffle([...Array(N).keys()]); first = false; if (persist) persist.idxs = idxs; return idxs.map(i => o.make(o.list[i])); };
    runQuiz(el, { title: `${o.run} – tất cả`, gen, back: o.back, persist, resume: m === 'c' ? sv : null });
  });
}
function practiceCard(el, title, desc, start) {
  el.innerHTML = `<div class="card"><h3>${title}</h3><p class="small">${desc}</p><button class="btn pri" id="go">Bắt đầu</button></div>`;
  $('#go').onclick = start;
}

/* ---- Listening ---- */
function listenBlock(L, container, { exam, num0, onScore } = {}) {
  const qs = L.qs.map(([q, opts]) => { const m = mcq(opts[0], opts.slice(1)); return { kind: 'mcq', prompt: `<span class="jp">${esc(q)}</span>`, ...m, review: `${q} → ${opts[0]}` }; });
  container.innerHTML = `${audioBar(L)}<div class="lqs"></div>${exam ? '' : '<div class="row mt"><button class="btn pri" data-sub>Nộp bài nghe</button><button class="btn" data-scr>📜 Xem lời thoại</button></div>'}<div class="scrw"></div>`;
  bindAudio(container);
  const ctls = qs.map((q, k) => { const d = document.createElement('div'); d.className = 'eq'; $('.lqs', container).appendChild(d); return renderQ(q, d, { exam: true, num: (num0 || 0) + k + 1, noTag: true }); });
  const scriptHtml = () => scriptOf(L);
  const grade = () => { let c = 0; ctls.forEach((ct, k) => { const ok = ct.grade(); if (ok) c++; ct.reveal(); ct.done = true; ct.el = null; const d = $$('.eq', container)[k]; d.classList.add(ok ? 'res-ok' : 'res-bad'); }); return c; };
  if (!exam) {
    $('[data-sub]', container).onclick = () => {
      if (ctls.some(c => !c.answered()) && !confirm('Còn câu chưa chọn. Vẫn nộp?')) return;
      const c = grade(); const pct = Math.round(c / qs.length * 100);
      $('[data-sub]', container).outerHTML = `<span class="pill ${pct >= 75 ? 'ok' : 'warn'}">${c}/${qs.length} đúng (${pct}%)</span><button class="btn" data-again>Làm lại</button>`;
      $('[data-again]', container).onclick = () => listenBlock(L, container, { onScore });
      $('.scrw', container).innerHTML = scriptHtml();
      onScore && onScore();
    };
    $('[data-scr]', container).onclick = () => { const w = $('.scrw', container); w.innerHTML = w.innerHTML ? '' : scriptHtml(); };
  }
  return { ctls, grade, scriptHtml, n: qs.length };
}
const CZ = /\[([^\]]+)\]/g;
const plainLine = s => s.replace(CZ, (m, g) => g.split('|')[0]);
const scriptOf = L => `<div class="script">${L.script.map((s, k) => `<div>${esc(s).replace(CZ, (m, g) => `<b style="color:var(--accent)">${g.split('|')[0]}</b>`)}<div class="v">${esc(L.vi[k])}</div></div>`).join('')}<div class="small">* Lời thoại được chép lại tự động từ file âm thanh và chỉnh sửa; tên người "〇〇" nghe không rõ. Chữ đỏ = chỗ đục lỗ.</div></div>`;
function audioBar(L) {
  return `<div class="playbar"><button type="button" class="btn pri playbtn" data-play>▶ Phát âm thanh</button><span class="ptime" data-time>0:00</span></div><audio controls preload="metadata" src="${L.file}"></audio><div class="row small" style="margin:-4px 0 10px">Tốc độ: <button class="btn sm" data-rate="0.75">0.75×</button><button class="btn sm" data-rate="0.9">0.9×</button><button class="btn sm" data-rate="1">1×</button><button class="btn sm" data-back5>⏪ Lùi 5 giây</button><span class="kbd">Có thể nghe lại bao nhiêu lần tùy ý</span></div>`;
}
function bindAudio(container) {
  const au = $('audio', container), pb = $('[data-play]', container), tm = $('[data-time]', container);
  const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00';
  const sync = () => {
    pb.textContent = au.paused ? (au.currentTime > 0 && !au.ended ? '▶ Nghe tiếp' : '▶ Phát âm thanh') : '⏸ Tạm dừng';
    pb.classList.toggle('playing', !au.paused);
    tm.textContent = `${fmt(au.currentTime)} / ${fmt(au.duration)}`;
  };
  pb.onclick = () => {
    if (au.paused) { $$('audio').forEach(a => { if (a !== au) a.pause(); }); if (au.ended) au.currentTime = 0; au.play(); }
    else au.pause();
  };
  ['play', 'pause', 'ended', 'timeupdate', 'loadedmetadata'].forEach(ev => au.addEventListener(ev, sync));
  $$('[data-rate]', container).forEach(b => b.onclick = () => { au.playbackRate = +b.dataset.rate; toast('Tốc độ ' + b.dataset.rate + '×'); });
  const bk = $('[data-back5]', container); if (bk) bk.onclick = () => { au.currentTime = Math.max(0, au.currentTime - 5); au.play(); };
}
// Nghe đục lỗ: điền từ còn thiếu vào lời thoại
function clozeBlock(L, container, { exam, onScore, numStart } = {}) {
  const blanks = []; let num = numStart || 1;
  const lines = L.script.map(s => esc(s).replace(CZ, (m, g) => {
    const acc = g.split('|'); const i = blanks.length; blanks.push(acc);
    const w = Math.max(3, acc[1] ? acc[1].length : acc[0].length) * 1.15 + 1.6;
    return `<span class="czw"><sup>${num++}</sup><input class="cz" data-i="${i}" style="width:${w}em" autocomplete="off" spellcheck="false"><span class="czans"></span></span>`;
  }));
  container.innerHTML = `${audioBar(L)}<div class="script cloze">${lines.map(l => `<div>${l}</div>`).join('')}</div>
    <p class="small">Điền từ còn thiếu (gõ hiragana, kanji hoặc romaji — romaji tự chuyển sang kana).</p>
    ${exam ? '' : '<div class="row mt"><button class="btn pri" data-sub>Chấm bài</button><button class="btn" data-hint>💡 Gợi ý chữ đầu</button><button class="btn" data-scr>📜 Xem lời thoại + dịch</button></div>'}<div class="scrw"></div>`;
  bindAudio(container);
  const inps = $$('input.cz', container);
  inps.forEach((inp, k) => {
    inp.addEventListener('blur', () => { if (/[a-z]/i.test(inp.value)) inp.value = toKana(inp.value.replace(/\s+/g, '')); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (/[a-z]/i.test(inp.value)) inp.value = toKana(inp.value); (inps[k + 1] || inp).focus(); } });
  });
  const ctls = inps.map(inp => ({ answered: () => inp.value.trim() !== '' }));
  const grade = () => {
    let c = 0;
    inps.forEach((inp, k) => {
      const acc = blanks[k]; const ok = acc.some(a => same(a, inp.value)); if (ok) c++;
      inp.disabled = true; inp.classList.add(ok ? 'ok' : 'bad');
      if (!ok) inp.nextElementSibling.textContent = acc[0] + (acc[1] && acc[1] !== acc[0] ? `（${acc[1]}）` : '');
    });
    return c;
  };
  if (!exam) {
    $('[data-sub]', container).onclick = () => {
      if (inps.some(i => !i.value.trim()) && !confirm('Còn ô chưa điền. Vẫn chấm?')) return;
      const c = grade(); const pct = Math.round(c / blanks.length * 100);
      P.listen[L.id] = Math.max(P.listen[L.id] || 0, pct); save(); updateLock();
      $('[data-sub]', container).outerHTML = `<span class="pill ${pct >= 75 ? 'ok' : 'warn'}">${c}/${blanks.length} ô đúng (${pct}%)</span><button class="btn" data-again>Làm lại</button>`;
      $('[data-again]', container).onclick = () => clozeBlock(L, container, { onScore });
      const h = $('[data-hint]', container); if (h) h.remove();
      onScore && onScore();
    };
    $('[data-hint]', container).onclick = () => inps.forEach((inp, k) => { if (!inp.value) inp.placeholder = clean(blanks[k][1] || blanks[k][0])[0] + '…'; });
    $('[data-scr]', container).onclick = () => { const w = $('.scrw', container); w.innerHTML = w.innerHTML ? '' : scriptOf(L); };
  }
  return { ctls, grade, scriptHtml: () => scriptOf(L), n: blanks.length };
}
function skListen(el) {
  const mb = modeTabs(el, [['real', '🎧 Nghe đục lỗ (3 bài)'], ['qa', '❓ Câu hỏi nội dung'], ['tf', '⭕❌ Đúng / Sai'], ['word', '🔊 Nghe từ vựng'], ['sent', '🔊 Nghe câu']], 'real');
  if (SS.mode === 'qa') {
    mb.innerHTML = `<p class="small">Luyện thêm: nghe và trả lời câu hỏi nội dung (không tính vào hoàn thành).</p><div class="grid" id="lc"></div>`;
    LISTENING.forEach(L => { const c = document.createElement('div'); c.className = 'card listen-card'; c.innerHTML = `<h3 style="margin:0">🎧 ${L.title}</h3><div class="lb"></div>`; $('#lc').appendChild(c); listenBlock(L, $('.lb', c)); });
    return;
  }
  if (SS.mode === 'tf') {
    mb.innerHTML = `<p class="small">Nghe hội thoại rồi chọn mỗi câu là <b>⭕ Đúng</b> hay <b>❌ Sai</b> so với nội dung bài. Các câu phủ toàn bộ nội dung 3 bài nghe; sau khi nộp có giải thích và trích lời thoại làm căn cứ (không tính vào hoàn thành).</p><div class="grid" id="lc"></div>`;
    LISTENING.forEach(L => { const c = document.createElement('div'); c.className = 'card listen-card'; const sc = P.ltf[L.id]; c.innerHTML = `<div class="row"><h3 style="margin:0">🎧 ${L.title} · ${((window.LTF || {})[L.id] || []).length} câu</h3><span class="spacer"></span>${sc != null ? pill(sc, sc >= 75) : ''}</div><div class="lb"></div>`; $('#lc').appendChild(c); tfBlock(L, $('.lb', c)); });
    return;
  }
  if (SS.mode === 'real') {
    mb.innerHTML = `<p class="small">Nghe đoạn hội thoại và <b>điền từ còn thiếu</b> vào chỗ trống. Có thể nghe lại, giảm tốc độ, lùi 5 giây. Hoàn thành kỹ năng Nghe khi <b>cả 3 bài</b> đạt ≥ 75% số ô.</p><div class="grid" id="lc"></div>`;
    LISTENING.forEach(L => {
      const c = document.createElement('div'); c.className = 'card listen-card';
      const sc = P.listen[L.id];
      c.innerHTML = `<div class="row"><h3 style="margin:0">🎧 ${L.title}</h3><span class="spacer"></span>${pill(sc || 0, (sc || 0) >= 75)}</div><div class="lb"></div>`;
      $('#lc').appendChild(c);
      clozeBlock(L, $('.lb', c), { onScore: () => { const p = $('.pill', c); const s2 = P.listen[L.id]; p.className = 'pill ' + (s2 >= 75 ? 'ok' : 'warn'); p.textContent = (s2 >= 75 ? '✓ ' : '') + s2 + '%'; } });
    });
    return;
  }
  const back = () => viewSkills();
  if (SS.mode === 'word') return startCard(mb, { title: '🔊 Nghe từ vựng → chọn nghĩa', desc: 'Máy đọc một từ tiếng Nhật (giọng đọc của trình duyệt), bạn chọn nghĩa tiếng Việt.', list: W, n: 15, make: w => qListen(w, 'word'), run: 'Nghe từ vựng', back, key: 'l-word' });
  return startCard(mb, { title: '🔊 Nghe câu → chọn nghĩa', desc: 'Máy đọc một câu tiếng Nhật trong bài, bạn chọn nghĩa đúng.', list: SENT, n: 10, make: s => qListen(s, 'sent'), run: 'Nghe câu', back, key: 'l-sent' });
}

/* ---- Grammar ---- */
function skGrammar(el) {
  const mb = modeTabs(el, [['table', '📋 Bảng ngữ pháp'], ['fill', '✏️ Điền vào chỗ trống'], ['pat', '🔗 Mẫu → Ý nghĩa'], ['test', '🏁 Kiểm tra']], 'table');
  const units = [...new Set(GRAMMAR.map(g => g[0]))];
  const back = () => viewSkills();
  if (SS.mode === 'table') {
    mb.innerHTML = `<table class="t"><thead><tr><th>Unit</th><th>Mẫu</th><th>Ý nghĩa & cách dùng</th><th>Ví dụ</th></tr></thead><tbody>${GRAMMAR.map(g => `<tr><td class="small">${g[0]}</td><td class="jp"><b>${esc(g[1])}</b></td><td>${esc(g[2])}</td><td><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${spk(g[3])}<div><div class="jp">${esc(g[3])}</div><div class="small">${esc(g[4])}</div></div></div></td></tr>`).join('')}</tbody></table>`;
    return;
  }
  if (SS.mode === 'fill') {
    const box = document.createElement('div'); mb.appendChild(box); unitTabs(box, units);
    const list = GQUIZ.filter(g => SS.unit === 'all' || g[0] === SS.unit);
    const inner = document.createElement('div'); mb.appendChild(inner);
    return startCard(inner, { title: `✏️ Điền vào chỗ trống – ${SS.unit === 'all' ? 'tất cả unit' : uLabel(SS.unit)} (${list.length} câu)`, desc: 'Có giải thích sau mỗi câu.', list, n: 20, make: qGrammar, run: 'Ngữ pháp', back, key: 'g-fill-' + SS.unit });
  }
  if (SS.mode === 'pat') return startCard(mb, { title: `🔗 Mẫu ngữ pháp → ý nghĩa (${GRAMMAR.length} mẫu)`, desc: 'Nhìn mẫu, chọn ý nghĩa đúng.', list: GRAMMAR, n: 26, make: qPattern, run: 'Mẫu → Ý nghĩa', back, key: 'g-pat' });
  testCard(mb, 'grammar', '20 câu điền ngữ pháp ngẫu nhiên từ tất cả các unit.', () => runQuiz(mb, { title: 'Kiểm tra ngữ pháp', gen: () => sample(GQUIZ, 20).map(qGrammar), rec: { kind: 'skills', key: 'grammar', pass: 70 }, back }));
}

/* ---- Trợ từ ---- */
const PQ = (window.PQUIZ || []).map(r => ({ s: r[0], ans: r[1], d: r.slice(2, 5), vi: r[5], ex: r[6] }));
const PD = Object.fromEntries((window.PDESC || []).map(r => [r[0], r[1]]));
function qParticle(x) {
  const m = mcq(x.ans, x.d), full = x.s.replace('（　）', x.ans);
  return { kind: 'mcq', tag: 'Chọn trợ từ thích hợp', prompt: `<span class="jp">${esc(x.s).replace('（　）', '<b class="tgt">（　　）</b>')}</span>`, ...m, optClass: 'jp',
    explain: `<span class="jp">${esc(full)}</span> ${spk(full)}<div class="mt small">${esc(x.vi)}</div><div class="mt"><b class="jp">${esc(x.ans)}</b>: ${esc(x.ex)}</div>`,
    why: o => PD[o] ? `dùng để: ${esc(PD[o])} — không phải cách dùng cần ở câu này.` : 'không phù hợp ngữ pháp trong câu này.',
    review: x.s.replace('（　）', `【${x.ans}】`) };
}
function skParticle(el) {
  const mb = modeTabs(el, [['table', '📋 Bảng trợ từ'], ['prac', '✏️ Luyện tập'], ['test', '🏁 Kiểm tra']], 'table');
  const back = () => viewSkills();
  if (SS.mode === 'table') {
    mb.innerHTML = `<p class="small">Các trợ từ N5–N4 thường gặp. Ví dụ lấy từ phần luyện tập (${PQ.length} câu).</p><table class="t"><thead><tr><th style="width:70px">Trợ từ</th><th>Cách dùng</th><th>Ví dụ</th></tr></thead><tbody>${(window.PDESC || []).map(([p, d]) => { const ex = PQ.filter(x => x.ans === p).slice(0, 2); return `<tr><td class="jp" style="font-size:22px"><b>${esc(p)}</b></td><td>${esc(d)}</td><td>${ex.map(x => { const f = x.s.replace('（　）', p); return `<div class="row" style="flex-wrap:nowrap;align-items:flex-start;margin-bottom:4px">${spk(f)}<div><div class="jp">${esc(x.s).replace('（　）', `<b style="color:var(--accent)">${esc(p)}</b>`)}</div><div class="small">${esc(x.vi)}</div></div></div>`; }).join('')}</td></tr>`; }).join('')}</tbody></table>`;
    return;
  }
  if (SS.mode === 'prac') return startCard(mb, { title: `✏️ Luyện trợ từ (${PQ.length} câu)`, desc: 'Chọn trợ từ thích hợp điền vào chỗ trống. Có giải thích đáp án đúng và vì sao các đáp án khác sai.', list: PQ, n: 20, make: qParticle, run: 'Trợ từ', back, key: 'p-prac' });
  testCard(mb, 'particle', '20 câu trợ từ ngẫu nhiên.', () => runQuiz(mb, { title: 'Kiểm tra trợ từ', gen: () => sample(PQ, 20).map(qParticle), rec: { kind: 'skills', key: 'particle', pass: 70 }, back }));
}

/* ---- Đọc hiểu (yomimono SE) ---- */
const RD = window.READING || [];
const SEMAP = Object.fromEntries(SE.map(w => [w.kanji, w]));
const WMAP = Object.fromEntries(W.map(w => [w.kana, w]));
function rdTok(s) { const out = []; let i = 0; s.replace(/\{([^}|]+)(?:\|([^}]+))?\}/g, (m, a, b, off) => { if (off > i) out.push({ t: s.slice(i, off) }); const l = b || a; out.push({ t: a, w: l[0] === '@' ? WMAP[l.slice(1)] : SEMAP[l] }); i = off + m.length; return m; }); if (i < s.length) out.push({ t: s.slice(i) }); return out; }
const rdPlain = s => rdTok(s).map(x => x.t).join('');
function rdHtml(s, marks = []) {
  const tk = rdTok(s), plain = tk.map(x => x.t).join('');
  const rng = marks.map(h => { const k = plain.indexOf(h); return k < 0 ? null : [k, k + h.length]; }).filter(Boolean);
  let pos = 0;
  return tk.map(x => {
    let h = '', cur = '', inM = null; const st = pos;
    const flush = () => { if (cur) h += inM ? `<mark class="ans">${esc(cur)}</mark>` : esc(cur); cur = ''; };
    for (let j = 0; j < x.t.length; j++) { const p = st + j, m = rng.some(([a, b]) => p >= a && p < b); if (m !== inM) flush(); inM = m; cur += x.t[j]; }
    flush(); pos += x.t.length;
    return x.w ? `<span class="se-w${x.w.se ? '' : ' u-w'}" data-se="${esc(x.w.se ? x.w.kanji : '@' + x.w.kana)}" title="${esc(x.w.kana + ' · ' + x.w.vi)}">${h}</span>` : h;
  }).join('');
}
function readBlock(el, R, { onDone, back, next } = {}) {
  let marks = [], done = false;
  const MC = (window.READ_MC || {})[R.id] || [];
  const qs = R.qs.map((q, i) => { const d = MC[i] || [], wm = Object.fromEntries(d); const m = mcq(q.a, d.map(x => x[0])); return { kind: 'mcq', prompt: `<span class="qn">問${i + 1}.</span><span class="jp">${esc(q.q)}</span>`, ...m, optClass: 'jp', why: o => wm[o] ? esc(wm[o]) : '' }; });
  el.innerHTML = `<div class="card"><div class="row"><span class="pill">${uLabel(R.u)}</span><span class="spacer"></span><button class="btn sm" data-sayall>🔊 Nghe cả bài</button><label class="small"><input type="checkbox" data-tr> Hiện bản dịch</label></div>
    <h2 class="jp" style="margin:10px 0">${rdHtml(R.title)}</h2><div class="yomi jp"></div>
    <p class="small">💡 Chữ <span class="se-w">tô vàng</span> = từ vựng SE, <span class="se-w u-w">tô xanh</span> = từ vựng Unit — bấm vào để xem cách đọc và nghĩa.${R.trap ? ' <b>🪤 Bài này có bẫy — đọc kỹ từng chi tiết!</b>' : ''}</p></div>
    <div class="card mt"><h3>問題 <span class="small">(mỗi câu 0.5đ · tổng ${R.qs.length * 0.5}đ · chọn 1 đáp án đúng)</span></h3><div class="rqs"></div>
    <div class="row mt" data-foot><button class="btn pri" data-sub>Nộp bài</button></div><div class="rres"></div></div>
    <div class="row mt">${back ? '<button class="btn" data-bk>← Danh sách bài</button>' : ''}${next ? '<button class="btn" data-nx>Bài tiếp →</button>' : ''}</div>`;
  const drawText = () => { $('.yomi', el).innerHTML = R.p.map((p, k) => `<p>${rdHtml(p, marks)}<span class="v"${$('[data-tr]', el).checked ? '' : ' hidden'}>${esc(R.v[k] || '')}</span></p>`).join(''); };
  drawText();
  $('[data-tr]', el).onchange = drawText;
  $('[data-sayall]', el).onclick = () => speak(R.p.map(rdPlain).join(''), 0.85);
  el.addEventListener('click', e => { const s = e.target.closest('.se-w[data-se]'); if (s) { const k = s.dataset.se, w = k[0] === '@' ? WMAP[k.slice(1)] : SEMAP[k]; if (w) toast(`${w.se ? 'SE' : 'Unit ' + w.u}: ${w.kanji && w.kanji !== w.kana ? w.kanji + '（' + w.kana + '）' : w.kana} — ${w.vi}`); } });
  const box = $('.rqs', el);
  const ctls = qs.map(q => { const d = document.createElement('div'); d.className = 'eq'; box.appendChild(d); return renderQ(q, d, { exam: true, noTag: true }); });
  $('[data-sub]', el).onclick = () => {
    if (done) return;
    if (ctls.some(c => !c.answered()) && !confirm('Còn câu chưa chọn. Vẫn nộp?')) return;
    done = true; marks = R.qs.map(q => q.h); drawText();
    let t = 0;
    ctls.forEach((ct, i) => {
      const ok = ct.grade(), q = R.qs[i], d = $$('.rqs > .eq', el)[i]; if (ok) t += 0.5;
      ct.reveal(); ct.done = true; d.classList.add(ok ? 'res-ok' : 'res-bad');
      $('.fbw', d).innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}">${ok ? '✓ Chính xác! (+0.5đ)' : '✗ Chưa đúng.'} Đáp án: <span class="jp"><b>${esc(q.a)}</b></span> ${spk(q.a)}<div class="small">${esc(q.av)}</div>${q.trap ? `<div class="trap mt">🪤 <b>Bẫy:</b> ${esc(q.trap)}</div>` : ''}<div class="small mt">Câu chứa đáp án được <mark class="ans">tô xanh</mark> trong bài.</div>${whyHtml(qs[i])}</div>`;
    });
    const pct = Math.round(t / (R.qs.length * 0.5) * 100);
    $('.rres', el).innerHTML = `<div class="fb ${pct >= 70 ? 'ok' : 'bad'} mt"><b>Điểm: ${t} / ${R.qs.length * 0.5}đ</b> (${pct}%)</div>`;
    $('[data-foot]', el).innerHTML = '<button class="btn" data-again>Làm lại bài này</button>';
    $('[data-again]', el).onclick = () => readBlock(el, R, { onDone, back, next });
    onDone && onDone(pct);
  };
  if (back) $('[data-bk]', el).onclick = back;
  if (next) $('[data-nx]', el).onclick = next;
}
function skRead(el) {
  const mb = modeTabs(el, [['list', `📖 Tất cả bài (${RD.length})`], ['trap', `🪤 Bài có bẫy (${RD.filter(r => r.trap).length})`], ['test', '🏁 Kiểm tra']], 'list');
  const back = () => viewSkills();
  if (SS.mode === 'test') return testCard(mb, 'read', '1 bài đọc ngẫu nhiên, 2 câu hỏi trắc nghiệm (2 × 0.5đ = 1đ).', () => {
    const R = RD[Math.random() * RD.length | 0]; window.scrollTo(0, 0);
    readBlock(mb, R, { onDone: pct => { record('skills', 'read', pct); record('read', R.id, pct); }, back });
  });
  const units = [...new Set(RD.map(r => r.u))];
  if (!units.includes(SS.unit)) SS.unit = 'all';
  unitTabs(mb, units);
  const list = RD.filter(r => (SS.unit === 'all' || r.u === SS.unit) && (SS.mode !== 'trap' || r.trap));
  const grid = document.createElement('div'); mb.appendChild(grid);
  const open = k => { window.scrollTo(0, 0); const R = list[k]; readBlock(grid, R, { onDone: pct => record('read', R.id, pct), back: () => viewSkills(), next: k + 1 < list.length ? () => open(k + 1) : null }); };
  grid.innerHTML = `<p class="small">Bài đọc viết theo từ vựng SE (bài 🪤 trộn thêm từ vựng Unit và cài chi tiết dễ đánh lừa; đủ ${SE.length}/${SE.length} từ), mỗi bài 2 câu trắc nghiệm × 0.5đ. Đọc bài, chọn đáp án rồi bấm <b>Nộp bài</b> để xem đáp án và giải thích vì sao các đáp án khác sai.</p>
    <div class="grid g3">${list.map((R, k) => { const b = (P.read || {})[R.id]; return `<div class="card" style="padding:14px"><div class="small">${uLabel(R.u)} · ${R.id}${R.trap ? ' · <b style="color:var(--accent)">🪤 Có bẫy</b>' : ''}</div><h3 class="jp" style="margin:4px 0 8px">${esc(rdPlain(R.title))}</h3><div class="small jp" style="min-height:40px">${esc(rdPlain(R.p[0]).slice(0, 40))}…</div><div class="row mt">${b != null ? pill(b, b >= 70) : '<span class="small">Chưa làm</span>'}<span class="spacer"></span><button class="btn ${b != null ? '' : 'pri'} sm" data-rk="${k}">Đọc bài</button></div></div>`; }).join('')}</div>`;
  $$('[data-rk]', grid).forEach(b => b.onclick = () => open(+b.dataset.rk));
}

/* ---- Nghe Đúng / Sai ---- */
function tfBlock(L, container, onScore) {
  const items = (window.LTF || {})[L.id] || [];
  container.innerHTML = `${audioBar(L)}<div class="lqs"></div><div class="row mt"><button class="btn pri" data-sub>Nộp bài</button><button class="btn" data-scr>📜 Xem lời thoại</button></div><div class="scrw"></div>`;
  bindAudio(container);
  const ctls = items.map((it, k) => { const d = document.createElement('div'); d.className = 'eq'; $('.lqs', container).appendChild(d); return renderQ({ kind: 'mcq', prompt: `<span class="jp">${esc(it[0])}</span>`, opts: ['⭕ 正しい – Đúng', '❌ 正しくない – Sai'], ans: it[1] ? 0 : 1 }, d, { exam: true, num: k + 1, noTag: true }); });
  $('[data-sub]', container).onclick = () => {
    if (ctls.some(c => !c.answered()) && !confirm('Còn câu chưa chọn. Vẫn nộp?')) return;
    let c = 0;
    ctls.forEach((ct, k) => { const ok = ct.grade(); if (ok) c++; ct.reveal(); ct.done = true; const d = $$('.lqs > .eq', container)[k], it = items[k]; d.classList.add(ok ? 'res-ok' : 'res-bad');
      $('.fbw', d).innerHTML = `<div class="fb info small"><b>${it[1] ? '⭕ Đúng' : '❌ Sai'}</b> — ${esc(it[2])}<div class="mt">Trong bài: <span class="jp">${esc(plainLine(L.script[it[3]]))}</span><br>${esc(L.vi[it[3]] || '')}</div></div>`; });
    const pct = Math.round(c / items.length * 100); record('ltf', L.id, pct);
    $('[data-sub]', container).outerHTML = `<span class="pill ${pct >= 75 ? 'ok' : 'warn'}">${c}/${items.length} đúng (${pct}%)</span><button class="btn" data-again>Làm lại</button>`;
    $('[data-again]', container).onclick = () => tfBlock(L, container, onScore);
    $('.scrw', container).innerHTML = scriptOf(L);
    onScore && onScore(pct);
  };
  $('[data-scr]', container).onclick = () => { const w = $('.scrw', container); w.innerHTML = w.innerHTML ? '' : scriptOf(L); };
}

/* ---- Luyện nói (hỏi thăm đời sống) ---- */
const KW = (window.KAIWA || []).flatMap((g, gi) => g.qs.map((r, k) => ({ id: `k${gi}-${k}`, gi, c: g.c, ja: r[0], ro: r[1], vi: r[2], a: r[3], ar: r[4], av: r[5], g: r[6] })));
const PB = (window.PBL || []).flatMap((g, gi) => g.qs.map((r, k) => ({ id: `p${gi}-${k}`, gi, c: g.c, ja: r[0], ro: '', vi: r[1], a: r[2], ar: '', av: r[3], g: '', n: r[4] })));
const ALLK = KW.concat(PB);
const KTOP = (window.KAIWA_TOP || []).map(t => [t.h, t.ids.map(id => KW.find(y => y.id === id)).filter(Boolean).map(x => Object.assign({}, x, { sec: t.h }))]);
const SRec = window.SpeechRecognition || window.webkitSpeechRecognition;
let srNow = null;
function micStop() { if (srNow) { srNow.want = false; try { srNow.r && srNow.r.stop(); } catch (e) {} } }
function micListen(btn, out) {
  if (srNow) { micStop(); return; }
  if (!SRec) { out.innerHTML = '<span class="small">⚠️ Trình duyệt này không hỗ trợ nhận giọng nói — hãy dùng Chrome hoặc Edge. Bạn vẫn có thể tự nói to rồi so với câu mẫu.</span>'; return; }
  const st = { want: true, text: '', err: '' }; srNow = st;
  btn.textContent = '⏹ Đang nghe… bấm để dừng'; btn.classList.add('playing');
  const show = (tmp, done) => {
    const t = st.text + (tmp || '');
    out.innerHTML = st.err ? `<span class="small">⚠️ ${st.err}</span>` : t ? `<span class="small">${done ? 'Máy nghe được:' : '🎙 Đang nghe… (nói xong bấm ⏹ để dừng)'}</span> <span class="jp" style="font-size:18px"><b>${esc(t)}</b></span>` : `<span class="small">${done ? 'Không nghe thấy tiếng, thử lại nhé.' : '🎙 Hãy nói câu trả lời bằng tiếng Nhật… (micro vẫn mở cho đến khi bạn bấm ⏹ dừng)'}</span>`;
  };
  const finish = () => { if (srNow === st) srNow = null; btn.textContent = '🎤 Nói câu trả lời'; btn.classList.remove('playing'); show('', true); };
  const start = () => {
    const r = new SRec(); r.lang = 'ja-JP'; r.continuous = true; r.interimResults = true; r.maxAlternatives = 1; st.r = r;
    r.onresult = e => { let tmp = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) st.text += t; else tmp += t; } show(tmp); };
    r.onerror = e => {
      if (e.error === 'no-speech' || e.error === 'aborted') return;
      st.want = false;
      st.err = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Chưa cho phép dùng micro — bấm biểu tượng 🔒 trên thanh địa chỉ để cho phép.' : 'Không nhận dạng được (' + e.error + '), cần kết nối mạng.';
    };
    r.onend = () => { if (st.want && srNow === st) { setTimeout(() => { if (st.want && srNow === st) { try { start(); } catch (e) { finish(); } } else finish(); }, 150); } else finish(); };
    r.start();
  };
  show('');
  try { start(); } catch (e) { finish(); }
}
const kwCount = (src = ALLK) => src.filter(y => P.kaiwa && P.kaiwa[y.id]).length;
function kwDone(x) { P.kaiwa = P.kaiwa || {}; if (!P.kaiwa[x.id]) { P.kaiwa[x.id] = 1; record('skills', 'speak', Math.round(kwCount() / ALLK.length * 100)); } }
function skSpeak(el) {
  micStop();
  const mb = modeTabs(el, [['prac', '🎤 Luyện hỏi đáp'], ['list', '📋 Danh sách câu']], 'prac');
  const isP = SS.kset === 'pbl', SRC = isP ? PB : KW;
  const sb = document.createElement('div'); sb.className = 'row'; sb.style.marginBottom = '8px';
  sb.innerHTML = `<span class="small">Bộ câu:</span><button class="tab ${isP ? '' : 'on'}" data-ks="life">🏠 Hỏi thăm đời sống (${KW.length})</button><button class="tab ${isP ? 'on' : ''}" data-ks="pbl">🎓 PBL – vấn đáp dự án (${PB.length})</button>`;
  mb.appendChild(sb);
  $$('[data-ks]', sb).forEach(b => b.onclick = () => { if ((b.dataset.ks === 'pbl') === isP) return; SS.kset = b.dataset.ks; SS.kc = null; SS.ki = 0; SS.kord = null; viewSkills(); });
  const cats = ((isP ? window.PBL : window.KAIWA) || []).map(g => g.c);
  if (SS.kc == null || (SS.kc === 'top' && (isP || !KTOP.length))) SS.kc = isP || !KTOP.length ? 'all' : 'top';
  if (SS.kc !== 'all' && SS.kc !== 'top' && !cats[SS.kc]) SS.kc = 'all';
  const isTop = SS.kc === 'top';
  const tb = document.createElement('div'); tb.className = 'row'; tb.style.marginBottom = '12px';
  tb.innerHTML = `<span class="small">${isP ? 'Nhóm câu' : 'Chủ đề'}:</span>${[...(isP || !KTOP.length ? [] : ['top']), 'all', ...cats.keys()].map(k => `<button class="tab ${String(SS.kc) === String(k) ? 'on' : ''}" data-kc="${k}">${k === 'top' ? '⭐ Thứ tự GV hay hỏi' : k === 'all' ? 'Tất cả' : esc(cats[k])}</button>`).join('')}`;
  mb.appendChild(tb);
  $$('[data-kc]', tb).forEach(b => b.onclick = () => { SS.kc = b.dataset.kc; SS.ki = 0; SS.kord = null; viewSkills(); });
  const list = isTop ? KTOP.flatMap(t => t[1]) : SRC.filter(x => SS.kc === 'all' || String(x.gi) === String(SS.kc));
  const body = document.createElement('div'); mb.appendChild(body);
  const ansHtml = x => `<div class="fb info"><div class="row" style="flex-wrap:nowrap">${spk(x.a)}<span class="jp" style="font-size:18px"><b>${esc(x.a)}</b></span></div>${x.ar ? `<div class="small" style="font-style:italic">${esc(x.ar)}</div>` : ''}<div class="small">${esc(x.av)}</div>${x.g ? `<div class="small mt">Mẫu câu: <span class="jp"><b>${esc(x.g)}</b></span></div>` : ''}${x.n ? `<div class="small mt">📌 ${esc(x.n)}</div>` : ''}</div>`;
  if (SS.mode === 'list') {
    body.innerHTML = `<div class="row" style="margin-bottom:8px">${isP ? '' : `<label class="small"><input type="checkbox" id="kro" ${SS.kro ? 'checked' : ''}> Hiện romaji</label>`}<span class="spacer"></span><span class="small">${isTop ? 'Sắp theo thứ tự giảng viên hay hỏi: từ bản thân → sinh hoạt → gia đình → sở thích → học tập → tương lai. ' : ''}Bấm “💬 Trả lời mẫu” để xem gợi ý cách trả lời.</span></div>` +
      (isTop ? KTOP : cats.map((c, gi) => [c, list.filter(x => x.gi === gi)])).map(([c, qs]) => { return qs.length ? `<div class="card mt"><h3>${esc(c)}</h3>${qs.map(x => `<div class="eq"><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${isTop ? `<span class="pill">${list.indexOf(x) + 1}</span>` : ''}${spk(x.ja)}<div style="flex:1"><div class="jp" style="font-size:19px"><b>${esc(x.ja)}</b></div>${SS.kro && x.ro ? `<div class="small" style="font-style:italic">${esc(x.ro)}</div>` : ''}<div class="small">${esc(x.vi)}</div><details class="mt"><summary class="small" style="cursor:pointer">💬 Trả lời mẫu</summary>${ansHtml(x)}</details></div></div></div>`).join('')}</div>` : ''; }).join('');
    const kr = $('#kro', body); if (kr) kr.onchange = e => { SS.kro = e.target.checked; viewSkills(); };
    return;
  }
  if (!SS.kord || SS.kord.length !== list.length) SS.kord = list.map((_, i) => i);
  SS.ki = Math.max(0, Math.min(SS.ki || 0, list.length - 1));
  const draw = say => {
    micStop();
    const x = list[SS.kord[SS.ki]];
    body.innerHTML = `<div class="card"><div class="row"><span class="pill">Câu ${SS.ki + 1}/${list.length}</span><span class="small">${esc(x.sec || x.c)}</span><span class="spacer"></span><span class="small">Đã luyện ${kwCount(SRC)}/${SRC.length} câu</span></div>
      <div class="row mt small"><label><input type="checkbox" id="khide" ${SS.khide ? 'checked' : ''}> Ẩn chữ câu hỏi (chỉ nghe)</label>${isP ? '' : `<label><input type="checkbox" id="kro" ${SS.kro ? 'checked' : ''}> Hiện romaji</label>`}<label><input type="checkbox" id="kvi" ${SS.kvi ? 'checked' : ''}> Hiện nghĩa</label></div>
      <div class="qprompt mt" style="font-size:22px">${spk(x.ja)} ${SS.khide ? '<span class="small" data-showq style="cursor:pointer">🎧 Nghe câu hỏi rồi trả lời <u>(bấm để hiện chữ)</u></span>' : `<span class="jp">${esc(x.ja)}</span>`}</div>
      ${SS.kro && !SS.khide ? `<div class="small" style="font-style:italic">${esc(x.ro)}</div>` : ''}${SS.kvi ? `<div class="small">${esc(x.vi)}</div>` : ''}
      <div class="row mt"><button class="btn pri" data-mic>🎤 Nói câu trả lời</button><button class="btn" data-ans>💬 Xem câu trả lời mẫu</button></div><div class="mic mt"></div><div class="kans mt"></div>
      <div class="row mt"><button class="btn" data-kp ${SS.ki ? '' : 'disabled'}>← Câu trước</button><button class="btn dark" data-kn>${SS.ki + 1 < list.length ? 'Câu sau →' : 'Về câu 1 ↺'}</button><span class="spacer"></span><button class="btn sm" data-ksh>🔀 Trộn thứ tự</button></div></div>
      <p class="small">Cách luyện: nghe câu hỏi → tự trả lời thành tiếng (bấm 🎤 để máy nghe thử) → xem câu trả lời mẫu và đọc to theo. ${isP ? 'Với PBL: tập trả lời trôi chảy, nói rõ ràng như đang vấn đáp trước giáo viên.' : 'Nên tự thay bằng thông tin thật của bạn.'}</p>`;
    $('#khide', body).onchange = e => { SS.khide = e.target.checked; draw(); };
    const kr = $('#kro', body); if (kr) kr.onchange = e => { SS.kro = e.target.checked; draw(); };
    $('#kvi', body).onchange = e => { SS.kvi = e.target.checked; draw(); };
    const sq = $('[data-showq]', body); if (sq) sq.onclick = () => { sq.outerHTML = `<span class="jp">${esc(x.ja)}</span>${x.ro ? `<div class="small" style="font-style:italic">${esc(x.ro)}</div>` : ''}`; };
    $('[data-mic]', body).onclick = e => micListen(e.currentTarget, $('.mic', body));
    $('[data-ans]', body).onclick = () => { kwDone(x); $('.kans', body).innerHTML = `<div class="small">Câu hỏi: <span class="jp">${esc(x.ja)}</span> — ${esc(x.vi)}</div>` + ansHtml(x); };
    $('[data-kp]', body).onclick = () => { SS.ki--; draw(true); };
    $('[data-kn]', body).onclick = () => { SS.ki = (SS.ki + 1) % list.length; draw(true); };
    $('[data-ksh]', body).onclick = () => { SS.kord = shuffle(list.map((_, i) => i)); SS.ki = 0; draw(true); toast('Đã trộn thứ tự câu hỏi'); };
    if (say) setTimeout(() => speak(x.ja), 200);
  };
  draw(false);
}

/* ---- Sentences ---- */
function sentList(el, list, dir) {
  el.innerHTML = `<label class="small"><input type="checkbox" id="hideA" checked> Che đáp án (bấm vào để xem)</label><table class="t mt"><thead><tr><th>#</th><th>${dir === 'v2j' ? 'Tiếng Việt' : 'Tiếng Nhật'}</th><th>${dir === 'v2j' ? 'Tiếng Nhật' : 'Tiếng Việt'}</th><th></th></tr></thead><tbody id="stb"></tbody></table>`;
  const draw = () => {
    const hide = $('#hideA').checked;
    $('#stb').innerHTML = list.map((s, i) => { const a = dir === 'v2j' ? `<div class="jp">${esc(s.ja)}</div><div class="small jp">${esc(s.kana)}</div>` : esc(s.vi); return `<tr><td class="small">${s.u}-${i + 1}</td><td class="${dir === 'v2j' ? '' : 'jp'}">${esc(dir === 'v2j' ? s.vi : s.ja)}</td><td>${hide ? `<span class="small reveal" style="cursor:pointer">[bấm để xem]</span><span class="hide">${a}</span>` : a}</td><td>${spk(s.ja)}</td></tr>`; }).join('');
    $$('.reveal', $('#stb')).forEach(r => r.onclick = () => { r.nextElementSibling.classList.remove('hide'); r.remove(); });
  };
  $('#hideA').onchange = draw; draw();
}
function skJ2V(el) {
  const mb = modeTabs(el, [['mcq', '✅ Trắc nghiệm'], ['free', '✍️ Tự dịch (tự chấm)'], ['list', '📋 Danh sách câu'], ['test', '🏁 Kiểm tra']], 'mcq');
  const back = () => viewSkills();
  if (SS.mode === 'test') return testCard(mb, 'jp2vi', '10 câu tiếng Nhật – tự viết bản dịch tiếng Việt (giống phần V-1 của đề thi), so với bản mẫu rồi tự chấm.', () => runQuiz(mb, { title: 'Kiểm tra dịch Nhật → Việt', gen: () => sample(SENT, 10).map(qJ2Vfree), rec: { kind: 'skills', key: 'jp2vi', pass: 70 }, back }));
  unitTabs(mb, SUNITS);
  const list = SENT.filter(s => SS.unit === 'all' || s.u === SS.unit);
  const inner = document.createElement('div'); mb.appendChild(inner);
  if (SS.mode === 'list') return sentList(inner, list, 'j2v');
  if (SS.mode === 'mcq') return startCard(inner, { title: `Dịch Nhật → Việt (trắc nghiệm) – ${list.length} câu`, desc: 'Đọc/nghe câu tiếng Nhật và chọn nghĩa đúng. Phương án nhiễu lấy từ các câu cùng unit.', list, n: 20, make: qJ2V, run: 'Nhật → Việt', back, key: 'j-mcq-' + SS.unit });
  startCard(inner, { title: `Tự dịch Nhật → Việt – ${list.length} câu`, desc: 'Tự viết bản dịch, rồi so với bản mẫu và tự chấm.', list, n: 10, make: qJ2Vfree, run: 'Tự dịch Nhật → Việt', back, key: 'j-free-' + SS.unit });
}
function skV2J(el) {
  const mb = modeTabs(el, [['arr', '🧩 Sắp xếp câu'], ['free', '✍️ Tự viết câu'], ['list', '📋 Danh sách câu'], ['test', '🏁 Kiểm tra']], 'arr');
  const back = () => viewSkills();
  if (SS.mode === 'test') return testCard(mb, 'vi2jp', '12 câu tiếng Việt – sắp xếp các cụm thành câu tiếng Nhật đúng.', () => runQuiz(mb, { title: 'Kiểm tra dịch Việt → Nhật', gen: () => sample(SENT.filter(s => s.chunks.length >= 3), 12).map(qArrange), rec: { kind: 'skills', key: 'vi2jp', pass: 70 }, back }));
  unitTabs(mb, SUNITS);
  const list = SENT.filter(s => SS.unit === 'all' || s.u === SS.unit);
  const inner = document.createElement('div'); mb.appendChild(inner);
  if (SS.mode === 'list') return sentList(inner, list, 'v2j');
  if (SS.mode === 'arr') return startCard(inner, { title: `Sắp xếp câu – ${list.length} câu`, desc: 'Bấm các cụm từ theo đúng thứ tự để tạo câu tiếng Nhật.', list, n: 15, make: qArrange, run: 'Sắp xếp câu', back, key: 'vj-arr-' + SS.unit });
  startCard(inner, { title: `Tự viết câu tiếng Nhật – ${list.length} câu`, desc: 'Gõ cả câu (IME hoặc romaji). Nếu khớp đáp án sẽ tự chấm đúng; nếu khác, web hiện đáp án mẫu và % giống để bạn tự chấm — vì một câu có thể có nhiều cách dịch đúng. Giống như đề trên lớp: 以下の文を日本語に訳して下さい。', list, n: 10, make: qV2Jfree, run: 'Tự viết câu', back, key: 'vj-free-' + SS.unit });
}

/* ---- Kanji ---- */
function skKanji(el) {
  const mb = modeTabs(el, [['table', '📋 Bảng kanji'], ['read', '📖 Đọc kanji'], ['pick', '🔍 Chọn chữ đúng'], ['fill', '🈴 Điền kanji'], ['draw', '✍️ Viết tay'], ['test', '🏁 Kiểm tra']], 'table');
  const back = () => viewSkills();
  if (SS.mode === 'table') {
    mb.innerHTML = `<p class="small">20 chữ trong file <b>kanji.docx</b> (trọng tâm thi).</p><div class="grid g4">${KJ.map((k, i) => `<div class="card" style="text-align:center;padding:14px"><div class="small">${i + 1}</div><div class="jp" style="font-size:38px;line-height:1.3">${esc(k.k)}</div><div class="jp">${esc(k.r)} ${spk(k.r)}</div><div class="small">${esc(k.vi)}</div></div>`).join('')}</div>`;
    return;
  }
  if (SS.mode === 'test') return testCard(mb, 'kanji', '20 câu: 10 câu viết cách đọc + 10 câu chọn chữ Hán đúng (20 chữ trọng tâm).', () => runQuiz(mb, { title: 'Kiểm tra kanji', gen: () => shuffle([...sample(KJ, 10).map(qKRead), ...sample(KJ, 10).map(k => qKPick(k, KJ))]), rec: { kind: 'skills', key: 'kanji', pass: 70 }, back }));
  if (SS.mode === 'fill') {
    unitTabs(mb, VUNITS);
    const inner = document.createElement('div'); mb.appendChild(inner);
    const list = SS.unit === 'all' ? KFILL : KFILL.filter(x => x.w.u === SS.unit);
    return startCard(inner, { title: `🈴 Điền kanji – ${SS.unit === 'all' ? 'tất cả' : uLabel(SS.unit)} (${list.length} câu)`, desc: 'Từ gạch chân được viết bằng hiragana. Chọn cách viết kanji đúng — các phương án sai dùng chữ Hán trông giống nhau.', list, n: 20, make: qKFill, run: 'Điền kanji', back, key: 'k-fill-' + SS.unit });
  }
  const ext = document.createElement('div'); ext.className = 'row'; ext.style.marginBottom = '12px';
  ext.innerHTML = `<label class="small"><input type="checkbox" id="ext" ${SS.ext ? 'checked' : ''}> Mở rộng: luyện cả ${KJX.length} từ có kanji trong danh sách từ vựng (ngoài 20 chữ trọng tâm)</label>`;
  mb.appendChild(ext); $('#ext').onchange = e => { SS.ext = e.target.checked; viewSkills(); };
  const pool = SS.ext ? [...KJ, ...KJX.filter(x => !KJ.some(k => k.k === x.k))] : KJ;
  const inner = document.createElement('div'); mb.appendChild(inner);
  const kk = SS.ext ? 'x' : 'c';
  if (SS.mode === 'read') return startCard(inner, { title: `📖 Đọc kanji – ${pool.length} từ`, desc: 'Nhìn chữ Hán, gõ cách đọc bằng hiragana hoặc romaji.', list: pool, n: 20, make: qKRead, run: 'Đọc kanji', back, key: 'k-read-' + kk });
  if (SS.mode === 'pick') return startCard(inner, { title: `🔍 Chọn chữ Hán đúng – ${pool.length} từ`, desc: 'Cho cách đọc + nghĩa, chọn chữ Hán viết đúng (các phương án nhiễu là chữ trông giống nhau).', list: pool, n: 20, make: k => qKPick(k, pool), run: 'Chọn chữ đúng', back, key: 'k-pick-' + kk });
  startCard(inner, { title: `✍️ Viết tay – ${pool.length} từ`, desc: 'Dùng chuột/bút/ngón tay viết chữ Hán vào ô, rồi xem đáp án và tự chấm. Có thể bật "mẫu mờ" để tập tô.', list: pool, n: 10, make: qKDraw, run: 'Viết tay kanji', back, key: 'k-draw-' + kk });
}

/* ================= EXAM ================= */
const EXAM_MIN = 45, NSETS = 10;
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function withSeed(seed, fn) { const r = Math.random; Math.random = mulberry(seed); try { return fn(); } finally { Math.random = r; } }
// Đề số k lấy lát cắt thứ k của một hoán vị cố định → các đề khác nhau, trải đều toàn bộ ngân hàng câu hỏi
function rot(arr, k, n, salt) { const perm = withSeed(salt, () => shuffle(arr)); const out = []; for (let i = 0; i < n; i++) out.push(perm[(k * n + i) % perm.length]); return out; }
const setName = k => k == null ? 'Đề ngẫu nhiên' : `Đề ${k + 1}`;
function viScore(a, b) {
  const ta = normVi(a).split(' ').filter(Boolean), tb = normVi(b).split(' ').filter(Boolean);
  if (!ta.length || !tb.length) return 0;
  const cnt = {}; tb.forEach(x => cnt[x] = (cnt[x] || 0) + 1);
  let common = 0; ta.forEach(x => { if (cnt[x]) { common++; cnt[x]--; } });
  return 2 * common / (ta.length + tb.length);
}
function qJ2Vwrite(s) { return { kind: 'vifree', tag: 'Dịch sang tiếng Việt', say: s.ja, prompt: `<span class="jp">${esc(s.ja)}</span>`, model: s.vi, review: `${s.ja} = ${s.vi}` }; }
function buildExam(k) {
  const pick = (arr, n, salt) => k == null ? sample(arr, n) : rot(arr, k, n, salt);
  const gen = () => {
    const readW = ALLW.filter(w => exOf(w) && hasKanji(parseEx(exOf(w), w).surface));
    const fillW = ALLW.filter(w => exOf(w) && !hasKanji(parseEx(exOf(w), w).surface));
    const vocabQ = [...pick(readW, 8, 11), ...pick(fillW, 2, 12)].map(w => qCtx(w, w.se ? SE : W.filter(x => x.u === w.u)));
    const ks = pick(KJ, 10, 13);
    const [ra, pb] = (k || 0) % 2 ? [ks.slice(5), ks.slice(0, 5)] : [ks.slice(0, 5), ks.slice(5)];
    const kanjiQ = [...ra.map(qKRead), ...pb.map(x => qKPick(x, KJ))];
    const gramQ = pick(GQUIZ, 10, 14).map(qGrammar);
    const L = k == null ? LISTENING[Math.random() * LISTENING.length | 0] : LISTENING[k % LISTENING.length];
    const j2v = pick(SENT, 3, 15).map(qJ2Vwrite);
    const used = new Set(j2v.map(q => q.model));
    const v2jPool = SENT.filter(s => s.chunks.length >= 4);
    let v2jS = pick(v2jPool, 4, 16);
    v2jS = v2jS.map(s => used.has(s.vi) ? v2jPool.find(x => !used.has(x.vi) && !v2jS.includes(x)) || s : s);
    return [
      { id: 'I', name: 'I. 聴解 – Nghe', note: 'Làm phần nghe trước: nghe hội thoại và điền từ còn thiếu vào chỗ trống (được nghe lại).', listen: L, pt: 0 },
      { id: 'II', name: 'II. 語彙 – Từ vựng', note: 'Câu 1–8: ＿＿のことばはひらがなでどう書きますか。A・B・C・Dから一つ選んでください。 Câu 9–10: （　）に何を入れますか。', qs: vocabQ, pt: 2 },
      { id: 'III', name: 'III. 漢字 – Kanji', note: 'Câu 1–5: viết cách đọc bằng hiragana. Câu 6–10: chọn chữ Hán đúng.', qs: kanjiQ, pt: 2 },
      { id: 'IV', name: 'IV. 文法 – Ngữ pháp', note: '（　）に入るものを選んでください。', qs: gramQ, pt: 2 },
      { id: 'V1', name: 'V-1. Dịch Nhật → Việt', note: '以下の文をベトナム語に訳して下さい。(Viết bản dịch tiếng Việt. Sau khi nộp, web chấm sơ bộ theo độ giống bản mẫu — bạn có thể chấm lại ✓ / ½ / ✗.)', qs: j2v, pt: 2 },
      { id: 'V2', name: 'V-2. Dịch Việt → Nhật', note: '以下の文を日本語に訳して下さい。(Sắp xếp các cụm thành câu đúng)', qs: v2jS.map(qArrange), pt: 6 },
    ];
  };
  return k == null ? gen() : withSeed(1000 + k * 7919, gen);
}
function viewExam() {
  if (!unlocked()) {
    const vs = vocabStatus(), ss = skillStatus();
    app.innerHTML = `<div class="card lock"><div class="ico">🔒</div><h1>Đề thi thử đang khóa</h1><p class="sub">Hoàn thành Bước ① Từ vựng và Bước ② Luyện kỹ năng để mở đề thi tổng hợp.</p>
      <div class="grid g3" style="text-align:left;max-width:760px;margin:0 auto">
        <div class="card"><b>① Từ vựng</b> (≥ 80% mỗi phần)<ul class="checklist">${vs.map(x => `<li><span>${x.label}</span>${pill(x.best, x.ok)}</li>`).join('')}</ul></div>
        <div class="card"><b>② Kỹ năng</b><ul class="checklist">${ss.map(x => `<li><span>${x.name}</span>${pill(x.best, x.ok)}</li>`).join('')}</ul></div>
      </div>
      <p class="mt"><a href="#vocab" class="btn pri">Tiếp tục ôn tập</a> <button class="btn" id="early">Mở khóa sớm</button></p></div>`;
    $('#early').onclick = () => { if (confirm('Mở khóa đề thi khi chưa hoàn thành Bước 1 và 2?')) { P.unlock = true; save(); go(); } };
    return;
  }
  const H = P.exams.slice().reverse();
  const stat = k => { const es = P.exams.filter(e => e.set === k); return { n: es.length, best: es.length ? Math.max(...es.map(e => e.total)) : null }; };
  const cards = [...Array(NSETS).keys()].map(k => { const s = stat(k); return `<div class="card" style="padding:14px;text-align:center"><div class="small">模擬試験</div><h3 style="margin:2px 0 6px">${setName(k)}</h3>
      <div class="small" style="min-height:20px">${s.n ? `Cao nhất <b style="color:${s.best >= 80 ? 'var(--ok)' : s.best >= 50 ? 'var(--gold)' : 'var(--bad)'}">${s.best}</b>/100 · ${s.n} lần` : 'Chưa làm'}</div>
      <button class="btn ${s.n ? '' : 'pri'} mt" data-set="${k}" style="width:100%">${s.n ? 'Làm lại' : 'Làm đề'}</button></div>`; }).join('');
  app.innerHTML = `<h1>③ Đề thi thử tổng hợp <span class="jp" style="color:var(--accent)">模擬試験</span></h1><p class="sub">${NSETS} đề cố định, mỗi đề một bộ câu hỏi khác nhau (trải đều toàn bộ từ vựng, kanji, ngữ pháp, câu dịch; 3 bài nghe luân phiên). Làm lại một đề sẽ ra đúng đề đó để so điểm. Muốn đề mới hoàn toàn thì chọn "Đề ngẫu nhiên".</p>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">${cards}
      <div class="card" style="padding:14px;text-align:center;background:#fffdf7"><div class="small">ランダム</div><h3 style="margin:2px 0 6px">🎲 Đề ngẫu nhiên</h3><div class="small" style="min-height:20px">Trộn mới mỗi lần</div><button class="btn dark mt" data-set="r" style="width:100%">Làm đề</button></div></div>
    <div class="grid g3 mt"><div class="card"><h3>Cấu trúc mỗi đề (100 điểm · ${EXAM_MIN} phút)</h3><table class="t"><tbody>
      <tr><td>I. 聴解 Nghe đục lỗ</td><td>10–14 ô điền</td><td><b>10</b></td></tr>
      <tr><td>II. 語彙 Từ vựng</td><td>10 câu × 2đ</td><td><b>20</b></td></tr>
      <tr><td>III. 漢字 Kanji (đọc + viết)</td><td>10 câu × 2đ</td><td><b>20</b></td></tr>
      <tr><td>IV. 文法 Ngữ pháp</td><td>10 câu × 2đ</td><td><b>20</b></td></tr>
      <tr><td>V-1. Dịch Nhật → Việt (tự viết)</td><td>3 câu × 2đ</td><td><b>6</b></td></tr>
      <tr><td>V-2. Dịch Việt → Nhật (sắp xếp)</td><td>4 câu × 6đ</td><td><b>24</b></td></tr></tbody></table></div>
    <div class="card"><h3>Lịch sử thi (${H.length})</h3>${H.length ? `<table class="t"><thead><tr><th>Đề</th><th>Ngày</th><th>Điểm</th></tr></thead><tbody>${H.slice(0, 15).map(e => `<tr><td>${setName(e.set ?? null)}</td><td class="small">${new Date(e.at).toLocaleString('vi-VN')}</td><td><b>${e.total}</b>/100<div class="small">${e.parts.map(p => p[1]).join(' · ')}</div></td></tr>`).join('')}</tbody></table>` : '<p class="small">Chưa có bài thi nào.</p>'}</div></div>`;
  $$('[data-set]').forEach(b => b.onclick = () => startExam(b.dataset.set === 'r' ? null : +b.dataset.set));
}
function startExam(k) {
  if (k === undefined) k = null;
  const secs = buildExam(k);
  const end = Date.now() + EXAM_MIN * 60000;
  app.innerHTML = `<div class="exam-bar"><b>📝 ${setName(k)}</b><span class="spacer"></span><span class="small">Thời gian còn lại</span><span class="timer" id="tm">${EXAM_MIN}:00</span><button class="btn pri" id="submit">Nộp bài</button></div><div id="resTop"></div><div class="paper" id="paper"></div>`;
  const paper = $('#paper');
  secs.forEach(s => {
    const d = document.createElement('div'); d.className = 'sec';
    d.innerHTML = `<div class="sec-h"><h2>${s.name}</h2><span class="small">${s.listen ? 10 : s.qs.length * s.pt} điểm</span></div><p class="small">${s.note}</p><div class="qs"></div>`;
    paper.appendChild(d);
    const box = $('.qs', d);
    if (s.listen) s.lb = clozeBlock(s.listen, box, { exam: true });
    else s.ctls = s.qs.map((q, i) => { const e = document.createElement('div'); e.className = 'eq'; box.appendChild(e); return renderQ(q, e, { exam: true, num: i + 1, noTag: s.id !== 'II', onChange: () => rescore() }); });
    s.el = d;
  });
  const tick = () => {
    const left = Math.max(0, end - Date.now()); const m = Math.floor(left / 60000), sec = Math.floor(left % 60000 / 1000);
    const tm = $('#tm'); if (!tm) return; tm.textContent = `${m}:${String(sec).padStart(2, '0')}`; tm.classList.toggle('low', left < 5 * 60000);
    if (left <= 0) { toast('Hết giờ! Bài đã được nộp tự động.'); submit(true); }
  };
  const iv = setInterval(tick, 1000); cleanup.push(() => clearInterval(iv));
  let submitted = false, rec = null;
  const beforeUnload = e => { if (!submitted) { e.preventDefault(); e.returnValue = ''; } };
  window.addEventListener('beforeunload', beforeUnload); cleanup.push(() => window.removeEventListener('beforeunload', beforeUnload));
  const val = ct => ct.score != null ? ct.score : (ct.okv ? 1 : 0);
  function rescore() {
    if (!submitted) return;
    let total = 0; const parts = [];
    secs.forEach(s => {
      let c, n;
      if (s.listen) { c = s.lbC; n = s.lb.n; s.pt = 10 / n; }
      else { n = s.ctls.length; c = s.ctls.reduce((a, ct) => a + val(ct), 0); $$('.qs > .eq', s.el).forEach((e, i) => { const v = val(s.ctls[i]); e.classList.remove('res-ok', 'res-bad'); e.classList.add(v >= 1 ? 'res-ok' : 'res-bad'); }); }
      const pts = Math.round(c * s.pt * 10) / 10, max = Math.round(n * s.pt); total += pts; parts.push([s.id, `${s.id}: ${pts}/${max}`, c, n, pts, max, s.name]);
    });
    total = Math.round(total * 10) / 10;
    if (!rec) { rec = { at: Date.now(), set: k, total, parts: [] }; P.exams.push(rec); }
    rec.total = total; rec.parts = parts.map(p => [p[0], p[1]]); save();
    const grade = total >= 90 ? 'Xuất sắc 🎉' : total >= 80 ? 'Giỏi 👍' : total >= 65 ? 'Khá' : total >= 50 ? 'Đạt' : 'Chưa đạt – ôn lại các phần yếu nhé';
    const weak = parts.filter(p => p[4] / p[5] < 0.7).map(p => p[6]);
    const nextK = k == null ? null : (k + 1) % NSETS;
    $('#resTop').innerHTML = `<div class="card result" style="margin-bottom:16px"><div class="small">Kết quả · ${setName(k)}</div><div class="score ${total >= 50 ? 'ok' : 'bad'}">${total}<span style="font-size:24px">/100</span></div><p><b>${grade}</b></p>
      <table class="t" style="max-width:520px;margin:10px auto">${parts.map(p => `<tr><td style="text-align:left">${p[6]}</td><td>${Math.round(p[2] * 10) / 10}/${p[3]} ${p[0] === 'I' ? 'ô' : 'câu'}</td><td><b>${p[4]}</b>/${p[5]}</td></tr>`).join('')}</table>
      ${weak.length ? `<p class="small">Cần ôn thêm: ${weak.join(', ')}</p>` : ''}
      <div class="row" style="justify-content:center">${k == null ? '<button class="btn pri" id="again">Làm đề ngẫu nhiên khác</button>' : `<button class="btn pri" id="next">Làm ${setName(nextK)} →</button><button class="btn" id="again">Làm lại ${setName(k)}</button>`}<a class="btn" href="#exam">Danh sách đề</a></div>
      <p class="small">Kéo xuống để xem đáp án từng câu. Phần V-1 có thể chấm lại — điểm tự cập nhật.</p></div>`;
    $('#again').onclick = () => { go(); setTimeout(() => startExam(k), 0); };
    const nb = $('#next'); if (nb) nb.onclick = () => { go(); setTimeout(() => startExam(nextK), 0); };
    $('#score').innerHTML = `<b>${total}/100</b>`;
  }
  function submit(force) {
    if (submitted) return;
    const all = secs.flatMap(s => s.listen ? s.lb.ctls : s.ctls);
    const un = all.filter(c => !c.answered()).length;
    if (!force && !confirm(un ? `Còn ${un} câu chưa làm. Nộp bài?` : 'Nộp bài?')) return;
    submitted = true; clearInterval(iv);
    secs.forEach(s => {
      if (s.listen) { s.lbC = s.lb.grade(); $('.qs', s.el).insertAdjacentHTML('beforeend', s.lb.scriptHtml()); }
      else s.ctls.forEach(ct => { ct.reveal(); ct.okv = ct.grade(); ct.done = true; });
    });
    $('#submit').outerHTML = '<span id="score"></span>';
    $('#tm').textContent = '—';
    rescore();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $('#submit').onclick = () => submit(false);
  const navGuard = e => { const a = e.target.closest('a[href^="#"]'); if (a && !submitted && !confirm('Bạn đang làm bài thi. Thoát sẽ mất bài làm — vẫn thoát?')) { e.preventDefault(); e.stopPropagation(); } };
  document.addEventListener('click', navGuard, true); cleanup.push(() => document.removeEventListener('click', navGuard, true));
}

/* ================= bôi đen → nút Dịch ================= */
(() => {
  const btn = document.createElement('button'); btn.className = 'tr-btn'; btn.type = 'button'; btn.textContent = '🌐 Dịch'; btn.hidden = true;
  const pop = document.createElement('div'); pop.className = 'tr-pop'; pop.hidden = true;
  document.body.append(btn, pop);
  let selText = '', selRect = null;
  const isJa = s => /[ぁ-ゖァ-ヺー一-龯々]/.test(s);
  const hideBtn = () => { btn.hidden = true; };
  const hidePop = () => { pop.hidden = true; };
  const place = (node, r, below) => { node.style.left = Math.max(8, Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - node.offsetWidth - 8)) + 'px'; node.style.top = (window.scrollY + (below ? r.bottom + 8 : r.top - node.offsetHeight - 8)) + 'px'; };
  const check = () => {
    const sel = window.getSelection(); const t = sel && !sel.isCollapsed ? sel.toString().trim() : '';
    const a = sel && sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
    if (!t || t.length > 300 || $('.exam-bar') || (a && a.closest('input,textarea,.tr-pop'))) { hideBtn(); return; }
    selText = t; selRect = sel.getRangeAt(0).getBoundingClientRect();
    btn.hidden = false; place(btn, selRect, false);
    if (window.scrollY + selRect.top - btn.offsetHeight - 8 < window.scrollY + 4) place(btn, selRect, true);
  };
  let tm; document.addEventListener('selectionchange', () => { clearTimeout(tm); tm = setTimeout(check, 250); });
  btn.addEventListener('mousedown', e => e.preventDefault());
  btn.addEventListener('click', e => { e.stopPropagation(); show(selText, selRect); hideBtn(); });
  document.addEventListener('mousedown', e => { if (!pop.hidden && !e.target.closest('.tr-pop')) hidePop(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { hidePop(); hideBtn(); } });
  window.addEventListener('hashchange', () => { hidePop(); hideBtn(); });
  const lookup = t => {
    const s = clean(t).replace(/\s/g, ''); if (!isJa(s)) return [];
    return ALLW.map(w => { const ks = [clean(main(w)), clean(w.kana)].map(k => k.replace(/[〜～]/g, '')).filter(k => k); let sc = 0;
      ks.forEach(k => { if (k === s) sc = Math.max(sc, 1000); else if (k.length >= 2 && s.includes(k)) sc = Math.max(sc, 100 + k.length); else if (s.length >= 2 && k.includes(s)) sc = Math.max(sc, 50 - k.length); }); return [sc, w]; })
      .filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 6).map(x => x[1]);
  };
  const show = (t, r) => {
    const ja = isJa(t), tl = ja ? 'vi' : 'ja', loc = lookup(t);
    pop.innerHTML = `<div class="row" style="flex-wrap:nowrap"><b class="${ja ? 'jp' : ''}" style="flex:1;word-break:break-all">${esc(t.length > 80 ? t.slice(0, 80) + '…' : t)}</b>${ja ? spk(t) : ''}<button class="btn sm" data-x>✕</button></div>
      <div class="tr-res mt">⏳ Đang dịch…</div>
      ${loc.length ? `<div class="tr-loc mt"><div class="small"><b>📚 Trong từ vựng ôn tập:</b></div>${loc.map(w => `<div class="small"><span class="jp"><b>${esc(main(w))}</b>${w.kana && clean(w.kana) !== clean(main(w)) ? `（${esc(w.kana)}）` : ''}</span> — ${esc(w.vi)} <span class="kbd">${w.se ? 'SE' : 'Unit ' + w.u}</span></div>`).join('')}</div>` : ''}`;
    pop.hidden = false; place(pop, r, true);
    $('[data-x]', pop).onclick = hidePop;
    const res = $('.tr-res', pop), my = (show.n = (show.n || 0) + 1);
    fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${tl}&dt=t&q=${encodeURIComponent(t)}`)
      .then(x => x.json()).then(j => { if (my !== show.n) return; const out = (j[0] || []).map(x => x[0]).join(''); res.innerHTML = `<span class="small">${ja ? '🇻🇳 Bản dịch (máy dịch):' : '🇯🇵 Tiếng Nhật (máy dịch):'}</span><div class="${ja ? '' : 'jp'}" style="font-size:16px"><b>${esc(out)}</b> ${ja ? '' : spk(out)}</div>`; })
      .catch(() => { if (my === show.n) res.innerHTML = '<span class="small">⚠️ Không dịch được (cần kết nối mạng).</span>'; });
  };
})();

go();
})();
