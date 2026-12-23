// เพลงและเสียงเอฟเฟกต์ สังเคราะห์สดด้วย Web Audio ไม่มีไฟล์เสียง
const Sound = (() => {
  let ctx, master, music, fx, verb, noise, timer, song, rate = 1, step = 0, next = 0, ks = {}, on = { music: true, fx: true };
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  // แต่ละเพลง: '.' = เงียบ, '-' = ลากเสียง, 0-9a-c = ขั้นในบันไดเสียง 5 เสียง (5 = โน้ตหลัก), คั่นห้องด้วยช่องว่าง (8 เขบ็ตต่อห้อง)
  const songs = {
    isan: { bpm: 126, root: 57, scale: [0, 3, 5, 7, 10], bass: '0030 0003 0040 0000'.split(' '), lead: ['phin', 'khaen'], kit: 'isan', drone: 1,
      a: '5-567653 4345-3-. 5-567876 5653-5-. 8-876567 7653-6-. 5653-432 4-35-5-.', b: '8-88a987 6786-7-. 8-767563 4343-5-. a-a9-898 7-78-6-. 56787653 4-35-5-.' },
    central: { bpm: 104, root: 60, scale: [0, 2, 4, 7, 9], bass: '0000 3333 2222 0303'.split(' '), lead: ['ranat', 'flute'], kit: 'ching',
      a: '5-6-7-8- 7-65-6-. 7-8-9-a- 9-87-8-. a-9-8-7- 8-76-5-. 6-7-5-3- 4-6-5---', b: '8.8.9876 7.7.8765 6.6.7898 7-6-5--- a.a.9898 9.8.7678 5.6.7865 4-6-5---' },
    north: { bpm: 88, root: 62, scale: [0, 2, 4, 7, 9], bass: '0-3- 4-2- 3-0- 1-3-'.replace(/-/g, '.').split(' '), lead: ['khim', 'flute'], kit: 'soft', drone: 2,
      a: '5---7-8- 9-8-7--- 8---7-5- 6--5---. 5---7-8- a-9-8--- 7-8-6-5- 5---...', b: 'a---9-8- 9-7-8--- 7---8-9- 7-6-5--- 3-5-6-7- 8-7-6--- 5-6-4-3- 5---...' },
    south: { bpm: 116, root: 59, scale: [0, 2, 4, 7, 9], bass: '0..3 3..0 2..3 3..0'.split(' '), lead: ['steel', 'accord'], kit: 'south', drone: 3,
      a: '5.77.8.7 6.55.6-. 7.88.9.8 7.65.7-. a.99.8.7 8.77.6.5 6.76.5.3 4.65-5-.', b: '8-7.8-a. 9-8.7--. 7-6.7-9. 8-7.6--. 5-7.8-7. a-9.8-7. 6.7.8.6. 4.6.5---' }
  };
  songs.boss = { bpm: 142, root: 57, scale: [0, 3, 5, 7, 10], bass: '0000 0033 4444 3300'.split(' '), lead: ['khaen', 'phin'], kit: 'isan', drone: 1,
    a: '5.556.56 7.77a.98 5.556.56 8-76565- 5.556.78 7.77a.98 a-987-65 4.35-5-.', b: 'a.aac.a9 8-98765- 8.88a.98 7-87653- a.aac.a9 8-98a---  5.6.7.8. 7653-5-.'.replace('  ', ' ') };
  const bars = s => s.split(' ').map(b => b.padEnd(8, '.').slice(0, 8));
  for (const k in songs) { const s = songs[k]; s.seq = [...bars(s.a), ...bars(s.a), ...bars(s.b), ...bars(s.b)]; }

  function build(c) {
    ctx = c; ks = {};
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.connect(ctx.destination);
    master = ctx.createGain(); master.gain.value = .9; master.connect(comp);
    music = ctx.createGain(); music.gain.value = on.music ? .75 : 0; music.connect(master);
    fx = ctx.createGain(); fx.gain.value = on.fx ? .8 : 0; fx.connect(master);
    const sr = ctx.sampleRate, ir = ctx.createBuffer(2, sr * 1.3, sr);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; }
    verb = ctx.createConvolver(); verb.buffer = ir; const vg = ctx.createGain(); vg.gain.value = .22; verb.connect(vg); vg.connect(music);
    noise = ctx.createBuffer(1, sr, sr); const n = noise.getChannelData(0); for (let i = 0; i < sr; i++) n[i] = Math.random() * 2 - 1;
  }
  const env = (t, a, peak, d, out) => { const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + a + d); g.connect(out); return g; };
  const osc = (type, f, t, dur, out, to) => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur); o.connect(out); o.start(t); o.stop(t + dur + .05); return o; };
  const hiss = (t, dur, type, f, q, peak, out, a = .002) => { const s = ctx.createBufferSource(); s.buffer = noise; s.loop = true; const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b); b.connect(env(t, a, peak, dur, out)); s.start(t, Math.random() * .5); s.stop(t + dur + .1); };
  // สายดีด (Karplus-Strong) ใช้กับพิณและขิม
  function pluck(m, bright) {
    const key = m + '|' + bright; if (ks[key]) return ks[key];
    const sr = ctx.sampleRate, len = sr * 1.4 | 0, N = Math.round(sr / hz(m)), b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0);
    let prev = 0; for (let i = 0; i < N; i++) { const w = Math.random() * 2 - 1; d[i] = prev = bright * w + (1 - bright) * prev; }
    for (let i = N; i < len; i++) d[i] = .996 * (.5 * d[i - N] + .5 * d[i - N + 1]);
    return ks[key] = b;
  }
  const play = (buf, t, v, out, dur) => { const s = ctx.createBufferSource(); s.buffer = buf; const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, t + dur, .06); s.connect(g); g.connect(out); g.connect(verb); s.start(t); s.stop(t + dur + .5); };
  const reed = (m, t, dur, v, type = 'sawtooth', cut = 2200) => { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .03); g.gain.setValueAtTime(v, t + Math.max(.04, dur - .04)); g.gain.linearRampToValueAtTime(0, t + dur + .03); f.connect(g); g.connect(music); g.connect(verb); osc(type, hz(m), t, dur + .05, f); osc(type, hz(m) * 1.006, t, dur + .05, f); };
  const inst = {
    phin(m, t, d) { play(pluck(m, .75), t, .5, music, d + .12); if (d > .3 && Math.random() < .5) for (let i = 1; i < 4; i++) play(pluck(m, .75), t + i * d / 4, .28, music, d / 4); },
    khim(m, t, d) { play(pluck(m, .5), t, .42, music, d + .5); play(pluck(m + 12, .4), t + .02, .16, music, d + .4); },
    khaen(m, t, d) { reed(m, t, d * .92, .085); reed(m + 7, t, d * .92, .035); },
    accord(m, t, d) { reed(m, t, d * .9, .075, 'square', 1800); reed(m + 12, t, d * .9, .03); },
    flute(m, t, d) { const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .05); g.gain.setTargetAtTime(0, t + d * .9, .05); g.connect(music); g.connect(verb); const o = osc('triangle', hz(m), t, d + .3, g); const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 5.5; lg.gain.value = hz(m) * .008; l.connect(lg); lg.connect(o.frequency); l.start(t + .1); l.stop(t + d + .3); },
    ranat(m, t, d) { const hit = (tt, v) => { osc('sine', hz(m), tt, .3, env(tt, .002, v, .28, music)); osc('sine', hz(m) * 3.9, tt, .08, env(tt, .001, v * .35, .06, music)); osc('sine', hz(m - 12), tt, .3, env(tt, .002, v * .6, .28, verb)); }; const n = d > .4 ? Math.round(d / .144) : 1; for (let i = 0; i < n; i++) hit(t + i * d / n, i ? .17 : .3); },
    steel(m, t) { osc('sine', hz(m), t, .5, env(t, .004, .26, .5, music)); osc('sine', hz(m) * 2, t, .35, env(t, .004, .12, .32, verb)); osc('triangle', hz(m) * 3.01, t, .15, env(t, .002, .05, .12, music)); }
  };
  const kick = (t, v = .7) => osc('sine', 130, t, .16, env(t, .002, v, .16, music), 46);
  const tom = (t, f, v) => osc('sine', f, t, .18, env(t, .002, v, .2, music), f * .7);
  const ching = (t, open) => [2637, 3951, 5587].forEach((f, i) => osc('sine', f, t, open ? .7 : .07, env(t, .001, .05 / (i + 1), open ? .6 : .05, music)));
  const kits = {
    isan(i, t) { if (i % 2 == 0) kick(t, i % 4 ? .5 : .75); if (i % 4 == 2) hiss(t, .11, 'bandpass', 1500, 1, .34, music); hiss(t, .035, 'highpass', 7000, 1, i % 2 ? .13 : .06, music); if (i == 3 || i == 6 || i == 7) tom(t, i == 6 ? 210 : 165, .3); if (i % 4 == 0) ching(t, 0); },
    ching(i, t) { if (i % 4 == 0) ching(t, i == 0); if (i % 4 == 2) ching(t, 0); if (i == 0 || i == 5) tom(t, 95, .5); if (i == 3 || i == 6) tom(t, 190, .28); if (i % 4 == 3) hiss(t, .03, 'highpass', 6000, 1, .07, music); },
    soft(i, t) { if (i == 0) { kick(t, .35); ching(t, 1); } if (i == 4) tom(t, 150, .2); if (i % 2) hiss(t, .05, 'highpass', 5000, .7, .045, music); },
    south(i, t) { if (i == 0 || i == 3 || i == 4) kick(t, .6); if (i == 2 || i == 6) hiss(t, .08, 'bandpass', 2200, 1.4, .3, music); hiss(t, .04, 'highpass', 5500, .8, i % 2 ? .05 : .11, music); if (i == 5 || i == 7) tom(t, i == 5 ? 260 : 220, .3); }
  };
  const note = (s, ch) => { const n = parseInt(ch, 36); return s.root + s.scale[n % 5] + 12 * Math.floor(n / 5) - (s.root > 58 ? 0 : 0); };
  function tick(s, n, t) {
    const E = 30 / s.bpm / rate, bar = Math.floor(n / 8) % s.seq.length, i = n % 8, row = s.seq[bar], c = row[i];
    if (c != '.' && c != '-') { let d = 1; while (i + d < 8 && row[i + d] == '-') d++; inst[s.lead[bar >= 16 ? 1 : 0]](note(s, c), t, d * E); if (bar % 16 >= 8) inst[s.lead[bar >= 16 ? 0 : 1]](note(s, c) + (bar >= 16 ? 0 : 0), t, d * E * .8); }
    if (i % 2 == 0) { const b = s.bass[bar % 4][i / 2]; if (b && b != '.') { const m = s.root - 24 + s.scale[+b]; osc('triangle', hz(m), t, E * 1.7, env(t, .008, .5, E * 1.7, music)); } }
    if (s.drone == 1 && i % 2) [0, 7, 12].forEach(k => reed(s.root + k, t, E * .55, .028));
    if (s.drone == 2 && i == 0) [0, 7, 14].forEach(k => reed(s.root - 12 + k, t, E * 7.6, .028, 'triangle', 1200));
    if (s.drone == 3 && i % 4 >= 2) [0, 4, 7].forEach(k => play(pluck(s.root + k + (s.bass[bar % 4][0] == '3' ? 0 : 0), .4), t, .13, music, .1));
    kits[s.kit](i, t);
  }
  const pump = () => { if (!song || ctx.state != 'running') return; if (next < ctx.currentTime) next = ctx.currentTime + .06; while (next < ctx.currentTime + .25) { tick(songs[song], step++, next); next += 30 / songs[song].bpm / rate; } };
  const sfx = {
    tap: t => osc('sine', 520, t, .07, env(t, .002, .3, .07, fx), 760),
    pound: t => { osc('sine', 170, t, .14, env(t, .001, .9, .13, fx), 70); hiss(t, .06, 'bandpass', 900, 1, .5, fx); },
    sizzle: t => hiss(t, .7, 'highpass', 3800, .6, .3, fx, .03),
    ready: t => [1319, 1760].forEach((f, i) => osc('sine', f, t + i * .09, .3, env(t + i * .09, .002, .3, .3, fx))),
    coin: t => [988, 1319].forEach((f, i) => osc('square', f, t + i * .07, .18, env(t + i * .07, .002, .13, i ? .25 : .07, fx))),
    done: t => [784, 988, 1175, 1568].forEach((f, i) => osc('triangle', f, t + i * .06, .3, env(t + i * .06, .003, .32, .28, fx))),
    no: t => osc('sawtooth', 170, t, .16, env(t, .004, .2, .15, fx), 110),
    burn: t => { hiss(t, .5, 'lowpass', 900, 1, .6, fx, .02); osc('sawtooth', 220, t, .35, env(t, .01, .14, .35, fx), 90); },
    angry: t => [330, 262, 196].forEach((f, i) => osc('square', f, t + i * .12, .14, env(t + i * .12, .004, .13, .14, fx))),
    buy: t => [660, 880, 1320].forEach((f, i) => osc('triangle', f, t + i * .07, .25, env(t + i * .07, .003, .34, .25, fx))),
    star: t => [1047, 1568, 2093].forEach((f, i) => osc('sine', f, t + i * .05, .4, env(t + i * .05, .002, .28, .4, fx))),
    gong: t => [98, 147, 233, 311].forEach((f, i) => osc('sine', f, t, 1.4, env(t, .004, .3 / (i + 1), 1.3, fx))),
    special: t => [880, 1109, 1319, 1760].forEach((f, i) => osc('triangle', f, t + i * .08, .22, env(t + i * .08, .003, .28, .22, fx))),
    meow: t => { const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(1900, t + .18); f.frequency.linearRampToValueAtTime(800, t + .5); f.connect(env(t, .06, .7, .45, fx)); const o = osc('sawtooth', 560, t, .5, f); o.frequency.linearRampToValueAtTime(780, t + .16); o.frequency.linearRampToValueAtTime(430, t + .5); },
    rain: t => hiss(t, 2.4, 'highpass', 2500, .5, .16, fx, .5),
    horn: t => [0, .22].forEach(d => [349, 440, 523].forEach(f => osc('square', f, t + d, .16, env(t + d, .01, .07, .17, fx)))),
    fever: t => { osc('sawtooth', 200, t, .5, env(t, .02, .2, .5, fx), 1200); [659, 880, 1109, 1319, 1760].forEach((f, i) => osc('triangle', f, t + .15 + i * .07, .3, env(t + .15 + i * .07, .003, .3, .3, fx))); },
    win: t => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => { osc('triangle', f, t + i * .12, .3, env(t + i * .12, .004, .36, .32, fx)); osc('square', f / 2, t + i * .12, .2, env(t + i * .12, .004, .08, .2, fx)); }),
    lose: t => [392, 349, 311, 262].forEach((f, i) => osc('triangle', f, t + i * .2, .3, env(t + i * .2, .01, .36, .34, fx)))
  };
  return {
    songs, on,
    // เรียกจากการแตะครั้งแรกเท่านั้น (ข้อกำหนดของเบราว์เซอร์)
    unlock() {
      try {
        if (!ctx) { if (navigator.audioSession) navigator.audioSession.type = 'playback'; build(new (window.AudioContext || window.webkitAudioContext)()); timer = setInterval(pump, 60); }
        if (ctx.state != 'running') ctx.resume().catch(() => { });
      } catch (e) { }
    },
    song(k) { if (song != k) { song = k; step = 0; if (ctx) next = ctx.currentTime + .1; } },
    rate(v) { rate = v; },
    fx(k) { if (ctx && ctx.state == 'running' && on.fx) sfx[k](ctx.currentTime); },
    set(k, v) { on[k] = v; if (ctx) (k == 'music' ? music : fx).gain.setTargetAtTime(v ? (k == 'music' ? .75 : .8) : 0, ctx.currentTime, .05); },
    duck(v) { if (ctx && on.music) music.gain.setTargetAtTime(v ? .28 : .75, ctx.currentTime, .1); },
    sleep(v) { if (ctx) (v ? ctx.suspend() : ctx.resume()).catch(() => { }); },
    async render(k, secs) { const c = new OfflineAudioContext(2, 44100 * secs, 44100); build(c); const s = songs[k]; for (let n = 0, t = .05; t < secs - .5; n++, t += 30 / s.bpm) tick(s, n, t); return c.startRendering(); }
  };
})();
