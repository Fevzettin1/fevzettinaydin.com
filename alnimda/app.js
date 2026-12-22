'use strict';
/* Alnımda Ne Var? — istemci */

const COLORS = ['#e76f51', '#f4a261', '#e9c46a', '#2a9d8f', '#3d7ea6', '#8ab17d', '#b56576', '#8e6bb0', '#ff8fab', '#a0826d',
  '#264653', '#06d6a0', '#ef476f', '#ffd166', '#00b4d8', '#6d597a', '#e0e1dd', '#495057',
  '#f72585', '#7209b7', '#4361ee', '#4cc9f0', '#80ed99', '#2d6a4f', '#ffb4a2', '#d4a373', '#7f5539', '#9ef01a', '#ff7b00', '#14213d'];
const HAIR_COLORS = ['#4a2c17', '#17120f', '#8a5a2b', '#e3b04b', '#f5e6b8', '#b5421c', '#d62828', '#ff70a6', '#8338ec', '#3a86ff', '#2a9d5c', '#c9ccd1'];
// yeni seçenekleri hep SONA ekle: kayıtlı kuklalar sıra numarasıyla saklanır
const HATS = ['', '🎩', '👑', '🎀', '🧢', '👒', '🌸', '🎓', '⛑️', '🌻', '🍄', '🎃', '⭐', '🦋', '🐣', '🍒', '🧁', '🌈', '🍓', '🍀',
  '🍍', '🌹', '🌺', '🐸', '🐙', '🦆', '🐌', '🦔', '🍔', '🍕', '🎂', '🍩', '🥐', '☁️', '⚡', '🔥', '❄️', '🌙', '💡', '🚀', '🛸'];
const ACCS = ['', '§bow', '🍭', '🎈', '☕', '🌹', '🎸', '🍕', '🧸', '🔮', '⚽', '🍦', '🎤', '📚', '🍩', '🌂', '🍉', '🎁', '🏀', '🎮',
  '🗡️', '🛡️', '🏹', '🔭', '🎻', '🎺', '🥁', '🏆', '💎', '💐', '🔦', '🔔', '📷', '🥤', '🌭', '🌮', '🍿', '🥕', '🍌', '🐈', '🦜', '🐠', '🎨', '🛹'];
// kukla özelleştirme kategorileri (sıra = ekrandaki sıra)
const CATS = [
  { k: 'c', name: 'Renk', ico: '🎨', type: 'color', colors: COLORS },
  { k: 's', name: 'Saç', ico: '💇', type: 'css', items: ['Yok', 'Kısa', 'Kâküllü', 'Uzun', 'Kıvırcık', 'Mohikan', 'Atkuyruklu', 'Topuz', 'Dikenli', 'Afro', 'Yana taralı', 'Örgülü'] },
  { k: 'r', name: 'Saç rengi', ico: '🖌️', type: 'color', colors: HAIR_COLORS },
  { k: 'h', name: 'Şapka & Taç', ico: '🎩', type: 'emoji', items: HATS },
  { k: 'k', name: 'Kulak & Boynuz', ico: '🐰', type: 'css', items: ['Yok', 'Kedi', 'Ayı', 'Tavşan', 'Köpek', 'Fare', 'Anten', 'Şeytan', 'Panda', 'Fil', 'Tilki', 'Boğa', 'Elf', 'Geyik', 'Koç', 'Kulaklık'] },
  { k: 'e', name: 'Gözler', ico: '👀', type: 'css', zoom: true, items: ['Normal', 'Kocaman', 'Uykulu', 'Mutlu', 'Göz kırpan', 'Kalp', 'Yıldız', 'Tek göz', 'Kirpikli', 'Kızgın', 'Şaşı', 'Kedi gözü', 'Baygın', 'Yukarı bakan', 'Mavi', 'Yeşil', 'Ağlayan', 'Üç gözlü', 'Düğme'] },
  { k: 'q', name: 'Kaş', ico: '🤨', type: 'css', zoom: true, items: ['Yok', 'Düz', 'Kızgın', 'Üzgün', 'Tek kaş havada', 'Kalın', 'Bitişik', 'Kavisli'] },
  { k: 'm', name: 'Ağız', ico: '👄', type: 'css', zoom: true, items: ['Gülümseme', 'Kahkaha', 'Dil çıkarma', 'Şaşkın', 'Sırıtma', 'Vampir', 'Tavşan dişi', 'Düz', 'Kedi', 'Üzgün', 'Dişli sırıtış', 'Dalgalı', 'Rujlu', 'Fermuar', 'Emzik', 'Sakız balonu', 'Öpücük', 'Köpek balığı'] },
  { k: 'f', name: 'Yüz & Gözlük', ico: '🕶️', type: 'css', zoom: true, items: ['Yok', 'Gözlük', 'Güneş gözlüğü', 'Monokl', 'Göz bandı', 'Al yanak', 'Bıyık', 'Çil', 'Yara bandı', 'Maske', 'Kalp gözlük', '3D gözlük', 'Palyaço burnu', 'Kedi bıyığı', 'Sakal', 'Keçi sakalı', 'Domuz burnu', 'Yüz boyası', 'Cerrahi maske', 'Ben', 'Kayak gözlüğü'] },
  { k: 'p', name: 'Desen', ico: '🧶', type: 'css', zoom: true, items: ['Düz', 'Benekli', 'Çizgili', 'Açık yüz', 'Yıldızlı', 'Kareli', 'Kalpli', 'Zebra', 'Leopar', 'Gökkuşağı', 'İki renkli', 'Gün batımı', 'Kamuflaj', 'Galaksi', 'Konfeti', 'Karpuz', 'Buzlu', 'Yama'] },
  { k: 'a', name: 'Eşya', ico: '🎈', type: 'emoji', items: ACCS },
];
const ANSWERS = { yes: 'Evet ✅', no: 'Hayır ❌', maybe: 'Bilmem 🤷' };
const ICON_FS = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
const ICON_FS_EXIT = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';

function normAv(a) {
  a = a || {};
  const o = {};
  for (const c of CATS) {
    const n = (c.colors || c.items).length;
    const v = Number.isInteger(a[c.k]) ? a[c.k] : 0;
    o[c.k] = v >= 0 && v < n ? v : 0;
  }
  return o;
}

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const S = {
  token: localStorage.getItem('anv_token') || '',
  code: localStorage.getItem('anv_code') || '',
  name: localStorage.getItem('anv_name') || '',
  avatar: normAv(safeJSON(localStorage.getItem('anv_avatar')) || { c: Math.floor(Math.random() * 10) }),
  sound: localStorage.getItem('anv_sound') !== '0',
  music: localStorage.getItem('anv_music') === '1',
  info: null,
  state: null,
  recvAt: 0,
  guessMode: false,
  guessSel: null,
  actionKey: '',
  revealKey: '',
  cdLast: 0,      // en son çalınan geri sayım saniyesi
  timeupAt: 0,
  avSendTimer: 0,
};

function safeJSON(s) { try { return JSON.parse(s); } catch (e) { return null; } }
function saveSession() {
  localStorage.setItem('anv_token', S.token);
  localStorage.setItem('anv_code', S.code);
}
function clearSession() {
  S.token = ''; S.code = ''; S.state = null;
  localStorage.removeItem('anv_token'); localStorage.removeItem('anv_code');
}

/* ================= ses (Web Audio ile üretilir, dosya yok) ================= */
const Snd = {
  ctx: null, master: null, noiseBuf: null,
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.55;
      this.master.connect(this.ctx.destination);
      const len = this.ctx.sampleRate;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  },
  tone(f, t0, dur, o = {}) {
    const c = this.ctx, osc = c.createOscillator(), g = c.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(f, t0);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + dur);
    const v = o.vol == null ? 0.25 : o.vol;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(o.out || this.master);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  },
  noise(t0, dur, o = {}) {
    const c = this.ctx, src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = this.noiseBuf;
    f.type = o.type || 'bandpass'; f.frequency.value = o.freq || 1500; f.Q.value = o.q || 1;
    const v = o.vol == null ? 0.3 : o.vol;
    g.gain.setValueAtTime(v, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(o.out || this.master);
    src.start(t0, Math.random() * 0.5); src.stop(t0 + dur + 0.05);
  },
  play(name, arg) {
    if (!S.sound) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.01;
    switch (name) {
      case 'myturn':
        this.tone(523, t, 0.14, { type: 'triangle', vol: 0.3 }); this.tone(659, t + 0.11, 0.14, { type: 'triangle', vol: 0.3 });
        this.tone(784, t + 0.22, 0.14, { type: 'triangle', vol: 0.3 }); this.tone(1047, t + 0.33, 0.4, { type: 'triangle', vol: 0.3 });
        break;
      case 'turn': this.tone(587, t, 0.18, { type: 'triangle', vol: 0.16 }); this.tone(784, t + 0.14, 0.3, { type: 'triangle', vol: 0.16 }); break;
      case 'blip': this.tone(880, t, 0.07, { type: 'square', vol: 0.05 }); break;
      case 'tap': this.tone(1200, t, 0.04, { type: 'triangle', vol: 0.08 }); break;
      case 'count': { // son 5 saniye: her saniye yükselen bip; arg = {n, loud}
        const n = arg.n, v = arg.loud ? 0.34 : 0.16;
        const f = [0, 1175, 1047, 932, 831, 740][n] || 740;
        this.tone(f, t, 0.16, { type: 'square', vol: v * 0.45 });
        this.tone(f / 2, t, 0.2, { type: 'triangle', vol: v });
        if (n <= 3) this.tone(f, t + 0.18, 0.1, { type: 'square', vol: v * 0.3 });
        break;
      }
      case 'timeup': {
        const v = arg && arg.loud ? 0.22 : 0.1;
        this.tone(220, t, 0.55, { type: 'sawtooth', to: 110, vol: v });
        this.tone(233, t, 0.55, { type: 'sawtooth', to: 116, vol: v * 0.8 });
        break;
      }
      case 'yes': this.tone(660, t, 0.1, { type: 'triangle', vol: 0.18 }); this.tone(990, t + 0.08, 0.18, { type: 'triangle', vol: 0.18 }); break;
      case 'no': this.tone(330, t, 0.12, { type: 'square', vol: 0.08 }); this.tone(220, t + 0.1, 0.22, { type: 'square', vol: 0.08 }); break;
      case 'maybe': this.tone(520, t, 0.1, { type: 'triangle', vol: 0.15 }); this.tone(470, t + 0.1, 0.1, { type: 'triangle', vol: 0.15 }); this.tone(520, t + 0.2, 0.16, { type: 'triangle', vol: 0.15 }); break;
      case 'deal': // kartlar karılır ve alınlara yapışır
        for (let i = 0; i < 7; i++) this.noise(t + i * 0.07, 0.05, { vol: 0.22, freq: 2600 + i * 150 });
        this.tone(140, t + 0.6, 0.18, { vol: 0.4, to: 70 });
        this.noise(t + 0.6, 0.12, { vol: 0.3, freq: 600, type: 'lowpass' });
        [392, 523, 659].forEach((f, i) => this.tone(f, t + 0.8 + i * 0.09, 0.2, { type: 'triangle', vol: 0.14 }));
        break;
      case 'guessmode': this.tone(300, t, 0.35, { type: 'triangle', to: 900, vol: 0.12 }); break;
      case 'leave': this.tone(600, t, 0.12, { vol: 0.1 }); this.tone(400, t + 0.1, 0.2, { vol: 0.1 }); break;
      case 'tick': this.tone(1300, t, 0.035, { type: 'square', vol: 0.05 }); break;
      case 'flip': this.noise(t, 0.07, { vol: 0.25, freq: 3200 }); break;
      case 'unflip': this.noise(t, 0.05, { vol: 0.18, freq: 1800 }); break;
      case 'drum': {
        this.tone(110, t, 0.3, { vol: 0.4, to: 60 });
        let tt = 0, gap = 0.13;
        while (tt < 2.45) {
          this.noise(t + tt, 0.06, { vol: 0.18 + tt * 0.1, freq: 1700, q: 0.7 });
          tt += gap; gap = Math.max(0.035, gap * 0.93);
        }
        this.tone(90, t + 2.55, 0.4, { vol: 0.5, to: 50 });
        this.noise(t + 2.55, 0.7, { vol: 0.35, freq: 6000, type: 'highpass' });
        break;
      }
      case 'fanfare':
        [523, 659, 784].forEach((f, i) => this.tone(f, t + i * 0.12, 0.2, { type: 'triangle', vol: 0.22 }));
        [523, 659, 784, 1047].forEach(f => this.tone(f, t + 0.4, 0.8, { type: 'triangle', vol: 0.14 }));
        break;
      case 'inflate': this.tone(160, t, 0.95, { type: 'sawtooth', to: 900, vol: 0.06 }); break;
      case 'pop':
        this.noise(t, 0.35, { vol: 0.9, freq: 900, type: 'lowpass' });
        this.tone(320, t, 0.22, { to: 50, vol: 0.45 });
        this.tone(300, t + 0.45, 0.25, { type: 'triangle', to: 240, vol: 0.15 });
        this.tone(240, t + 0.7, 0.45, { type: 'triangle', to: 160, vol: 0.15 });
        break;
      case 'chime': this.tone(784, t, 0.4, { vol: 0.15 }); this.tone(988, t + 0.12, 0.4, { vol: 0.15 }); this.tone(1175, t + 0.24, 0.7, { vol: 0.15 }); break;
      case 'react': this.tone(700, t, 0.09, { vol: 0.07, to: 1100 }); break;
      case 'join': this.tone(600, t, 0.1, { vol: 0.1 }); this.tone(900, t + 0.08, 0.15, { vol: 0.1 }); break;
    }
  },
};

/* ---------- arka plan müziği (isteğe bağlı, kendiliğinden üretilir) ---------- */
const Music = {
  timer: null, next: 0, step: 0, gain: null,
  start() {
    if (!S.music || !S.sound || this.timer) return;
    Snd.unlock();
    if (!Snd.ctx) return;
    if (!this.gain) { this.gain = Snd.ctx.createGain(); this.gain.gain.value = 0.5; this.gain.connect(Snd.master); }
    this.next = Snd.ctx.currentTime + 0.1; this.step = 0;
    this.timer = setInterval(() => this.tick(), 50);
  },
  stop() { clearInterval(this.timer); this.timer = null; },
  sync() { if (S.music && S.sound) this.start(); else this.stop(); },
  tick() {
    const c = Snd.ctx;
    if (!c || c.state !== 'running') return;
    if (this.next < c.currentTime) this.next = c.currentTime + 0.05; // sekme arka plandaydıysa toparlan
    while (this.next < c.currentTime + 0.3) { this.note(this.step, this.next); this.next += 60 / 100 / 2; this.step++; }
  },
  note(i, t) {
    const chords = [[48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50]]; // Do – La m – Fa – Sol
    const ch = chords[Math.floor(i / 8) % 4], beat = i % 8, out = this.gain;
    const mf = m => 440 * Math.pow(2, (m - 69) / 12);
    if (beat === 0 || beat === 4) Snd.tone(mf(ch[0] - 12), t, 0.55, { type: 'triangle', vol: 0.13, out });
    Snd.tone(mf(ch[[0, 1, 2, 1, 2, 1, 0, 1][beat]] + 12), t, 0.25, { vol: 0.045, out });
    if (beat % 2 === 0 && Math.random() < 0.35) {
      const pent = [72, 74, 76, 79, 81];
      Snd.tone(mf(pent[Math.floor(Math.random() * pent.length)]), t, 0.4, { type: 'triangle', vol: 0.035, out });
    }
    if (beat % 2 === 1) Snd.noise(t, 0.025, { vol: 0.025, freq: 8000, type: 'highpass', out });
  },
};
document.addEventListener('pointerdown', () => { Snd.unlock(); Music.sync(); }, { passive: true });
function vibrate(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* yoksay */ } }

/* ================= ağ (net.js: tarayıcılar arası, sunucusuz) ================= */
function handle(j) {
  if (!j.ok) {
    if (j.fatal) sessionLost('Oturum sona erdi');
    else if (j.error) toast(j.error);
  }
  return j;
}
async function api(path, body) {
  return handle(await (path === '/api/join' ? Net.join(body) : Net.action(body)));
}
function act(type, extra) { return api('/api/action', Object.assign({ token: S.token, type }, extra || {})); }

Net.on({
  state(s) { $('#conn').classList.add('hidden'); onState(s); },
  fx(fx) { onFx(fx); },
  status(up) { $('#conn').classList.toggle('hidden', up); },
  lost(msg) { sessionLost(msg); },
});

/* davet: telefonda paylaşım menüsü, desteklenmiyorsa linki kopyala */
async function shareRoom() {
  const url = roomUrl(S.code);
  if (navigator.share) {
    try { await navigator.share({ title: 'Alnımda Ne Var?', text: `Alnımda Ne Var? oyununa katıl! Oda kodu: ${S.code}`, url }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); toast('Davet linki kopyalandı'); }
  catch (e) { prompt('Davet linkini kopyala:', url); }
}

function connect() { Net.subscribe(S.token); }

function roomUrl(code) { return location.origin + location.pathname + (code ? '?room=' + code : ''); }

function sessionLost(msg) {
  Net.reset();
  clearSession();
  $('#conn').classList.add('hidden');
  showScreen('home');
  hideLayers();
  history.replaceState(null, '', roomUrl(''));
  if (msg) toast(msg);
}

async function join(create) {
  const name = $('#nameInput').value.trim();
  if (!name) { toast('Önce adını yaz'); $('#nameInput').focus(); return; }
  const code = $('#codeInput').value.trim().toUpperCase();
  if (!create && code.length !== 4) { toast('4 harfli oda kodunu yaz'); $('#codeInput').focus(); return; }
  S.name = name;
  localStorage.setItem('anv_name', name);
  localStorage.setItem('anv_avatar', JSON.stringify(S.avatar));
  Snd.unlock();
  if (S.joining) return;
  S.joining = true;
  for (const b of ['#createBtn', '#joinBtn']) $(b).disabled = true;
  toast(create ? 'Oda kuruluyor…' : 'Odaya bağlanılıyor…');
  let r;
  try { r = await api('/api/join', { token: S.token, name, avatar: S.avatar, code, create }); }
  finally { S.joining = false; for (const b of ['#createBtn', '#joinBtn']) $(b).disabled = false; }
  if (!r.ok) return;
  S.token = r.token; S.code = r.code;
  saveSession();
  history.replaceState(null, '', roomUrl(r.code));
  connect();
}

/* ================= durum ================= */
function me() { return S.state && S.state.players.find(p => p.id === S.state.you); }
function playerById(id) { return S.state && S.state.players.find(p => p.id === id); }
function isHost() { return S.state && S.state.hostId === S.state.you; }

function onState(s) {
  const prev = S.state;
  S.state = s;
  S.code = s.code;
  S.prevRecvAt = S.recvAt;
  S.recvAt = performance.now();
  sounds(prev, s);

  const g = s.game;
  if (!g || g.turnPid !== s.you || g.reveal || s.phase !== 'playing') { S.guessMode = false; S.guessSel = null; }

  if (s.phase === 'lobby') { showScreen('lobby'); hideLayers(); renderLobby(); }
  else { showScreen('game'); $('#customLayer').classList.add('hidden'); $('#cardsLayer').classList.add('hidden'); renderGame(); }
}

function sounds(prev, s) {
  if (!prev) return;
  if (s.players.length > prev.players.length) Snd.play('join');
  else if (s.players.length < prev.players.length) Snd.play('leave');
  const g = s.game, pg = prev.game;
  if (s.phase === 'playing' && g) {
    const newRound = prev.phase !== 'playing' || !pg || s.round !== prev.round;
    if (newRound) Snd.play('deal');
    const turnChanged = newRound || g.turnPid !== pg.turnPid || (pg.reveal && !g.reveal) ||
      (g.turnLeft !== null && pg.turnLeft !== null && g.turnLeft > pg.turnLeft + 1500);
    if (turnChanged) {
      // önceki sıra süre dolduğu için bittiyse bunu duyur
      if (!newRound && pg.turnLeft !== null && !pg.reveal && pg.turnLeft - (S.recvAt - S.prevRecvAt) < 1500 &&
          performance.now() - S.timeupAt > 2000) {
        Snd.play('timeup', { loud: pg.turnPid === s.you });
        S.timeupAt = performance.now();
      }
      S.cdLast = 0;
      if (!g.reveal && g.turnPid) {
        setTimeout(() => {
          if (!S.state || !S.state.game || S.state.game.turnPid !== g.turnPid) return;
          if (g.turnPid === s.you) { Snd.play('myturn'); vibrate([60, 40, 60]); }
          else Snd.play('turn');
          turnSplash(g.turnPid);
        }, newRound ? 1100 : 0);
      }
    }
    if (pg && g.turnPid === pg.turnPid) {
      let last = null;
      for (const p of s.players) {
        const o = prev.players.find(x => x.id === p.id);
        if (p.answer && (!o || o.answer !== p.answer)) last = p.answer;
      }
      if (last) { Snd.play(last); if (g.turnPid === s.you) vibrate(25); }
    }
  }
  if (s.phase === 'roundEnd' && prev.phase !== 'roundEnd') setTimeout(() => Snd.play('chime'), 300);
  if (s.phase === 'gameOver' && prev.phase !== 'gameOver') { Snd.play('fanfare'); confetti(4000); }
}

/* sıra değişince ekranın ortasından geçen büyük şerit */
let splashTimer;
function turnSplash(pid) {
  const s = S.state, p = playerById(pid);
  if (!p || $('#game').classList.contains('hidden')) return;
  const mine = pid === s.you;
  const el = $('#turnSplash');
  el.style.setProperty('--tc', mine ? 'var(--accent)' : COLORS[normAv(p.avatar).c]);
  el.innerHTML = `${puppetHTML(p, mine ? '?' : cardFor(p), { cls: 'talking' })}
    <div class="ts-band">${mine ? '🎤 SIRA SENDE!' : `🎤 ${esc(p.name)} soruyor`}
    <small>${mine ? 'Alnındaki kart hakkında soru sor' : 'Onun sorusunu cevapla'}</small><small>⏭ ${nextText()}</small></div>`;
  el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  clearTimeout(splashTimer);
  splashTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

function onFx(fx) {
  if (fx.type === 'react') {
    floatEmoji(fx.emoji, fx.pid);
    if (fx.pid !== S.state?.you) Snd.play('react');
  }
}

/* ================= ekranlar ================= */
function showScreen(id) {
  if ($('#' + id).classList.contains('hidden')) window.scrollTo(0, 0); // yeni ekran baştan başlasın
  for (const s of ['home', 'lobby', 'game']) $('#' + s).classList.toggle('hidden', s !== id);
  if (id === 'home') placeCustomizer('home');
}
function hideLayers() { for (const id of ['revealLayer', 'roundLayer', 'overLayer', 'menuLayer']) $('#' + id).classList.add('hidden'); }

/* kartın resmi: emoji ya da (Ünlüler ve Dizi Karakterleri paketlerinde) fotoğraf */
function picHTML(c) {
  return c.img && /^(diziler\/)?[a-z0-9-]+\.jpg$/.test(c.img)
    ? `<span class="e ph" style="background-image:url(${c.img.includes('/') ? '' : 'unluler/'}${c.img})"></span>` : `<span class="e">${esc(c.e)}</span>`;
}

/* kartın adı, varsa altında dizisi */
function nameHTML(c) {
  return `<span class="n">${esc(c.n)}${c.d ? `<small>${esc(c.d)}</small>` : ''}</span>`;
}

function puppetHTML(p, card, extra) {
  const a = normAv(p.avatar);
  let cardHTML = '';
  if (card === '?') cardHTML = '<div class="pcard unknown">?</div>';
  else if (card) cardHTML = `<div class="pcard">${picHTML(card)}<span class="n">${esc(card.n)}</span></div>`;
  const hat = (extra && extra.hat) || HATS[a.h] || '';
  const acc = ACCS[a.a];
  const accHTML = !acc ? '' : acc === '§bow' ? '<div class="bow"></div>' : `<div class="acc">${acc}</div>`;
  const cls = `pat-${a.p} ear-${a.k} eye-${a.e} mouth-${a.m} face-${a.f} hair-${a.s} brow-${a.q}`;
  return `<div class="puppet ${cls} ${card ? '' : 'nocard'} ${(extra && extra.cls) || ''}" style="--c:${COLORS[a.c]};--h:${HAIR_COLORS[a.r]}">
    <div class="ears"></div>
    ${hat ? `<div class="hat">${hat}</div>` : ''}
    ${cardHTML}
    <div class="head"><div class="hair"></div><div class="brow"></div><div class="eyes"><i></i><i></i></div><div class="mouth"></div><div class="face"></div></div>
    ${accHTML}
  </div>`;
}

function cardFor(p) {
  const g = S.state.game;
  if (!g) return null;
  if (p.card !== null && p.card !== undefined) return g.board[p.card];
  if (p.status && p.status !== 'spect') return '?';
  return null;
}

/* ---------- giriş ---------- */
function renderHome() { syncCustomizer(); }

/* ---------- kukla düzenleyici (girişte ve lobide aynı öğe kullanılır) ---------- */
function curLabel(c, i) {
  if (c.type === 'color') return `<i class="sw" style="background:${c.colors[i]}"></i>`;
  const it = c.items[i];
  if (c.type === 'emoji') return it === '§bow' ? 'Papyon' : (it || 'Yok');
  return esc(it);
}
function optsHTML(c, a) {
  if (c.type === 'color') {
    return c.colors.map((col, i) => `<button class="opt sw-opt" data-av="${c.k}" data-i="${i}" style="--c:${col}" aria-label="renk ${i + 1}"></button>`).join('');
  }
  if (c.type === 'emoji') {
    return c.items.map((it, i) => `<button class="opt emo" data-av="${c.k}" data-i="${i}" title="${it === '§bow' ? 'Papyon' : ''}">${
      it === '§bow' ? '<span class="bow solo"></span>' : (it || '<span class="none">∅</span>')}</button>`).join('');
  }
  return c.items.map((name, i) => {
    const av = { c: a.c, r: a.r, [c.k]: i };
    return `<button class="opt pv" data-av="${c.k}" data-i="${i}"><span class="mp">${puppetHTML({ avatar: av }, null)}</span><small>${esc(name)}</small></button>`;
  }).join('');
}
function buildCustomizer() {
  const el = $('#customizer');
  el.innerHTML = `<div class="cust-top"><div class="av-preview mini-prev"></div>
      <div class="cust-top-txt"><b>Kuklanı süsle</b><small>Kategoriye dokun, aç-kapa</small></div>
      <button class="btn dice" id="avRandom" type="button">🎲 Rastgele</button></div>` +
    CATS.map(c => `<details class="cat" name="cust" data-cat="${c.k}">
      <summary><span class="ico">${c.ico}</span><span class="nm">${c.name}</span><span class="cur"></span><span class="chev">▾</span></summary>
      <div class="opts ${c.type} ${c.zoom ? 'zoom' : ''}" data-opts="${c.k}"></div></details>`).join('');
  // aynı anda tek kategori açık kalsın (akordeon)
  el.addEventListener('toggle', e => {
    if (e.target.open) $$('#customizer details.cat').forEach(d => { if (d !== e.target) d.open = false; });
  }, true);
  S.custBuiltC = -1;
}
function syncCustomizer() {
  const a = S.avatar = normAv(S.avatar);
  const tint = a.c + '|' + a.r; // önizlemeler bu renklerle çizilir
  const rebuild = S.custBuiltC !== tint;
  for (const c of CATS) {
    const box = document.querySelector(`[data-opts="${c.k}"]`);
    if (!box) continue;
    if (rebuild || !box.childElementCount) box.innerHTML = optsHTML(c, a);
    for (const b of box.children) b.classList.toggle('on', +b.dataset.i === a[c.k]);
    document.querySelector(`[data-cat="${c.k}"] .cur`).innerHTML = curLabel(c, a[c.k]);
  }
  S.custBuiltC = tint;
  $('#homePuppet').innerHTML = puppetHTML({ avatar: a }, '?', { cls: 'big' });
  for (const el of $$('.av-preview')) el.innerHTML = puppetHTML({ avatar: a }, null);
}
function placeCustomizer(where) {
  const el = $('#customizer'), slot = where === 'home' ? $('#homeCustSlot') : $('#modalCustSlot');
  if (el.parentElement !== slot) slot.appendChild(el);
}
function setAvatar(k, i) {
  S.avatar[k] = i;
  avatarChanged();
}
function avatarChanged() {
  localStorage.setItem('anv_avatar', JSON.stringify(S.avatar));
  syncCustomizer();
  Snd.play('tap');
  // oyundayken değişikliği sunucuya da gönder (kısa bekleme ile)
  if (S.token && S.state) {
    clearTimeout(S.avSendTimer);
    S.avSendTimer = setTimeout(() => api('/api/join', { token: S.token, code: S.code, name: S.name, avatar: S.avatar }), 300);
  }
}
function randomAvatar() {
  const a = {};
  for (const c of CATS) {
    const n = (c.colors || c.items).length;
    // yüz ve eşya için "yok" seçeneği daha sık gelsin, kukla fazla kalabalık olmasın
    a[c.k] = 'fakshq'.includes(c.k) && Math.random() < 0.4 ? 0 : Math.floor(Math.random() * n);
  }
  S.avatar = a;
  avatarChanged();
}

/* ---------- lobi ---------- */
function renderLobby() {
  const s = S.state, host = isHost();
  $('#lobbyCode').textContent = s.code;
  $('#playerCount').textContent = `(${s.players.length}/8)`;
  $('#lobbyPlayers').innerHTML = s.players.map(p => `
    <div class="lp ${p.online ? '' : 'off'}">
      ${p.id === s.hostId ? '<span class="crown" title="Oda sahibi">👑</span>' : ''}
      ${host && p.id !== s.you ? `<button class="kick" data-kick="${p.id}" title="Çıkar">✕</button>` : ''}
      ${puppetHTML(p, null)}
      <div class="nm">${esc(p.name)}${p.id === s.you ? ' (sen)' : ''}</div>
      ${p.online ? '' : '<div class="muted">bağlı değil</div>'}
      ${p.id === s.you ? '<button class="edit-av" data-open="custom" title="Kuklanı düzenle">✏️ Düzenle</button>' : ''}
    </div>`).join('');

  $('#hostNote').textContent = host ? '' : '(oda sahibi seçer)';
  const packs = S.info ? S.info.packs : [];
  $('#packList').innerHTML = packs.map(pk => `<button class="pack ${s.settings.packs.includes(pk.key) ? 'on' : ''}" data-pack="${pk.key}" ${host ? '' : 'disabled'}>${pk.emoji} ${esc(pk.name)} <span class="cnt">${pk.count}</span></button>`).join('');

  fillSelect('#setRounds', [1, 2, 3, 4, 5, 6, 8, 10].map(v => [v, v + ' tur']), s.settings.rounds, host);
  fillSelect('#setTime', (S.info ? S.info.turnTimes : [0, 60]).map(v => [v, v ? v + ' sn' : 'Süresiz']), s.settings.turnTime, host);
  const bs = s.settings.boardSize || 24;
  fillSelect('#setBoard', (S.info && S.info.boardSizes ? S.info.boardSizes : [24]).map(v => [v, v === 24 ? '24 (standart)' : String(v)]), bs, host);
  $('#poolNote').textContent = s.pool < bs
    ? `Seçili paketlerde ${s.pool} kart var, tahtada ${s.pool} kart olacak. Daha fazlası için paket ekle.`
    : `Seçili paketlerde ${s.pool} kart var. Her turda tahtaya rastgele ${bs} tanesi gelir.`;

  const online = s.players.filter(p => p.online).length;
  $('#startBtn').classList.toggle('hidden', !host);
  $('#startBtn').disabled = online < 2;
  $('#startNote').textContent = online < 2
    ? 'Başlamak için en az 2 oyuncu gerekli — eşinin katılmasını bekle 💛'
    : (host ? 'Herkes hazırsa başlat!' : 'Oda sahibinin başlatması bekleniyor…');
}

/* lobide kategorilerin içeriğini gösterir (seçimi değiştirmez) */
function openCards() {
  const sel = $('#cardsPack');
  sel.innerHTML = S.info.packs.map(p => `<option value="${p.key}">${p.emoji} ${esc(p.name)} (${p.count})</option>`).join('');
  sel.value = S.state.settings.packs[0];
  renderCards();
}
function renderCards() {
  $('#cardsGrid').innerHTML = ANV_PACKS[$('#cardsPack').value].cards
    .map(c => `<div class="card">${picHTML(c)}${nameHTML(c)}</div>`).join('');
  $('#cardsGrid').scrollTop = 0;
}

function fillSelect(sel, opts, val, enabled) {
  const el = $(sel);
  const html = opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
  if (el.dataset.html !== html) { el.innerHTML = html; el.dataset.html = html; }
  if (!opts.some(([v]) => v === val)) {
    el.insertAdjacentHTML('beforeend', `<option value="${val}">${val}</option>`); el.dataset.html = '';
  }
  el.value = String(val);
  el.disabled = !enabled;
}

function sendSettings(patch) {
  const s = Object.assign({}, S.state.settings, patch);
  act('settings', { settings: s });
}

/* ---------- oyun ---------- */
function colorOf(p) { return COLORS[normAv(p && p.avatar).c]; }

function renderGame() {
  const s = S.state, g = s.game;
  if (!g) return;
  $('#roundInfo').textContent = `Tur ${s.round}/${s.settings.rounds}`;
  $('#menuCode').textContent = s.code;
  $('#soundBtn').textContent = S.sound ? '🔊' : '🔇';
  $('#menuLobby').classList.toggle('hidden', !isHost());
  $('#menuMusic').textContent = S.music ? '🎵 Müzik: Açık' : '🎵 Müzik: Kapalı';
  const mine = s.phase === 'playing' && g.turnPid === s.you && !g.reveal;
  $('#game').classList.toggle('myturn', mine);
  renderTurnChip();
  renderSeats();
  renderBanner();
  renderBoard();
  renderActions();
  renderReactions();
  $('#logBox').innerHTML = g.log.slice().reverse().slice(0, 4).map(l => `<div>${esc(l)}</div>`).join('');
  renderReveal();
  renderRoundEnd();
  renderGameOver();
}

/* sıra bitince kime geçecek */
function nextText() {
  const s = S.state, g = s.game, n = g && playerById(g.nextPid);
  if (!n) return '';
  if (n.id === g.turnPid) return n.id === s.you ? 'Sıra yine sende kalacak' : `Sıra yine ${esc(n.name)} oyuncusunda kalacak`;
  return n.id === s.you ? 'Sonraki: <b>SEN</b>, hazırlan!' : `Sonraki: <b>${esc(n.name)}</b>`;
}

/* üst çubukta her zaman görünen "sıra kimde" etiketi */
function renderTurnChip() {
  const s = S.state, g = s.game, chip = $('#turnChip');
  const tp = playerById(g.turnPid);
  chip.className = 'turn-chip';
  if (s.phase !== 'playing' || !tp) { chip.innerHTML = 'Tur bitti'; return; }
  if (g.turnPid === s.you) { chip.classList.add('mine'); chip.innerHTML = '🎤 SIRA SENDE'; return; }
  chip.style.setProperty('--tc', colorOf(tp));
  chip.innerHTML = `<i class="tdot"></i>Sıra: <b>${esc(tp.name)}</b>`;
}

function renderSeats() {
  const s = S.state, g = s.game;
  const box = $('#seats');
  box.classList.toggle('playing', s.phase === 'playing' && !!g.turnPid);
  // oyuncular masada sıra düzeninde dizilir
  const pos = p => { const i = (s.order || []).indexOf(p.id); return i < 0 ? 99 : i; };
  box.innerHTML = s.players.slice().sort((a, b) => pos(a) - pos(b)).map(p => {
    const next = s.phase === 'playing' && g.nextPid === p.id && g.nextPid !== g.turnPid;
    const active = g.turnPid === p.id && s.phase === 'playing';
    const badge = p.status === 'won' ? '✅' : p.status === 'spect' ? '👀' : '';
    const sub = s.phase === 'playing' && p.status === 'playing'
      ? `${p.score} puan · ${p.left} kart`
      : `${p.score + (s.phase === 'playing' ? p.pts : 0)} puan`;
    return `<div class="seat ${active ? 'active' : ''} ${p.online ? '' : 'off'} ${p.status || ''} ${p.id === s.you ? 'me' : ''}" data-seat="${p.id}" style="--tc:${colorOf(p)}">
      ${active ? `<div class="turn-tag">${p.id === s.you ? '🎤 SEN' : '🎤 SORUYOR'}</div>` : ''}
      ${p.answer && !active ? `<div class="bubble ${p.answer}">${ANSWERS[p.answer]}</div>` : ''}
      ${badge ? `<span class="badge">${badge}</span>` : ''}
      ${puppetHTML(p, cardFor(p), { cls: active ? 'talking' : '' })}
      <div class="nm">${esc(p.name)}</div>
      <div class="sc">${sub}</div>
      ${next ? '<div class="next-tag">⏭ SONRAKİ</div>' : ''}
    </div>`;
  }).join('');
}

function renderBanner() {
  const s = S.state, g = s.game, m = me();
  const b = $('#banner');
  const tp = playerById(g.turnPid);
  let text = '';
  const mine = s.phase === 'playing' && g.turnPid === s.you;
  b.classList.toggle('mine', mine);
  b.classList.toggle('other', s.phase === 'playing' && !mine && !!tp && !g.reveal);
  if (tp) b.style.setProperty('--tc', colorOf(tp));
  if (s.phase !== 'playing') text = 'Tur bitti!';
  else if (g.reveal) text = '🥁 Tahmin zamanı…';
  else if (mine) {
    text = S.guessMode
      ? '🎯 Alnındaki kart hangisi? Tahtadan seç!'
      : `<span class="big-turn">🎤 SIRA SENDE!</span>Alnındaki kart hakkında sesli bir evet/hayır sorusu sor.<small>${m.turns}. sıran · cevaba göre kartları ele, sonra tahmin et ya da sırayı bitir</small>`;
  } else if (tp) {
    const st = m && m.status;
    const extra = st === 'won' ? 'Sen kartını bildin, artık cevaplamaya devam 😊'
      : st === 'spect' ? 'Bu turu izliyorsun, sonraki turda katılırsın'
          : 'Cevap ver: sesli söyle ya da aşağıdaki butonlara bas';
    text = `<span class="big-turn">🎤 <span class="name-pill">${esc(tp.name)}</span> soruyor</span>Sıra onda, sen cevap veriyorsun<small>${extra}</small>`;
  }
  const nt = s.phase === 'playing' ? nextText() : '';
  if (nt) text += `<div class="next-line">⏭ ${nt}</div>`;
  $('#bannerText').innerHTML = text;
  $('#timerBar').parentElement.classList.toggle('hidden', !(s.phase === 'playing' && g.turnLeft !== null && !g.reveal));
  updateTimer();
}

/* süre çubuğu + son 5 saniye geri sayımı (sesli ve büyük rakamla) */
function updateTimer() {
  const s = S.state, cd = $('#countdown');
  if (!s || !s.game || s.phase !== 'playing' || s.game.turnLeft === null || s.game.reveal || $('#game').classList.contains('hidden')) {
    cd.className = 'countdown'; $('#banner').classList.remove('urgent');
    return;
  }
  const total = s.settings.turnTime * 1000;
  const left = Math.max(0, s.game.turnLeft - (performance.now() - S.recvAt));
  const bar = $('#timerBar');
  bar.style.width = (100 * left / total).toFixed(1) + '%';
  bar.classList.toggle('low', left < 10000);
  const sec = Math.ceil(left / 1000);
  const urgent = sec <= 5 && sec > 0;
  $('#banner').classList.toggle('urgent', urgent);
  if (urgent && sec !== S.cdLast) {
    S.cdLast = sec;
    const mine = s.game.turnPid === s.you;
    Snd.play('count', { n: sec, loud: mine });
    if (mine) vibrate(sec <= 3 ? 60 : 30);
    cd.textContent = sec;
    cd.className = 'countdown' + (mine ? ' mine' : '');
    void cd.offsetWidth;
    cd.classList.add('pop');
  } else if (sec === 0 && S.cdLast === 1) {
    S.cdLast = 0;
    if (performance.now() - S.timeupAt > 2000) { S.timeupAt = performance.now(); Snd.play('timeup', { loud: s.game.turnPid === s.you }); }
    cd.textContent = '⏰';
    cd.className = 'countdown';
    void cd.offsetWidth;
    cd.classList.add('pop');
  }
}
setInterval(updateTimer, 100);

function renderBoard() {
  const s = S.state, g = s.game, m = me();
  const elim = new Set(g.myElim);
  const inRound = m && m.status && m.status !== 'spect';
  const myCard = m && m.card !== null ? m.card : -1;
  // diğer oyuncuların kartlarını küçük renkli noktalarla göster
  const dots = {};
  for (const p of s.players) {
    if (p.id === s.you || p.card === null || p.card === undefined) continue;
    (dots[p.card] = dots[p.card] || []).push(colorOf(p));
  }
  const board = $('#board');
  board.classList.toggle('guessing', S.guessMode);
  board.innerHTML = g.board.map((c, i) => `
    <button class="card ${elim.has(i) ? 'down' : ''} ${S.guessSel === i ? 'sel' : ''} ${i === myCard ? 'mine' : ''}" data-i="${i}">
      ${dots[i] ? `<span class="dots">${dots[i].map(c => `<i style="background:${c}"></i>`).join('')}</span>` : ''}
      ${picHTML(c)}${nameHTML(c)}
    </button>`).join('');
  let title = 'Senin tahtan';
  if (!inRound) title = 'Tahta (izliyorsun)';
  else if (m.status === 'won') title = 'Bildin! 🎉';
  $('#boardTitle').textContent = title;
  $('#boardLeft').textContent = inRound ? `${g.board.length - elim.size}/${g.board.length} kart kaldı` : '';
}

function renderActions() {
  const s = S.state, g = s.game, m = me();
  const bar = $('#actionbar');
  let mode = 'none';
  if (s.phase === 'playing') {
    if (g.reveal) mode = 'none';
    else if (g.turnPid === s.you) mode = S.guessMode ? 'guess' : 'myturn';
    else mode = 'answer';
  }
  const key = mode + '|' + g.turnPid + '|' + (mode === 'guess' ? S.guessSel : '') + '|' + (mode === 'answer' ? (m && m.answer) : '');
  if (key === S.actionKey) return;
  S.actionKey = key;
  bar.classList.toggle('hidden', mode === 'none');
  let html = '';
  if (mode === 'myturn') {
    html = `
      <div class="row"><button class="btn primary" id="guessBtn">🎯 Tahmin Et</button><button class="btn" id="passBtn">⏭ Sırayı Bitir</button></div>`;
  } else if (mode === 'guess') {
    const c = S.guessSel !== null ? g.board[S.guessSel] : null;
    html = `
      <div class="hint">Emin misin? Yanlışsa kuklan patlar ve sıra geçer!</div>
      <div class="row"><button class="btn" id="guessCancel">✖ Vazgeç</button>
      <button class="btn primary" id="guessGo" ${c ? '' : 'disabled'}>${c ? `🎯 Ben ${esc((c.e + ' ' + c.n).trim())}!` : 'Bir kart seç'}</button></div>`;
  } else if (mode === 'answer') {
    const tp = playerById(g.turnPid);
    const a = m && m.answer;
    html = `
      <div class="hint">${tp ? esc(tp.name) + ' için cevap:' : 'Cevap:'}</div>
      <div class="row">
        <button class="btn good ${a === 'yes' ? 'sel' : ''}" data-ans="yes">✅ Evet</button>
        <button class="btn bad ${a === 'no' ? 'sel' : ''}" data-ans="no">❌ Hayır</button>
        <button class="btn ${a === 'maybe' ? 'sel' : ''}" data-ans="maybe">🤷 Bilmem</button>
      </div>`;
  }
  bar.innerHTML = `<div class="inner">${html}</div>`;
}

function renderReactions() {
  const el = $('#reactions');
  const list = S.info ? S.info.reactions : [];
  const want = list.join('');
  if (el.dataset.k === want) return;
  el.dataset.k = want;
  el.innerHTML = list.map(e => `<button class="rx" data-rx="${e}">${e}</button>`).join('');
}

function floatEmoji(emoji, pid) {
  let x = window.innerWidth / 2, y = window.innerHeight * 0.6;
  const seat = document.querySelector(`[data-seat="${pid}"]`);
  if (seat && !$('#game').classList.contains('hidden')) {
    const r = seat.getBoundingClientRect();
    x = r.left + r.width / 2; y = r.top + r.height / 2;
    if (y < 40 || y > window.innerHeight) y = window.innerHeight * 0.5;
  }
  const el = document.createElement('span');
  el.textContent = emoji;
  el.style.left = (x - 20 + (Math.random() * 30 - 15)) + 'px';
  el.style.top = (y - 20) + 'px';
  el.style.setProperty('--r', (Math.random() * 60 - 30) + 'deg');
  $('#floaters').appendChild(el);
  setTimeout(() => el.remove(), 2300);
}

/* ---------- tahmin gösterisi ---------- */
function renderReveal() {
  const s = S.state, g = s.game, layer = $('#revealLayer');
  const r = g && g.reveal;
  if (!r || s.phase !== 'playing') { layer.classList.add('hidden'); S.revealKey = ''; return; }
  const key = r.id + r.stage;
  if (key === S.revealKey) return;
  S.revealKey = key;
  layer.classList.remove('hidden');
  const p = playerById(r.pid) || { name: '?', avatar: {} };
  const c = g.board[r.idx];
  const isMe = r.pid === s.you;
  const pc = isMe ? '?' : cardFor(p);
  const pup = $('#revealPuppet'), cardEl = $('#revealCard');
  pup.className = 'reveal-puppet';
  pup.innerHTML = puppetHTML(p, pc);
  cardEl.className = 'reveal-card';
  cardEl.innerHTML = `${picHTML(c)}${nameHTML(c)}`;

  if (r.stage === 'drum') {
    $('#revealTitle').innerHTML = `🥁 ${esc(p.name)} tahmin ediyor…`;
    $('#revealSub').innerHTML = `"Alnımdaki kart… <b>${esc(c.n)}</b> mı?"`;
    Snd.play('drum');
    vibrate(30);
  } else if (r.correct) {
    cardEl.classList.add('done', 'right');
    pup.innerHTML = puppetHTML(p, c);
    pup.classList.add('cheer');
    $('#revealTitle').innerHTML = '🎉 DOĞRU! 🎉';
    $('#revealSub').innerHTML = `${esc(p.name)} +${r.points} puan${r.first ? ' <br>(turda ilk bilen bonusu dahil!)' : ''}`;
    Snd.play('fanfare');
    confetti(2600);
    if (isMe) vibrate([80, 50, 80, 50, 200]);
  } else {
    cardEl.classList.add('done', 'wrong');
    pup.classList.add('swell');
    $('#revealTitle').innerHTML = '😬 Hmm…';
    $('#revealSub').innerHTML = '';
    Snd.play('inflate');
    const k = key;
    setTimeout(() => {
      if (S.revealKey !== k) return;
      burst(pup, colorOf(p));
      $('#revealTitle').innerHTML = '<span class="pat">PAT!</span>';
      $('#revealSub').innerHTML = isMe ? 'Yanlış tahmin! Bu kartı senin için eledik.' : `Yanlış! ${esc(p.name)} ${esc(c.n)} değil.`;
      Snd.play('pop');
      vibrate(200);
    }, 950);
  }
}

function burst(container, color) {
  const cols = [color, '#fff', '#f2a541', color];
  for (let i = 0; i < 26; i++) {
    const b = document.createElement('i');
    b.className = 'bit';
    const ang = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 140;
    b.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
    b.style.setProperty('--dy', Math.sin(ang) * dist - 40 + 'px');
    b.style.setProperty('--c', cols[i % cols.length]);
    container.appendChild(b);
    setTimeout(() => b.remove(), 1000);
  }
}

/* ---------- tur sonu / oyun sonu ---------- */
function renderRoundEnd() {
  const s = S.state, g = s.game, layer = $('#roundLayer');
  if (s.phase !== 'roundEnd') { layer.classList.add('hidden'); return; }
  layer.classList.remove('hidden');
  $('#roundTitle').textContent = `Tur ${s.round} bitti!`;
  const rows = s.players.filter(p => p.status && p.status !== 'spect')
    .sort((a, b) => b.pts - a.pts || b.score - a.score);
  $('#roundList').innerHTML = rows.map(p => {
    const c = p.card !== null ? g.board[p.card] : null;
    const how = p.status === 'won' ? `${p.turns}. sırasında bildi` : 'bilemedi';
    return `<div class="rl-row">${puppetHTML(p, c)}
      <div class="info"><b>${esc(p.name)}</b><small>${c ? esc((c.e + ' ' + c.n).trim()) : ''} · ${how}</small></div>
      <div class="pts"><span class="plus">+${p.pts}</span><small>toplam ${p.score}</small></div></div>`;
  }).join('');
  const last = s.round >= s.settings.rounds;
  $('#nextBtn').textContent = last ? '🏆 Sonuçları Gör' : 'Sonraki Tur ▶';
  $('#nextBtn').classList.toggle('hidden', !isHost());
  $('#nextNote').textContent = isHost() ? '' : 'Oda sahibinin devam etmesi bekleniyor…';
}

function renderGameOver() {
  const s = S.state, layer = $('#overLayer');
  if (s.phase !== 'gameOver') { layer.classList.add('hidden'); return; }
  layer.classList.remove('hidden');
  const rows = s.players.slice().sort((a, b) => b.score - a.score);
  const top = rows.slice(0, 3);
  const order = top.length >= 2 ? [top[1], top[0], top[2]].filter(Boolean) : top;
  $('#podium').innerHTML = order.map(p => {
    const rank = rows.indexOf(p) + 1;
    return `<div class="pod p${rank}">${puppetHTML(p, null, rank === 1 ? { hat: '👑' } : null)}
      <div class="nm">${esc(p.name)}</div><div class="stand">${rank}.<br>${p.score}</div></div>`;
  }).join('');
  $('#finalList').innerHTML = rows.length > 3 ? rows.slice(3).map((p, i) => `<div class="rl-row">${puppetHTML(p, null)}
      <div class="info"><b>${i + 4}. ${esc(p.name)}</b></div><div class="pts">${p.score}</div></div>`).join('') : '';
  $('#againBtn').classList.toggle('hidden', !isHost());
  $('#againNote').textContent = isHost() ? '' : 'Oda sahibi yeni oyunu başlatabilir.';
}

/* ================= konfeti ================= */
let confettiEnd = 0, confettiParts = [];
function confetti(ms) {
  const cv = $('#confetti'), ctx = cv.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = ['#f2a541', '#e76f51', '#2a9d8f', '#e9c46a', '#8e6bb0', '#ff8fab', '#fff'];
  for (let i = 0; i < 160; i++) {
    confettiParts.push({
      x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * 0.5,
      vx: Math.random() * 4 - 2, vy: 2 + Math.random() * 4, r: Math.random() * 6.28, vr: Math.random() * 0.3 - 0.15,
      w: 6 + Math.random() * 6, h: 4 + Math.random() * 6, c: cols[i % cols.length],
    });
  }
  const running = confettiEnd > performance.now();
  confettiEnd = Math.max(confettiEnd, performance.now() + ms);
  if (running) return;
  (function frame() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const now = performance.now();
    for (const p of confettiParts) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.r += p.vr; p.vx *= 0.99;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    }
    confettiParts = confettiParts.filter(p => p.y < innerHeight + 30);
    if (now < confettiEnd || confettiParts.length) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, innerWidth, innerHeight);
    if (now > confettiEnd) confettiParts = confettiParts.filter(p => p.y < innerHeight + 30);
  })();
}

/* ================= toast ================= */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 2600);
}

/* ================= olaylar ================= */
document.addEventListener('click', e => {
  const t = e.target;
  const open = t.closest('[data-open]');
  if (open) {
    if (open.dataset.open === 'custom') { placeCustomizer('modal'); syncCustomizer(); }
    if (open.dataset.open === 'cards') openCards();
    $('#' + open.dataset.open + 'Layer').classList.remove('hidden');
    if (open.dataset.open === 'rules') $('#menuLayer').classList.add('hidden');
    return;
  }
  const closeBtn = t.closest('button[data-close]');
  if (closeBtn) { closeBtn.closest('.layer').classList.add('hidden'); return; }
  if (t.classList.contains('layer') && t.hasAttribute('data-close')) { t.classList.add('hidden'); return; }

  // kukla düzenleyici
  const av = t.closest('[data-av]');
  if (av) { setAvatar(av.dataset.av, +av.dataset.i); return; }

  // lobi
  const pack = t.closest('[data-pack]');
  if (pack && isHost()) {
    const k = pack.dataset.pack;
    let packs = S.state.settings.packs.slice();
    packs = packs.includes(k) ? packs.filter(x => x !== k) : packs.concat(k);
    if (!packs.length) { toast('En az bir paket seçili olmalı'); return; }
    sendSettings({ packs });
    return;
  }
  const kick = t.closest('[data-kick]');
  if (kick) {
    const p = playerById(kick.dataset.kick);
    if (p && confirm(`${p.name} odadan çıkarılsın mı?`)) act('kick', { pid: p.id });
    return;
  }

  // oyun tahtası
  const card = t.closest('.card');
  if (card && S.state && S.state.phase === 'playing') {
    const i = +card.dataset.i, g = S.state.game, m = me();
    if (S.guessMode) {
      S.guessSel = S.guessSel === i ? null : i;
      Snd.play('blip');
      renderBoard(); renderActions();
      return;
    }
    if (!m || !m.status || m.status === 'spect') { toast('Bu turu izliyorsun'); return; }
    if (m.status !== 'playing') return;
    const down = !g.myElim.includes(i);
    g.myElim = down ? g.myElim.concat(i) : g.myElim.filter(x => x !== i);
    Snd.play(down ? 'flip' : 'unflip');
    renderBoard();
    act('elim', { idx: i, down });
    return;
  }

  const ans = t.closest('[data-ans]');
  if (ans) {
    const m = me();
    act('answer', { value: m && m.answer === ans.dataset.ans ? null : ans.dataset.ans });
    return;
  }
  const rx = t.closest('[data-rx]');
  if (rx) { act('react', { emoji: rx.dataset.rx }); return; }

  switch (t.closest('button') && t.closest('button').id) {
    case 'createBtn': join(true); break;
    case 'joinBtn': join(false); break;
    case 'shareBtn': shareRoom(); break;
    case 'startBtn': act('start'); break;
    case 'guessBtn': Snd.play('guessmode'); S.guessMode = true; S.guessSel = null; S.actionKey = ''; renderBanner(); renderBoard(); renderActions(); break;
    case 'guessCancel': S.guessMode = false; S.guessSel = null; S.actionKey = ''; renderBanner(); renderBoard(); renderActions(); break;
    case 'guessGo': if (S.guessSel !== null) act('guess', { idx: S.guessSel }); break;
    case 'passBtn': act('pass'); break;
    case 'nextBtn': act('next'); break;
    case 'againBtn': act('lobby'); break;
    case 'menuLobby': if (confirm('Oyun bitirilip herkes lobiye dönsün mü?')) { $('#menuLayer').classList.add('hidden'); act('lobby'); } break;
    case 'menuLeave': case 'lobbyLeave': case 'roundLeave': case 'overLeave': leave(); break;
    case 'soundBtn':
      S.sound = !S.sound; localStorage.setItem('anv_sound', S.sound ? '1' : '0');
      $('#soundBtn').textContent = S.sound ? '🔊' : '🔇';
      if (S.sound) Snd.play('blip');
      Music.sync();
      break;
    case 'menuMusic':
      S.music = !S.music; localStorage.setItem('anv_music', S.music ? '1' : '0');
      if (S.music && !S.sound) { S.sound = true; localStorage.setItem('anv_sound', '1'); $('#soundBtn').textContent = '🔊'; }
      $('#menuMusic').textContent = S.music ? '🎵 Müzik: Açık' : '🎵 Müzik: Kapalı';
      Music.sync();
      break;
    case 'avRandom': randomAvatar(); break;
    case 'fsBtn': case 'fsBtn2': toggleFullscreen(); break;
  }
});

/* ================= tam ekran ================= */
function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement; }
function toggleFullscreen() {
  const d = document, el = d.documentElement;
  if (fsElement()) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
  const req = el.requestFullscreen || el.webkitRequestFullscreen;
  const help = () => toast('Bu tarayıcı tam ekranı desteklemiyor. iPhone\'da: Paylaş → "Ana Ekrana Ekle", sonra oradan aç.');
  if (!req) { help(); return; }
  try {
    const r = req.call(el, { navigationUI: 'hide' });
    if (r && r.then) r.catch(help);
  } catch (e) { help(); }
}
function updateFsIcons() {
  const on = !!fsElement();
  for (const b of $$('.fs-btn')) { b.innerHTML = on ? ICON_FS_EXIT : ICON_FS; b.title = on ? 'Tam ekrandan çık' : 'Tam ekran'; }
}
document.addEventListener('fullscreenchange', updateFsIcons);
document.addEventListener('webkitfullscreenchange', updateFsIcons);

/* alttaki sabit panelin yüksekliğini sayfaya bildir (içerik altında kalmasın) */
if (window.ResizeObserver) {
  new ResizeObserver(() => document.documentElement.style.setProperty('--dock-h', $('#dock').offsetHeight + 'px')).observe($('#dock'));
}

async function leave() {
  const q = Net.isHost
    ? 'Oyun senin cihazında çalışıyor. Çıkarsan oda kapanır ve herkes ana menüye döner. Emin misin?'
    : 'Odadan çıkmak istediğine emin misin?';
  if (!confirm(q)) return;
  await act('leave');
  sessionLost();
}

document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (e.target.id === 'codeInput') join(false);
  else if (e.target.id === 'nameInput') ($('#codeInput').value.trim().length === 4 ? join(false) : join(true));
});

document.addEventListener('change', e => {
  if (e.target.id === 'cardsPack') { renderCards(); return; }
  if (!isHost()) return;
  if (e.target.id === 'setRounds') sendSettings({ rounds: +e.target.value });
  if (e.target.id === 'setTime') sendSettings({ turnTime: +e.target.value });
  if (e.target.id === 'setBoard') sendSettings({ boardSize: +e.target.value });
});

$('#connQuit').addEventListener('click', () => {
  if (confirm('Odadan ayrılıp ana menüye dönülsün mü?')) sessionLost();
});

$('#codeInput').addEventListener('input', e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, ''); });

/* ================= başlangıç ================= */
(async function init() {
  $('#nameInput').value = S.name;
  buildCustomizer();
  updateFsIcons();
  const urlRoom = (new URLSearchParams(location.search).get('room') || '').toUpperCase().slice(0, 4);
  if (urlRoom) $('#codeInput').value = urlRoom;
  S.info = Net.info();
  renderHome();

  if (S.token && S.code && (!urlRoom || urlRoom === S.code)) {
    $('#conn').classList.remove('hidden');
    const r = await Net.join({ token: S.token, code: S.code, resumeOnly: true });
    $('#conn').classList.add('hidden');
    if (r && r.ok) { S.code = r.code; saveSession(); connect(); return; }
    if (r && r.gone) clearSession();
    else { $('#codeInput').value = S.code; if (r && r.error) toast(r.error); }
  }
  showScreen('home');
  if (urlRoom && !S.name) $('#nameInput').focus();
})();
