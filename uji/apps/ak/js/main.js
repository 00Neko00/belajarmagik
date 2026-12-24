/* Permainan: tiga permainan pantas 60 saat dan satu permainan padanan */
(function () {
  'use strict';
  const { L, tx, rng } = window.AM;
  const K = { a: 'Aset|Asset', l: 'Liabiliti|Liability', e: 'Ekuiti|Equity', h: 'Hasil|Revenue', b: 'Belanja|Expense' };
  const AK = [['Bank|Bank', 'a'], ['Kenderaan|Vehicles', 'a'], ['Perabot|Furniture', 'a'], ['Inventori|Inventory', 'a'], ['Akaun Belum Terima|Accounts Receivable', 'a'], ['Insurans prabayar|Prepaid insurance', 'a'], ['Komisen belum terima|Commission receivable', 'a'], ['Tunai|Cash', 'a'],
    ['Akaun Belum Bayar|Accounts Payable', 'l'], ['Pinjaman bank|Bank loan', 'l'], ['Gaji belum bayar|Accrued salaries', 'l'], ['Sewa belum terperoleh|Unearned rent', 'l'], ['Overdraf bank|Bank overdraft', 'l'], ['Modal|Capital', 'e'], ['Modal tambahan|Additional capital', 'e'],
    ['Jualan|Sales', 'h'], ['Komisen diterima|Commission received', 'h'], ['Diskaun diterima|Discounts received', 'h'], ['Sewa diterima|Rent received', 'h'], ['Hutang lapuk terpulih|Bad debts recovered', 'h'],
    ['Gaji|Salaries', 'b'], ['Sewa|Rent', 'b'], ['Diskaun diberi|Discounts allowed', 'b'], ['Hutang lapuk|Bad debts', 'b'], ['Susut nilai|Depreciation', 'b'], ['Angkutan keluar|Carriage outwards', 'b'], ['Iklan|Advertising', 'b']];
  const BK = ['Jurnal Jualan|Sales Journal', 'Jurnal Belian|Purchases Journal', 'Buku Tunai|Cash Book', 'Jurnal Am|General Journal', 'Jurnal Pulangan Jualan|Sales Returns Journal', 'Jurnal Pulangan Belian|Purchases Returns Journal'];
  const TR = [['Menjual barang niaga secara kredit|Sold goods on credit', 0], ['Mengeluarkan invois kepada pelanggan|Issued an invoice to a customer', 0], ['Membeli barang niaga secara kredit|Bought goods on credit', 1], ['Menerima invois barang niaga daripada pembekal|Received a supplier’s invoice for goods', 1], ['Jualan tunai|Cash sales', 2], ['Membayar sewa dengan cek|Paid rent by cheque', 2], ['Memasukkan tunai ke bank|Banked cash', 2], ['Menerima cek daripada penghutang|Received a customer’s cheque', 2], ['Pemilik mengambil tunai|Owner withdrew cash', 2], ['Membeli perabot secara kredit|Bought furniture on credit', 3], ['Pemilik mengambil barang niaga|Owner took goods', 3], ['Menghapus kira hutang lapuk|Wrote off a bad debt', 3], ['Memulakan perniagaan dengan aset dan liabiliti|Started business with assets and liabilities', 3], ['Pelanggan memulangkan barang|A customer returned goods', 4], ['Mengeluarkan nota kredit|Issued a credit note', 4], ['Memulangkan barang kepada pembekal|Returned goods to a supplier', 5], ['Menerima nota kredit daripada pembekal|Received a supplier’s credit note', 5]];
  const GAMES = [
    { id: 'debit-kredit', i: '↔️', t: 'Debit atau Kredit?|Debit or Credit?', d: 'Akaun bertambah atau berkurang. Belah mana?|An account goes up or down. Which side?', opts: ['Debit|Debit', 'Kredit|Credit'], ask(r) { const [n, k] = r.pick(AK), up = r.f() < 0.6, deb = 'ab'.includes(k) === up; return { q: `${n.split('|')[0]} ${up ? 'bertambah' : 'berkurang'}|${n.split('|')[1]} ${up ? 'increases' : 'decreases'}`, a: deb ? 0 : 1, w: K[k] }; } },
    { id: 'kelaskan', i: '🗂️', t: 'Kelaskan akaun|Classify the account', d: 'Aset, liabiliti, ekuiti, hasil atau belanja?|Asset, liability, equity, revenue or expense?', opts: Object.values(K), ask(r) { const [n, k] = r.pick(AK); return { q: n, a: Object.keys(K).indexOf(k), w: K[k] }; } },
    { id: 'buku-mana', i: '📒', t: 'Buku yang mana?|Which book?', d: 'Pilih buku catatan pertama bagi urus niaga|Choose the book of original entry for the transaction', opts: BK, ask(r) { const [q, a] = r.pick(TR); return { q, a, w: BK[a] }; } },
    { id: 'padanan', i: '🃏', t: 'Padan istilah|Match the terms', d: 'Padankan istilah BM dengan English|Match Malay terms with English ones', match: true },
  ];

  /** el: bekas; done(skor): dipanggil apabila tamat. Pulangkan fungsi henti. */
  function play(g, el, done) {
    const r = rng(Date.now() + g.id); let timer = null, stop = false;
    if (g.match) {
      const words = r.some(window.KAMUS.flatMap((k) => k.w).filter((w) => w[0].length < 24 && w[1].length < 26), 6), cards = r.shuffle(words.flatMap((w, i) => [{ i, s: w[0], x: 0 }, { i, s: w[1], x: 1 }])); let sel = null, tries = 0, ok = 0;
      el.innerHTML = `<p class="gs" id="gs"></p><div class="mgrid">${cards.map((c, j) => `<button class="mcard ${c.x ? 'en' : ''}" data-j="${j}">${c.s}</button>`).join('')}</div>`;
      const gs = el.querySelector('#gs'), up = () => { gs.textContent = L(`${ok} daripada 6 pasangan · ${tries} cubaan`, `${ok} of 6 pairs · ${tries} tries`); }; up();
      el.querySelector('.mgrid').onclick = (e) => { const b = e.target.closest('.mcard'); if (!b || b.classList.contains('ok')) return; if (!sel) { sel = b; b.classList.add('sel'); return; } if (sel === b) { b.classList.remove('sel'); sel = null; return; }
        const a = cards[+sel.dataset.j], c = cards[+b.dataset.j]; tries++; if (a.i === c.i) { [sel, b].forEach((z) => { z.classList.remove('sel'); z.classList.add('ok'); }); ok++; } else { const s = sel; [s, b].forEach((z) => z.classList.add('no')); setTimeout(() => [s, b].forEach((z) => z.classList.remove('no', 'sel')), 500); } sel = null; up(); if (ok === 6 && !stop) setTimeout(() => !stop && done(Math.max(1, 18 - tries)), 500); };
      return () => { stop = true; };
    }
    let left = 60, score = 0, cur = null, last = '', lock = false; const wrong = [];
    el.innerHTML = `<div class="gbar"><span id="gt" class="num"></span><span id="gp"></span></div><div class="gq" id="gq" aria-live="polite"></div><div class="gopts n${g.opts.length}">${g.opts.map((o, i) => `<button class="gopt" data-i="${i}">${tx(o)}</button>`).join('')}</div>`;
    const $ = (s) => el.querySelector(s), bar = () => { $('#gt').textContent = `${left} s`; $('#gp').textContent = L(`Skor ${score}`, `Score ${score}`); };
    const next = () => { do cur = g.ask(r); while (cur.q === last); last = cur.q; $('#gq').textContent = tx(cur.q); el.querySelectorAll('.gopt').forEach((b) => b.classList.remove('right', 'wrong')); lock = false; };
    el.querySelector('.gopts').onclick = (e) => { const b = e.target.closest('.gopt'); if (!b || lock) return; lock = true; const i = +b.dataset.i; if (i === cur.a) { score++; b.classList.add('right'); } else { score = Math.max(0, score - 1); b.classList.add('wrong'); el.querySelector(`[data-i="${cur.a}"]`).classList.add('right'); wrong.push(cur); } bar(); setTimeout(() => !stop && next(), i === cur.a ? 260 : 1200); };
    timer = setInterval(() => { left--; bar(); if (left <= 0) { clearInterval(timer); stop = true; done(score, wrong); } }, 1000); bar(); next();
    return () => { stop = true; clearInterval(timer); };
  }
  window.AM.main = { GAMES, play };
})();
