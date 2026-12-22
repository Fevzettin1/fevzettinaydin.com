/* Alnımda Ne Var? — oyun motoru.
 * Sunucu yok: odayı kuran cihazın tarayıcısında çalışır. Diğer oyuncular net.js üzerinden
 * (WebRTC / PeerJS) bağlanıp istek gönderir, motor da her oyuncuya kendi görünümünü yollar.
 * Bağlantı ("conn") nesnesi yalnızca send(mesaj) metodu olan herhangi bir nesnedir. */
(function (root) {
'use strict';

const PACKS = root.ANV_PACKS;
const PROTO = 3; // ev sahibi ile katılan aynı sürümü kullanmalı
const BOARD_SIZES = [12, 16, 20, 24, 30, 36, 42, 48];
const DEFAULT_BOARD = 24;
const MAX_PLAYERS = 8;
const DRUM_MS = 2800;
const RESULT_MS = 2800;
const OFFLINE_SKIP_MS = 20000;
const DROP_GRACE_MS = 4000;
const AVATAR_KEYS = ['c', 'h', 'p', 'k', 'e', 'm', 'f', 'a', 's', 'r', 'q'];
const AVATAR_COLORS = 30;
const REACTIONS = ['🎉', '😂', '🤣', '😅', '😍', '🥰', '😘', '😎', '🤔', '🧐', '🤭', '🙈',
  '😱', '🤯', '😴', '😜', '🥳', '🤦', '👏', '👍', '👎', '🙏', '💪', '🔥', '❤️', '💔', '💯', '🍿', '🐱', '👀'];
const TURN_TIMES = [0, 30, 45, 60, 90, 120];
const CODE_ABC = 'ABCDEFGHJKLMNPRSTUVYZ';

// ---------- yardımcılar ----------
function randInt(n) { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
function rid(n = 8) {
  const a = new Uint8Array(n); crypto.getRandomValues(a);
  return Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
}
function makeCode() { let c = ''; for (let i = 0; i < 4; i++) c += CODE_ABC[randInt(CODE_ABC.length)]; return c; }
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = randInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function cleanStr(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, n); }
function intIn(v, min, max, def) { v = Number(v); return Number.isInteger(v) && v >= min && v <= max ? v : def; }
function sanitizeAvatar(a) {
  a = a || {};
  const out = {};
  for (const k of AVATAR_KEYS) out[k] = intIn(a[k], 0, k === 'c' ? AVATAR_COLORS - 1 : 60, k === 'c' ? randInt(AVATAR_COLORS) : 0);
  return out;
}
// seçili paketlerdeki kartlar, karışık sırada (aynı isimli ya da aynı resimli kartlardan yalnızca biri)
function cardPool(packs) {
  const names = new Set(), pics = new Set();
  return shuffle(packs.flatMap(k => PACKS[k].cards)).filter(c => {
    const pic = c.img || c.e;
    if (names.has(c.n) || pics.has(pic)) return false;
    names.add(c.n); pics.add(pic);
    return true;
  });
}
function poolSize(packs) { return new Set(packs.flatMap(k => PACKS[k].cards.map(c => c.img || c.e))).size; }
function info() {
  return {
    packs: Object.entries(PACKS).map(([key, p]) => ({ key, name: p.name, emoji: p.emoji, count: p.cards.length })),
    reactions: REACTIONS, turnTimes: TURN_TIMES, boardSizes: BOARD_SIZES, proto: PROTO,
  };
}
const fail = error => ({ ok: false, error });

/* Bir oda = bir motor. opts: { code, snapshot, onChange(), onClosed() } */
function createEngine(opts) {
  const onChange = opts.onChange || (() => {});
  const onClosed = opts.onClosed || (() => {});
  const streams = new Map(); // pid -> Set<conn>
  const T = { turn: null, off: null, reveal: null };
  let closed = false;

  const room = opts.snapshot ? restore(opts.snapshot) : {
    code: opts.code, ownerId: null, hostId: null, players: [],
    phase: 'lobby', // lobby | playing | roundEnd | gameOver
    round: 0,
    settings: { packs: ['hayvanlar'], rounds: 3, turnTime: 60, boardSize: DEFAULT_BOARD },
    order: [],     // oyun başında bir kez karılan sıra, oyun bitene kadar değişmez
    starter: 0,    // sıradaki turu başlatacak oyuncunun order içindeki yeri
    game: null,
  };

  function findPlayer(pid) { return room.players.find(p => p.id === pid); }
  function byToken(token) { return typeof token === 'string' && token ? room.players.find(p => p.token === token) : null; }
  function clearTimers() {
    clearTimeout(T.turn); clearTimeout(T.off); clearTimeout(T.reveal);
    T.turn = T.off = T.reveal = null;
  }
  function addLog(g, text) { g.log.push(text); if (g.log.length > 8) g.log.shift(); }

  // ---------- oyun akışı ----------
  function startRound() {
    clearTimers();
    room.round++;
    const board = cardPool(room.settings.packs).slice(0, room.settings.boardSize || DEFAULT_BOARD);
    // sonradan katılanlar sıranın sonuna eklenir; her turu bir sonraki oyuncu başlatır
    for (const p of room.players) if (!room.order.includes(p.id)) room.order.push(p.id);
    const n = room.order.length;
    const online = pid => { const p = findPlayer(pid); return !!p && p.online; };
    let st = room.starter % n;
    for (let i = 0; i < n && !online(room.order[st]); i++) st = (st + 1) % n;
    const order = room.order.slice(st).concat(room.order.slice(0, st)).filter(online);
    room.starter = (st + 1) % n;
    const idx = shuffle(board.map((_, i) => i));
    const g = {
      board, order,
      secrets: {}, elim: {}, status: {}, turns: {}, pts: {},
      firstWin: null, turnPid: null, turnEndsAt: null,
      answers: {}, reveal: null, log: [],
    };
    order.forEach((pid, i) => {
      g.secrets[pid] = idx[i]; g.elim[pid] = new Set(); g.status[pid] = 'playing'; g.turns[pid] = 0; g.pts[pid] = 0;
    });
    room.game = g;
    room.phase = 'playing';
    startTurn(order[0]);
  }

  function armTurnTimer(g, pid, ms) {
    T.turn = setTimeout(() => { if (room.game === g) { endTurn(pid, 'timeout'); broadcast(); } }, ms + 250);
  }

  function startTurn(pid) {
    const g = room.game;
    clearTimers();
    g.turnPid = pid;
    g.turns[pid] = (g.turns[pid] || 0) + 1;
    g.answers = {};
    g.reveal = null;
    const tt = room.settings.turnTime;
    g.turnEndsAt = tt ? Date.now() + tt * 1000 : null;
    if (tt) armTurnTimer(g, pid, tt * 1000);
    const p = findPlayer(pid);
    if (!p || !p.online) armOfflineSkip(pid);
  }

  function armOfflineSkip(pid) {
    clearTimeout(T.off);
    const g = room.game;
    T.off = setTimeout(() => {
      const p = findPlayer(pid);
      if (room.game === g && g.turnPid === pid && !g.reveal && (!p || !p.online)) {
        addLog(g, `${p ? p.name : 'Bir oyuncu'} bağlı değil, sırası geçildi`);
        endTurn(pid, 'offline');
        broadcast();
      }
    }, OFFLINE_SKIP_MS);
  }

  function endTurn(pid, reason) {
    const g = room.game;
    if (!g || g.turnPid !== pid || g.reveal) return;
    const p = findPlayer(pid);
    if (reason === 'timeout' && p) addLog(g, `${p.name} için süre doldu`);
    advance();
  }

  // sıra bitince kime geçecek (yalnız kaldıysa yine aynı oyuncu; kimse kalmadıysa null)
  function nextPid() {
    const g = room.game;
    const n = g.order.length;
    const cur = Math.max(0, g.order.indexOf(g.turnPid));
    for (let i = 1; i <= n; i++) {
      const cand = g.order[(cur + i) % n];
      if (g.status[cand] === 'playing' && findPlayer(cand)) return cand;
    }
    return null;
  }

  function advance() {
    const pid = nextPid();
    if (pid) startTurn(pid); else endRound();
  }

  function endRound() {
    const g = room.game;
    clearTimers();
    g.turnPid = null; g.turnEndsAt = null; g.reveal = null;
    for (const p of room.players) if (g.pts[p.id]) p.score += g.pts[p.id];
    room.phase = 'roundEnd';
  }

  function guessPoints(turnsUsed) { return Math.max(20, 120 - (turnsUsed - 1) * 15); }

  function armDrum(g, ms) {
    T.reveal = setTimeout(() => {
      if (room.game !== g || !g.reveal) return;
      resolveGuess();
      broadcast();
    }, ms);
  }

  function armResult(g, r, ms) {
    T.reveal = setTimeout(() => {
      if (room.game !== g || g.reveal !== r) return;
      g.reveal = null;
      advance();
      broadcast();
    }, ms);
  }

  function resolveGuess() {
    const g = room.game;
    const r = g.reveal;
    if (!r) return;
    const p = findPlayer(r.pid);
    r.stage = 'result';
    r.correct = g.secrets[r.pid] === r.idx;
    if (r.correct) {
      g.status[r.pid] = 'won';
      let pts = guessPoints(g.turns[r.pid]);
      if (!g.firstWin) { g.firstWin = r.pid; pts += 25; r.first = true; }
      g.pts[r.pid] = pts; r.points = pts;
      if (p) addLog(g, `${p.name} doğru bildi: ${g.board[r.idx].n} (+${pts})`);
    } else {
      if (g.elim[r.pid]) g.elim[r.pid].add(r.idx);
      if (p) addLog(g, `${p.name} yanlış tahmin etti: ${g.board[r.idx].n}`);
    }
    armResult(g, r, RESULT_MS);
  }

  function sendTo(pid, msg) { for (const c of streams.get(pid) || []) { try { c.send(msg); } catch (e) { /* yoksay */ } } }

  function removePlayer(pid, byeReason) {
    const i = room.players.findIndex(p => p.id === pid);
    if (i < 0) return;
    room.players.splice(i, 1);
    if (byeReason) sendTo(pid, { t: 'bye', reason: byeReason });
    streams.delete(pid);
    const oi = room.order.indexOf(pid);
    if (oi >= 0) { room.order.splice(oi, 1); if (oi < room.starter) room.starter--; }
    if (pid === room.ownerId) { close('Oda sahibi odayı kapattı'); return; }
    const g = room.game;
    if (g && room.phase === 'playing') {
      if (g.status[pid]) delete g.status[pid];
      if (g.turnPid === pid && !g.reveal) advance();
    }
  }

  // odayı kuran cihaz çıkınca oda kapanır (oyun onun tarayıcısında çalışıyor)
  function close(reason) {
    if (closed) return;
    closed = true;
    clearTimers();
    for (const pid of streams.keys()) sendTo(pid, { t: 'bye', reason });
    streams.clear();
    onClosed();
  }

  function setOnline(p, online) {
    if (closed || !findPlayer(p.id) || p.online === online) return;
    p.online = online;
    const g = room.game;
    if (!online) {
      if (room.phase === 'playing' && g && g.turnPid === p.id) armOfflineSkip(p.id);
    } else if (g && g.turnPid === p.id) {
      clearTimeout(T.off);
    }
    broadcast();
  }

  // ---------- görünüm (her oyuncuya kendi kartı gizlenmiş durum) ----------
  function viewFor(me) {
    const g = room.game;
    const showAll = room.phase !== 'playing';
    const now = Date.now();
    const players = room.players.map(x => {
      const inRound = !!(g && g.status[x.id]);
      const st = g ? (g.status[x.id] || 'spect') : null;
      const seeCard = g && g.secrets[x.id] !== undefined && (x.id !== me.id || showAll || st !== 'playing');
      return {
        id: x.id, name: x.name, avatar: x.avatar, online: x.online, score: x.score,
        status: st,
        turns: g ? g.turns[x.id] || 0 : 0,
        left: inRound ? g.board.length - g.elim[x.id].size : null,
        pts: g ? g.pts[x.id] || 0 : 0,
        card: seeCard ? g.secrets[x.id] : null,
        answer: g ? g.answers[x.id] || null : null,
      };
    });
    let game = null;
    if (g) {
      const r = g.reveal;
      game = {
        board: g.board,
        myElim: g.elim[me.id] ? [...g.elim[me.id]] : [],
        turnPid: g.turnPid,
        nextPid: g.turnPid ? nextPid() : null,
        turnLeft: g.turnEndsAt ? Math.max(0, g.turnEndsAt - now) : null,
        reveal: r ? {
          pid: r.pid, idx: r.idx, stage: r.stage, id: r.id,
          correct: r.stage === 'result' ? r.correct : null,
          points: r.stage === 'result' ? r.points || 0 : 0,
          first: r.stage === 'result' ? !!r.first : false,
        } : null,
        log: g.log.slice(),
      };
    }
    return {
      code: room.code, you: me.id, hostId: room.hostId, phase: room.phase, round: room.round,
      settings: room.settings, pool: poolSize(room.settings.packs), players, game, order: room.order,
    };
  }

  function sendState(p) { if (streams.has(p.id)) sendTo(p.id, { t: 'state', data: viewFor(p) }); }
  function broadcast() {
    if (closed) return;
    for (const p of room.players) sendState(p);
    onChange();
  }
  function sendFx(fx) { for (const p of room.players) sendTo(p.id, { t: 'fx', data: fx }); }

  // ---------- işlemler ----------
  const isHost = p => room.hostId === p.id;

  const ACTIONS = {
    settings(p, b) {
      if (!isHost(p)) return fail('Ayarları yalnızca oda sahibi değiştirebilir');
      if (room.phase !== 'lobby') return fail('Oyun sürerken ayar değişmez');
      const s = b.settings || {};
      const packs = Array.isArray(s.packs) ? [...new Set(s.packs.filter(k => Object.prototype.hasOwnProperty.call(PACKS, k)))] : room.settings.packs;
      room.settings = {
        packs: packs.length ? packs : room.settings.packs,
        rounds: intIn(s.rounds, 1, 10, room.settings.rounds),
        turnTime: TURN_TIMES.includes(Number(s.turnTime)) ? Number(s.turnTime) : room.settings.turnTime,
        boardSize: BOARD_SIZES.includes(Number(s.boardSize)) ? Number(s.boardSize) : room.settings.boardSize,
      };
    },
    start(p) {
      if (!isHost(p)) return fail('Oyunu oda sahibi başlatır');
      if (room.phase !== 'lobby') return fail('Oyun zaten başladı');
      if (room.players.filter(x => x.online).length < 2) return fail('En az 2 bağlı oyuncu gerekli');
      for (const x of room.players) x.score = 0;
      room.round = 0;
      room.order = shuffle(room.players.map(x => x.id));
      room.starter = 0;
      startRound();
    },
    answer(p, b) {
      const g = room.game;
      if (room.phase !== 'playing' || !g || g.turnPid === p.id || g.reveal) return fail('Şu an cevap verilemez');
      const v = b.value;
      if (v === null || v === '') delete g.answers[p.id];
      else if (['yes', 'no', 'maybe'].includes(v)) g.answers[p.id] = v;
      else return fail('Geçersiz cevap');
    },
    elim(p, b) {
      const g = room.game;
      if (room.phase !== 'playing' || !g || !g.elim[p.id]) return fail('Şu an kart eleyemezsin');
      const i = intIn(b.idx, 0, g.board.length - 1, -1);
      if (i < 0) return fail('Geçersiz kart');
      const set = g.elim[p.id];
      const want = typeof b.down === 'boolean' ? b.down : !set.has(i);
      if (want) set.add(i); else set.delete(i);
    },
    guess(p, b) {
      const g = room.game;
      if (room.phase !== 'playing' || !g || g.turnPid !== p.id || g.reveal) return fail('Şu an tahmin edemezsin');
      if (g.status[p.id] !== 'playing') return fail('Bu turda tahmin hakkın yok');
      const i = intIn(b.idx, 0, g.board.length - 1, -1);
      if (i < 0) return fail('Geçersiz kart');
      clearTimers();
      g.turnEndsAt = null;
      g.reveal = { pid: p.id, idx: i, stage: 'drum', id: rid(4) };
      armDrum(g, DRUM_MS);
    },
    pass(p) {
      const g = room.game;
      if (room.phase !== 'playing' || !g || g.turnPid !== p.id || g.reveal) return fail('Şu an senin sıran değil');
      endTurn(p.id, 'pass');
    },
    next(p) {
      if (!isHost(p)) return fail('Devam etmeyi oda sahibi seçer');
      if (room.phase !== 'roundEnd') return fail('Tur henüz bitmedi');
      if (room.round >= room.settings.rounds) { room.phase = 'gameOver'; return; }
      if (room.players.filter(x => x.online).length < 2) return fail('En az 2 bağlı oyuncu gerekli');
      startRound();
    },
    lobby(p) {
      if (!isHost(p)) return fail('Lobiye yalnızca oda sahibi döndürebilir');
      clearTimers();
      room.phase = 'lobby'; room.game = null; room.round = 0; room.order = []; room.starter = 0;
    },
    kick(p, b) {
      if (!isHost(p)) return fail('Yalnızca oda sahibi çıkarabilir');
      if (b.pid === p.id) return fail('Kendini çıkaramazsın');
      if (!findPlayer(b.pid)) return fail('Oyuncu bulunamadı');
      removePlayer(b.pid, 'Oda sahibi seni odadan çıkardı');
    },
    react(p, b) {
      if (!REACTIONS.includes(b.emoji)) return fail('Geçersiz tepki');
      const now = Date.now();
      if (p.lastReact && now - p.lastReact < 250) return { ok: true, noBroadcast: true };
      p.lastReact = now;
      sendFx({ type: 'react', pid: p.id, emoji: b.emoji });
      return { ok: true, noBroadcast: true };
    },
    leave(p) {
      removePlayer(p.id, null);
    },
  };

  function apiJoin(b) {
    if (Number(b.proto) !== PROTO) return { ok: false, error: 'Oyun sürümleri farklı. İki cihazda da sayfayı yenileyin.', gone: true };
    const name = cleanStr(b.name, 16) || 'Oyuncu';
    const avatar = sanitizeAvatar(b.avatar);
    const op = byToken(b.token);
    if (op) {
      if (b.name) op.name = name;
      if (b.avatar) op.avatar = avatar;
      broadcast();
      return { ok: true, code: room.code, token: op.token, pid: op.id };
    }
    if (b.resumeOnly) return { ok: false, error: 'Önceki oturum bulunamadı', gone: true };
    if (b.create && room.players.length) return fail('Oda zaten kurulu');
    if (!b.create && !room.players.length) return fail('Oda henüz hazır değil');
    if (room.players.length >= MAX_PLAYERS) return fail('Oda dolu (en fazla 8 kişi)');
    const p = { id: rid(4), token: rid(16), name, avatar, online: false, score: 0 };
    room.players.push(p);
    if (b.create) room.ownerId = room.hostId = p.id;
    broadcast();
    return { ok: true, code: room.code, token: p.token, pid: p.id };
  }

  function apiAction(b) {
    const p = byToken(b.token);
    if (!p) return { ok: false, error: 'Oturum bulunamadı', fatal: true };
    const fn = Object.prototype.hasOwnProperty.call(ACTIONS, b.type) && ACTIONS[b.type];
    if (!fn) return fail('Bilinmeyen işlem');
    const r = fn(p, b) || { ok: true };
    if (r.ok !== false && !r.noBroadcast && !closed) broadcast();
    delete r.noBroadcast;
    return r;
  }

  // ---------- kalıcılık (ev sahibi sayfayı yenilerse oda kaldığı yerden sürsün) ----------
  function snapshot() {
    const g = room.game;
    return JSON.stringify(Object.assign({}, room, {
      players: room.players.map(p => ({ id: p.id, token: p.token, name: p.name, avatar: p.avatar, score: p.score })),
      game: g && Object.assign({}, g, {
        elim: Object.fromEntries(Object.entries(g.elim).map(([k, s]) => [k, [...s]])),
      }),
    }));
  }

  function restore(json) {
    const r = typeof json === 'string' ? JSON.parse(json) : json;
    for (const p of r.players) p.online = false;
    if (r.game) for (const k of Object.keys(r.game.elim)) r.game.elim[k] = new Set(r.game.elim[k]);
    return r;
  }

  // yenilemeden sonra zamanlayıcıları kaldığı yerden kur
  function resumeTimers() {
    const g = room.game;
    if (room.phase !== 'playing' || !g) return;
    if (g.reveal) {
      if (g.reveal.stage === 'drum') armDrum(g, 600);
      else armResult(g, g.reveal, 1200);
      return;
    }
    if (g.turnEndsAt) {
      const left = Math.max(5000, g.turnEndsAt - Date.now());
      g.turnEndsAt = Date.now() + left;
      armTurnTimer(g, g.turnPid, left);
    }
    armOfflineSkip(g.turnPid);
  }
  if (opts.snapshot) resumeTimers();

  // ---------- dış arayüz ----------
  return {
    get code() { return room.code; },
    get closed() { return closed; },
    snapshot,
    request(path, body) {
      if (closed) return { ok: false, error: 'Oda kapandı', gone: true };
      body = body && typeof body === 'object' ? body : {};
      if (path === 'join') return apiJoin(body);
      if (path === 'action') return apiAction(body);
      return fail('Geçersiz istek');
    },
    // bir bağlantıyı oyuncunun anlık güncellemelerine bağla
    subscribe(token, conn) {
      const p = byToken(token);
      if (!p || closed) { try { conn.send({ t: 'bye', reason: 'Oda artık yok' }); } catch (e) { /* yoksay */ } return false; }
      let set = streams.get(p.id);
      if (!set) { set = new Set(); streams.set(p.id, set); }
      set.add(conn);
      conn.pid = p.id;
      if (!p.online) setOnline(p, true); else sendState(p);
      return true;
    },
    // bağlantı koptu: kısa süre içinde geri gelmezse oyuncu "bağlı değil" olur
    drop(conn) {
      const pid = conn.pid;
      const set = pid && streams.get(pid);
      if (!set || !set.delete(conn) || set.size) return;
      setTimeout(() => {
        const s = streams.get(pid);
        if (s && s.size) return;
        streams.delete(pid);
        const p = findPlayer(pid);
        if (p) setOnline(p, false);
      }, DROP_GRACE_MS);
    },
    close,
  };
}

const api = { createEngine, makeCode, info, PROTO };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else root.ANV_ENGINE = api;
})(typeof self !== 'undefined' ? self : this);
