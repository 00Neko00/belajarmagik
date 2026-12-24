/* Helaian kerja perakaunan: jurnal (J), akaun bentuk T (T) dan penyata (S).
   Penjana di drills4.js / drills5.js memulangkan data; fail ini melukis dan menyemaknya.

   Sel nombor: 500            diberi pada tahap 1, kosong pada tahap 2
               G(500)         sentiasa diberi
               Q(500, sebab)  sentiasa kosong
               S(500, sebab)  Q dengan garis jumlah di atas;  X(500, sebab)  Q dengan garis jumlah berganda
   Sel pilihan: P(jawapan, senarai)  sentiasa kosong;  P2(...)  kosong pada tahap 2 sahaja */
(function () {
  'use strict';
  const { tx, esc, fmt, parse, L } = window.AM;
  const G = (v) => ({ v, l: 9 }), Q = (v, w) => ({ v, w, l: 1 }), S = (v, w) => ({ v, w, l: 1, ln: 's' }), X = (v, w) => ({ v, w, l: 1, ln: 'x' });
  const P = (v, o, w) => ({ v, o, w, l: 1 }), P2 = (v, o, w) => ({ v, o, w, l: 2 });
  const Z = () => ({ v: 0, l: 1, z: true }); // sepatutnya dibiarkan kosong
  const cellOf = (c) => (typeof c === 'number' ? { v: c, l: 2 } : c);
  const ms = (s) => String(s).split('|')[0];

  /** Senaraikan setiap sel mengikut susunan tetap supaya id sel stabil. */
  function build(spec, level) {
    const cells = [], rowsG = {};
    const add = (c, ctx) => {
      if (c == null || c === '') return null;
      if (typeof c === 'string') return { text: c };
      const x = Object.assign({}, cellOf(c), ctx); x.id = cells.length; x.blank = level >= x.l; cells.push(x); return x;
    };
    spec.sheets.forEach((sh, si) => {
      const reg = (row, key, list) => { const ids = list.filter((c) => c && c.id != null && c.blank); if (key && ids.length) (rowsG[key] = rowsG[key] || []).push(ids); };
      if (sh.k === 'T') ['L', 'R'].forEach((sd) => sh[sd].forEach((r) => {
        const pre = si + sd; r._b = add(r.b, {}); r._a = (Array.isArray(r.a) ? r.a : [r.a]).map((c) => add(c, { row: r }));
        if (!r.tot) reg(r, pre + ms(r.d || ''), [r._b, ...r._a]);
      }));
      else if (sh.k === 'J') sh.rows.forEach((r) => { if (r.nar) return; r._b = add(r.b, {}); r._dr = add(r.dr, {}); r._cr = add(r.cr, {}); reg(r, si + 'e' + r.e + (r.dr != null ? 'D' : 'K'), [r._b, r._dr, r._cr]); });
      else sh.rows.forEach((r) => { r._b = add(r.b, {}); r._c = (r.c || []).map((c) => add(c, { tolak: /^Tolak/.test(ms(typeof r.b === 'string' ? r.b : '')) || r.tolak })); });
    });
    return { spec, level, cells, groups: Object.values(rowsG).filter((g) => g.length > 1) };
  }

  const ok1 = (c, v) => {
    if (c.o) return v === ms(c.v);
    if (c.z && !String(v == null ? '' : v).trim()) return true;
    const n = parse(v); if (Number.isNaN(n)) return false;
    return Math.abs(n - c.v) < (c.tol || 0.011) || (c.tolak && Math.abs(-n - c.v) < 0.011);
  };
  /** Semak. Baris bertarikh sama (atau dalam catatan sama) boleh ditulis dalam sebarang susunan. */
  function check(b, ans) {
    const res = {}; b.cells.forEach((c) => { if (c.blank) res[c.id] = ok1(c, ans[c.id]); });
    b.groups.forEach((rows) => {
      if (rows.every((r) => r.every((c) => res[c.id]))) return;
      const sig = (r) => r.map((c) => (c.o ? 'o' : 'n')).join();
      const left = rows.slice(), todo = [];
      rows.forEach((r) => { const i = left.findIndex((t) => sig(t) === sig(r) && t.every((c, j) => ok1(c, ans[r[j].id]))); if (i >= 0) { left.splice(i, 1); r.forEach((c) => { res[c.id] = true; }); } else todo.push(r); });
      todo.forEach((r) => { // baki baris: banding dengan baris jawapan yang paling hampir
        let best = -1, bi = 0; left.forEach((t, i) => { if (sig(t) !== sig(r)) return; const n = t.filter((c, j) => ok1(c, ans[r[j].id])).length; if (n > best) { best = n; bi = i; } });
        const t = left.splice(bi, 1)[0]; if (t) r.forEach((c, j) => { res[c.id] = ok1(t[j], ans[r[j].id]); });
      });
    });
    b.cells.forEach((c) => { if (c.z && res[c.id]) delete res[c.id]; }); // petak kosong yang betul tidak dikira markah
    const ids = Object.keys(res); return { res, n: ids.length, c: ids.filter((i) => res[i]).length };
  }

  /** st: {ans, res (selepas semak), show (skema)} */
  function render(b, st) {
    const { spec } = b;
    const val = (c) => (c.o ? tx(c.v) : fmt(c.v));
    const cell = (c, label) => {
      if (!c) return '';
      if (c.text != null) return tx(c.text);
      if (c.z && (!c.blank || st.show)) return '';
      if (!c.blank) return tx(c.o ? c.v : fmt(c.v));
      if (st.show) return `<span class="key">${val(c)}</span>`;
      const v = st.ans[c.id] == null ? '' : st.ans[c.id], r = st.res && c.id in st.res ? (st.res[c.id] ? ' ok' : ' no') : '';
      const mark = st.res && c.id in st.res ? `<span class="sr">${st.res[c.id] ? L('betul', 'correct') : L('salah', 'wrong')}</span>` : '';
      if (c.o) return `<select id="c${c.id}" data-c="${c.id}" class="cin${r}" aria-label="${esc(L('Pilih akaun', 'Choose account'))}"><option value="">${L('Pilih…', 'Choose…')}</option>${c.o.map((o) => `<option value="${esc(ms(o))}" ${ms(o) === v ? 'selected' : ''}>${esc(tx(o))}</option>`).join('')}</select>${mark}`;
      return `<input id="c${c.id}" data-c="${c.id}" class="cin${r}" type="text" inputmode="${c.v < 0 ? 'text' : 'decimal'}" autocomplete="off" value="${esc(v)}" aria-label="${esc(label || 'RM')}">${mark}`;
    };
    const num = (c, label) => `<td class="n${c && c.ln ? ' ln-' + c.ln : ''}">${cell(c, label)}</td>`;
    const lab = (r) => (typeof r.b === 'string' ? tx(r.b).replace(/<[^>]+>/g, '') : '');
    const head = (sh) => `<caption>${tx(sh.t)}</caption>`;
    return spec.sheets.map((sh) => {
      if (sh.k === 'J') return `<div class="paper"><table class="acc J">${head(sh)}<thead><tr><th class="d">${L('Tarikh', 'Date')}</th><th>${L('Butir', 'Details')}</th><th class="n">${L('Debit', 'Debit')}<small>RM</small></th><th class="n">${L('Kredit', 'Credit')}<small>RM</small></th></tr></thead><tbody>${sh.rows.map((r) => r.nar
        ? `<tr class="nar"><td class="d"></td><td colspan="3">(${tx(r.nar)})</td></tr>`
        : `<tr class="${r.first ? 'first' : ''}"><td class="d">${tx(r.d || '')}</td><td class="${r.cr != null ? 'kt' : ''}">${r.first && r.d ? `<span class="dd">${tx(r.d)}</span>` : ''}${cell(r._b)}</td>${num(r._dr, lab(r) + ' debit')}${num(r._cr, lab(r) + ' kredit')}</tr>`).join('')}</tbody></table></div>`;
      if (sh.k === 'T') {
        const cols = sh.cols || ['RM'], multi = cols.length > 1, stack = multi || [...sh.L, ...sh.R].some((r) => r._b && r._b.blank);
        const side = (r) => { if (!r) return `<td class="d"></td><td></td>${cols.map(() => '<td class="n"></td>').join('')}`;
          return `<td class="d">${tx(r.d || '')}</td><td>${r.d ? `<span class="dd">${tx(r.d)}</span>` : ''}${cell(r._b)}</td>${cols.map((_, i) => { const c = r._a[i]; return r.tot && c ? num(Object.assign({}, c, { ln: 'x' }), L('Jumlah', 'Total')) : num(c, lab(r)); }).join('')}`; };
        const pad = (A) => { // jumlah kedua-dua belah berada pada baris yang sama
          const i = A.findIndex((r) => r.tot); return i < 0 ? [A, []] : [A.slice(0, i), A.slice(i)]; };
        const [l1, l2] = pad(sh.L), [r1, r2] = pad(sh.R), n1 = Math.max(l1.length, r1.length), n2 = Math.max(l2.length, r2.length);
        const seq = (a, c) => [...Array.from({ length: n1 }, (_, i) => a[i]), ...Array.from({ length: n2 }, (_, i) => c[i])];
        const A = seq(l1, l2), B = seq(r1, r2);
        const th = `<th class="d">${L('Tarikh', 'Date')}</th><th>${L('Butir', 'Details')}</th>${cols.map((c) => `<th class="n">${tx(c)}${multi ? '<small>RM</small>' : ''}</th>`).join('')}`;
        const one = (rows, name) => `<table class="acc T1"><thead><tr class="sd"><th colspan="${2 + cols.length}">${name}</th></tr><tr>${th}</tr></thead><tbody>${rows.map((r) => `<tr class="${r ? '' : 'pad'}">${side(r)}</tr>`).join('')}</tbody></table>`;
        return `<div class="paper"><div class="cap">${tx(sh.t)}</div><div class="Tw ${stack ? 'stackable' : ''} ${multi ? 'multi' : ''}">${one(A, 'Debit')}${one(B, L('Kredit', 'Credit'))}</div></div>`;
      }
      return `<div class="paper"><table class="acc S">${head(sh)}<thead><tr><th>${tx(sh.h0 || '')}</th>${sh.h.map((h) => `<th class="n">${tx(h)}</th>`).join('')}</tr></thead><tbody>${sh.rows.map((r) => `<tr class="${r.x || ''}"><td>${cell(r._b)}</td>${sh.h.map((_, i) => num(r._c[i], lab(r))).join('')}</tr>`).join('')}</tbody></table></div>`;
    }).join('');
  }

  /** Semakan automatik: akaun T dan jurnal mesti seimbang. Pulangkan senarai masalah. */
  function audit(spec) {
    const bad = [], v = (c) => (c == null || c === '' ? 0 : typeof c === 'number' ? c : typeof c.v === 'number' ? c.v : 0);
    const cellsOk = (c, w) => { const n = c && typeof c === 'object' && !c.o ? c.v : typeof c === 'number' ? c : 0; if (!Number.isFinite(n) || Math.abs(n * 100 - Math.round(n * 100)) > 1e-6) bad.push(`nombor pelik ${n} ${w}`); if (c && c.o && !c.o.includes(c.v)) bad.push(`pilihan tiada: ${c.v} ${w}`); };
    spec.sheets.forEach((sh) => {
      const t = ms(sh.t);
      if (sh.k === 'T') {
        const cols = (sh.cols || ['RM']).length;
        for (let i = 0; i < cols; i++) {
          const s = ['L', 'R'].map((k) => { let sum = 0, tot = null; for (const r of sh[k]) { const a = Array.isArray(r.a) ? r.a[i] : i ? null : r.a; cellsOk(a, t); cellsOk(r.b, t); if (typeof v(a) === 'number' && v(a) < 0) bad.push('negatif dalam ' + t); if (r.tot) { tot = v(a); break; } sum += v(a); } return { sum, tot }; });
          const memo = sh.memo && sh.memo.includes(i);
          s.forEach((x, j) => { if (x.tot == null || Math.abs(x.sum - x.tot) > 0.001) bad.push(`${t} lajur ${i} ${'LR'[j]}: ${x.sum} ≠ ${x.tot}`); });
          if (!memo && Math.abs((s[0].tot || 0) - (s[1].tot || 0)) > 0.001) bad.push(`${t} lajur ${i} tidak seimbang ${s[0].tot} / ${s[1].tot}`);
        }
      } else if (sh.k === 'J') {
        const e = {}; sh.rows.forEach((r) => { if (r.nar) return; cellsOk(r.b, t); cellsOk(r.dr, t); cellsOk(r.cr, t); e[r.e] = (e[r.e] || 0) + v(r.dr) - v(r.cr); });
        Object.entries(e).forEach(([k, x]) => { if (Math.abs(x) > 0.001) bad.push(`${t} catatan ${k} tidak seimbang ${x}`); });
      } else sh.rows.forEach((r) => (r.c || []).forEach((c) => cellsOk(c, t)));
    });
    (spec.chk || []).forEach(([a, c, w]) => { if (Math.abs(a - c) > 0.001) bad.push(`${w}: ${a} ≠ ${c}`); });
    return bad;
  }
  Object.assign(window.AM, { G, Q, S, X, P, P2, Z, sheet: { build, check, render, audit } });
})();
