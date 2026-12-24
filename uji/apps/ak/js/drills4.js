/* Latihan format Tingkatan 4. Semua baki dikira dalam kod; soalan dijana daripada benih rawak. */
(function () {
  'use strict';
  const { G, Q, S, X, P, P2, Z, D, rm, L, tx, TAHUN: Y, drills } = window.AM;
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  /* ---------- nama akaun ---------- */
  const N = {
    tunai: 'Tunai|Cash', bank: 'Bank|Bank', modal: 'Modal|Capital', ambil: 'Ambilan|Drawings', jual: 'Jualan|Sales', beli: 'Belian|Purchases',
    pj: 'Pulangan Jualan|Sales Returns', pb: 'Pulangan Belian|Purchases Returns', am: 'Angkutan Masuk|Carriage Inwards',
    abt: 'Akaun Belum Terima|Accounts Receivable', abb: 'Akaun Belum Bayar|Accounts Payable', inv: 'Inventori|Inventory',
    ken: 'Kenderaan|Vehicles', per: 'Perabot|Furniture', len: 'Lengkapan|Fittings', gaji: 'Gaji|Salaries', sewa: 'Sewa|Rent', ins: 'Insurans|Insurance',
    kadar: 'Kadar bayaran|Rates', util: 'Belanja utiliti|Utilities expense', kom: 'Komisen diterima|Commission received', sewat: 'Sewa diterima|Rent received',
    dd: 'Diskaun diberi|Discounts allowed', dt: 'Diskaun diterima|Discounts received', hl: 'Hutang lapuk|Bad debts', ur: 'Untung Rugi|Profit and Loss',
    ph: 'Peruntukan Hutang Ragu|Provision for Doubtful Debts', sn: 'Susut nilai|Depreciation', loan: 'Pinjaman bank|Bank loan',
    hb: 'Baki h/b|Balance c/d', bb: 'Baki b/b|Balance b/d', jum: 'Jumlah|Total',
  };
  const snt = (a) => { const [m, e] = a.split('|'); return `Susut Nilai Terkumpul ${m}|Accumulated Depreciation of ${e}`; };
  const abtN = (n) => `Akaun Belum Terima: ${n}|Accounts Receivable: ${n}`, abbN = (n) => `Akaun Belum Bayar: ${n}|Accounts Payable: ${n}`;
  const ORG = ['Aina', 'Ravi', 'Mei Ling', 'Hafiz', 'Kumaran', 'Siti', 'Jason', 'Balqis', 'Farid', 'Li Wei', 'Priya', 'Danial', 'Anjali', 'Zul', 'Grace', 'Suhaila'];
  const KED = ['Kedai Seri Jaya', 'Butik Kasih', 'Mini Mart Maju', 'Kedai Alat Tulis Pintar', 'Perniagaan Cahaya', 'Kedai Basikal Laju', 'Kedai Elektrik Terang', 'Perniagaan Harmoni'];
  const biz = (r) => r.pick(KED);
  const list = (a) => `<table class="facts"><tbody>${a.map(([x, y]) => `<tr><td>${tx(x)}</td><td>${typeof y === 'number' ? rm(y) : tx(y || '')}</td></tr>`).join('')}</tbody></table>`;
  const ev = (a) => `<ul class="ev">${a.map(([d, t]) => `<li><b>${tx(d)}</b><span>${tx(t)}</span></li>`).join('')}</ul>`;
  const nm = (o) => `${o}|${o}`;

  const nextJan = 'Jan 1|Jan 1';
  /** Akaun T dengan baki h/b, jumlah dan baki b/b dikira. rows: {d,b,a}. o: {cd, bd, w, g} */
  function acct(t, Lr, Rr, o = {}) {
    const val = (r) => (typeof r.a === 'number' ? r.a : r.a.v), l = sum(Lr.map(val)), r = sum(Rr.map(val)), diff = l - r, tot = Math.max(l, r);
    const LL = Lr.slice(), RR = Rr.slice(), why = o.w || 'Baki h/b = jumlah belah yang lebih besar tolak belah yang lebih kecil.|Balance c/d = the larger side minus the smaller side.';
    if (diff) (diff > 0 ? RR : LL).push({ d: o.cd || D(31, 12), b: P2(N.hb, o.opts || [N.hb, N.bb, N.jum]), a: Q(Math.abs(diff), why) });
    LL.push({ b: '', a: X(tot, 'Jumlah debit mesti sama dengan jumlah kredit.|Total debit must equal total credit.'), tot: true });
    RR.push({ b: '', a: X(tot, 'Jumlah debit mesti sama dengan jumlah kredit.|Total debit must equal total credit.'), tot: true });
    if (diff && !o.noBd) (diff > 0 ? LL : RR).push({ d: o.bd || nextJan, b: N.bb, a: Q(Math.abs(diff), 'Baki b/b ialah baki h/b yang dibawa ke belah bertentangan.|Balance b/d is the balance c/d brought to the opposite side.') });
    return { k: 'T', t, L: LL, R: RR };
  }
  /** Jurnal Am. items: {d, D:[[akaun,amaun,sebab]], K:[...], n: keterangan} */
  function journal(t, items, opts) {
    const rows = [];
    items.forEach((it, e) => {
      it.D.forEach(([b, a, w], i) => rows.push({ e, first: i === 0, d: i === 0 ? it.d : '', b: P(b, opts, w || it.w), dr: Q(a, it.w), cr: null }));
      it.K.forEach(([b, a, w]) => rows.push({ e, b: P(b, opts, w || it.w), dr: null, cr: Q(a, it.w) }));
      if (it.n) rows.push({ e, nar: it.n });
    });
    return { k: 'J', t, rows };
  }
  const optsOf = (r, items, extra = []) => { const s = new Set(); items.forEach((i) => [...i.D, ...i.K].forEach((x) => s.add(x[0]))); extra.forEach((x) => s.add(x)); return [...s].sort((a, b) => a.localeCompare(b)); };

  const add = (o) => drills.push(o);
  window.AM.kit = { nextJan, sum, N, snt, abtN, abbN, ORG, KED, biz, list, ev, nm, acct, journal, optsOf, add };

  /* ================= Bab 2: persamaan ================= */
  add({
    id: 'persamaan', bab: '4-2', t: 'Persamaan perakaunan|The accounting equation', d: 'Kesan setiap urus niaga ke atas aset, liabiliti dan ekuiti|How each transaction changes assets, liabilities and equity',
    tip: ['Aset = Liabiliti + Ekuiti pemilik. Selepas setiap urus niaga, persamaan mesti kekal seimbang.|Assets = Liabilities + Owner’s equity. The equation must stay balanced after every transaction.', 'Untung menambah ekuiti; belanja dan ambilan mengurangkan ekuiti.|Profit increases equity; expenses and drawings reduce it.'],
    gen(r) {
      const o = r.pick(ORG), m0 = r.int(20000, 50000, 5000), per = r.int(3000, 9000, 500), kos = r.int(1200, 4000, 200), unt = r.int(300, 1500, 100), sw = r.int(400, 1200, 100), amb = r.int(200, 900, 100), bay = r.int(1000, per - 500, 500), inv = kos + r.int(1000, 4000, 200);
      let A = m0, B = 0, E = m0; const rows = [];
      const step = (b, da, db, de, w) => { A += da; B += db; E += de; rows.push({ b, c: [Q(A, w), Q(B, w), Q(E, w)] }); };
      step(`1. Memulakan perniagaan dengan tunai ${rm(m0)}|1. Started business with cash ${rm(m0)}`, 0, 0, 0, 'Tunai (aset) dan modal (ekuiti) bertambah.|Cash (asset) and capital (equity) increase.');
      step(`2. Membeli perabot secara kredit ${rm(per)}|2. Bought furniture on credit ${rm(per)}`, per, per, 0, 'Aset bertambah, liabiliti bertambah.|Assets rise, liabilities rise.');
      step(`3. Membeli inventori secara tunai ${rm(inv)}|3. Bought inventory for cash ${rm(inv)}`, 0, 0, 0, 'Satu aset bertambah dan satu aset lain berkurang dengan amaun sama.|One asset rises and another falls by the same amount.');
      step(`4. Menjual inventori berkos ${rm(kos)} pada harga ${rm(kos + unt)} tunai|4. Sold inventory costing ${rm(kos)} for ${rm(kos + unt)} cash`, unt, 0, unt, 'Tunai naik sebanyak harga jualan, inventori turun sebanyak kos; bezanya untung.|Cash rises by the selling price, inventory falls by its cost; the difference is profit.');
      step(`5. Membayar pemiutang perabot ${rm(bay)} dengan tunai|5. Paid the furniture creditor ${rm(bay)} in cash`, -bay, -bay, 0, 'Aset berkurang, liabiliti berkurang.|Assets fall, liabilities fall.');
      step(`6. Membayar sewa kedai ${rm(sw)} tunai|6. Paid shop rent ${rm(sw)} in cash`, -sw, 0, -sw, 'Belanja mengurangkan ekuiti.|Expenses reduce equity.');
      step(`7. ${o} mengambil tunai ${rm(amb)} untuk kegunaan sendiri|7. ${o} took ${rm(amb)} cash for personal use`, -amb, 0, -amb, 'Ambilan mengurangkan ekuiti.|Drawings reduce equity.');
      return { info: `<p>${L(`${o} memulakan perniagaan. Tulis <b>jumlah terkini</b> aset, liabiliti dan ekuiti pemilik selepas setiap urus niaga.`, `${o} starts a business. Write the <b>running total</b> of assets, liabilities and owner’s equity after each transaction.`)}</p>`, sheets: [{ k: 'S', t: 'Kesan urus niaga|Effect of transactions', h0: 'Urus niaga|Transaction', h: ['Aset|Assets', 'Liabiliti|Liabilities', 'Ekuiti|Equity'], rows }], chk: [[A, B + E, 'A = L + E'], [m0 - inv > 0 ? 1 : 0, 1, 'tunai cukup']] };
    },
  });

  /* ================= Bab 3: invois ================= */
  add({
    id: 'invois', bab: '4-3', t: 'Mengira invois|Working out an invoice', d: 'Diskaun niaga, diskaun tunai dan amaun bayaran|Trade discount, cash discount and amount paid',
    tip: ['Diskaun niaga ditolak pada invois dan tidak direkod dalam lejar.|Trade discount is deducted on the invoice and is not recorded in the ledger.', 'Diskaun tunai dikira daripada harga invois bersih, hanya jika bayaran dibuat dalam tempoh yang ditetapkan.|Cash discount is worked out on the net invoice price, only if payment is made within the stated period.'],
    gen(r) {
      const it = r.some(['Buku nota|Notebooks', 'Pen mata bola|Ballpoint pens', 'Fail plastik|Plastic files', 'Kalkulator|Calculators', 'Beg sekolah|School bags', 'Kertas A4 (rim)|A4 paper (reams)'], 3).map((n) => ({ n, q: r.int(20, 80, 10), h: r.int(5, 40, 5) }));
      const g = sum(it.map((x) => x.q * x.h)), dn = r.pick([10, 20]), dnA = g * dn / 100, net = g - dnA, dt = r.pick([2, 5]), dtA = net * dt / 100;
      return { info: `<p>${L(`${biz(r)} menerima invois bertarikh 4 Mac ${Y}. Diskaun niaga ${dn}%. Syarat bayaran: ${dt}% 14 hari, bersih 30 hari. Invois dijelaskan pada 12 Mac ${Y}.`, `${biz(r)} received an invoice dated 4 March ${Y}. Trade discount ${dn}%. Terms: ${dt}% 14 days, net 30 days. The invoice was settled on 12 March ${Y}.`)}</p>`,
        sheets: [{ k: 'S', t: 'Pengiraan invois|Invoice calculation', h0: 'Butir|Details', h: ['Kuantiti|Quantity', 'Seunit (RM)|Unit (RM)', 'Amaun (RM)|Amount (RM)'], rows: [
          ...it.map((x) => ({ b: x.n, c: [G(x.q), G(x.h), Q(x.q * x.h, 'Kuantiti × harga seunit.|Quantity × unit price.')] })),
          { b: 'Jumlah kasar|Gross total', c: [null, null, S(g, 'Jumlah semua barang.|Total of all items.')] },
          { b: `Tolak: Diskaun niaga ${dn}%|Less: Trade discount ${dn}%`, c: [null, null, Q(dnA, `${dn}% × ${rm(g)}`)] },
          { b: 'Harga invois (bersih)|Net invoice price', x: 'b', c: [null, null, S(net, 'Jumlah kasar tolak diskaun niaga. Amaun inilah yang dicatat dalam jurnal.|Gross total less trade discount. This is the amount entered in the journal.')] },
          { b: `Tolak: Diskaun tunai ${dt}%|Less: Cash discount ${dt}%`, c: [null, null, Q(dtA, `${dt}% × ${rm(net)}`)] },
          { b: 'Amaun dibayar|Amount paid', x: 'b', c: [null, null, X(net - dtA, 'Bayaran dibuat dalam 14 hari, jadi diskaun tunai diperoleh.|Paid within 14 days, so the cash discount is earned.')] }] }] };
    },
  });

  /* ================= Bab 4 ================= */
  add({
    id: 'jurnal-am', bab: '4-4', t: 'Jurnal Am|General Journal', d: 'Catatan permulaan, aset secara kredit, ambilan barang, hutang lapuk|Opening entry, assets on credit, goods withdrawn, bad debts',
    tip: ['Akaun didebit ditulis dahulu; akaun dikredit ditulis di bawahnya dan ke dalam sedikit.|Write the debited account first; the credited account goes below it, slightly indented.', 'Barang niaga yang diambil pemilik dikreditkan ke Akaun Belian.|Trading goods taken by the owner are credited to the Purchases account.'],
    gen(r) {
      const o = r.pick(ORG), sup = r.pick(['Perabot Jati', 'Perabot Indah', 'Kilang Meranti']), deb = r.pick(['Osman', 'Chong', 'Devi', 'Rahim']);
      const ken = r.int(20000, 45000, 5000), bank = r.int(5000, 20000, 500), inv = r.int(3000, 9000, 500), abb = r.int(1500, 6000, 500), per = r.int(1200, 6000, 200), brg = r.int(80, 600, 20), hl = r.int(100, 800, 50), kom = r.int(200, 900, 50);
      const items = [
        { d: D(1, 1), D: [[N.ken, ken], [N.inv, inv], [N.bank, bank]], K: [[N.abb, abb], [N.modal, ken + inv + bank - abb]], n: 'Catatan permulaan aset, liabiliti dan modal|Opening entry of assets, liabilities and capital', w: 'Aset didebit, liabiliti dikredit; modal = jumlah aset − liabiliti.|Debit assets, credit liabilities; capital = total assets − liabilities.' },
        { d: D(r.int(5, 12), 1), D: [[N.per, per]], K: [[abbN(sup), per]], n: 'Membeli perabot secara kredit|Bought furniture on credit', w: 'Perabot ialah aset, bukan barang niaga, jadi bukan Belian.|Furniture is an asset, not goods for resale, so it is not Purchases.' },
        { d: D(r.int(13, 19), 1), D: [[N.ambil, brg]], K: [[N.beli, brg]], n: 'Pemilik mengambil barang niaga untuk kegunaan sendiri|Owner took goods for personal use', w: 'Dt Ambilan, Kt Belian pada harga kos.|Dr Drawings, Cr Purchases at cost.' },
        { d: D(r.int(20, 25), 1), D: [[N.hl, hl]], K: [[abtN(deb), hl]], n: 'Hutang dihapus kira sebagai hutang lapuk|Debt written off as bad', w: 'Hutang lapuk ialah belanja; akaun penghutang ditutup di sebelah kredit.|Bad debts are an expense; the debtor’s account is closed on the credit side.' },
      ];
      if (r.f() < 0.5) items.push({ d: D(r.int(26, 31), 1), D: [[N.len, kom * 4]], K: [[N.modal, kom * 4]], n: 'Pemilik membawa masuk lengkapan sendiri|Owner brought in own fittings', w: 'Aset bertambah dan modal bertambah.|Assets increase and capital increases.' });
      return { info: `<p>${L(`Perniagaan ${o} bermula pada 1 Januari ${Y}. Sediakan Jurnal Am.`, `${o}’s business starts on 1 January ${Y}. Prepare the General Journal.`)}</p>` + ev([
        [items[0].d, `Memulakan perniagaan dengan kenderaan ${rm(ken)}, inventori ${rm(inv)}, wang di bank ${rm(bank)} dan akaun belum bayar ${rm(abb)}.|Started with vehicles ${rm(ken)}, inventory ${rm(inv)}, cash at bank ${rm(bank)} and accounts payable ${rm(abb)}.`],
        [items[1].d, `Membeli perabot pejabat bernilai ${rm(per)} secara kredit daripada ${sup}.|Bought office furniture worth ${rm(per)} on credit from ${sup}.`],
        [items[2].d, `${o} mengambil barang niaga berkos ${rm(brg)} untuk kegunaan sendiri.|${o} took goods costing ${rm(brg)} for personal use.`],
        [items[3].d, `Hutang ${deb} sebanyak ${rm(hl)} dihapus kira kerana ${deb} diisytihar muflis.|${deb}’s debt of ${rm(hl)} is written off because ${deb} was declared bankrupt.`],
        ...(items[4] ? [[items[4].d, `${o} membawa masuk lengkapan kedai sendiri bernilai ${rm(kom * 4)} ke dalam perniagaan.|${o} brought personal shop fittings worth ${rm(kom * 4)} into the business.`]] : [])]),
      sheets: [journal('Jurnal Am|General Journal', items, optsOf(r, items, [N.tunai, N.jual, N.len, abtN(sup)]))] };
    },
  });

  add({
    id: 'jurnal-khas', bab: '4-4', t: 'Jurnal khas|Special journals', d: 'Jurnal Jualan dan Pulangan Jualan, serta catatan ke lejar|Sales and Sales Returns Journals, with posting to the ledger',
    tip: ['Jurnal Jualan merekod jualan barang niaga secara kredit sahaja, pada harga selepas diskaun niaga.|The Sales Journal records credit sales of goods only, at the price after trade discount.', 'Pada akhir bulan, jumlah jurnal dipindahkan ke lejar am.|At month end the journal total is posted to the general ledger.'],
    gen(r) {
      const c = r.some(ORG, 4), dn = r.pick([10, 20]), a = c.slice(0, 3).map(() => r.int(600, 4000, 50)), ds = [r.int(2, 6), r.int(8, 14), r.int(17, 24)], net = a.map((x) => x * (100 - dn) / 100);
      const pj = [r.int(50, 300, 10) * 1, r.int(50, 300, 10) * 1], netp = pj.map((x) => x * (100 - dn) / 100), cash = r.int(300, 900, 50), van = r.int(3000, 9000, 500);
      const O = [N.jual, N.pj, N.beli, N.abt, N.abb, N.bank], J = sum(net), K = sum(netp);
      return { info: `<p>${L(`Urus niaga ${biz(r)} bagi bulan April ${Y}. Semua jualan kredit diberi diskaun niaga ${dn}%.`, `Transactions of ${biz(r)} for April ${Y}. All credit sales carry a ${dn}% trade discount.`)}</p>` + ev([
        [D(ds[0], 4), `Menjual barang niaga secara kredit kepada ${c[0]}, harga senarai ${rm(a[0])}.|Sold goods on credit to ${c[0]}, list price ${rm(a[0])}.`],
        [D(7, 4), `Jualan tunai ${rm(cash)}.|Cash sales ${rm(cash)}.`],
        [D(ds[1], 4), `Menjual barang niaga secara kredit kepada ${c[1]}, harga senarai ${rm(a[1])}.|Sold goods on credit to ${c[1]}, list price ${rm(a[1])}.`],
        [D(15, 4), `${c[0]} memulangkan barang rosak, harga senarai ${rm(pj[0])}.|${c[0]} returned damaged goods, list price ${rm(pj[0])}.`],
        [D(16, 4), `Menjual van terpakai secara kredit kepada ${c[3]}, ${rm(van)}.|Sold a used van on credit to ${c[3]}, ${rm(van)}.`],
        [D(ds[2], 4), `Menjual barang niaga secara kredit kepada ${c[2]}, harga senarai ${rm(a[2])}.|Sold goods on credit to ${c[2]}, list price ${rm(a[2])}.`],
        [D(27, 4), `Menghantar nota kredit kepada ${c[1]} bagi barang salah saiz, harga senarai ${rm(pj[1])}.|Sent a credit note to ${c[1]} for wrong-size goods, list price ${rm(pj[1])}.`]]),
      sheets: [
        { k: 'S', t: 'Jurnal Jualan|Sales Journal', h0: 'Tarikh dan butir|Date and details', h: ['RM'], rows: [0, 1, 2].map((i) => ({ b: `${tx(D(ds[i], 4))} ${c[i]}`, c: [Q(net[i], `${rm(a[i])} × ${100 - dn}%`)] })).concat([{ b: 'Jumlah|Total', x: 'b', c: [X(J, 'Jualan tunai dan jualan van tidak masuk Jurnal Jualan.|Cash sales and the van sale do not go into the Sales Journal.')] }]) },
        { k: 'S', t: 'Jurnal Pulangan Jualan|Sales Returns Journal', h0: 'Tarikh dan butir|Date and details', h: ['RM'], rows: [{ b: `${tx(D(15, 4))} ${c[0]}`, c: [Q(netp[0], `${rm(pj[0])} × ${100 - dn}%`)] }, { b: `${tx(D(27, 4))} ${c[1]}`, c: [Q(netp[1], `${rm(pj[1])} × ${100 - dn}%`)] }, { b: 'Jumlah|Total', x: 'b', c: [X(K)] }] },
        { k: 'S', t: 'Catatan ke Lejar Am pada 30 April|Posting to the General Ledger on 30 April', h0: 'Jumlah jurnal|Journal total', h: ['Akaun debit|Account debited', 'Akaun kredit|Account credited'], rows: [
          { b: `Jurnal Jualan ${rm(J)}|Sales Journal ${rm(J)}`, c: [P(N.abt, O, 'Penghutang bertambah.|Receivables increase.'), P(N.jual, O, 'Jualan ialah hasil: kredit.|Sales are revenue: credit.')] },
          { b: `Jurnal Pulangan Jualan ${rm(K)}|Sales Returns Journal ${rm(K)}`, c: [P(N.pj, O, 'Pulangan jualan mengurangkan hasil: debit.|Sales returns reduce revenue: debit.'), P(N.abt, O, 'Penghutang berkurang.|Receivables decrease.')] }] }] };
    },
  });

  add({
    id: 'buku-tunai', bab: '4-4', t: 'Buku Tunai tiga lajur|Three-column Cash Book', d: 'Diskaun, tunai dan bank, termasuk catatan kontra|Discount, cash and bank, including contra entries',
    tip: ['Penerimaan di debit, pembayaran di kredit.|Receipts on the debit side, payments on the credit side.', 'Lajur diskaun dijumlahkan sahaja, tidak diimbangkan.|Discount columns are only totalled, never balanced.', 'Deposit tunai ke bank ialah catatan kontra: debit Bank, kredit Tunai.|Cash banked is a contra entry: debit Bank, credit Cash.'],
    gen(r) {
      const [c1, c2] = r.some(ORG, 2), t0 = r.int(500, 1500, 50), b0 = r.int(4000, 9000, 100), jt = r.int(2200, 3800, 50), h1 = r.int(1000, 4000, 200), p1 = r.pick([2, 5]), h2 = r.int(1000, 3000, 200), p2 = r.pick([2, 5]), kt = r.int(800, 1500, 100), gj = r.int(500, 900, 50), sw = r.int(600, 1400, 100), am = r.int(100, 300, 50);
      const d1 = h1 * p1 / 100, d2 = h2 * p2 / 100, tb = t0 + jt - kt - gj - am, bb = b0 + (h1 - d1) + kt - (h2 - d2) - sw;
      const O = [N.jual, N.beli, N.gaji, N.sewa, N.ambil, N.bank, N.tunai, N.hb, N.bb, nm(c1), nm(c2)];
      const w = 'Kemas kini kedua-dua lajur, kemudian cari perbezaannya.|Complete both columns, then find the difference.';
      return { info: `<p>${L(`Buku Tunai ${biz(r)} bagi bulan Jun ${Y}. Baki pada 1 Jun: tunai ${rm(t0)}, bank ${rm(b0)}.`, `Cash Book of ${biz(r)} for June ${Y}. Balances on 1 June: cash ${rm(t0)}, bank ${rm(b0)}.`)}</p>` + ev([
        [D(3, 6), `Jualan tunai ${rm(jt)}.|Cash sales ${rm(jt)}.`], [D(5, 6), `Memasukkan tunai ${rm(kt)} ke dalam bank.|Paid cash ${rm(kt)} into the bank.`],
        [D(10, 6), `Menerima cek daripada ${c1} bagi menjelaskan hutang ${rm(h1)} selepas diskaun ${p1}%.|Received a cheque from ${c1} in settlement of ${rm(h1)} after a ${p1}% discount.`],
        [D(14, 6), `Membayar hutang ${rm(h2)} kepada ${c2} dengan cek selepas menerima diskaun ${p2}%.|Paid ${c2} the ${rm(h2)} owed by cheque, after a ${p2}% discount.`],
        [D(18, 6), `Membayar gaji pembantu ${rm(gj)} tunai.|Paid the assistant’s salary ${rm(gj)} in cash.`], [D(22, 6), `Membayar sewa ${rm(sw)} dengan cek.|Paid rent ${rm(sw)} by cheque.`], [D(28, 6), `Pemilik mengambil tunai ${rm(am)}.|Owner took cash ${rm(am)}.`]]),
      sheets: [{ k: 'T', t: 'Buku Tunai|Cash Book', cols: ['Diskaun|Discount', 'Tunai|Cash', 'Bank|Bank'], memo: [0], L: [
        { d: D(1, 6), b: N.bb, a: [null, G(t0), G(b0)] }, { d: D(3, 6), b: P2(N.jual, O), a: [null, Q(jt), null] }, { d: D(5, 6), b: P2(N.tunai, O, 'Kontra (K).|Contra (C).'), a: [null, null, Q(kt, 'Kontra: wang masuk ke bank.|Contra: money enters the bank.')] },
        { d: D(10, 6), b: P2(nm(c1), O), a: [Q(d1, `${p1}% × ${rm(h1)}`), null, Q(h1 - d1, `${rm(h1)} − ${rm(d1)}`)] }, { b: '', tot: true, a: [X(d1), X(t0 + jt), X(b0 + kt + h1 - d1)] }, { d: D(1, 7), b: N.bb, a: [null, Q(tb), Q(bb)] }],
      R: [{ d: D(5, 6), b: P2(N.bank, O, 'Kontra (K).|Contra (C).'), a: [null, Q(kt, 'Kontra: tunai keluar.|Contra: cash goes out.'), null] }, { d: D(14, 6), b: P2(nm(c2), O), a: [Q(d2, `${p2}% × ${rm(h2)}`), null, Q(h2 - d2, `${rm(h2)} − ${rm(d2)}`)] },
        { d: D(18, 6), b: P2(N.gaji, O), a: [null, Q(gj), null] }, { d: D(22, 6), b: P2(N.sewa, O), a: [null, null, Q(sw)] }, { d: D(28, 6), b: P2(N.ambil, O), a: [null, Q(am), null] }, { d: D(30, 6), b: P2(N.hb, O), a: [null, Q(tb, w), Q(bb, w)] }, { b: '', tot: true, a: [X(d2), X(t0 + jt), X(b0 + kt + h1 - d1)] }] }], chk: [[tb > 0 && bb > 0 ? 1 : 0, 1, 'baki positif']] };
    },
  });

  add({
    id: 'tunai-runcit', bab: '4-4', t: 'Buku Tunai Runcit|Petty Cash Book', d: 'Sistem panjar dengan lajur analisis|Imprest system with analysis columns',
    tip: ['Dalam sistem panjar, amaun tambahan = jumlah yang dibelanjakan, supaya baki kembali kepada amaun panjar.|In the imprest system the top-up equals the amount spent, so the balance returns to the imprest amount.'],
    gen(r) {
      const imp = r.pick([200, 250, 300]), a = [r.int(8, 30), r.int(5, 25), r.int(6, 20), r.int(10, 35), r.int(5, 20), r.int(8, 25)], T = sum(a);
      const cat = [0, 1, 2, 0, 1, 2], nmx = ['Kertas dan dakwat|Paper and ink', 'Tambang teksi|Taxi fare', 'Setem|Stamps', 'Fail dan sampul|Files and envelopes', 'Tambang bas|Bus fare', 'Pos berdaftar|Registered post'], ds = [2, 5, 9, 14, 20, 26];
      return { info: `<p>${L(`${biz(r)} menggunakan sistem panjar dengan amaun ${rm(imp)}. Rekodkan bayaran bagi bulan Ogos ${Y} dan cari amaun yang perlu ditambah pada 1 September.`, `${biz(r)} uses the imprest system with a float of ${rm(imp)}. Record the payments for August ${Y} and find the amount to restore on 1 September.`)}</p>` + ev(ds.map((d, i) => [D(d, 8), nmx[i].split('|').map((s) => `${s} ${rm(a[i])}.`).join('|')])),
        sheets: [{ k: 'S', wide: true, t: 'Buku Tunai Runcit|Petty Cash Book', h0: 'Tarikh dan butir|Date and details', h: ['Terimaan|Received', 'Bayaran|Paid', 'Alat tulis|Stationery', 'Tambang|Fares', 'Bayaran pos|Postage'], rows: [
          { b: `${tx(D(1, 8))} ${tx(N.bb)}`, c: [G(imp)] }, ...ds.map((d, i) => ({ b: `${tx(D(d, 8))} ${tx(nmx[i])}`, c: [null, Q(a[i]), ...[0, 1, 2].map((k) => (cat[i] === k ? Q(a[i]) : Z()))] })),
          { b: 'Jumlah|Total', x: 'b', c: [null, S(T), ...[0, 1, 2].map((k) => X(sum(a.filter((_, i) => cat[i] === k)), 'Jumlah semua lajur analisis = jumlah bayaran.|The analysis columns add up to total payments.'))] },
          { b: `${tx(D(31, 8))} ${tx(N.hb)}`, c: [null, Q(imp - T, `${rm(imp)} − ${rm(T)}`)] }, { b: '', c: [X(imp), X(imp)] },
          { b: `${tx(D(1, 9))} ${tx(N.bb)}`, c: [Q(imp - T)] }, { b: `${tx(D(1, 9))} ${tx(N.bank)}`, c: [Q(T, 'Amaun tambahan = jumlah yang dibelanjakan.|Top-up = amount spent.')] }] }], chk: [[imp - T > 0 ? 1 : 0, 1, 'baki runcit']] };
    },
  });

  /* ================= Bab 5: lejar ================= */
  add({
    id: 'lejar', bab: '4-5', t: 'Akaun lejar bentuk T|T-form ledger account', d: 'Akaun seorang penghutang dan seorang pemiutang|One customer’s and one supplier’s account',
    tip: ['Akaun Belum Terima (aset): bertambah di debit, berkurang di kredit.|Accounts Receivable (asset): increases on the debit, decreases on the credit.', 'Akaun Belum Bayar (liabiliti): bertambah di kredit, berkurang di debit.|Accounts Payable (liability): increases on the credit, decreases on the debit.'],
    gen(r) {
      const [a, c] = r.some(ORG, 2), b0 = r.int(400, 2000, 100), j1 = r.int(1000, 3000, 100), j2 = r.int(600, 2400, 100), pj = r.int(50, 300, 50), p = r.pick([2, 5]), d1 = b0 * p / 100;
      const p0 = r.int(500, 2500, 100), k1 = r.int(1200, 4000, 100), pb = r.int(50, 400, 50), q = r.pick([2, 5]), d2 = p0 * q / 100;
      const O = [N.bb, N.hb, N.jual, N.beli, N.pj, N.pb, N.bank, N.dd, N.dt], o = { cd: D(31, 3), bd: D(1, 4), opts: O };
      return { info: `<p>${L(`Sediakan akaun ${a} (penghutang) dan ${c} (pemiutang) bagi bulan Mac ${Y}, dan imbangkan pada 31 Mac.`, `Prepare the accounts of ${a} (customer) and ${c} (supplier) for March ${Y}, and balance them on 31 March.`)}</p>` + ev([
        [D(1, 3), `Baki: ${a} berhutang ${rm(b0)}; perniagaan berhutang kepada ${c} ${rm(p0)}.|Balances: ${a} owes ${rm(b0)}; the business owes ${c} ${rm(p0)}.`],
        [D(4, 3), `Menjual barang niaga secara kredit kepada ${a} ${rm(j1)}.|Sold goods on credit to ${a} ${rm(j1)}.`], [D(7, 3), `Membeli barang niaga secara kredit daripada ${c} ${rm(k1)}.|Bought goods on credit from ${c} ${rm(k1)}.`],
        [D(9, 3), `${a} memulangkan barang bernilai ${rm(pj)}.|${a} returned goods worth ${rm(pj)}.`], [D(11, 3), `Memulangkan barang kepada ${c} ${rm(pb)}.|Returned goods to ${c} ${rm(pb)}.`],
        [D(15, 3), `Menerima cek daripada ${a} bagi menjelaskan baki 1 Mac selepas diskaun ${p}%.|Received a cheque from ${a} clearing the 1 March balance, less ${p}% discount.`],
        [D(20, 3), `Membayar baki 1 Mac kepada ${c} dengan cek selepas diskaun ${q}%.|Paid ${c} the 1 March balance by cheque, less ${q}% discount.`], [D(25, 3), `Menjual barang niaga secara kredit kepada ${a} ${rm(j2)}.|Sold goods on credit to ${a} ${rm(j2)}.`]]),
      sheets: [
        acct(abtN(a), [{ d: D(1, 3), b: N.bb, a: G(b0) }, { d: D(4, 3), b: P2(N.jual, O), a: Q(j1) }, { d: D(25, 3), b: P2(N.jual, O), a: Q(j2) }], [{ d: D(9, 3), b: P2(N.pj, O), a: Q(pj) }, { d: D(15, 3), b: P2(N.bank, O), a: Q(b0 - d1, `${rm(b0)} − ${rm(d1)}`) }, { d: D(15, 3), b: P2(N.dd, O), a: Q(d1, `${p}% × ${rm(b0)}`) }], o),
        acct(abbN(c), [{ d: D(11, 3), b: P2(N.pb, O), a: Q(pb) }, { d: D(20, 3), b: P2(N.bank, O), a: Q(p0 - d2, `${rm(p0)} − ${rm(d2)}`) }, { d: D(20, 3), b: P2(N.dt, O), a: Q(d2, `${q}% × ${rm(p0)}`) }], [{ d: D(1, 3), b: N.bb, a: G(p0) }, { d: D(7, 3), b: P2(N.beli, O), a: Q(k1) }], o)] };
    },
  });

  add({
    id: 'kawalan', bab: '4-5', t: 'Akaun Kawalan|Control Accounts', d: 'Pilih butir yang betul daripada senarai maklumat|Choose the right items from a list of information',
    tip: ['Akaun Kawalan merekod urus niaga kredit sahaja. Jualan tunai, belian tunai dan peruntukan hutang ragu tidak dimasukkan.|Control accounts record credit transactions only. Leave out cash sales, cash purchases and the provision for doubtful debts.'],
    gen(r) {
      const b0 = r.int(6000, 14000, 100), jk = r.int(30000, 60000, 100), jt = r.int(5000, 15000, 100), pj = r.int(300, 1500, 50), tr = r.int(24000, jk - 4000, 100), dd = r.int(200, 900, 10), hl = r.int(100, 700, 10), ct = r.int(200, 1200, 50), ph = r.int(200, 700, 10);
      const c0 = r.int(5000, 12000, 100), bk = r.int(25000, 50000, 100), bt = r.int(3000, 9000, 100), pb = r.int(200, 1400, 50), by = r.int(18000, bk - 3000, 100), dt = r.int(150, 800, 10);
      const O = [N.jual, N.beli, N.pj, N.pb, N.bank, N.dd, N.dt, N.hl, 'Bank (cek tak laku)|Bank (dishonoured cheque)', N.ph], d = D(31, 12), row = (b, a, w) => ({ d, b: P(b, O, w), a: Q(a, w) });
      return { info: `<p>${L(`Maklumat ${biz(r)} bagi tahun berakhir 31 Disember ${Y}:`, `Information for ${biz(r)} for the year ended 31 December ${Y}:`)}</p>` + list(r.shuffle([
        ['Jualan kredit|Credit sales', jk], ['Jualan tunai|Cash sales', jt], ['Belian kredit|Credit purchases', bk], ['Belian tunai|Cash purchases', bt], ['Pulangan jualan|Sales returns', pj], ['Pulangan belian|Purchases returns', pb], ['Cek diterima daripada penghutang|Cheques received from customers', tr], ['Cek dibayar kepada pemiutang|Cheques paid to suppliers', by], [N.dd, dd], [N.dt, dt], [N.hl, hl], ['Cek penghutang yang tak laku|Customers’ cheques dishonoured', ct], [N.ph, ph]])),
      sheets: [
        acct('Akaun Kawalan Belum Terima|Accounts Receivable Control Account', [{ d: D(1, 1), b: N.bb, a: G(b0) }, row(N.jual, jk, 'Jualan kredit sahaja.|Credit sales only.'), row('Bank (cek tak laku)|Bank (dishonoured cheque)', ct, 'Hutang wujud semula apabila cek tidak laku.|The debt is restored when a cheque is dishonoured.')], [row(N.pj, pj), row(N.bank, tr), row(N.dd, dd), row(N.hl, hl)]),
        acct('Akaun Kawalan Belum Bayar|Accounts Payable Control Account', [row(N.pb, pb), row(N.bank, by), row(N.dt, dt)], [{ d: D(1, 1), b: N.bb, a: G(c0) }, row(N.beli, bk, 'Belian kredit sahaja.|Credit purchases only.')])], chk: [[b0 + jk + ct - pj - tr - dd - hl > 0 && c0 + bk - pb - by - dt > 0 ? 1 : 0, 1, 'baki positif']] };
    },
  });

  /* ---------- perniagaan lengkap (imbangan duga seimbang) ---------- */
  function firm(r, adj) {
    const f = { jual: r.int(68000, 98000, 200), pj: r.int(400, 1600, 100), beli: r.int(32000, 44000, 200), pb: r.int(300, 1400, 100), am: r.int(300, 1200, 50), ia: r.int(4000, 8000, 100), ik: r.int(3500, 9000, 100), gaji: r.int(7000, 12000, 200), sewa: r.int(3600, 6000, 200), ins: r.int(900, 2000, 100), util: r.int(900, 2400, 50), dd: r.int(100, 600, 20), dt: r.int(100, 600, 20), kom: r.int(800, 2400, 100), ken: r.int(30000, 60000, 5000), per: r.int(4000, 12000, 1000), abb: r.int(3000, 7000, 100), bank: r.int(6000, 14000, 100), tunai: r.int(300, 1200, 20), loan: r.pick([0, 10000, 15000, 20000]), ambil: r.int(1200, 4800, 100), hl: 0, ph: 0 };
    f.abtNet = r.int(5000, 10000, 200); f.abt = f.abtNet; f.sntK = 0; f.sntP = 0;
    if (adj) { f.hlx = r.int(100, 400, 50); f.abt = f.abtNet + f.hlx; f.php = r.pick([2, 5]); f.phn = f.abtNet * f.php / 100; f.ph = Math.max(20, f.phn + r.pick([-60, -40, 40, 60, 80])); f.sntK = f.ken * 0.2; f.sntP = f.per * 0.1 * r.int(1, 4); f.gajiB = r.int(200, 900, 50); f.insP = r.int(100, 500, 50); f.komT = r.int(100, 400, 50); f.snK = (f.ken - f.sntK) * 0.2; f.snP = f.per * 0.1; }
    const dr = f.pj + f.beli + f.am + f.ia + f.gaji + f.sewa + f.ins + f.util + f.dd + f.ken + f.per + f.abt + f.bank + f.tunai + f.ambil;
    const cr = f.jual + f.pb + f.dt + f.kom + f.abb + f.loan + f.sntK + f.sntP + f.ph;
    f.modal = dr - cr; f.tb = dr; return f.modal < 8000 ? firm(r, adj) : f;
  }
  const tbRows = (f, side) => [
    ['Modal|Capital', 0, f.modal], ['Ambilan|Drawings', f.ambil, 0], ['Kenderaan pada kos|Vehicles at cost', f.ken, 0], ...(f.sntK ? [[snt(N.ken), 0, f.sntK]] : []), ['Perabot pada kos|Furniture at cost', f.per, 0], ...(f.sntP ? [[snt(N.per), 0, f.sntP]] : []),
    ['Inventori pada 1 Januari|Inventory on 1 January', f.ia, 0], [N.abt, f.abt, 0], ...(f.ph ? [[N.ph, 0, f.ph]] : []), [N.abb, 0, f.abb], [N.bank, f.bank, 0], [N.tunai, f.tunai, 0], ...(f.loan ? [['Pinjaman bank (tamat 5 tahun lagi)|Bank loan (due in 5 years)', 0, f.loan]] : []),
    [N.jual, 0, f.jual], [N.beli, f.beli, 0], [N.pj, f.pj, 0], [N.pb, 0, f.pb], [N.am, f.am, 0], [N.gaji, f.gaji, 0], [N.sewa, f.sewa, 0], [N.ins, f.ins, 0], [N.util, f.util, 0], [N.dd, f.dd, 0], [N.dt, 0, f.dt], [N.kom, 0, f.kom]];
  const tbHtml = (f) => `<table class="facts tb"><thead><tr><th>${L('Imbangan Duga pada 31 Disember', 'Trial Balance as at 31 December')} ${Y}</th><th>${L('Debit', 'Debit')} (RM)</th><th>${L('Kredit', 'Credit')} (RM)</th></tr></thead><tbody>${tbRows(f).map(([n, a, b]) => `<tr><td>${tx(n)}</td><td>${a ? window.AM.fmt(a) : ''}</td><td>${b ? window.AM.fmt(b) : ''}</td></tr>`).join('')}<tr class="b"><td></td><td>${window.AM.fmt(f.tb)}</td><td>${window.AM.fmt(f.tb)}</td></tr></tbody></table>`;
  /** kira hasil & belanja (dengan pelarasan jika ada) */
  function results(f) {
    const jb = f.jual - f.pj, bb = f.beli - f.pb, kb = bb + f.am, kbj = f.ia + kb, kj = kbj - f.ik, uk = jb - kj;
    const hasil = [[N.dt, f.dt], [N.kom, f.kom - (f.komT || 0), f.komT && `${rm(f.kom)} − ${rm(f.komT)}`]];
    const bel = [[N.gaji, f.gaji + (f.gajiB || 0), f.gajiB && `${rm(f.gaji)} + ${rm(f.gajiB)}`], [N.sewa, f.sewa], [N.ins, f.ins - (f.insP || 0), f.insP && `${rm(f.ins)} − ${rm(f.insP)}`], [N.util, f.util], [N.dd, f.dd]];
    if (f.hlx) { bel.push([N.hl, f.hlx, 'Hutang lapuk yang baru dihapus kira.|Newly written-off bad debts.'], ['Susut nilai kenderaan|Depreciation of vehicles', f.snK, `20% × (${rm(f.ken)} − ${rm(f.sntK)})`], ['Susut nilai perabot|Depreciation of furniture', f.snP, `10% × ${rm(f.per)}`]);
      const d = f.phn - f.ph, w = `${f.php}% × ${rm(f.abtNet)} = ${rm(f.phn)}; ${L('peruntukan lama', 'old provision')} ${rm(f.ph)}`;
      if (d > 0) bel.push(['Peruntukan hutang ragu (tambahan)|Provision for doubtful debts (increase)', d, w]); else if (d < 0) hasil.push(['Pengurangan peruntukan hutang ragu|Decrease in provision for doubtful debts', -d, w]); }
    const th = sum(hasil.map((x) => x[1])), tb = sum(bel.map((x) => x[1]));
    return { jb, bb, kb, kbj, kj, uk, hasil, bel, th, tb, ub: uk + th - tb };
  }
  function apurSheet(f, k) {
    return { k: 'S', t: `Akaun Perdagangan dan Untung Rugi bagi tahun berakhir 31 Disember ${Y}|Trading and Profit and Loss Account for the year ended 31 December ${Y}`, h: ['RM', 'RM', 'RM'], rows: [
      { b: N.jual, c: [null, null, f.jual] }, { b: 'Tolak: Pulangan Jualan|Less: Sales Returns', c: [null, null, f.pj] }, { b: 'Jualan Bersih|Net Sales', x: 'b', c: [null, null, S(k.jb, 'Jualan − Pulangan Jualan.|Sales − Sales Returns.')] },
      { b: 'Tolak: Kos Jualan|Less: Cost of Sales', x: 'h' }, { b: 'Inventori Awal|Opening Inventory', c: [null, f.ia] }, { b: N.beli, c: [f.beli] }, { b: 'Tolak: Pulangan Belian|Less: Purchases Returns', c: [f.pb] }, { b: 'Belian Bersih|Net Purchases', c: [S(k.bb, 'Belian − Pulangan Belian.|Purchases − Purchases Returns.')] }, { b: 'Tambah: Angkutan Masuk|Add: Carriage Inwards', c: [f.am] },
      { b: 'Kos Belian|Cost of Purchases', c: [null, Q(k.kb, 'Belian bersih + angkutan masuk.|Net purchases + carriage inwards.')] }, { b: 'Kos Barang untuk Dijual|Cost of Goods Available for Sale', c: [null, S(k.kbj, 'Inventori awal + kos belian.|Opening inventory + cost of purchases.')] }, { b: 'Tolak: Inventori Akhir|Less: Closing Inventory', c: [null, f.ik] },
      { b: 'Kos Jualan|Cost of Sales', c: [null, null, Q(k.kj, 'Kos barang untuk dijual − inventori akhir.|Goods available for sale − closing inventory.')] }, { b: 'Untung Kasar|Gross Profit', x: 'b', c: [null, null, S(k.uk, 'Jualan bersih − kos jualan.|Net sales − cost of sales.')] },
      { b: 'Tambah: Hasil|Add: Revenue', x: 'h' }, ...k.hasil.map(([n, v, w], i) => ({ b: n, c: [null, w ? Q(v, w) : v] })), { b: 'Jumlah hasil|Total revenue', c: [null, null, Q(k.th)] }, { b: '', c: [null, null, S(k.uk + k.th, 'Untung kasar + hasil.|Gross profit + revenue.')] },
      { b: 'Tolak: Belanja|Less: Expenses', x: 'h' }, ...k.bel.map(([n, v, w]) => ({ b: n, c: [null, w ? Q(v, w) : v] })), { b: 'Jumlah belanja|Total expenses', c: [null, null, Q(k.tb, 'Jumlah semua belanja.|Total of all expenses.')] },
      { b: 'Untung Bersih|Net Profit', x: 'b', c: [null, null, X(k.ub, 'Untung kasar + hasil − belanja.|Gross profit + revenue − expenses.')] }] };
  }
  function pkkSheet(f, k, givenUb) {
    const A = !!f.hlx, sk = f.sntK + (f.snK || 0), sp = f.sntP + (f.snP || 0), nk = f.ken - sk, np = f.per - sp, abs = nk + np;
    const as = [['Inventori Akhir|Closing Inventory', f.ik]]; if (A) as.push(['Akaun Belum Terima (bersih)|Accounts Receivable (net)', f.abtNet - f.phn, `${rm(f.abt)} − ${L('hutang lapuk', 'bad debts')} ${rm(f.hlx)} − ${L('peruntukan', 'provision')} ${rm(f.phn)}`]); else as.push([N.abt, f.abt]);
    as.push([N.bank, f.bank], [N.tunai, f.tunai]); if (A) as.push(['Insurans prabayar|Prepaid insurance', f.insP]);
    const ls = [[N.abb, f.abb]]; if (A) ls.push(['Gaji belum bayar|Accrued salaries', f.gajiB], ['Komisen belum terperoleh|Unearned commission', f.komT]);
    const ta = sum(as.map((x) => x[1])), tl = sum(ls.map((x) => x[1])), mk = ta - tl, tot = abs + mk, ma = f.modal + k.ub - f.ambil;
    const abRow = (n, c, s) => ({ b: n, c: [c, A ? Q(s, 'SNT lama + susut nilai tahun ini.|Old accumulated depreciation + this year’s charge.') : s, Q(c - s, 'Kos − susut nilai terkumpul.|Cost − accumulated depreciation.')] });
    return { sheet: { k: 'S', t: `Penyata Kedudukan Kewangan pada 31 Disember ${Y}|Statement of Financial Position as at 31 December ${Y}`, h: ['RM', 'RM', 'RM'], rows: [
      { b: 'Aset Bukan Semasa|Non-Current Assets', x: 'h' }, { b: '', x: 'hh', c: ['Kos|Cost', 'SNT|Acc. dep.', 'Nilai Buku Bersih|Net book value'] }, abRow(N.ken, f.ken, sk), abRow(N.per, f.per, sp), { b: 'Jumlah Aset Bukan Semasa|Total Non-Current Assets', c: [null, null, S(abs)] },
      { b: 'Aset Semasa|Current Assets', x: 'h' }, ...as.map(([n, v, w]) => ({ b: n, c: [null, w ? Q(v, w) : v] })), { b: 'Jumlah Aset Semasa|Total Current Assets', c: [null, S(ta)] },
      { b: 'Tolak: Liabiliti Semasa|Less: Current Liabilities', x: 'h' }, ...ls.map(([n, v]) => ({ b: n, c: [v] })), { b: 'Jumlah Liabiliti Semasa|Total Current Liabilities', c: [null, Q(tl)] },
      { b: 'Modal Kerja|Working Capital', c: [null, null, Q(mk, 'Aset semasa − liabiliti semasa.|Current assets − current liabilities.')] }, { b: '', x: 'b', c: [null, null, X(tot, 'Aset bukan semasa + modal kerja.|Non-current assets + working capital.')] },
      { b: 'Ekuiti Pemilik|Owner’s Equity', x: 'h' }, { b: 'Modal Awal|Opening Capital', c: [null, null, f.modal] }, { b: 'Tambah: Untung Bersih|Add: Net Profit', c: [null, null, givenUb ? k.ub : Q(k.ub, 'Daripada Akaun Untung Rugi.|From the Profit and Loss Account.')] }, { b: 'Tolak: Ambilan|Less: Drawings', c: [null, null, f.ambil] }, { b: 'Modal Akhir|Closing Capital', c: [null, null, S(ma, 'Modal awal + untung bersih − ambilan.|Opening capital + net profit − drawings.')] },
      ...(f.loan ? [{ b: 'Liabiliti Bukan Semasa|Non-Current Liabilities', x: 'h' }, { b: N.loan, c: [null, null, f.loan] }] : []), { b: '', x: 'b', c: [null, null, X(ma + f.loan, 'Mesti sama dengan jumlah di atas.|Must equal the total above.')] }] }, chk: [[tot, ma + f.loan, 'PKK seimbang']] };
  }

  /* ================= Bab 6 ================= */
  add({
    id: 'imbangan-duga', bab: '4-6', t: 'Imbangan Duga|Trial Balance', d: 'Letakkan setiap baki di belah yang betul|Put every balance on the correct side',
    tip: ['Debit: aset, belanja, belian, pulangan jualan, ambilan. Kredit: liabiliti, modal, hasil, jualan, pulangan belian.|Debit: assets, expenses, purchases, sales returns, drawings. Credit: liabilities, capital, revenue, sales, purchases returns.', 'Biarkan petak lain kosong.|Leave the other box empty.'],
    gen(r) {
      const f = firm(r, false), R = tbRows(f), why = { 0: 'Baki debit.|A debit balance.', 1: 'Baki kredit.|A credit balance.' };
      return { info: `<p>${L(`Baki akaun ${biz(r)} pada 31 Disember ${Y}:`, `Account balances of ${biz(r)} on 31 December ${Y}:`)}</p>` + list(r.shuffle(R).map(([n, a, b]) => [n, a || b])),
        sheets: [{ k: 'S', t: `Imbangan Duga pada 31 Disember ${Y}|Trial Balance as at 31 December ${Y}`, h0: 'Butir|Details', h: ['Debit (RM)|Debit (RM)', 'Kredit (RM)|Credit (RM)'], rows: R.map(([n, a, b]) => ({ b: n, c: a ? [Q(a, why[0]), Z()] : [Z(), Q(b, why[1])] })).concat([{ b: 'Jumlah|Total', x: 'b', c: [X(f.tb), X(f.tb, 'Kedua-dua jumlah mesti sama.|Both totals must be equal.')] }]) }], chk: [[sum(R.map((x) => x[1])), sum(R.map((x) => x[2])), 'imbangan duga'], [f.modal > 5000 ? 1 : 0, 1, 'modal munasabah']] };
    },
  });

  /* ================= Bab 7 ================= */
  add({
    id: 'untung-rugi', bab: '4-7', t: 'Akaun Perdagangan dan Untung Rugi|Trading and Profit and Loss Account', d: 'Bentuk penyata, tanpa pelarasan|Statement form, without adjustments',
    tip: ['Untung kasar = jualan bersih − kos jualan.|Gross profit = net sales − cost of sales.', 'Angkutan masuk menambah kos belian. Ambilan bukan belanja.|Carriage inwards adds to the cost of purchases. Drawings are not an expense.'],
    gen(r) { const f = firm(r, false), k = results(f); return { info: `<p>${L(`${biz(r)}: inventori pada 31 Disember ${Y} dinilai ${rm(f.ik)}.`, `${biz(r)}: inventory on 31 December ${Y} is valued at ${rm(f.ik)}.`)}</p>` + tbHtml(f), sheets: [apurSheet(f, k)] }; },
  });
  add({
    id: 'kedudukan-kewangan', bab: '4-7', t: 'Penyata Kedudukan Kewangan|Statement of Financial Position', d: 'Aset bukan semasa, modal kerja dan ekuiti|Non-current assets, working capital and equity',
    tip: ['Modal kerja = aset semasa − liabiliti semasa.|Working capital = current assets − current liabilities.', 'Modal akhir = modal awal + untung bersih − ambilan.|Closing capital = opening capital + net profit − drawings.'],
    gen(r) { const f = firm(r, false), k = results(f), p = pkkSheet(f, k, true);
      const keep = tbRows(f).filter((x) => /^(Modal|Ambilan|Kenderaan|Perabot|Akaun|Bank|Tunai|Pinjaman)/.test(x[0]));
      return { info: `<p>${L(`Baki ${biz(r)} pada 31 Disember ${Y}, selepas Akaun Untung Rugi disediakan. Untung bersih ${rm(k.ub)} dan inventori akhir ${rm(f.ik)}. Tiada susut nilai.`, `Balances of ${biz(r)} on 31 December ${Y}, after preparing the Profit and Loss Account. Net profit ${rm(k.ub)} and closing inventory ${rm(f.ik)}. No depreciation.`)}</p>` + list(keep.map(([n, a, b]) => [n, a || b])), sheets: [p.sheet], chk: p.chk }; },
  });
  add({
    id: 'jurnal-penutup', bab: '4-7', t: 'Catatan penutup|Closing entries', d: 'Menutup akaun hasil, belanja, untung bersih dan ambilan|Closing revenue, expenses, net profit and drawings',
    tip: ['Akaun hasil berbaki kredit ditutup dengan debit; akaun belanja ditutup dengan kredit.|Revenue accounts have credit balances, so debit to close; expense accounts are closed with a credit.'],
    gen(r) {
      const uk = r.int(18000, 32000, 200), kom = r.int(600, 2000, 100), gj = r.int(6000, 10000, 200), sw = r.int(2400, 4800, 200), ub = uk + kom - gj - sw, am = r.int(1000, 3000, 100), d = D(31, 12), it = [
        { d, D: [[N.kom, kom]], K: [[N.ur, kom]], n: 'Menutup akaun hasil|Closing the revenue account', w: 'Hasil dipindahkan ke kredit Untung Rugi.|Revenue goes to the credit of Profit and Loss.' },
        { d, D: [[N.ur, gj + sw]], K: [[N.gaji, gj], [N.sewa, sw]], n: 'Menutup akaun belanja|Closing the expense accounts', w: 'Belanja dipindahkan ke debit Untung Rugi.|Expenses go to the debit of Profit and Loss.' },
        { d, D: [[N.ur, ub]], K: [[N.modal, ub]], n: 'Memindahkan untung bersih ke Akaun Modal|Transferring net profit to Capital', w: `${rm(uk)} + ${rm(kom)} − ${rm(gj + sw)}` },
        { d, D: [[N.modal, am]], K: [[N.ambil, am]], n: 'Menutup Akaun Ambilan|Closing the Drawings account', w: 'Ambilan mengurangkan modal.|Drawings reduce capital.' }];
      return { info: `<p>${L(`Baki ${biz(r)} pada 31 Disember ${Y}. Untung kasar telah dipindahkan ke Akaun Untung Rugi. Sediakan catatan penutup dalam Jurnal Am.`, `Balances of ${biz(r)} on 31 December ${Y}. Gross profit has already been transferred to the Profit and Loss Account. Prepare the closing entries in the General Journal.`)}</p>` + list([['Untung kasar|Gross profit', uk], [N.kom, kom], [N.gaji, gj], [N.sewa, sw], [N.ambil, am]]), sheets: [journal('Jurnal Am|General Journal', it, optsOf(r, it, [N.bank, N.tunai, N.jual]))], chk: [[ub > 0 ? 1 : 0, 1, 'untung']] };
    },
  });

  /* ================= Bab 8 ================= */
  add({
    id: 'akaun-nominal', bab: '4-8', t: 'Prabayar, belum bayar dan belum terperoleh|Prepaid, accrued and unearned', d: 'Pelarasan dalam akaun belanja dan akaun hasil|Adjustments inside expense and revenue accounts',
    tip: ['Amaun ke Untung Rugi ialah untuk tahun semasa sahaja, bukan semua tunai yang dibayar atau diterima.|Only the current year’s amount goes to Profit and Loss, not all the cash paid or received.', 'Prabayar ialah aset (baki b/b debit). Belum bayar dan belum terperoleh ialah liabiliti (baki b/b kredit).|Prepaid is an asset (debit balance b/d). Accrued and unearned are liabilities (credit balance b/d).'],
    gen(r) {
      const p0 = r.int(100, 400, 50), pb = r.int(1200, 2600, 100), p1 = r.int(150, 500, 50), g0 = r.int(200, 700, 50), gb = r.int(8000, 14000, 200), g1 = r.int(250, 900, 50), kb = r.int(1500, 3600, 100), k1 = r.int(150, 600, 50), d = D(31, 12), nx = { bd: nextJan };
      const O = [N.bb, N.hb, N.bank, N.ur, N.tunai], end = (a, w) => ({ d, b: P2(N.ur, O), a: Q(a, w) });
      const T = (t, l, R, c, side) => { // side: belah baki h/b
        const LL = l.slice(), RR = R.slice(); (side === 'L' ? LL : RR).push({ d, b: P2(N.hb, O), a: Q(c, 'Pelarasan pada akhir tahun.|Year-end adjustment.') }); const s = (x) => sum(x.map((y) => (typeof y.a === 'number' ? y.a : y.a.v)));
        const a = s(LL), b = s(RR); LL.push({ b: '', tot: true, a: X(a) }); RR.push({ b: '', tot: true, a: X(b) }); (side === 'L' ? RR : LL).push({ d: nx.bd, b: N.bb, a: Q(c) }); return { k: 'T', t, L: LL, R: RR }; };
      return { info: `<p>${L(`Maklumat ${biz(r)} bagi tahun berakhir 31 Disember ${Y}:`, `Information for ${biz(r)} for the year ended 31 December ${Y}:`)}</p><ul class="ev plain"><li>${L(`Insurans: prabayar pada 1 Januari ${rm(p0)}; dibayar dengan cek ${rm(pb)}; prabayar pada 31 Disember ${rm(p1)}.`, `Insurance: prepaid on 1 January ${rm(p0)}; paid by cheque ${rm(pb)}; prepaid on 31 December ${rm(p1)}.`)}</li><li>${L(`Gaji: belum bayar pada 1 Januari ${rm(g0)}; dibayar dengan cek ${rm(gb)}; belum bayar pada 31 Disember ${rm(g1)}.`, `Salaries: accrued on 1 January ${rm(g0)}; paid by cheque ${rm(gb)}; accrued on 31 December ${rm(g1)}.`)}</li><li>${L(`Komisen diterima: cek diterima ${rm(kb)}; daripada jumlah ini ${rm(k1)} adalah untuk tahun depan.`, `Commission received: cheque received ${rm(kb)}; of this, ${rm(k1)} is for next year.`)}</li></ul>`,
        sheets: [T('Akaun Insurans|Insurance Account', [{ d: D(1, 1), b: P2(N.bb, O), a: Q(p0, 'Prabayar awal ialah aset: debit.|Opening prepaid is an asset: debit.') }, { d, b: P2(N.bank, O), a: Q(pb) }], [end(p0 + pb - p1, `${rm(p0)} + ${rm(pb)} − ${rm(p1)}`)], p1, 'R'),
          T('Akaun Gaji|Salaries Account', [{ d, b: P2(N.bank, O), a: Q(gb) }], [{ d: D(1, 1), b: P2(N.bb, O), a: Q(g0, 'Belum bayar awal ialah liabiliti: kredit.|Opening accrual is a liability: credit.') }, end(gb + g1 - g0, `${rm(gb)} + ${rm(g1)} − ${rm(g0)}`)], g1, 'L'),
          T('Akaun Komisen Diterima|Commission Received Account', [end(kb - k1, `${rm(kb)} − ${rm(k1)}`)], [{ d, b: P2(N.bank, O), a: Q(kb) }], k1, 'L')] };
    },
  });

  add({
    id: 'susut-nilai', bab: '4-8', t: 'Susut nilai|Depreciation', d: 'Kaedah garis lurus dan baki berkurangan selama tiga tahun|Straight-line and reducing-balance methods over three years',
    tip: ['Garis lurus: kadar × kos, sama setiap tahun.|Straight line: rate × cost, the same every year.', 'Baki berkurangan: kadar × nilai buku bersih, semakin kecil setiap tahun.|Reducing balance: rate × net book value, smaller every year.'],
    gen(r) {
      const kos = r.int(20000, 60000, 4000), g = r.pick([10, 20]), b = r.pick([10, 20]), rows = []; let ng = kos, nb = kos; const A = []; 
      for (let i = 1; i <= 3; i++) { const x = kos * g / 100, y = Math.round(nb * b) / 100, pb = nb; ng -= x; nb -= y; A.push(x); rows.push({ b: `Tahun ${i}|Year ${i}`, c: [Q(x, `${g}% × ${rm(kos)}`), Q(ng, 'Nilai buku tahun lalu − susut nilai.|Last year’s book value − depreciation.'), Q(y, `${b}% × ${rm(pb)}`), Q(nb, 'Nilai buku tahun lalu − susut nilai.|Last year’s book value − depreciation.')] }); }
      const m = r.pick([N.ken, 'Mesin|Machinery', 'Alatan pejabat|Office equipment']), O = [N.bb, N.hb, N.ur, N.bank, N.sn, m];
      return { info: `<p>${L(`${tx(m)} dibeli pada 1 Januari ${Y - 2} dengan kos ${rm(kos)}. Tahun kewangan berakhir 31 Disember. Kira susut nilai mengikut (a) garis lurus ${g}% atas kos dan (b) baki berkurangan ${b}%. Kemudian lengkapkan Akaun Susut Nilai Terkumpul tahun ketiga (${Y}) bagi kaedah garis lurus.`, `${tx(m)} bought on 1 January ${Y - 2} for ${rm(kos)}. The financial year ends on 31 December. Work out depreciation using (a) straight line ${g}% on cost and (b) reducing balance ${b}%. Then complete the Accumulated Depreciation Account for the third year (${Y}) under straight line.`)}</p>`,
        sheets: [{ k: 'S', t: 'Jadual susut nilai|Depreciation schedule', h0: '', h: ['(a) Susut nilai|(a) Charge', '(a) NBB|(a) NBV', '(b) Susut nilai|(b) Charge', '(b) NBB|(b) NBV'], rows: [{ b: 'Kos|Cost', c: [null, G(kos), null, G(kos)] }, ...rows] },
          acct(`Akaun ${snt(m).split('|')[0]} ${Y}|${snt(m).split('|')[1]} Account ${Y}`, [], [{ d: D(1, 1), b: P2(N.bb, O), a: Q(A[0] * 2, 'Susut nilai dua tahun pertama.|Depreciation for the first two years.') }, { d: D(31, 12), b: P2(N.sn, O), a: Q(A[0]) }], { bd: nextJan, opts: O })] };
    },
  });

  add({
    id: 'hutang-ragu', bab: '4-8', t: 'Peruntukan Hutang Ragu|Provision for Doubtful Debts', d: 'Peruntukan baharu, tambahan dan pengurangan|New provision, increase and decrease',
    tip: ['Tolak hutang lapuk daripada Akaun Belum Terima dahulu, kemudian darab dengan peratus.|Deduct bad debts from Accounts Receivable first, then multiply by the percentage.', 'Hanya PERUBAHAN peruntukan dipindahkan ke Untung Rugi.|Only the CHANGE in the provision goes to Profit and Loss.'],
    gen(r) {
      const p = r.pick([2, 4, 5]), n1 = r.int(6000, 9000, 500), n2 = n1 + r.int(1000, 4000, 500), n3 = n2 - r.int(500, 2500, 500), hl = [0, 0, 0].map(() => r.int(100, 600, 50)), n = [n1, n2, n3], q = n.map((x) => x * p / 100), ch = [q[0], q[1] - q[0], q[2] - q[1]];
      const O = [N.bb, N.hb, N.ur, N.hl, N.abt], y = [Y - 2, Y - 1, Y];
      const T = (i) => { const inc = ch[i] > 0, l = [], R = [{ d: D(1, 1), b: P2(N.bb, O), a: Q(q[i - 1]) }]; (inc ? R : l).push({ d: D(31, 12), b: P2(N.ur, O), a: Q(Math.abs(ch[i]), 'Perubahan peruntukan sahaja.|The change in the provision only.') }); return acct(`Akaun Peruntukan Hutang Ragu ${y[i]}|Provision for Doubtful Debts Account ${y[i]}`, l, R, { bd: nextJan, opts: O, w: `${p}% × ${rm(n[i])}` }); };
      return { info: `<p>${L(`${biz(r)} mengekalkan Peruntukan Hutang Ragu sebanyak ${p}% daripada Akaun Belum Terima selepas menolak hutang lapuk. ${Y - 2} ialah tahun pertama peruntukan diwujudkan.`, `${biz(r)} keeps a Provision for Doubtful Debts at ${p}% of Accounts Receivable after deducting bad debts. ${Y - 2} is the first year of the provision.`)}</p>` + `<table class="facts"><thead><tr><th>31 ${L('Disember', 'December')}</th><th>${tx(N.abt)}</th><th>${tx(N.hl)}</th></tr></thead><tbody>${y.map((a, i) => `<tr><td>${a}</td><td>${rm(n[i] + hl[i])}</td><td>${rm(hl[i])}</td></tr>`).join('')}</tbody></table>`,
        sheets: [{ k: 'S', t: 'Pengiraan|Calculation', h0: 'Tahun|Year', h: ['ABT bersih|Net receivables', `Peruntukan ${p}%|Provision ${p}%`, 'Perubahan (+/−)|Change (+/−)'], rows: y.map((a, i) => ({ b: String(a), c: [Q(n[i], 'ABT − hutang lapuk.|Receivables − bad debts.'), Q(q[i], `${p}% × ${rm(n[i])}`), Q(ch[i], i ? 'Peruntukan tahun ini − tahun lalu. Tulis pengurangan dengan tanda tolak.|This year’s provision − last year’s. Write a decrease with a minus sign.' : 'Peruntukan pertama: semuanya baharu.|First provision: all of it is new.')] })) }, T(1), T(2)] };
    },
  });

  add({
    id: 'pelupusan', bab: '4-8', t: 'Pelupusan aset bukan semasa|Disposal of a non-current asset', d: 'Akaun aset, susut nilai terkumpul dan pelupusan|Asset, accumulated depreciation and disposal accounts',
    tip: ['Pindahkan kos aset ke debit Akaun Pelupusan dan susut nilai terkumpul ke kreditnya.|Move the asset’s cost to the debit of the Disposal Account and its accumulated depreciation to the credit.', 'Hasil jualan lebih daripada nilai buku = untung; kurang = rugi.|Proceeds above book value = profit; below = loss.'],
    gen(r) {
      const a = r.pick(['Van|Van', 'Mesin|Machine', 'Komputer|Computer']), kos = r.int(12000, 50000, 2000), g = r.pick([10, 20]), t = r.int(2, 4), sn = kos * g / 100 * t, nb = kos - sn, un = r.pick([1, -1]) * r.int(200, 1200, 100), jl = nb + un;
      const PL = 'Pelupusan|Disposal', O = [PL, N.bank, N.ur, N.bb, a, snt(a)], d = D(1, 1);
      const L1 = [{ d, b: P(a, O), a: Q(kos, 'Kos asal aset.|Original cost of the asset.') }], R1 = [{ d, b: P(snt(a), O), a: Q(sn, `${g}% × ${rm(kos)} × ${t}`) }, { d, b: P(N.bank, O), a: Q(jl) }];
      const df = { d: D(31, 12), b: P(N.ur, O, un > 0 ? 'Untung pelupusan.|Profit on disposal.' : 'Rugi pelupusan.|Loss on disposal.'), a: Q(Math.abs(un), `${rm(jl)} − ${rm(nb)}`) }; (un > 0 ? L1 : R1).push(df);
      return { info: `<p>${L(`${tx(a)} dibeli pada 1 Januari ${Y - t} dengan kos ${rm(kos)} dan disusutnilaikan ${g}% setahun atas kos (garis lurus). Pada 1 Januari ${Y}, aset ini dijual dengan harga ${rm(jl)} dan cek diterima.`, `${tx(a)} bought on 1 January ${Y - t} for ${rm(kos)}, depreciated at ${g}% a year on cost (straight line). On 1 January ${Y} it was sold for ${rm(jl)} and a cheque was received.`)}</p>`,
        sheets: [acct(`Akaun ${a.split('|')[0]}|${a.split('|')[1]} Account`, [{ d, b: N.bb, a: Q(kos) }], [{ d, b: P(PL, O), a: Q(kos) }]), acct(`Akaun ${snt(a).split('|')[0]}|${snt(a).split('|')[1]} Account`, [{ d, b: P(PL, O), a: Q(sn) }], [{ d, b: N.bb, a: Q(sn, `${g}% × ${rm(kos)} × ${t}`) }]), acct(`Akaun Pelupusan ${a.split('|')[0]}|${a.split('|')[1]} Disposal Account`, L1, R1),
          { k: 'S', t: 'Keputusan pelupusan|Result of the disposal', h: ['RM'], rows: [{ b: 'Nilai buku bersih pada tarikh jualan|Net book value at sale', c: [Q(nb, `${rm(kos)} − ${rm(sn)}`)] }, { b: 'Untung (+) atau rugi (−)|Profit (+) or loss (−)', c: [Q(un, 'Harga jualan − nilai buku bersih.|Selling price − net book value.')] }] }] };
    },
  });

  add({
    id: 'penyata-pelarasan', bab: '4-8', t: 'Penyata kewangan selepas pelarasan|Financial statements after adjustments', d: 'Soalan panjang gaya Bahagian A: dua penyata penuh|A long Section A style question: two full statements', long: true,
    tip: ['Setiap pelarasan memberi dua kesan: satu pada Untung Rugi, satu pada Penyata Kedudukan Kewangan.|Each adjustment has two effects: one in Profit and Loss, one in the Statement of Financial Position.'],
    gen(r) {
      const f = firm(r, true), k = results(f), p = pkkSheet(f, k, false);
      return { info: `<p>${L(`Imbangan Duga ${biz(r)} dan maklumat tambahan pada 31 Disember ${Y}:`, `Trial balance of ${biz(r)} and additional information on 31 December ${Y}:`)}</p>${tbHtml(f)}<ol class="ev plain">${[
        `Inventori akhir ${rm(f.ik)}.|Closing inventory ${rm(f.ik)}.`, `Gaji belum bayar ${rm(f.gajiB)}; insurans prabayar ${rm(f.insP)}.|Accrued salaries ${rm(f.gajiB)}; prepaid insurance ${rm(f.insP)}.`, `Komisen belum terperoleh ${rm(f.komT)}.|Unearned commission ${rm(f.komT)}.`,
        `Hutang lapuk ${rm(f.hlx)} perlu dihapus kira; Peruntukan Hutang Ragu diselaraskan kepada ${f.php}% daripada baki Akaun Belum Terima.|Write off bad debts of ${rm(f.hlx)}; adjust the Provision for Doubtful Debts to ${f.php}% of the remaining Accounts Receivable.`,
        'Susut nilai: kenderaan 20% baki berkurangan; perabot 10% atas kos.|Depreciation: vehicles 20% reducing balance; furniture 10% on cost.'].map((s) => `<li>${tx(s)}</li>`).join('')}</ol>`, sheets: [apurSheet(f, k), p.sheet], chk: p.chk.concat([[f.modal > 0 ? 1 : 0, 1, 'modal']]) };
    },
  });

  /* ================= Bab 9 ================= */
  const JK = ['Kesilapan ketinggalan|Error of omission', 'Kesilapan komisen|Error of commission', 'Kesilapan prinsip|Error of principle', 'Kesilapan amaun (catatan asal)|Error of original entry', 'Kesilapan terbalik|Reversal of entries', 'Kesilapan saling mengimbangi|Compensating errors'];
  add({
    id: 'pembetulan', bab: '4-9', t: 'Pembetulan kesilapan|Correcting errors', d: 'Kenal pasti jenis kesilapan dan sediakan Jurnal Am|Name the type of error and prepare the General Journal',
    tip: ['Tanya: apa yang telah dicatat? Apa yang sepatutnya? Jurnal pembetulan ialah perbezaannya.|Ask: what was recorded? What should it be? The correcting entry is the difference.', 'Kesilapan terbalik perlu dibetulkan dengan DUA kali amaun asal.|A reversed entry is corrected with TWICE the original amount.'],
    gen(r) {
      const [a, b, c] = r.some(ORG, 3), x = [0, 0, 0, 0, 0, 0].map(() => r.int(150, 1800, 50)), t = r.int(2, 9), u = (t + r.int(1, 8) - 1) % 9 + 1, hi = Math.max(t, u === t ? 1 : u), lo = Math.min(t, u === t ? 1 : u), betul = hi * 100 + lo * 10, salah = lo * 100 + hi * 10;
      const all = [
        { k: 0, s: `Jualan kredit kepada ${a} ${rm(x[0])} tertinggal daripada rekod.|A credit sale to ${a} of ${rm(x[0])} was left out of the books.`, D: [[abtN(a), x[0]]], K: [[N.jual, x[0]]], n: 'Merekod jualan kredit yang tertinggal|Recording the omitted credit sale', w: 'Catat urus niaga seperti biasa.|Record the transaction as normal.' },
        { k: 1, s: `Belian kredit daripada ${b} ${rm(x[1])} telah dikreditkan ke akaun ${c}.|A credit purchase from ${b} of ${rm(x[1])} was credited to ${c}’s account.`, D: [[abbN(c), x[1]]], K: [[abbN(b), x[1]]], n: 'Membetulkan catatan ke akaun orang yang salah|Correcting a posting to the wrong person', w: 'Batalkan kredit yang salah dengan debit.|Cancel the wrong credit with a debit.' },
        { k: 2, s: `Perabot pejabat ${rm(x[2] * 2)} yang dibeli dengan cek telah didebitkan ke Akaun Belian.|Office furniture of ${rm(x[2] * 2)} bought by cheque was debited to Purchases.`, D: [[N.per, x[2] * 2]], K: [[N.beli, x[2] * 2]], n: 'Aset tersalah catat sebagai belian|Asset wrongly recorded as purchases', w: 'Aset bukan belanja: jenis akaun yang salah.|An asset is not an expense: the wrong class of account.' },
        { k: 3, s: `Bayaran sewa ${rm(betul)} dengan cek telah dicatat sebagai ${rm(salah)} dalam kedua-dua akaun.|Rent of ${rm(betul)} paid by cheque was recorded as ${rm(salah)} in both accounts.`, D: [[N.sewa, betul - salah]], K: [[N.bank, betul - salah]], n: 'Membetulkan amaun yang terkurang catat|Correcting an understated amount', w: `${rm(betul)} − ${rm(salah)}` },
        { k: 4, s: `Cek ${rm(x[4])} yang diterima daripada ${a} telah didebitkan ke akaun ${a} dan dikreditkan ke Akaun Bank.|A cheque of ${rm(x[4])} received from ${a} was debited to ${a}’s account and credited to Bank.`, D: [[N.bank, 2 * x[4]]], K: [[abtN(a), 2 * x[4]]], n: 'Membetulkan catatan yang terbalik|Correcting a reversed entry', w: `${rm(x[4])} × 2` },
        { k: 5, s: `Akaun Gaji dan Akaun Jualan masing-masing terlebih jumlah ${rm(x[5])}.|The Salaries and Sales accounts were each overcast by ${rm(x[5])}.`, D: [[N.jual, x[5]]], K: [[N.gaji, x[5]]], n: 'Membetulkan dua kesilapan yang saling mengimbangi|Correcting two errors that cancel out', w: 'Jualan (kredit) terlebih: debit. Gaji (debit) terlebih: kredit.|Sales (credit) is over: debit. Salaries (debit) is over: credit.' }];
      const it = r.some(all, 4), opts = optsOf(r, all, []);
      return { info: `<p>${L('Kesilapan berikut ditemui selepas Imbangan Duga disediakan:', 'These errors were found after the Trial Balance was prepared:')}</p><ol class="ev plain">${it.map((e) => `<li>${tx(e.s)}</li>`).join('')}</ol>`,
        sheets: [{ k: 'S', t: 'Jenis kesilapan|Type of error', h0: 'Kesilapan|Error', h: ['Jenis|Type'], rows: it.map((e, i) => ({ b: `(${i + 1})`, c: [P(JK[e.k], JK, e.w)] })) }, journal('Jurnal Am|General Journal', it.map((e, i) => ({ ...e, d: `(${i + 1})` })), opts)] };
    },
  });

  add({
    id: 'untung-dibetulkan', bab: '4-9', t: 'Penyata Untung Bersih Terselaras|Statement of Adjusted Net Profit', d: 'Kesan kesilapan ke atas untung bersih|How errors change net profit',
    tip: ['Belanja terkurang catat: untung terlebih, jadi tolak. Hasil terkurang catat: untung terkurang, jadi tambah.|Expense understated: profit is too high, so deduct. Revenue understated: profit is too low, so add.', 'Kesilapan antara dua akaun kedudukan kewangan tidak menjejaskan untung.|Errors between two statement-of-financial-position accounts do not affect profit.'],
    gen(r) {
      const u = r.int(15000, 40000, 100), x = [0, 0, 0, 0, 0, 0, 0].map(() => r.int(100, 1500, 50)), [a, b] = r.some(ORG, 2);
      const all = r.some([
        [`Jualan kredit ${rm(x[0])} tertinggal daripada rekod|Credit sales of ${rm(x[0])} omitted`, x[0], 'Hasil bertambah.|Revenue increases.'], [`Gaji belum bayar ${rm(x[1])} belum diambil kira|Accrued salaries of ${rm(x[1])} not taken in`, -x[1], 'Belanja bertambah.|Expenses increase.'],
        [`Perabot ${rm(x[2] * 2)} dicatat sebagai belian|Furniture of ${rm(x[2] * 2)} recorded as purchases`, x[2] * 2, 'Belian terlebih, jadi untung terkurang.|Purchases were overstated, so profit was too low.'], [`Inventori akhir terlebih nilai ${rm(x[3])}|Closing inventory overvalued by ${rm(x[3])}`, -x[3], 'Inventori akhir tinggi menjadikan kos jualan rendah.|High closing inventory makes cost of sales too low.'],
        [`Insurans prabayar ${rm(x[4])} belum diselaraskan|Prepaid insurance of ${rm(x[4])} not adjusted`, x[4], 'Belanja tahun ini berkurang.|This year’s expense falls.'], [`Pembaikan van ${rm(x[5])} didebitkan ke Akaun Kenderaan|Van repairs of ${rm(x[5])} debited to Vehicles`, -x[5], 'Pembaikan ialah belanja hasil.|Repairs are a revenue expense.']], 4);
      all.splice(r.int(0, 4), 0, [`Belian kredit daripada ${a} ${rm(x[6])} dikreditkan ke akaun ${b}|A credit purchase from ${a} of ${rm(x[6])} credited to ${b}`, 0, 'Kedua-duanya Akaun Belum Bayar: untung tidak terjejas.|Both are Accounts Payable: profit is unaffected.']);
      const tb = sum(all.filter((y) => y[1] > 0).map((y) => y[1])), tk = -sum(all.filter((y) => y[1] < 0).map((y) => y[1]));
      return { info: `<p>${L(`Untung bersih ${biz(r)} sebelum pembetulan ialah ${rm(u)}. Bagi setiap kesilapan, isi amaun di lajur Tambah atau Tolak. Biarkan kosong jika tiada kesan ke atas untung.`, `Net profit of ${biz(r)} before correction is ${rm(u)}. For each error, enter the amount under Add or Deduct. Leave blank if profit is not affected.`)}</p>`,
        sheets: [{ k: 'S', t: `Penyata Untung Bersih Terselaras bagi tahun berakhir 31 Disember ${Y}|Statement of Adjusted Net Profit for the year ended 31 December ${Y}`, h: ['Tambah|Add', 'Tolak|Deduct', 'RM'], rows: [{ b: 'Untung bersih sebelum pembetulan|Net profit before correction', c: [null, null, G(u)] }, ...all.map(([s, v, w]) => ({ b: s, c: [v > 0 ? Q(v, w) : Z(), v < 0 ? Q(-v, w) : Z()] })), { b: 'Jumlah tambah dan tolak|Total added and deducted', c: [S(tb), S(tk)] }, { b: 'Untung bersih terselaras|Adjusted net profit', x: 'b', c: [null, null, X(u + tb - tk, `${rm(u)} + ${rm(tb)} − ${rm(tk)}`)] }] }] };
    },
  });
})();
