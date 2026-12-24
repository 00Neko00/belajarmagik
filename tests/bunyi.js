/* Bunyi haiwan album: rakaman dimainkan jika suis BM_BUNYI_RAKAMAN hidup dan id ada dalam js/bunyi-data.js. Selain itu suara Web Audio digunakan.
   Guna: node tests/bunyi.js */
const { B, start, ctx, ok } = require('./lib');
const wav = () => { const n = 8000, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); return b.toString('base64'); };
(async () => { const b = await start(); try {
  for (const suis of [true, false]) { const p = await ctx(b, {}), minta = [];
    await p.route('**/js/bunyi-data.js', (r) => { minta.push(1); return r.fulfill({ contentType: 'text/javascript', body: `window.BM_BUNYI_DATA = { kucing: '${wav()}', singa: 'AAAA' };` }); });
    await p.goto(B + 'config.js');
    await p.evaluate((suis) => { document.body.innerHTML = '<button>x</button>'; window.synth = 0; window.main = 0; window.BM_BUNYI_RAKAMAN = suis;
      const o = AudioContext.prototype.createOscillator; AudioContext.prototype.createOscillator = function () { window.synth++; return o.call(this); };
      const m = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { if (this.buffer.duration === 1 && this.buffer.length > 7999) window.main++; return m.apply(this, a); }; }, suis);
    await p.addScriptTag({ url: B + 'js/bunyi.js' }); await p.waitForTimeout(300); await p.click('button');
    const cuba = async (...a) => { const [s, m] = await p.evaluate((a) => { const x = [window.synth, window.main]; window.BM_BUNYI(...a); return x; }, a); await p.waitForTimeout(400); return p.evaluate(([s, m]) => [window.synth > s, window.main > m], [s, m]); };
    const sama = async (n, a, h) => { const r = await cuba(...a); ok(r[0] === h[0] && r[1] === h[1], `suis ${suis}, ${n}: suara asal ${r[0]}, rakaman ${r[1]}`); };
    await sama('rakaman ada', ['meow', 2, 'kucing'], [!suis, suis]);
    await sama('tiada rakaman', ['cluck', 2, 'ayam'], [true, false]);
    await sama('panggilan lama tanpa id', ['meow', 2], [true, false]);
    await sama('rakaman rosak', ['roar', 2, 'singa'], [true, false]);
    if (suis) { await p.evaluate(() => { window.synth = 0; for (let i = 0; i < 4; i++) window.BM_BUNYI('meow', 2, 'kucing'); }); await p.waitForTimeout(400); ok(await p.evaluate(() => window.synth) === 0, 'tekan berulang kali tidak memainkan suara asal'); }
    ok(minta.length === (suis ? 1 : 0), `suis ${suis}: fail rakaman diminta ${minta.length} kali`); }
} catch (e) { ok(0, e.message.split('\n')[0]); } await b.close(); })();
