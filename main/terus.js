/* Pergerakan watak rakan dihantar terus dari telefon ke telefon (WebRTC) semasa perlumbaan dalam talian Piksel dan Kancil Kilat: lebih lancar, dan tidak menggunakan kuota Firestore.
   Firestore hanya digunakan untuk bilik, untuk memulakan sambungan (medan `rtc` dan `sid` dalam races/{kod}/p/{uid}) dan sebagai laluan kedua jika sambungan terus gagal.
   Digunakan hanya dalam bilik jemputan keluarga (main.js), kerana telefon yang bersambung terus boleh mengetahui alamat IP satu sama lain. Bilik kod atau pautan biasa kekal melalui Firestore.
   Maklumat sambungan dipadam daripada rekod sebaik sahaja telefon bersambung atau cubaan gagal. Hanya pemain dalam bilik yang sama disambungkan. Hanya kedudukan watak dihantar: tiada teks, suara atau gambar. */
(function () {
  const sah = typeof window.RTCPeerConnection === 'function', ICE = window.BM_EMU ? [] : [{ urls: 'stun:stun.l.google.com:19302' }];
  function baharu() {
    const sid = Math.random().toString(36).slice(2, 10), C = {}; let terima = () => {}, tulis = null, saya = '', kerusi = [];
    const tutup = (id) => { const c = C[id]; if (!c) return; delete C[id]; clearTimeout(c.t); try { c.pc.close(); } catch (e) { /* */ } };
    const kumpul = (pc) => new Promise((ok) => { if (pc.iceGatheringState === 'complete') return ok(); const t = setTimeout(ok, 1800); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }); });
    const bersih = (id) => { if (tulis) tulis({ rtc: { [id]: null } }); }; // tiada alamat tertinggal dalam rekod
    const saluran = (id, c, dc) => { c.dc = dc; let mula = 0, bil = 0; dc.onopen = () => bersih(id); dc.onmessage = (e) => { const kini = performance.now(); if (kini - mula > 1000) { mula = kini; bil = 0; } if (++bil > 60 || typeof e.data !== 'string' || e.data.length > 80) return; let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (Array.isArray(m) && m.length === 5 && m.every((n) => typeof n === 'number' && Math.abs(n) < 1e6)) terima(id, m); }; };
    function buat(id, sidDia) { tutup(id); const pc = new RTCPeerConnection({ iceServers: ICE }), c = (C[id] = { pc, sid: sidDia, dc: null });
      pc.ondatachannel = (e) => saluran(id, c, e.channel); return c; }
    const hantarIsyarat = (id, c, j) => { if (C[id] === c && tulis) tulis({ rtc: { [id]: { j, ke: c.sid, dari: sid, s: c.pc.localDescription.sdp } } }); if (C[id] === c) c.t = setTimeout(() => { if (C[id] === c && !(c.dc && c.dc.readyState === 'open')) bersih(id); }, 15000); };
    async function tawar(id, c) { saluran(id, c, c.pc.createDataChannel('p', { ordered: false, maxRetransmits: 0 })); await c.pc.setLocalDescription(await c.pc.createOffer()); await kumpul(c.pc); hantarIsyarat(id, c, 'o'); }
    async function jawab(id, c, s) { await c.pc.setRemoteDescription({ type: 'offer', sdp: s }); await c.pc.setLocalDescription(await c.pc.createAnswer()); await kumpul(c.pc); hantarIsyarat(id, c, 'a'); }
    return { sid,
      /** Panggil setiap kali senarai pemain berubah. ps = { uid: rekod }, seats = [uid], w(data) menulis ke rekod sendiri, cb(uid, [x, y, ...]) menerima kedudukan. */
      kemas(me, seats, ps, w, cb) { if (!sah || !me) return; saya = me; kerusi = seats.filter((i) => i !== me); tulis = w; terima = cb; Object.keys(C).forEach((i) => { if (!kerusi.includes(i)) tutup(i); });
        kerusi.forEach((id) => { const d = ps[id]; if (!d || !d.sid) return; let c = C[id]; const m = (d.rtc || {})[saya], untuk = m && m.ke === sid && m.dari === d.sid ? m : null;
          if (saya < id) { if (!c || c.sid !== d.sid) { c = buat(id, d.sid); tawar(id, c).catch(() => {}); } else if (untuk && untuk.j === 'a' && !c.siap) { c.siap = 1; c.pc.setRemoteDescription({ type: 'answer', sdp: untuk.s }).catch(() => {}); } }
          else if (untuk && untuk.j === 'o' && (!c || c.sid !== d.sid)) { c = buat(id, d.sid); jawab(id, c, untuk.s).catch(() => {}); } }); },
      /** Hantar kedudukan kepada semua yang bersambung. true = semua rakan menerimanya terus, jadi Firestore tidak perlu. */
      hantar(m) { const s = JSON.stringify(m); let n = 0; kerusi.forEach((id) => { const dc = C[id] && C[id].dc; if (dc && dc.readyState === 'open' && C[id].pc.connectionState !== 'disconnected') { n++; if (dc.bufferedAmount < 2000) try { dc.send(s); } catch (e) { n--; } } }); return kerusi.length > 0 && n === kerusi.length; },
      semua() { return kerusi.length > 0 && kerusi.every((id) => C[id] && C[id].dc && C[id].dc.readyState === 'open'); },
      henti() { Object.keys(C).forEach(tutup); kerusi = []; tulis = null; } };
  }
  window.BM_TERUS = baharu;
})();
