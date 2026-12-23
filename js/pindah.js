/* Perpindahan alamat laman. Tidur sehingga `alamatBaru` diisi dalam config.js.
   Di alamat lama: kotak yang membuka pindah.html di alamat baharu dan menyerahkan data peranti ini (kunci bmk.* sahaja).
   Di pindah.html: terima data itu, gabungkan dengan apa yang sudah ada, kemudian buka laman utama.
   Kedua-dua pihak hanya bercakap dengan alamat yang ditetapkan dalam config.js. Data di alamat lama tidak dipadam. */
(function () {
  const C = window.BM_CONFIG, LAMA = C.alamatLama, BARU = C.alamatBaru, asal = (u) => new URL(u).origin;
  if (!LAMA || !BARU) return;
  const pref = (() => { try { return JSON.parse(localStorage.getItem('bmk.sesi')) || {}; } catch (e) { return {}; } })();
  const en = pref.lang === 'en', L = (m, e) => (en ? e : m), nama = C.name;

  // ---------- alamat baharu: pindah.html ----------
  if (window.BM_PINDAH) {
    const p = document.getElementById('kata'), kata = (x) => { p.textContent = x; }, lama = window.opener; let siap = false;
    const mula = () => location.replace('index.html');
    if (!lama || location.origin !== asal(BARU)) return mula();
    kata(L('Memindahkan kemajuan anda…', 'Moving your progress…'));
    const BM = window.BM;
    /** Gabung satu kunci. Memulangkan false hanya jika storan peranti penuh. */
    const masuk = (k, v) => { const ada = BM.get(k); if (ada === v) return true;
      if (k === 'bmk.sesi') return ada != null || BM.set(k, v);
      if (ada == null) return BM.set(k, v);
      if (k.startsWith('bmk.murid.')) { const a = BM.jget(k, []), b = JSON.parse(v); b.forEach((x) => { const i = a.findIndex((y) => y.id === x.id); if (i < 0) a.push(x); else if ((x.at || 0) > (a[i].at || 0)) a[i] = x; }); return BM.jset(k, a); }
      if (k.startsWith('bmk.d.')) { const [u, m, app] = k.slice(6).split('|')[0].split('.'), ok = BM.set(k, BM.mergeRaw(ada, v)); BM.dirty(u, m, app); return ok; }
      return true; };
    addEventListener('message', (e) => { if (e.origin !== asal(LAMA) || e.source !== lama || siap || !e.data || typeof e.data.bmk !== 'object') return; siap = true;
      let ok = true; try { for (const [k, v] of Object.entries(e.data.bmk)) if (k.startsWith('bmk.') && typeof v === 'string') ok = masuk(k, v) && ok; } catch (x) { console.warn(x); ok = false; }
      lama.postMessage({ bmPindah: ok ? 'siap' : 'gagal' }, asal(LAMA));
      if (ok) { kata(L('Siap.', 'Done.')); setTimeout(mula, 600); } else kata(L('Tidak semua kemajuan dapat dipindahkan. Data asal masih selamat di alamat lama.', 'Not all progress could be moved. The original is still safe at the old address.')); });
    lama.postMessage({ bmPindah: 'sedia' }, asal(LAMA));
    setTimeout(() => { if (!siap) kata(L('Tiada jawapan daripada alamat lama. Tutup tab ini dan cuba lagi dari sana.', 'No answer from the old address. Close this tab and try again from there.')); }, 15000);
    return;
  }

  // ---------- alamat lama: index.html ----------
  if (location.origin !== asal(LAMA) || window.BMApkNative) return; // app Android lama kekal di alamat lama sehingga APK baharu dipasang
  const data = () => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('bmk.') && !(k === 'bmk.sesi' && pref.uid !== 'tetamu')) o[k] = localStorage.getItem(k); } return o; };
  addEventListener('DOMContentLoaded', () => {
    const d = document.createElement('dialog'); let w = null; d.id = 'pindah'; d.setAttribute('aria-labelledby', 'pindahT');
    d.innerHTML = `<h2 id="pindahT" style="font-size:22px">${L('Kami sudah berpindah', 'We have moved')}</h2><p>${L('Alamat baharu', 'The new address of')} ${nama}: <b>${new URL(BARU).host}</b></p><p>${pref.uid && pref.uid !== 'tetamu' ? L('Kemajuan pada peranti ini akan dibawa sekali. Log masuk semula di sana dengan e-mel atau ID yang sama.', 'The progress on this device comes along. Log in again there with the same email or ID.') : L('Kemajuan pada peranti ini akan dibawa sekali.', 'The progress on this device comes along.')}</p><p class="err" role="status"></p><div class="row"><button class="btn" data-p="ya">${L('Pergi ke alamat baharu', 'Go to the new address')}</button><button class="btn line" data-p="nanti">${L('Nanti', 'Later')}</button></div>`;
    const kata = (x) => { d.querySelector('.err').textContent = x; };
    d.addEventListener('click', (e) => { const a = e.target.dataset.p; if (a === 'nanti') d.close(); if (a === 'ya') { w = window.open(BARU + 'pindah.html', '_blank'); kata(w ? L('Memindahkan…', 'Moving…') : L('Pelayar menyekat tab baharu. Benarkan pop-up, kemudian cuba lagi.', 'The browser blocked the new tab. Allow pop-ups, then try again.')); } });
    addEventListener('message', (e) => { if (!w || e.source !== w || e.origin !== asal(BARU) || !e.data) return; const s = e.data.bmPindah;
      if (s === 'sedia') w.postMessage({ bmk: data() }, asal(BARU));
      if (s === 'siap') kata(L('Siap. Teruskan di tab baharu; tab ini boleh ditutup.', 'Done. Carry on in the new tab; you can close this one.'));
      if (s === 'gagal') kata(L('Tidak semua kemajuan dapat dipindahkan. Ia masih selamat di sini.', 'Not all progress could be moved. It is still safe here.')); });
    document.body.append(d); d.showModal();
  });
})();
