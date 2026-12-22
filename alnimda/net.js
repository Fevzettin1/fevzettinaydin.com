/* Alnımda Ne Var? — ağ katmanı (sunucusuz).
 * Odayı kuran cihaz "ev sahibi" olur: oyun motoru (engine.js) onun tarayıcısında çalışır ve
 * PeerJS'in ücretsiz eşleştirme sunucusunda "alnimda-ne-var-…-KOD" adıyla kayıt olur.
 * Katılanlar bu ada WebRTC veri kanalıyla bağlanır. Mesajlar:
 *   katılan -> ev sahibi: {t:'req', id, path:'join'|'action', body} · {t:'sub', token}
 *   ev sahibi -> katılan: {t:'res', id, data} · {t:'state', data} · {t:'fx', data} · {t:'bye', reason} */
(function (root) {
'use strict';

const E = root.ANV_ENGINE;
const PREFIX = 'alnimda-ne-var-p' + E.PROTO + '-';
const HOST_KEY = 'anv_host' + E.PROTO;           // ev sahibinin oda kaydı (sayfa yenilenirse devam için)
const HOST_MAX_AGE = 6 * 3600 * 1000;
const REQ_TIMEOUT = 10000;
const CONNECT_TIMEOUT = 15000;
const GIVE_UP_MS = 3 * 60 * 1000;      // ev sahibine bu kadar ulaşılamazsa vazgeç

const peerId = code => PREFIX + String(code).toLowerCase();
const clone = o => JSON.parse(JSON.stringify(o));

let H = { state() {}, fx() {}, status() {}, lost() {} };
let peer = null;      // kendi PeerJS bağlantımız
let engine = null;    // yalnızca ev sahibinde
let link = null;      // katılanda: ev sahibine giden DataConnection
let code = '';
let subToken = '';
let gen = 0;          // reset() sonrası eski geri çağrıları yok saymak için
let retryTimer = null, downSince = 0;
let wakeLock = null;
const pend = new Map();
let seq = 0;

function netError(e) {
  const t = e && e.type;
  if (t === 'browser-incompatible') return 'Bu tarayıcı desteklenmiyor. Güncel Chrome ya da Safari kullan.';
  if (t === 'network' || t === 'server-error' || t === 'socket-error' || t === 'socket-closed') return 'İnternet bağlantısını kontrol et';
  if (t === 'peer-unavailable' || t === 'nohost') return 'Bu kodla bir oda bulunamadı';
  if (t === 'timeout') return 'Odaya bağlanılamadı, tekrar dene';
  return 'Bağlantı hatası, tekrar dene';
}

// ---------- gelen mesajlar (katılan tarafı ve ev sahibinin kendi ekranı) ----------
function onMsg(m) {
  if (!m || typeof m !== 'object') return;
  if (m.t === 'res') {
    const p = pend.get(m.id);
    if (p) { pend.delete(m.id); clearTimeout(p.timer); p.resolve(m.data || { ok: false }); }
  } else if (m.t === 'state') { H.status(true); H.state(m.data); }
  else if (m.t === 'fx') H.fx(m.data);
  else if (m.t === 'bye') { const r = m.reason; reset(); H.lost(r); }
}

// ev sahibinin kendi ekranı motora bu nesneyle bağlanır
const localConn = { send(m) { const g = gen; const c = clone(m); setTimeout(() => { if (g === gen) onMsg(c); }, 0); } };

// ---------- PeerJS ----------
function openPeer(id) {
  return new Promise((resolve, reject) => {
    if (!root.Peer) { reject({ type: 'nolib' }); return; }
    const p = id ? new root.Peer(id, { debug: 1 }) : new root.Peer({ debug: 1 });
    let done = false;
    const timer = setTimeout(() => { if (!done) { done = true; p.destroy(); reject({ type: 'network' }); } }, CONNECT_TIMEOUT);
    p.on('open', () => { if (done) return; done = true; clearTimeout(timer); resolve(p); });
    p.on('error', e => { if (done) return; done = true; clearTimeout(timer); p.destroy(); reject(e); });
  });
}

// eşleştirme sunucusuyla bağlantı koparsa yeniden bağlan (yeni katılanlar bulabilsin)
function keepPeerAlive(p, g) {
  p.on('disconnected', () => {
    if (g !== gen || p.destroyed) return;
    setTimeout(() => { if (g === gen && !p.destroyed && p.disconnected) { try { p.reconnect(); } catch (e) { /* yoksay */ } } }, 1500);
  });
}

// ---------- ev sahibi ----------
const wrapped = new WeakMap();
function wrap(c) {
  let w = wrapped.get(c);
  if (!w) { w = { send(m) { if (c.open) c.send(m); } }; wrapped.set(c, w); }
  return w;
}

function serveGuests(p, g) {
  p.on('connection', c => {
    c.on('data', m => {
      if (g !== gen || !engine || !m || typeof m !== 'object') return;
      if (m.t === 'req') c.send({ t: 'res', id: m.id, data: engine.request(m.path === 'join' ? 'join' : 'action', m.body) });
      else if (m.t === 'sub') engine.subscribe(m.token, wrap(c));
    });
    const gone = () => { if (g === gen && engine) engine.drop(wrap(c)); };
    c.on('close', gone);
    c.on('error', gone);
  });
  p.on('error', e => console.warn('peer', e && e.type, e));
  keepPeerAlive(p, g);
}

let saveTimer = null;
function saveHost() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    if (!engine || engine.closed) return;
    try { localStorage.setItem(HOST_KEY, JSON.stringify({ code: engine.code, at: Date.now(), snap: engine.snapshot() })); } catch (e) { /* yoksay */ }
  }, 150);
}

function startEngine(p, opts) {
  const g = gen;
  peer = p;
  engine = E.createEngine(Object.assign({
    onChange: saveHost,
    onClosed() {
      localStorage.removeItem(HOST_KEY);
      setTimeout(() => { if (g === gen) reset(); }, 800); // veda mesajları gitsin
    },
  }, opts));
  code = engine.code;
  serveGuests(p, g);
  keepAwake();
}

async function createRoom(body) {
  for (let i = 0; i < 8; i++) {
    const c = E.makeCode();
    let p;
    try { p = await openPeer(peerId(c)); } catch (e) {
      if (e && e.type === 'unavailable-id') continue; // bu kod kullanımda, başka kod dene
      return { ok: false, error: netError(e) };
    }
    reset();
    startEngine(p, { code: c });
    return call('join', body);
  }
  return { ok: false, error: 'Oda kurulamadı, tekrar dene' };
}

// sayfa yenilenen ev sahibi: odayı kayıttan geri kur
async function resumeHost(saved) {
  let p = null;
  const until = Date.now() + 25000; // eski bağlantının adı eşleştirme sunucusunda bir süre kalabilir
  while (!p) {
    try { p = await openPeer(peerId(saved.code)); } catch (e) {
      if (!(e && e.type === 'unavailable-id') || Date.now() > until) return { ok: false, error: netError(e) };
      await new Promise(r => setTimeout(r, 2000));
    }
  }
  reset();
  startEngine(p, { snapshot: saved.snap });
  return { ok: true };
}

function savedHost(c) {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(HOST_KEY)); } catch (e) { /* yoksay */ }
  if (!s || !s.snap || Date.now() - s.at > HOST_MAX_AGE) return null;
  return c && s.code !== c ? null : s;
}

// ekran kararıp telefon uyursa oyun herkes için durur: ev sahibinin ekranı açık kalsın
async function keepAwake() {
  if (!engine || !navigator.wakeLock || document.visibilityState !== 'visible' || wakeLock) return;
  try {
    wakeLock = await navigator.wakeLock.request('screen');
    wakeLock.addEventListener('release', () => { wakeLock = null; });
  } catch (e) { wakeLock = null; }
}
document.addEventListener('visibilitychange', keepAwake);

// ---------- katılan ----------
function openLink(c) {
  return new Promise(async (resolve, reject) => {
    const g = gen;
    try {
      if (peer && (peer.destroyed || peer.disconnected)) { try { peer.destroy(); } catch (e) { /* yoksay */ } peer = null; }
      if (!peer) { const np = await openPeer(null); if (g !== gen) { np.destroy(); reject({ type: 'reset' }); return; } peer = np; keepPeerAlive(np, g); }
    } catch (e) { reject(e); return; }
    if (g !== gen) { reject({ type: 'reset' }); return; }
    const p = peer;
    const conn = p.connect(peerId(c), { serialization: 'json', reliable: true });
    let done = false;
    const finish = (err) => {
      if (done) return; done = true;
      clearTimeout(timer); p.off('error', onErr);
      if (err) { try { conn.close(); } catch (e) { /* yoksay */ } reject(err); } else resolve(conn);
    };
    const onErr = e => { if (e && e.type === 'peer-unavailable') finish(e); };
    const timer = setTimeout(() => finish({ type: 'timeout' }), CONNECT_TIMEOUT);
    p.on('error', onErr);
    conn.on('open', () => finish(null));
    conn.on('error', e => finish(e || { type: 'timeout' }));
  });
}

function attachLink(conn) {
  const g = gen;
  link = conn;
  conn.on('data', m => { if (g === gen && link === conn) onMsg(m); });
  const gone = () => {
    if (g !== gen || link !== conn) return;
    link = null;
    for (const [id, p] of pend) { clearTimeout(p.timer); p.resolve({ ok: false, error: 'Oda sahibiyle bağlantı koptu' }); pend.delete(id); }
    H.status(false);
    if (subToken) scheduleRetry(g);
  };
  conn.on('close', gone);
  conn.on('error', gone);
  // bazı tarayıcılarda WebRTC kopması "close" olarak gelmiyor; ICE durumunu da izle
  const pc = conn.peerConnection;
  if (pc) pc.addEventListener('iceconnectionstatechange', () => {
    if (pc.iceConnectionState === 'failed' || pc.iceConnectionState === 'closed') { try { conn.close(); } catch (e) { /* yoksay */ } gone(); }
  });
}

async function connectGuest(c) {
  if (link && link.open && code === c) return { ok: true };
  if (link) { const l = link; link = null; try { l.close(); } catch (e) { /* yoksay */ } }
  try {
    const conn = await openLink(c);
    code = c;
    attachLink(conn);
    return { ok: true };
  } catch (e) {
    const type = e && e.type;
    return { ok: false, error: netError(e), type, gone: type === 'peer-unavailable' };
  }
}

function scheduleRetry(g) {
  if (!downSince) downSince = Date.now();
  clearTimeout(retryTimer);
  retryTimer = setTimeout(async () => {
    if (g !== gen || !subToken) return;
    const r = await connectGuest(code);
    if (g !== gen) return;
    if (r.ok) {
      const j = await call('join', { token: subToken, resumeOnly: true });
      if (g !== gen) return;
      if (j.ok) { downSince = 0; send({ t: 'sub', token: subToken }); return; }
      if (j.gone) { reset(); H.lost(j.error === 'Önceki oturum bulunamadı' ? 'Oda artık yok' : j.error); return; }
    }
    if (Date.now() - downSince > GIVE_UP_MS) { reset(); H.lost('Oda sahibine ulaşılamıyor'); return; }
    scheduleRetry(g);
  }, 2000);
}

function send(m) { if (link && link.open) link.send(m); }

// ---------- ortak ----------
function call(path, body) {
  body = Object.assign({ proto: E.PROTO }, body || {});
  if (engine) return Promise.resolve(clone(engine.request(path, body)));
  if (!link || !link.open) return Promise.resolve({ ok: false, error: 'Oda sahibiyle bağlantı yok' });
  return new Promise(resolve => {
    const id = ++seq;
    const timer = setTimeout(() => { pend.delete(id); resolve({ ok: false, error: 'Oda sahibinden cevap gelmedi' }); }, REQ_TIMEOUT);
    pend.set(id, { resolve, timer });
    link.send({ t: 'req', id, path, body });
  });
}

function reset() {
  gen++;
  clearTimeout(retryTimer); clearTimeout(saveTimer);
  downSince = 0; subToken = '';
  for (const p of pend.values()) { clearTimeout(p.timer); p.resolve({ ok: false }); }
  pend.clear();
  if (engine && !engine.closed) engine.close('Oda kapandı');
  engine = null;
  if (link) { try { link.close(); } catch (e) { /* yoksay */ } link = null; }
  // eşi biraz geç kapat: veda mesajları karşıya ulaşsın
  if (peer) { const p = peer; peer = null; setTimeout(() => { try { p.destroy(); } catch (e) { /* yoksay */ } }, 1000); }
  if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
  code = '';
}

root.Net = {
  info: E.info,
  on(handlers) { H = Object.assign(H, handlers); },
  get isHost() { return !!engine; },

  // body: { create, code, token, name, avatar, resumeOnly }
  async join(body) {
    if (body.create) {
      if (engine && !engine.closed) { engine.close('Oda kapandı'); localStorage.removeItem(HOST_KEY); }
      return createRoom(body);
    }
    const c = String(body.code || code || '').toUpperCase();
    if (!c) return { ok: false, error: 'Oda kodu yok' };
    if (engine && engine.code === c) return call('join', body);
    // bu cihaz bu odanın ev sahibiydi ve sayfa yenilendi
    const saved = body.resumeOnly && savedHost(c);
    if (saved && body.token) {
      const r = await resumeHost(saved);
      if (!r.ok) return r;
      return call('join', body);
    }
    if (engine) reset(); // başka odaya geçiliyor
    const r = await connectGuest(c);
    if (!r.ok) return r;
    return call('join', body);
  },
  action(body) { return call('action', body); },
  subscribe(token) {
    subToken = token;
    if (engine) engine.subscribe(token, localConn);
    else send({ t: 'sub', token });
  },
  reset() { if (engine) localStorage.removeItem(HOST_KEY); reset(); },
};
})(typeof self !== 'undefined' ? self : this);
