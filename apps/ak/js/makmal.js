/* Makmal interaktif: persamaan perakaunan, titik pulang modal, susut nilai */
(function () {
  'use strict';
  const { L, tx, fmt, rm } = window.AM;
  const slider = (id, label, min, max, step, v) => `<label class="sl"><span>${tx(label)} <output id="${id}o"></output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></label>`;
  const $ = (id) => document.getElementById(id);

  const LABS = [
    { id: 'imbang', i: '⚖️', t: 'Neraca persamaan perakaunan|Accounting equation balance', d: 'Pilih urus niaga dan lihat kedua-dua belah kekal sama|Choose transactions and watch both sides stay equal',
      html: () => `<div class="lab"><div class="eq" id="eq"></div><div class="actions" id="eqb"></div><p id="eqw" class="fine" aria-live="polite"></p></div>`,
      run() {
        const st = { tunai: 20000, inv: 0, ken: 0, abt: 0, abb: 0, loan: 0, ek: 20000 };
        const A = [['tunai', 'Tunai dan bank|Cash and bank'], ['inv', 'Inventori|Inventory'], ['ken', 'Kenderaan|Vehicles'], ['abt', 'Akaun Belum Terima|Accounts Receivable']], B = [['abb', 'Akaun Belum Bayar|Accounts Payable'], ['loan', 'Pinjaman|Loan'], ['ek', 'Ekuiti pemilik|Owner’s equity']];
        const T = [
          ['Beli inventori tunai RM3 000|Buy inventory for cash RM3 000', () => st.tunai >= 3000 && (st.tunai -= 3000, st.inv += 3000, true), 'Satu aset bertukar menjadi aset lain.|One asset turns into another.'],
          ['Beli inventori kredit RM4 000|Buy inventory on credit RM4 000', () => { st.inv += 4000; st.abb += 4000; return true; }, 'Aset dan liabiliti bertambah.|Assets and liabilities both rise.'],
          ['Pinjam bank RM10 000|Borrow RM10 000 from the bank', () => { st.tunai += 10000; st.loan += 10000; return true; }, 'Aset dan liabiliti bertambah.|Assets and liabilities both rise.'],
          ['Beli van tunai RM8 000|Buy a van for cash RM8 000', () => st.tunai >= 8000 && (st.tunai -= 8000, st.ken += 8000, true), 'Satu aset bertukar menjadi aset lain.|One asset turns into another.'],
          ['Jual inventori kos RM2 000 pada RM3 000 kredit|Sell inventory costing RM2 000 for RM3 000 on credit', () => st.inv >= 2000 && (st.inv -= 2000, st.abt += 3000, st.ek += 1000, true), 'Untung RM1 000 menambah ekuiti.|The RM1 000 profit raises equity.'],
          ['Terima RM3 000 daripada penghutang|Collect RM3 000 from customers', () => st.abt >= 3000 && (st.abt -= 3000, st.tunai += 3000, true), 'Satu aset bertukar menjadi aset lain.|One asset turns into another.'],
          ['Bayar pemiutang RM2 000|Pay suppliers RM2 000', () => st.tunai >= 2000 && st.abb >= 2000 && (st.tunai -= 2000, st.abb -= 2000, true), 'Aset dan liabiliti berkurang.|Assets and liabilities both fall.'],
          ['Bayar gaji RM1 000|Pay wages RM1 000', () => st.tunai >= 1000 && (st.tunai -= 1000, st.ek -= 1000, true), 'Belanja mengurangkan ekuiti.|Expenses reduce equity.'],
          ['Ambilan RM500|Drawings RM500', () => st.tunai >= 500 && (st.tunai -= 500, st.ek -= 500, true), 'Ambilan mengurangkan ekuiti.|Drawings reduce equity.']];
        const draw = () => { const ta = A.reduce((s, [k]) => s + st[k], 0), tb = B.reduce((s, [k]) => s + st[k], 0), side = (X, tot, h) => `<div class="pan"><h3>${h}</h3><b>${rm(tot)}</b><div class="stk">${X.filter(([k]) => st[k]).map(([k, n]) => `<div class="blk ${k}" style="flex-grow:${Math.max(0, st[k])}"><span>${tx(n)}</span><span>${fmt(st[k])}</span></div>`).join('')}</div></div>`; $('eq').innerHTML = side(A, ta, L('Aset', 'Assets')) + `<div class="eqs">=</div>` + side(B, tb, L('Liabiliti + Ekuiti', 'Liabilities + Equity')); };
        $('eqb').innerHTML = T.map(([n], i) => `<button class="btn sm" data-i="${i}">${tx(n)}</button>`).join('');
        $('eqb').onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; const t = T[+b.dataset.i]; $('eqw').innerHTML = t[1]() ? tx(t[2]) : L('Tidak boleh lagi: baki tidak mencukupi.', 'Not possible yet: the balance is too low.'); draw(); };
        draw();
      } },
    { id: 'pulang-modal', i: '📐', t: 'Carta titik pulang modal|Break-even chart', d: 'Ubah kos dan harga, lihat titik pulang modal bergerak|Change costs and price, and see the break-even point move',
      html: () => `<div class="lab two"><div>${slider('kt', 'Kos tetap|Fixed costs', 2000, 20000, 500, 10000)}${slider('hj', 'Harga jualan seunit|Selling price per unit', 5, 30, 1, 15)}${slider('kv', 'Kos berubah seunit|Variable cost per unit', 1, 25, 1, 7)}<div id="bpr" class="res" aria-live="polite"></div></div><div id="bpc"></div></div>`,
      run() {
        const draw = () => {
          const F = +$('kt').value, P = +$('hj').value, V = +$('kv').value, m = P - V; $('kto').textContent = rm(F); $('hjo').textContent = rm(P); $('kvo').textContent = rm(V);
          const be = m > 0 ? F / m : null, box = $('bpc'), W = Math.max(280, box.clientWidth || 480), H = 330, l = 14, b = 34, t = 26, xm = be && be < 6000 ? Math.max(1000, Math.ceil(be * 2 / 500) * 500) : 4000, ym = Math.max(P * xm, F + V * xm) * 1.05;
          const X = (q) => l + q / xm * (W - l - 14), Y = (v) => H - b - v / ym * (H - b - t);
          $('bpr').innerHTML = m > 0 ? `<p>${L('Margin caruman seunit', 'Contribution margin per unit')}: <b>${rm(m)}</b></p><p>${L('Titik pulang modal', 'Break-even point')}: <b>${fmt(Math.ceil(be))} ${L('unit', 'units')}</b></p><p class="fine">${rm(F)} ÷ ${rm(m)}${Number.isInteger(be) ? '' : L(' (dibundarkan ke atas)', ' (rounded up)')}</p>` : `<p><b>${L('Tiada titik pulang modal.', 'There is no break-even point.')}</b> ${L('Harga jualan mesti melebihi kos berubah seunit.', 'The selling price must be above the unit variable cost.')}</p>`;
          const area = be && be < xm ? `<polygon points="${X(0)},${Y(0)} ${X(0)},${Y(F)} ${X(be)},${Y(P * be)}" fill="#d0364a" opacity=".13"/><polygon points="${X(be)},${Y(P * be)} ${X(xm)},${Y(P * xm)} ${X(xm)},${Y(F + V * xm)}" fill="#14a38b" opacity=".18"/>` : '';
          const lab = (x, y, s, c, a = 'end') => `<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-size="13" font-weight="600" paint-order="stroke" stroke="#fff" stroke-width="4">${s}</text>`;
          const yr = Y(P * xm), yc = Y(F + V * xm), gap = Math.abs(yr - yc) < 34;
          box.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${L('Carta titik pulang modal', 'Break-even chart')}">${area}<path d="M${l} ${t}V${H - b}H${W - 8}" fill="none" stroke="#24304f" stroke-width="1.5"/><line x1="${X(0)}" y1="${Y(F)}" x2="${X(xm)}" y2="${Y(F)}" stroke="#7a8699" stroke-width="2" stroke-dasharray="6 5"/><line x1="${X(0)}" y1="${Y(F)}" x2="${X(xm)}" y2="${yc}" stroke="#d0364a" stroke-width="3"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(xm)}" y2="${yr}" stroke="#0a7f86" stroke-width="3"/>${lab(X(xm), Y(F) + 17, L('Kos tetap', 'Fixed cost'), '#55607a')}${lab(X(xm) - 4, yr < yc ? yr - 6 : yr + (gap ? 20 : 18), L('Jumlah hasil', 'Total revenue'), '#075a66')}${lab(X(xm) - 4, yc < yr ? yc - 6 : yc + 28, L('Jumlah kos', 'Total cost'), '#a82538')}${be && be < xm ? `<line x1="${X(be)}" y1="${Y(P * be)}" x2="${X(be)}" y2="${H - b}" stroke="#24304f" stroke-dasharray="3 4"/><circle cx="${X(be)}" cy="${Y(P * be)}" r="7" fill="#ffd84d" stroke="#24304f" stroke-width="2"/>${lab(X(be), H - b + 18, fmt(Math.ceil(be)), '#24304f', 'middle')}` : ''}${lab(W - 8, H - 4, L('Unit', 'Units'), '#55607a')}${lab(l, 15, 'RM', '#55607a', 'start')}</svg>`;
        };
        ['kt', 'hj', 'kv'].forEach((i) => { $(i).oninput = draw; }); draw();
      } },
    { id: 'susut', i: '📉', t: 'Garis lurus lawan baki berkurangan|Straight line versus reducing balance', d: 'Banding nilai buku bersih selama enam tahun|Compare net book value over six years',
      html: () => `<div class="lab">${slider('kos', 'Kos aset|Asset cost', 10000, 80000, 2000, 40000)}${slider('kdr', 'Kadar setahun|Yearly rate', 5, 25, 5, 15)}<div class="paper"><table class="acc S" id="snT"></table></div><p class="fine" id="snw"></p></div>`,
      run() {
        const draw = () => { const k = +$('kos').value, p = +$('kdr').value; $('koso').textContent = rm(k); $('kdro').textContent = p + '%'; let a = k, b = k; const R = [];
          for (let i = 1; i <= 6; i++) { const x = Math.min(a, k * p / 100), y = b * p / 100; a -= x; b -= y; R.push([i, x, a, y, b]); }
          const bar = (v, c) => `<i class="mb ${c}" style="width:${v / k * 100}%"></i>`, f0 = (n) => fmt(Math.round(n));
          $('snT').innerHTML = `<caption>${L('Nilai buku bersih (RM, dibundarkan)', 'Net book value (RM, rounded)')}</caption><thead><tr><th>${L('Tahun', 'Year')}</th><th class="n">${L('Garis lurus', 'Straight line')}</th><th class="n">${L('Baki berkurangan', 'Reducing balance')}</th></tr></thead><tbody>${R.map((r) => `<tr><td>${r[0]}</td><td class="n">${f0(r[2])}${bar(r[2], 'c1')}</td><td class="n">${f0(r[4])}${bar(r[4], 'c2')}</td></tr>`).join('')}</tbody>`;
          $('snw').textContent = L(`Garis lurus menolak ${rm(R[0][1])} setiap tahun. Baki berkurangan menolak ${rm(Math.round(R[0][3]))} pada tahun 1 tetapi hanya ${rm(Math.round(R[5][3]))} pada tahun 6.`, `Straight line deducts ${rm(R[0][1])} every year. Reducing balance deducts ${rm(Math.round(R[0][3]))} in year 1 but only ${rm(Math.round(R[5][3]))} in year 6.`); };
        ['kos', 'kdr'].forEach((i) => { $(i).oninput = draw; }); draw();
      } },
  ];
  window.AM.makmal = LABS;
})();
