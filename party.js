/* חגיגת יעד הווליום (29.12, ספיר): כשהווליום עובר את היעד (ושוב ביעד הבונוס) — 10 דקות של זיקוקים, קופים רקדני בטן, שטרות, פעמונים וטראנס.
   stat.volume_goal_at / volume_bonus_at (הסקיל כותב) = מתי היעד נעבר. פעם אחת בחודש לכל יעד ולכל מסך.
   תצוגה מקדימה: להוסיף ?party=1 לכתובת (3 דקות). */
(() => {
  const LEN = 600e3, STALE = 1800e3, T0 = Date.now(), DEMO = /[?&]party\b/.test(location.search), BPM = 138, BEAT = 60 / BPM;
  const store = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } };
  const stat = () => { try { return S.stat || {} } catch (e) { return {} } };
  const seen = {};
  let box = null, raf = 0, mute = store.get('party_mute') === '1';

  // היעד הגבוה ביותר שנעבר: יעד רגיל (volume_goal_at) או יעד בונוס (volume_bonus_at). לכל אחד חגיגה של 10 דקות, פעם אחת בחודש
  const goal = () => { const s = stat(), t = +s.volume_target, b = +s.volume_bonus, c = +s.volume_current; return b > t && c >= b ? { t: b, at: s.volume_bonus_at, id: 'b', bonus: true } : { t, at: s.volume_goal_at, id: 'g', bonus: false } };
  function active() {
    const s = stat(), c = +s.volume_current, g = goal();
    if (!g.t || !c) return false;
    if (DEMO && Date.now() - T0 < 180e3) return true;
    if (c < g.t) return false;
    // 10 דקות מהרגע שהמסך הזה ראה שהיעד נעבר; מסך שנפתח יותר מחצי שעה אחרי המעבר (g.at) לא חוגג באיחור
    const k = 'party_' + g.id + '_' + (s.month || new Date().toISOString().slice(0, 7)); let at = +store.get(k) || seen[k];
    if (!at) { at = g.at && Date.now() - new Date(g.at) > STALE ? 1 : Date.now(); seen[k] = at; store.set(k, at) }
    return Date.now() - at < LEN;
  }

  const CSS = `
#party{position:fixed;inset:0;z-index:900;overflow:hidden;direction:ltr;background:radial-gradient(circle at 50% 45%,rgba(74,20,120,.93),rgba(12,6,44,.97) 70%);--b:${BEAT}s}
#party canvas{position:absolute;inset:0;width:100%;height:100%}
#party .pv{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:62vw;text-align:center;direction:rtl;color:#fff;z-index:3}
#party .pv .h{font-size:3.4vw;font-weight:900;color:#ffe27a;text-shadow:0 0 1.4vw #ff7a00}
#party .pv .n{direction:ltr;font-size:8.6vw;line-height:1.1;font-weight:900;letter-spacing:-.02em;font-variant-numeric:tabular-nums;color:#ffd84a;text-shadow:0 .25vw 0 #a35a00,0 0 2.6vw #ff9d00;animation:pbeat var(--b) ease-out infinite}
#party .pv .s{font-size:2.3vw;font-weight:800;text-shadow:0 .1vw .6vw #000}
#party .mk{position:absolute;z-index:2}
#party .mk.f{scale:-1 1}
#party .mk svg{display:block;width:100%;overflow:visible;animation:pbob var(--b) ease-in-out infinite;animation-delay:var(--d)}
#party .mk g[class]{transform-box:view-box}
#party .hip{transform-origin:100px 185px;animation:phip calc(var(--b)*2) ease-in-out infinite;animation-delay:var(--d)}
#party .tor{transform-origin:100px 175px;animation:ptor calc(var(--b)*2) ease-in-out infinite;animation-delay:var(--d)}
#party .hd{transform-origin:100px 92px;animation:phd calc(var(--b)*2) ease-in-out infinite;animation-delay:var(--d)}
#party .al{transform-origin:72px 118px;animation:parm calc(var(--b)*2) ease-in-out infinite;animation-delay:var(--d)}
#party .ar{transform-origin:128px 118px;animation:parm calc(var(--b)*2) ease-in-out infinite reverse;animation-delay:var(--d)}
#party .bl{animation:pbell calc(var(--b)/2) ease-in-out infinite alternate}
#party .bl.l{transform-origin:28px 48px}#party .bl.r{transform-origin:172px 48px}
#party .cn{animation:pcn calc(var(--b)/2) ease-in-out infinite alternate;transform-origin:100px 190px}
#party .tl{transform-origin:122px 205px;animation:ptl calc(var(--b)*2) ease-in-out infinite}
#party button{position:absolute;z-index:5;right:1vw;top:1vw;border:0;border-radius:2vw;padding:.7vw 1.4vw;font:800 1.3vw inherit;font-family:inherit;color:#30104f;background:#ffd84a;cursor:pointer}
@keyframes pbeat{0%{transform:scale(1.07)}60%,100%{transform:scale(1)}}
@keyframes pbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3%)}}
@keyframes phip{0%,100%{transform:translateX(-11px) rotate(8deg)}50%{transform:translateX(11px) rotate(-8deg)}}
@keyframes ptor{0%,100%{transform:translateX(5px) rotate(-5deg)}50%{transform:translateX(-5px) rotate(5deg)}}
@keyframes phd{0%,100%{transform:translateX(-6px) rotate(6deg)}50%{transform:translateX(6px) rotate(-6deg)}}
@keyframes parm{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(12deg)}}
@keyframes pbell{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}
@keyframes pcn{from{transform:skewX(-7deg)}to{transform:skewX(7deg)}}
@keyframes ptl{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(14deg)}}`;

  const bell = (x, k) => `<g class="bl ${k}"><path d="M${x} 48v-6" stroke="#8a5a00" stroke-width="4"/><path d="M${x - 15} 74q4-4 4-13a11 13 0 0 1 22 0q0 9 4 13z" fill="#ffcf33" stroke="#9a6500" stroke-width="2.5"/><circle cx="${x}" cy="78" r="4.5" fill="#9a6500"/></g>`;
  const coins = (y, n, w) => Array.from({ length: n }, (_, i) => `<circle cx="${100 - w / 2 + w * i / (n - 1)}" cy="${y + (i % 2 ? 5 : 0)}" r="5" fill="#ffd84a" stroke="#b27800" stroke-width="1.5"/>`).join('');
  function monkey(col, fur) {
    const skin = '#f3c79a';
    return `<svg viewBox="0 0 200 300"><g class="tl"><path d="M122 205q58 6 50-40q-5-22-22-12" fill="none" stroke="${fur}" stroke-width="10" stroke-linecap="round"/></g>
<g class="hip"><path d="M84 200L78 278M116 200L122 278" stroke="${fur}" stroke-width="19" stroke-linecap="round"/><ellipse cx="72" cy="284" rx="17" ry="8" fill="${skin}"/><ellipse cx="128" cy="284" rx="17" ry="8" fill="${skin}"/>
<path d="M62 190Q50 250 60 272L92 262L100 215L108 262L140 272Q150 250 138 190z" fill="${col}" opacity=".78"/><ellipse cx="100" cy="190" rx="41" ry="21" fill="${fur}"/><path d="M58 184Q100 206 142 184L139 203Q100 226 61 203z" fill="${col}" stroke="#ffd84a" stroke-width="3"/><g class="cn">${coins(213, 9, 72)}</g></g>
<g class="tor"><path d="M70 112Q62 150 68 188Q100 202 132 188Q138 150 130 112Q100 98 70 112z" fill="${fur}"/><ellipse cx="100" cy="163" rx="25" ry="26" fill="${skin}"/><circle cx="100" cy="170" r="3.5" fill="#35e0ff" stroke="#fff"/>
<g class="al"><path d="M74 120Q34 110 28 52" fill="none" stroke="${fur}" stroke-width="15" stroke-linecap="round"/><path d="M37 92l15-9" stroke="#ffd84a" stroke-width="5"/>${bell(28, 'l')}<circle cx="28" cy="47" r="10" fill="${skin}"/></g>
<g class="ar"><path d="M126 120Q166 110 172 52" fill="none" stroke="${fur}" stroke-width="15" stroke-linecap="round"/><path d="M163 92l-15-9" stroke="#ffd84a" stroke-width="5"/>${bell(172, 'r')}<circle cx="172" cy="47" r="10" fill="${skin}"/></g>
<path d="M68 116Q84 124 100 119Q116 124 132 116L131 137Q115 149 100 134Q85 149 69 137z" fill="${col}" stroke="#ffd84a" stroke-width="3"/>${coins(147, 6, 48)}
<g class="hd"><circle cx="62" cy="64" r="14" fill="${fur}"/><circle cx="62" cy="64" r="8" fill="${skin}"/><circle cx="138" cy="64" r="14" fill="${fur}"/><circle cx="138" cy="64" r="8" fill="${skin}"/><circle cx="100" cy="62" r="37" fill="${fur}"/><path d="M100 50Q86 38 76 52Q70 66 78 78Q100 104 122 78Q130 66 124 52Q114 38 100 50z" fill="${skin}"/>
<circle cx="87" cy="61" r="5" fill="#231208"/><circle cx="113" cy="61" r="5" fill="#231208"/><circle cx="89" cy="59" r="1.6" fill="#fff"/><circle cx="115" cy="59" r="1.6" fill="#fff"/><path d="M79 53q7-6 14-1M107 52q7-5 14 1" fill="none" stroke="#231208" stroke-width="2.5"/><path d="M97 70h1M102 70h1" stroke="#231208" stroke-width="3" stroke-linecap="round"/><path d="M86 77Q100 93 114 77z" fill="#a3203a"/>
<path d="M64 48Q100 20 136 48L133 39Q100 8 67 39z" fill="${col}" stroke="#ffd84a" stroke-width="3"/><circle cx="100" cy="30" r="6" fill="#35e0ff" stroke="#ffd84a" stroke-width="2.5"/>${[78, 89, 111, 122].map(x => `<circle cx="${x}" cy="41" r="3.6" fill="#ffd84a"/>`).join('')}</g></g></svg>`;
  }
  const COL = ['#e6007a', '#7a2cff', '#00a88f', '#e02d2d', '#0b7dff', '#ff7a00'], FUR = ['#7a4a26', '#5b3719', '#93602f'];
  // [שמאל vw, תחתית vh, רוחב vw]
  const POS = [[1, 2, 13], [14.5, -2, 12], [28, 1, 11.5], [44, -3, 12], [60.5, 1, 11.5], [73.5, -2, 12], [86, 2, 13], [2, 40, 10.5], [87.5, 40, 10.5], [10, 68, 8.5], [81.5, 68, 8.5], [27, 73, 7.5], [65.5, 73, 7.5]];

  /* ---------- זיקוקים ושטרות ---------- */
  function stage(cv) {
    const g = cv.getContext('2d'); let W, H, sparks = [], rockets = [], next = 0, last = performance.now();
    const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight }; size(); addEventListener('resize', size);
    const R = (a, b) => a + Math.random() * (b - a);
    const note = document.createElement('canvas'); note.width = 150; note.height = 68; const n = note.getContext('2d');
    n.fillStyle = '#8fd19a'; n.fillRect(0, 0, 150, 68); n.strokeStyle = '#1d6b35'; n.lineWidth = 4; n.strokeRect(5, 5, 140, 58); n.fillStyle = '#d9f5dd'; n.beginPath(); n.ellipse(75, 34, 23, 23, 0, 0, 7); n.fill(); n.stroke();
    n.fillStyle = '#1d6b35'; n.textAlign = 'center'; n.textBaseline = 'middle'; n.font = '900 34px Arial'; n.fillText('$', 75, 36); n.font = '900 17px Arial'; n.fillText('100', 27, 18); n.fillText('100', 123, 51);
    const bills = Array.from({ length: 70 }, () => ({ x: Math.random(), y: R(-1, 1), v: R(.09, .2), a: R(0, 7), w: R(1, 3), s: R(.55, 1.05), p: R(0, 7) }));
    const frame = t => {
      raf = requestAnimationFrame(frame); const dt = Math.min((t - last) / 1000, .05); last = t; g.clearRect(0, 0, W, H);
      const k = W / 1920;
      for (const b of bills) { b.y += b.v * dt; if (b.y > 1.1) { b.y = -.12; b.x = Math.random() } b.p += b.w * dt; g.save(); g.translate(b.x * W + Math.sin(b.p) * 45 * k, b.y * H); g.rotate(Math.sin(b.p + b.a) * .7); g.scale(b.s * k, b.s * k * (.25 + .75 * Math.abs(Math.cos(b.p * 1.3)))); g.drawImage(note, -75, -34); g.restore() }
      if (t > next) { next = t + R(220, 600); rockets.push({ x: R(.06, .94) * W, y: H, ty: R(.06, .5) * H, h: R(0, 360) }) }
      rockets = rockets.filter(r => { r.y -= H * .95 * dt; g.fillStyle = `hsl(${r.h},100%,80%)`; g.fillRect(r.x - 2, r.y, 4, 16); if (r.y > r.ty) return true; const c = 70, V = R(.3, .5) * H; for (let i = 0; i < c && sparks.length < 900; i++) { const a = i / c * 6.283, v = V * R(.55, 1); sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, h: r.h + R(-25, 25) }) } return false });
      g.globalCompositeOperation = 'lighter';
      sparks = sparks.filter(p => { p.l -= dt * .62; if (p.l <= 0) return false; p.vx *= 1 - dt * 1.3; p.vy = p.vy * (1 - dt * 1.3) + H * .11 * dt; const ox = p.x, oy = p.y; p.x += p.vx * dt; p.y += p.vy * dt; g.strokeStyle = `hsla(${p.h},100%,${55 + p.l * 25}%,${p.l})`; g.lineWidth = (5.5 * p.l + 1.5) * W / 1920; g.beginPath(); g.moveTo(ox - p.vx * .07, oy - p.vy * .07); g.lineTo(p.x, p.y); g.stroke(); return true });
      g.globalCompositeOperation = 'source-over';
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) };
  }

  /* ---------- מוזיקה: טראנס + פעמונים (סינתזה מקורית) ---------- */
  function synth(ac) {
    const out = ac.createDynamicsCompressor(), vol = ac.createGain(); vol.gain.value = .55; out.connect(vol); vol.connect(ac.destination);
    const noise = ac.createBuffer(1, ac.sampleRate * .4, ac.sampleRate), nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    const echo = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain(); echo.delayTime.value = BEAT * .75; fb.gain.value = .42; wet.gain.value = .35; echo.connect(fb); fb.connect(echo); echo.connect(wet); wet.connect(out);
    const duck = ac.createGain(); duck.connect(out);
    const f = m => 440 * 2 ** ((m - 69) / 12);
    const env = (t, a, d, dest) => { const g = ac.createGain(); g.gain.setValueAtTime(a, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); g.connect(dest); return g };
    const osc = (type, fr, t, d, dest, det = 0) => { const o = ac.createOscillator(); o.type = type; o.frequency.value = fr; o.detune.value = det; o.connect(dest); o.start(t); o.stop(t + d); return o };
    const kick = t => { const g = env(t, .95, .28, out), o = osc('sine', 150, t, .3, g); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(44, t + .11); duck.gain.setValueAtTime(.3, t); duck.gain.linearRampToValueAtTime(1, t + BEAT * .8) };
    const hiss = (t, a, d, hz, type) => { const s = ac.createBufferSource(), q = ac.createBiquadFilter(); s.buffer = noise; q.type = type; q.frequency.value = hz; s.connect(q); q.connect(env(t, a, d, out)); s.start(t); s.stop(t + d) };
    const saw = (m, t, a, d, cut, send) => { const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.Q.value = 5; q.frequency.setValueAtTime(cut, t); q.frequency.exponentialRampToValueAtTime(Math.max(cut * .25, 90), t + d); const g = env(t, a, d, duck); if (send) g.connect(echo); q.connect(g); osc('sawtooth', f(m), t, d, q, -9); osc('sawtooth', f(m), t, d, q, 9) };
    const bellS = (m, t, a) => [[1, 1, 1.6], [2, .55, 1.1], [2.76, .4, .8], [5.4, .22, .45], [8.93, .1, .25]].forEach(([r, l, d]) => { const g = env(t, a * l, d, out); g.connect(echo); osc('sine', f(m) * r, t, d, g) });
    const jingle = (t, a) => { bellS(100 + (Math.random() * 5 | 0), t, a); bellS(103, t + .03, a * .6) };
    const pad = (ms, t, d) => { const q = ac.createBiquadFilter(), g = ac.createGain(); q.type = 'lowpass'; q.frequency.value = 1500; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.045, t + .3); g.gain.setValueAtTime(.045, t + d - .2); g.gain.linearRampToValueAtTime(.0001, t + d); q.connect(g); g.connect(duck); ms.forEach(m => { osc('sawtooth', f(m), t, d, q, -12); osc('sawtooth', f(m), t, d, q, 12) }) };
    const CH = [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]];   // Am F C G
    const MEL = [[81, 0, 0, 84, 0, 0, 83, 0, 81, 0, 0, 76, 0, 0, 79, 0], [77, 0, 0, 81, 0, 0, 84, 0, 81, 0, 79, 0, 77, 0, 0, 0], [79, 0, 0, 84, 0, 0, 88, 0, 86, 0, 0, 84, 0, 0, 79, 0], [83, 0, 0, 86, 0, 0, 83, 0, 79, 0, 81, 0, 83, 0, 86, 0]];
    // step = 1/16; מחזור 32 תיבות: פתיחה בפעמונים → מלא → ברייק → מלא
    return (step, t) => {
      const s = step % 16, bar = (step / 16 | 0) % 32, c = CH[bar % 4], brk = bar >= 16 && bar < 20, full = !brk, sweep = 700 + 3600 * (.5 - .5 * Math.cos(bar / 16 * Math.PI * 2));
      if (full && s % 4 === 0) kick(t);
      if (full && s % 4 !== 0) saw(c[0] - 12 + (s % 4 === 2 ? 12 : 0), t, .24, BEAT / 4, 900);
      if (full && s % 8 === 4) hiss(t, .32, .16, 1700, 'bandpass');
      if (s % 4 === 2) hiss(t, .16, .06, 8000, 'highpass');
      if (brk && bar === 19) hiss(t, .05 + s * .014, .1, 1500 + s * 300, 'bandpass');
      saw(c[1 + (s * 2 + (s >> 2)) % 3] + (s % 3 === 0 ? 24 : 12), t, .085, .17, sweep, true);
      if (s === 0) pad(c.slice(1).map(m => m + 12), t, BEAT * 4);
      const m = MEL[bar % 4][s]; if (m) bellS(m, t, brk ? .2 : .15);
      if (s % 4 === 2) jingle(t, .035);
    };
  }
  let ac = null, tick = 0;
  function music() {
    if (ac) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A(); const play = synth(ac); let step = 0, at = 0;
    tick = setInterval(() => { if (!ac || ac.state !== 'running') { at = 0; return } if (!at || at < ac.currentTime - .5) at = ac.currentTime + .08; while (at < ac.currentTime + 1.3) { play(step++, at); at += BEAT / 4 } }, 200);
    if (mute) ac.suspend(); else ac.resume().catch(() => {});
    ac.onstatechange = label; setTimeout(label, 300);
  }
  function label() { const b = box && box.querySelector('button'); if (b) b.textContent = ac && ac.state === 'running' ? '🔊 השתק' : '🔇 לחצו להפעלת המוזיקה' }
  const wake = e => { if (!ac) return; if (e.type === 'click' && e.target.closest && e.target.closest('#party button')) { mute = ac.state === 'running'; store.set('party_mute', mute ? '1' : '0'); mute ? ac.suspend() : ac.resume(); return } if (!mute) ac.resume().catch(() => {}) };

  let stopStage = null;
  function start() {
    const st = document.createElement('style'); st.textContent = CSS; box = document.createElement('div'); box.id = 'party';
    box.innerHTML = `<canvas></canvas><div class="pv"><div class="h"></div><div class="n"></div><div class="s"></div></div>${POS.map(([l, b, w], i) => `<div class="mk${i % 2 ? ' f' : ''}" style="left:${l}vw;bottom:${b}vh;width:${w}vw;--d:${-(i % 4) * BEAT / 2}s">${monkey(COL[i % 6], FUR[i % 3])}</div>`).join('')}<button type="button"></button>`;
    box.prepend(st); document.body.appendChild(box); stopStage = stage(box.querySelector('canvas'));
    document.addEventListener('click', wake); document.addEventListener('keydown', wake); music(); label();
  }
  function stop() { stopStage && stopStage(); box.remove(); box = null; clearInterval(tick); if (ac) { ac.close(); ac = null } document.removeEventListener('click', wake); document.removeEventListener('keydown', wake) }
  function text() {
    const s = stat(), g = goal(), c = +s.volume_current, t = g.t, q = k => box.querySelector('.pv ' + k), f = x => '$' + Math.round(x).toLocaleString('en-US');
    const T = [c < t ? '🎉 תצוגה מקדימה 🎉' : g.bonus ? '⭐ עברנו את יעד הבונוס! ⭐' : '🎉 עברנו את יעד הווליום! 🎉', f(c), !g.bonus && c >= t && +s.volume_bonus > t ? `היעד הבא: יעד בונוס ${f(+s.volume_bonus)}` : `${(c / t * 100).toFixed(1)}% מהיעד · ${f(t)}`]; ['.h', '.n', '.s'].forEach((k, i) => { if (q(k).textContent !== T[i]) q(k).textContent = T[i] });
  }
  const check = () => { const on = active(); if (on && !box) start(); if (!on && box) stop(); if (box) text() };
  setInterval(check, 3000); window.__party = { synth, check, BEAT };
})();
