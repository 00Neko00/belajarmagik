/* Bunyi haiwan album: fail dimainkan jika id ada dalam senarai, dan suara Web Audio digunakan jika tiada id, tiada dalam senarai atau fail gagal.
   Guna: node tests/bunyi.js */
const { B, start, ctx, ok } = require('./lib');
const wav = () => { const n = 8000, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); return b; };
(async () => { const b = await start(), p = await ctx(b, {}); try {
  const minta = []; await p.route('**/bunyi/*.mp3', (r) => { const f = r.request().url().split('/').pop(); minta.push(f); return f === 'haiwan-kucing.mp3' ? r.fulfill({ body: wav(), contentType: 'audio/wav' }) : r.fulfill({ status: 404 }); });
  await p.goto(B + 'config.js');
  await p.evaluate(() => { document.body.innerHTML = '<button>x</button>'; window.synth = 0; window.main = 0; window.BM_BUNYI_ADA = ['kucing', 'singa'];
    const o = AudioContext.prototype.createOscillator; AudioContext.prototype.createOscillator = function () { window.synth++; return o.call(this); }; const m = Audio.prototype.play; HTMLMediaElement.prototype.play = function () { window.main++; return m.call(this); }; });
  await p.addScriptTag({ url: B + 'js/bunyi.js' }); await p.click('button');
  const cuba = async (...a) => { const [s, m] = await p.evaluate((a) => { const x = [window.synth, window.main]; window.BM_BUNYI(...a); return x; }, a); await p.waitForTimeout(400); return p.evaluate(([s, m]) => [window.synth > s, window.main > m], [s, m]); };
  const sama = async (n, a, h) => { const r = await cuba(...a); ok(r[0] === h[0] && r[1] === h[1], `${n}: suara asal ${r[0]}, fail ${r[1]}`); };
  await sama('fail ada', ['meow', 2, 'kucing'], [false, true]);
  await sama('tiada dalam senarai', ['cluck', 2, 'ayam'], [true, false]);
  await sama('panggilan lama tanpa id', ['meow', 2], [true, false]);
  await sama('fail hilang', ['roar', 2, 'singa'], [true, true]);
  await p.evaluate(() => { window.synth = 0; for (let i = 0; i < 4; i++) window.BM_BUNYI('meow', 2, 'kucing'); }); await p.waitForTimeout(400);
  ok(await p.evaluate(() => window.synth) === 0, 'tekan berulang kali tidak memainkan suara asal'); ok(!minta.includes('haiwan-ayam.mp3'), 'tiada permintaan fail yang belum ada');
} catch (e) { ok(0, e.message.split('\n')[0]); } await b.close(); })();
