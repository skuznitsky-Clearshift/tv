/* חגיגת יעד הווליום (29.12, ספיר): כשהווליום עובר את היעד (ושוב ביעד הבונוס) — 10 דקות של זיקוקים, קופים רקדני בטן (ובבונוס: הבחור עם הפונפונים), שטרות, פעמונים וטראנס.
   stat.volume_goal_at / volume_bonus_at (הסקיל כותב) = מתי היעד נעבר. פעם אחת בחודש לכל יעד ולכל מסך.
   תצוגה מקדימה (3 דקות): ?party=1 ליעד הרגיל, ?party=500 ליעד הבונוס.
   סאונד: קבצים מרונדרים מראש בלולאה (trance.ogg ל-450, jingle.ogg ל-500) — בלי סינתזה חיה ובלי קפיצות. ב-500 מתנגן גם הקליפ מיוטיוב (YT) בנגן הרשמי, פעם בדקה, והג'ינגל יורד ועולה סביבו. */
(() => {
  const LEN = 600e3, STALE = 1800e3, T0 = Date.now(), DEMO = /[?&]party\b/.test(location.search), DEMO5 = /[?&]party=500\b/.test(location.search), YTID = 'JEzqoRCgD5Q', BPM = 138, BEAT = 60 / BPM;
  const store = { get: k => { try { return localStorage.getItem(k) } catch (e) { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} } };
  const stat = () => { try { return S.stat || {} } catch (e) { return {} } };
  const seen = {};
  let box = null, raf = 0, mute = false;

  // היעד הגבוה ביותר שנעבר: יעד רגיל (volume_goal_at) או יעד בונוס (volume_bonus_at). לכל אחד חגיגה של 10 דקות, פעם אחת בחודש
  const goal = () => { const s = stat(), t = +s.volume_target, b = +s.volume_bonus, c = +s.volume_current; return b > t && (c >= b || DEMO5 && Date.now() - T0 < 180e3) ? { t: b, at: s.volume_bonus_at, id: 'b', bonus: true } : { t, at: s.volume_goal_at, id: 'g', bonus: false } };
  function active() {
    const s = stat(), c = +s.volume_current, g = goal();
    if (!g.t || !c) return false;
    if (DEMO && Date.now() - T0 < 180e3) return true;
    // מתחת ליעד הבונוס — מוחקים סימון חגיגה קודם (חגיגה ידנית שבוטלה), כדי שהאמיתית תוצג
    if (c < +s.volume_bonus) { const kb = 'party_b_' + (s.month || new Date().toISOString().slice(0, 7)); delete seen[kb]; if (store.get(kb)) store.set(kb, '') }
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
#party .mk{position:absolute;z-index:2}#party canvas.gy{z-index:2;pointer-events:none}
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
#party .yt{position:absolute;z-index:4;left:50%;top:1.5vh;transform:translateX(-50%);width:max(18vw,320px);aspect-ratio:16/9;border-radius:1vw;overflow:hidden;box-shadow:0 0 2vw #ff9d00}#party .yt iframe{width:100%;height:100%;border:0;display:block}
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
    // וואוצ'רים צהובים של לקוחות שקנו שובר החודש (stat.vouchers = [[שם, סכום], …], מוצפן ב-s.json): עד 5,000$ רגיל, מעל 5,000$ גדול, 15,000$ ומעלה ענק
    const VS = (stat().vouchers || []).slice().sort(() => Math.random() - .5), card = new Map();
    const paint = ([nm, am]) => { const w = am >= 15000 ? 430 : am > 5000 ? 325 : 250, h = w * .47, c = document.createElement('canvas'), q = c.getContext('2d'), u = w / 320; c.width = w * 2; c.height = h * 2; q.scale(2, 2);
      const G = q.createLinearGradient(0, 0, w, h); G.addColorStop(0, '#ffe94d'); G.addColorStop(.5, '#ffd000'); G.addColorStop(1, '#ffb800'); q.fillStyle = G; q.beginPath(); q.roundRect(2, 2, w - 4, h - 4, 12 * u); q.fill();
      q.globalCompositeOperation = 'destination-out'; for (const x of [0, w]) { q.beginPath(); q.arc(x, h / 2, 13 * u, 0, 7); q.fill() } q.globalCompositeOperation = 'source-over';
      q.strokeStyle = '#a86a00'; q.lineWidth = 2 * u; q.setLineDash([7 * u, 5 * u]); q.beginPath(); q.roundRect(17 * u, 9 * u, w - 34 * u, h - 18 * u, 7 * u); q.stroke();
      q.textAlign = 'center'; q.textBaseline = 'middle'; const F = (t, y, z, col, dir) => { q.direction = dir; q.fillStyle = col; let p = z * u; do { q.font = `900 ${p}px Heebo, "Noto Sans Hebrew", Arial, sans-serif`; p -= 1 } while (q.measureText(t).width > w - 48 * u && p > 9); q.fillText(t, w / 2, y * h) };
      F('VOUCHER', .235, 27, '#8a4b00', 'ltr'); F(nm, .5, 27, '#231500', 'rtl'); F('$' + Math.round(am).toLocaleString('en-US'), .775, 36, '#0a6b2d', 'ltr'); return c };
    let vi = 0, lane = Math.random(); const nextV = o => { const v = VS[vi++ % VS.length]; if (!card.has(v)) card.set(v, paint(v)); o.c = card.get(v); return o };
    const VN = Math.min(VS.length, 15), vs = Array.from({ length: VN }, (_, i) => nextV({ x: (i * .618) % 1, y: -.2 - i * 1.4 / VN, v: R(.085, .125), p: R(0, 7), w: R(.7, 1.4) }));
    const bills = Array.from({ length: 70 }, () => ({ x: Math.random(), y: R(-1, 1), v: R(.09, .2), a: R(0, 7), w: R(1, 3), s: R(.55, 1.05), p: R(0, 7) }));
    const frame = t => {
      raf = requestAnimationFrame(frame); const dt = Math.min((t - last) / 1000, .05); last = t; g.clearRect(0, 0, W, H);
      const k = W / 1920;
      for (const b of bills) { b.y += b.v * dt; if (b.y > 1.1) { b.y = -.12; b.x = Math.random() } b.p += b.w * dt; g.save(); g.translate(b.x * W + Math.sin(b.p) * 45 * k, b.y * H); g.rotate(Math.sin(b.p + b.a) * .7); g.scale(b.s * k, b.s * k * (.25 + .75 * Math.abs(Math.cos(b.p * 1.3)))); g.drawImage(note, -75, -34); g.restore() }
      for (const b of vs) { b.y += b.v * dt; if (b.y > 1.2) { nextV(b); b.y = -.2; b.x = (lane = (lane + .382) % 1) } b.p += b.w * dt; g.save(); g.translate(b.c.width * k * .26 + b.x * (W - b.c.width * k * .52) + Math.sin(b.p) * 22 * k, b.y * H); g.rotate(Math.sin(b.p) * .13); g.scale(k, k); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 14; g.drawImage(b.c, -b.c.width / 4, -b.c.height / 4, b.c.width / 2, b.c.height / 2); g.restore() }
      if (t > next) { next = t + R(220, 600); rockets.push({ x: R(.06, .94) * W, y: H, ty: R(.06, .5) * H, h: R(0, 360) }) }
      rockets = rockets.filter(r => { r.y -= H * .95 * dt; g.fillStyle = `hsl(${r.h},100%,80%)`; g.fillRect(r.x - 2, r.y, 4, 16); if (r.y > r.ty) return true; const c = 70, V = R(.3, .5) * H; for (let i = 0; i < c && sparks.length < 900; i++) { const a = i / c * 6.283, v = V * R(.55, 1); sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, h: r.h + R(-25, 25) }) } return false });
      g.globalCompositeOperation = 'lighter';
      sparks = sparks.filter(p => { p.l -= dt * .62; if (p.l <= 0) return false; p.vx *= 1 - dt * 1.3; p.vy = p.vy * (1 - dt * 1.3) + H * .11 * dt; const ox = p.x, oy = p.y; p.x += p.vx * dt; p.y += p.vy * dt; g.strokeStyle = `hsla(${p.h},100%,${55 + p.l * 25}%,${p.l})`; g.lineWidth = (5.5 * p.l + 1.5) * W / 1920; g.beginPath(); g.moveTo(ox - p.vx * .07, oy - p.vy * .07); g.lineTo(p.x, p.y); g.stroke(); return true });
      g.globalCompositeOperation = 'source-over';
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) };
  }

  /* ---------- מוזיקה: לולאה מרונדרת מראש + קליפ יוטיוב ביעד הבונוס ---------- */
  const EVERY = 60e3;                       // כל כמה זמן הקליפ חוזר
  let ac = null, jg = null, yt = null, ytOk = false, clip = false, timers = [], run = 0;
  const later = (f, ms) => { const r = run; timers.push(setTimeout(() => { if (r === run) f() }, ms)) };
  const fade = (v, d) => { if (!jg) return; const g = jg.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + d) };
  const LEVEL = .6;
  function music(bonus) {
    // השתקה תקפה רק לחגיגה הנוכחית: כל חגיגה חדשה וכל תצוגה מקדימה מתחילות עם צליל
    mute = !DEMO && Date.now() - (+store.get('party_mute') || 0) < LEN;
    if (ac) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    run++; const r = run; ac = new A(); jg = ac.createGain(); jg.gain.value = LEVEL; jg.connect(ac.destination);
    fetch((bonus ? 'jingle.ogg' : 'trance.ogg') + '?v=1').then(x => x.arrayBuffer()).then(x => ac && r === run && ac.decodeAudioData(x)).then(buf => {
      if (!buf || r !== run) return; const s = ac.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = Math.min(buf.duration, bonus ? 30.72 : 32 * 4 * BEAT); s.connect(jg); s.start();
    }).catch(() => {});
    if (mute) ac.suspend(); else ac.resume().catch(() => {});
    ac.onstatechange = label; later(label, 300);
    if (bonus) tube();
  }
  function tube() {
    const r = run, make = () => {
      if (r !== run || !box) return; const h = document.createElement('div'); h.className = 'yt'; h.innerHTML = '<div></div>'; box.appendChild(h);
      yt = new YT.Player(h.firstChild, { width: '100%', height: '100%', videoId: YTID, playerVars: { playsinline: 1, rel: 0, controls: 1 }, events: { onReady: () => { if (r !== run) return; ytOk = true; play() }, onError: () => { ytOk = false; h.remove(); endClip() }, onStateChange: e => { if (e.data === 0) endClip() } } });
    };
    api(make);
  }
  // טעינת ה-API של יוטיוב פעם אחת, משותפת למסיבה ולרדיו
  const apiQ = [];
  function api(cb) {
    if (window.YT && YT.Player) return cb(); apiQ.push(cb); if (apiQ.length > 1) return;
    window.onYouTubeIframeAPIReady = () => apiQ.splice(0).forEach(f => f()); const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { apiQ.length = 0; s.remove() }; document.head.appendChild(s);
  }

  /* ---------- רדיו למסך הרגיל: פלייליסט יוטיוב מעל כרטיס הווליום (בקשת ספיר 31.12) ----------
     נדלק רק בלחיצה, ונזכר לכל מכשיר, כדי שלא יתנגן אצל כל מי שפותח את הלוח. נעצר בחגיגה וממשיך אחריה מאותו מקום. stat.playlist מחליף את ברירת המחדל. */
  const LIST = 'PL1x1s1haryjXbhCySrwn4X8ZCoMMhcgMr';
  let rd = null, rp = null, rOk = false, held = false, tried = 0;
  const rOn = () => store.get('radio') === '1', rId = () => stat().playlist || LIST;
  const rPos = () => { try { const p = JSON.parse(store.get('radio_pos')); return p && p.l === rId() ? p : { i: 0, t: 0 } } catch (e) { return { i: 0, t: 0 } } };
  function radio() {
    if (document.body.dataset.mode !== 'view' || !stat().volume_current) return;
    if (!rd) {
      const st = document.createElement('style'); st.textContent = '#radio{position:fixed;z-index:20;display:flex;flex-direction:column;align-items:center;gap:6px}#radio .v{width:100%;border-radius:14px;overflow:hidden;background:#000;box-shadow:0 2px 10px #0002}#radio .v iframe{display:block;width:100%;height:100%}#radio:not(.on) .v{display:none}#radio button{border:0;border-radius:99px;padding:5px 16px;font:600 14px/1.4 inherit;font-family:inherit;background:#fff;color:#1b6f9b;box-shadow:0 1px 5px #0002;cursor:pointer;opacity:.85}#radio.ask button{background:#ffd84d;color:#222;opacity:1;animation:rq 1.2s ease-in-out infinite alternate}@keyframes rq{to{transform:scale(1.07)}}';
      document.head.appendChild(st); rd = document.createElement('div'); rd.id = 'radio'; rd.innerHTML = '<div class="v"><div></div></div><button type="button"></button>'; document.body.appendChild(rd);
      rd.querySelector('button').onclick = () => { if (rOn() && rd.classList.contains('ask')) { tried = Date.now(); rp && rOk && rp.playVideo(); return } store.set('radio', rOn() ? '0' : '1'); if (!rOn()) rKill(); radio() };
    }
    rd.classList.toggle('on', rOn()); place(); if (rOn() && rp && !rOk && Date.now() - tried > 60e3) rKill(); if (rOn() && !rp && !box) rStart(); rLabel();
  }
  // בין סוף העמודות "בעבודה"/"בתור" לכרטיס הווליום; אם אין שם מקום — בפינה השמאלית התחתונה
  function place() {
    const v = document.getElementById('vol'), c = [...document.querySelectorAll('#grid > section')].slice(1, 3); if (!v) return;
    const r = v.getBoundingClientRect(), top = Math.max(0, ...c.map(x => x.getBoundingClientRect().bottom)) + 12, b = 40, room = r.top - top - b - 8; let w = r.width, h = Math.min(w * 9 / 16, room), x = r.left, y = r.top - 8;
    if (rOn() && h < 200 || !rOn() && room < 0) { w = 356; h = 200; x = 24; y = innerHeight - 70 }
    rd.style.cssText = `left:${x}px;width:${w}px;bottom:${innerHeight - y}px`; rd.firstChild.style.height = h + 'px';
  }
  function rStart() {
    rp = {}; tried = Date.now(); const p = rPos();
    const me = rp; api(() => { if (!rOn() || box || rp !== me) return; rp = new YT.Player(rd.querySelector('.v > div'), { width: '100%', height: '100%', playerVars: { listType: 'playlist', list: rId(), index: p.i, start: Math.floor(p.t), playsinline: 1, rel: 0, controls: 1, autoplay: 1 }, events: { onReady: () => { rOk = true; try { rp.setLoop(true) } catch (e) {} rp.playVideo() }, onError: () => setTimeout(() => { try { rp.nextVideo() } catch (e) {} }, 1500), onStateChange: rLabel } }) });
  }
  function rKill(h) { rSave(); try { rp && rp.destroy && rp.destroy() } catch (e) {} rp = null; rOk = false; held = !!h; rd.querySelector('.v').innerHTML = '<div></div>' }
  function rSave() { if (!rOk) return; try { const i = rp.getPlaylistIndex(), t = rp.getCurrentTime(); if (i >= 0) store.set('radio_pos', JSON.stringify({ l: rId(), i, t: t || 0 })) } catch (e) {} }
  // כרום חסם ניגון אוטומטי (עוד לא לחצו על הדף) → הכפתור מהבהב
  function rLabel() {
    if (!rd) return; let s = -1; try { s = rOk ? rp.getPlayerState() : -1 } catch (e) {} const ua = navigator.userActivation, ask = rOn() && rOk && !box && (s === -1 || s === 5) && !(ua && ua.hasBeenActive) && Date.now() - tried > 6000;
    rd.classList.toggle('ask', ask); rd.querySelector('button').textContent = ask ? '▶ לחצו כאן להפעלת המוזיקה' : rOn() ? '🔊 כיבוי המוזיקה' : '🎵 הפעלת מוזיקה';
  }
  // בחגיגה הנגן נהרס לגמרי (בזמן פרסומת pauseVideo לא מובטח) ונבנה מחדש אחריה מאותו מקום
  const rHold = () => { held = !!rp; if (rp) rKill(true) };
  const rBack = () => { held = false; radio() };
  setInterval(() => { try { radio(); if (!box) rSave() } catch (e) {} }, 3000); addEventListener('resize', () => rd && place());
  // הקליפ מתחיל רק כשיש אישור סאונד (לחיצה אחת על הדף) והכפתור לא מושתק; אחרת מנסים שוב
  function play() {
    if (!ytOk || clip) return; if (mute || !ac || ac.state !== 'running') return later(play, 1000);
    clip = true; const t0 = Date.now(); let on = false; yt.unMute(); yt.setVolume(100); yt.seekTo(0, true); yt.playVideo();
    const w = () => { if (!clip) return; const d = yt.getDuration() || 0, c = yt.getCurrentTime() || 0, st = yt.getPlayerState();
      if (!on && st === 1 && c > 0) { on = true; fade(.0001, .35) }
      if (on && d && c > d - .45) { yt.pauseVideo(); return endClip() }
      if (!on && Date.now() - t0 > 40e3) return endClip();
      later(w, 60) }; w();
  }
  function endClip() { if (!clip) return; clip = false; fade(LEVEL, .4); later(play, EVERY) }
  function label() { const b = box && box.querySelector('button'); if (b) b.textContent = ac && ac.state === 'running' ? '🔊 השתק' : '🔇 לחצו להפעלת המוזיקה' }
  const wake = e => { if (!ac) return; if (e.type === 'click' && e.target.closest && e.target.closest('#party button')) { mute = ac.state === 'running'; store.set('party_mute', mute ? Date.now() : 0); if (mute) { ac.suspend(); if (ytOk) yt.pauseVideo(); if (clip) endClip() } else ac.resume(); return } if (!mute) ac.resume().catch(() => {}) };

  /* ---------- הרקדן עם הפונפונים (חגיגת הבונוס): guy.bin = webp של 70 פריימים, מוצפן במפתח הצפייה (VKEY) ---------- */
  const CLIP = [[0, 45, 8], [45, 25, 4]], GB = 60 / 125;   // [פריים ראשון, כמה, אורך סיבוב בפעימות]
  // [שמאל vw, תחתית vh, רוחב תא vw, קליפ, פאזה, היפוך]
  const GP = [[27, 73, 8.2, 1, 1, 0], [64.8, 73, 8.2, 1, 3, 1], [10.5, 63, 9.4, 0, 2, 0], [80.1, 63, 9.4, 0, 6, 1], [1, 36, 11, 1, 0, 1], [88, 36, 11, 1, 2, 0], [13.5, -3, 14.5, 0, 4, 1], [72, -3, 14.5, 0, 0, 0], [28.5, -5, 14.5, 1, 2, 0], [57, -5, 14.5, 1, 0, 1], [.2, -3, 14, 0, 0, 0], [85.8, -3, 14, 0, 4, 1], [42.3, -6, 15.5, 0, 2, 0]];
  let guyImg = null;
  async function loadGuy() {
    if (guyImg) return guyImg; const b = await (await fetch('guy.bin?v=1')).arrayBuffer();
    const w = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, VKEY, b.slice(12)); return guyImg = await createImageBitmap(new Blob([w], { type: 'image/webp' }));
  }
  function dance(img, host) {
    const cv = document.createElement('canvas'); cv.className = 'gy'; host.appendChild(cv); const g = cv.getContext('2d'), t0 = performance.now();
    const f = now => { if (!cv.isConnected) return; requestAnimationFrame(f); if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight } const W = cv.width, H = cv.height, bt = (now - t0) / 1000 / GB; g.clearRect(0, 0, W, H); g.imageSmoothingQuality = 'high';
      for (const [l, b, w, k, ph, fl] of GP) { const [o, n, per] = CLIP[k], u = (bt + ph) % per / per * 2, i = o + Math.round((u < 1 ? u : 2 - u) * (n - 1)), ww = w * W / 100, hh = ww * 520 / 304, x = l * W / 100, y = H - b * H / 100 - hh - Math.abs(Math.sin((bt + ph) * Math.PI)) * hh * .022;
        g.save(); if (fl) { g.translate(x + ww, y); g.scale(-1, 1) } else g.translate(x, y); g.drawImage(img, i % 10 * 304, (i / 10 | 0) * 520, 304, 520, 0, 0, ww, hh); g.restore() } };
    requestAnimationFrame(f);
  }
  const monkeys = () => POS.map(([l, b, w], i) => `<div class="mk${i % 2 ? ' f' : ''}" style="left:${l}vw;bottom:${b}vh;width:${w}vw;--d:${-(i % 4) * BEAT / 2}s">${monkey(COL[i % 6], FUR[i % 3])}</div>`).join('');

  /* ---------- עדכון עצמי: אם באתר יש גרסה אחרת מזו שנטענה (הדפדפן הגיש עותק ישן) — טוענים מחדש, פעם אחת לכל גרסה ---------- */
  const MINE = ((document.currentScript || {}).src || '').split('?v=')[1];
  async function fresh() {
    try {
      const v = ((await (await fetch(location.pathname, { cache: 'reload' })).text()).match(/party\.js\?v=(\d+)/) || [])[1];
      if (!MINE || !v || v === MINE || box && !DEMO || sessionStorage.getItem('pv') === v) return;
      sessionStorage.setItem('pv', v); const u = new URL(location.href); u.searchParams.set('r', v); location.replace(u);
    } catch (e) { }
  }
  fresh(); setInterval(fresh, 600e3);

  let stopStage = null;
  let kind = '';
  function start() {
    kind = goal().id;
    const st = document.createElement('style'); st.textContent = CSS; box = document.createElement('div'); box.id = 'party';
    box.innerHTML = `<canvas></canvas><div class="pv"><div class="h"></div><div class="n"></div><div class="s"></div></div>${kind === 'b' ? '' : monkeys()}<button type="button"></button>`;
    box.prepend(st); document.body.appendChild(box); stopStage = stage(box.querySelector('canvas'));
    document.addEventListener('click', wake); document.addEventListener('keydown', wake); rHold(); music(kind === 'b'); label();
    if (kind === 'b') { const h = box; h.style.setProperty('--b', GB + 's'); loadGuy().then(i => h === box && dance(i, h)).catch(() => h === box && h.insertAdjacentHTML('beforeend', monkeys())) }
  }
  function stop() { stopStage && stopStage(); run++; timers.forEach(clearTimeout); timers = []; try { yt && yt.destroy() } catch (e) {} yt = null; ytOk = clip = false; box.remove(); box = null; if (ac) { ac.close(); ac = jg = null } document.removeEventListener('click', wake); document.removeEventListener('keydown', wake); rBack() }
  function text() {
    const s = stat(), g = goal(), t = g.t, prev = DEMO && +s.volume_current < t, c = prev && g.bonus ? t : +s.volume_current, q = k => box.querySelector('.pv ' + k), f = x => '$' + Math.round(x).toLocaleString('en-US');
    const T = [prev ? '🎉 תצוגה מקדימה 🎉' : g.bonus ? '⭐ עברנו את יעד הבונוס! ⭐' : '🎉 עברנו את יעד הווליום! 🎉', f(c), !g.bonus && c >= t && +s.volume_bonus > t ? `היעד הבא: יעד בונוס ${f(+s.volume_bonus)}` : `${(c / t * 100).toFixed(1)}% מהיעד · ${f(t)}`]; ['.h', '.n', '.s'].forEach((k, i) => { if (q(k).textContent !== T[i]) q(k).textContent = T[i] });
  }
  const check = () => { const on = active(); if (box && (!on || goal().id !== kind)) stop(); if (on && !box) start(); if (box) text() };
  setInterval(check, 3000); window.__party = { check, BEAT, dbg: () => ({ kind, clip, ytOk, gain: jg && jg.gain.value, ac: ac && ac.state, radio: rOn() ? (rOk ? rp.getPlayerState() : 'loading') : 'off', held }) };
})();
