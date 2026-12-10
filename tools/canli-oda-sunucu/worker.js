// YZEAnket · Canlı Oda sunucusu (ayrı Cloudflare Worker: yze-canli-oda)
// İki kişi, iki cihaz, aynı soru. Her oda bir Durable Object (SQLite, ücretsiz planda çalışır).
// Gerçek zamanlı bağlantı WebSocket Hibernation ile: bekleyen oda sunucuda süre harcamaz.
// WebSocket kurulamazsa istemci aynı işlemleri yavaş tempoda HTTP ile yapar.
// Dosya Açık sunucusuna, Düello'ya ve kodla oynanan oyunlara bağlı değildir.
import { DurableObject } from 'cloudflare:workers';

const ORIGINS = ['https://yzeanket.com', 'https://www.yzeanket.com', 'https://yzeanket.com.tr', 'https://www.yzeanket.com.tr'];
const TTL_MS = 72 * 3600e3;          // oda 72 saat sonra silinir
const CREATE_PER_HOUR = 30;           // bir bağlantıdan saatte en fazla oda açma
const MAX_DECK = 4000;
const TOKEN = /^[0-9a-f]{32}$/, QID = /^[a-z0-9_]{1,48}$/, VER = /^[0-9a-f]{8,40}$/;
const uuid = () => crypto.randomUUID().replaceAll('-', '');
const same = (a, b) => typeof a === 'string' && typeof b === 'string' && a.length === b.length && a === b;

function cors(origin) {
  return { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, GET, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '600', 'Vary': 'Origin' };
}
const room = (env, id) => env.ROOM.get(env.ROOM.idFromName(id));
const json = (status, data, extra = {}) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra } });

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    if (!ORIGINS.includes(origin)) return json(403, { error: 'Bu adresten oda açılamaz.' });
    const h = cors(origin);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    const url = new URL(req.url);
    const m = url.pathname.match(/^\/v1\/(create|join|state|vote|ready|ws)(?:\/([0-9a-f]{32}))?$/);
    if (!m || (m[1] === 'create') === !!m[2]) return json(404, { error: 'Bu işlem yok.' }, h);
    const [, op, roomId] = m;

    if (op === 'ws') {
      if (req.method !== 'GET' || (req.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return json(426, { error: 'WebSocket gerekli.' }, h);
      return room(env, roomId).fetch(new Request('https://oda/ws', req));
    }
    if (req.method !== 'POST') return json(405, { error: 'Bu işlem POST gerektirir.' }, h);

    let body;
    try {
      const text = await req.text();
      if (text.length > (op === 'create' ? 160000 : 4096)) return json(413, { error: 'İstek çok büyük.' }, h);
      body = JSON.parse(text);
      if (!body || typeof body !== 'object' || Array.isArray(body)) throw 0;
    } catch { return json(400, { error: 'İstek geçerli değil.' }, h); }

    let id = roomId;
    if (op === 'create') {
      const ip = req.headers.get('CF-Connecting-IP') || 'yok';
      const lim = await env.LIMIT.get(env.LIMIT.idFromName('ip:' + ip)).fetch('https://sinir/', { method: 'POST', body: String(CREATE_PER_HOUR) });
      if (lim.status === 429) return json(429, { error: 'Çok fazla oda açtın. Biraz sonra tekrar dene.' }, h);
      id = uuid();
    } else if (!TOKEN.test(body.token || body.invite || '')) return json(400, { error: 'Oda anahtarı geçerli değil.' }, h);

    const r = await room(env, id).fetch('https://oda/' + op, { method: 'POST', body: JSON.stringify({ id, p: body }) });
    return new Response(r.body, { status: r.status, headers: { ...Object.fromEntries(r.headers), ...h } });
  }
};

// Saatlik oda açma sınırı (bağlantı başına bir küçük nesne).
export class Limiter extends DurableObject {
  async fetch(req) {
    const max = parseInt(await req.text(), 10) || 30, hour = Math.floor(Date.now() / 3600e3);
    const c = (await this.ctx.storage.get('c')) || { hour, n: 0 };
    if (c.hour !== hour) { c.hour = hour; c.n = 0; }
    if (c.n >= max) return new Response('', { status: 429 });
    c.n++; await this.ctx.storage.put('c', c);
    await this.ctx.storage.setAlarm(Date.now() + 2 * 3600e3);
    return new Response('', { status: 200 });
  }
  async alarm() { await this.ctx.storage.deleteAll(); }
}

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.s = null; this.deck = null;
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => { this.s = (await ctx.storage.get('room')) || null; });
  }

  alive() { return this.s && this.s.expires > Date.now(); }
  async deckOf() { if (!this.deck) this.deck = (await this.ctx.storage.get('deck')) || []; return this.deck; }
  roleOf(token) { return !this.s ? -1 : same(token, this.s.host) ? 0 : same(token, this.s.guest) ? 1 : -1; }
  online(i, except) {
    return this.ctx.getWebSockets().some(ws => ws !== except && ws.readyState === 1 && (ws.deserializeAttachment() || {}).i === i);
  }

  async view(i, except) {
    const s = this.s, deck = await this.deckOf(), j = 1 - i;
    const both = s.answers[0] !== null && s.answers[1] !== null;
    return {
      room: s.id, version: s.version, bank: s.bank, host: i === 0,
      index: s.at, total: s.total, question: s.done ? null : deck[s.at],
      waiting: !s.guest, done: s.done, same: s.same, revision: s.rev,
      me: { answered: s.answers[i] !== null, choice: s.answers[i], ready: s.ready[i] },
      partner: { joined: !!s.guest, answered: s.answers[j] !== null, ready: s.ready[j], online: this.online(j, except) },
      revealed: both ? [s.answers[i], s.answers[j]] : null,
      history: s.done ? s.hist : null
    };
  }

  async save() { this.s.rev++; await this.ctx.storage.put('room', this.s); }

  async broadcast(except) {
    for (const ws of this.ctx.getWebSockets()) {
      if (ws === except || ws.readyState !== 1) continue;
      const a = ws.deserializeAttachment() || {};
      if (a.i !== 0 && a.i !== 1) continue;
      try { ws.send(JSON.stringify({ type: 'state', state: await this.view(a.i) })); } catch {}
    }
  }

  // Ortak oyun kuralları: HTTP ve WebSocket aynı yoldan geçer.
  async act(op, p, i) {
    const s = this.s;
    if (op === 'state') return { status: 200, data: await this.view(i) };
    if (!s.guest || s.done) return { status: 409, data: { error: 'Oyunun güncel durumunu bekle.' } };
    if (p.index !== s.at) return { status: 200, data: await this.view(i), stale: true }; // eski ekrandan gelen tekrar: durumu geri gönder
    if (op === 'vote') {
      if (p.choice !== 0 && p.choice !== 1) return { status: 400, data: { error: 'Şık geçerli değil.' } };
      if (s.answers[i] === null) { s.answers[i] = p.choice; await this.save(); return { status: 200, data: await this.view(i), changed: true }; }
      return { status: 200, data: await this.view(i) };
    }
    if (op === 'ready') {
      if (s.answers[0] === null || s.answers[1] === null) return { status: 409, data: { error: 'Önce ikiniz de yanıtlayın.' } };
      if (s.ready[i]) return { status: 200, data: await this.view(i) };
      s.ready[i] = true;
      if (s.ready[0] && s.ready[1]) {
        const deck = await this.deckOf();
        if (s.answers[0] === s.answers[1]) s.same++;
        s.hist.push([deck[s.at], s.answers[0], s.answers[1]]);
        if (s.hist.length > 60) s.hist.shift();
        s.at++; s.done = s.at >= s.total; s.answers = [null, null]; s.ready = [false, false];
      }
      await this.save();
      return { status: 200, data: await this.view(i), changed: true };
    }
    return { status: 404, data: { error: 'Bu işlem yok.' } };
  }

  async fetch(req) {
    const op = new URL(req.url).pathname.slice(1);

    if (op === 'ws') {
      if (!this.alive()) return new Response('Oda artık açık değil.', { status: 404 });
      const pair = new WebSocketPair(), [client, server] = Object.values(pair);
      this.ctx.acceptWebSocket(server);
      server.serializeAttachment({ i: -1 });
      return new Response(null, { status: 101, webSocket: client });
    }

    const { id, p } = await req.json();
    const reply = r => json(r.status, r.data);

    if (op === 'create') {
      const deck = p.deck;
      if (!Array.isArray(deck) || !deck.length || deck.length > MAX_DECK || !deck.every(q => typeof q === 'string' && QID.test(q)) || new Set(deck).size !== deck.length)
        return json(400, { error: 'Soru listesi geçerli değil.' });
      if (!VER.test(p.version || '')) return json(400, { error: 'Soru sürümü geçerli değil.' });
      this.deck = deck;
      this.s = { id, version: p.version, bank: String(p.bank || '').slice(0, 40), total: deck.length, host: uuid(), invite: uuid(), guest: null,
        at: 0, answers: [null, null], ready: [false, false], same: 0, hist: [], done: false, rev: 0, expires: Date.now() + TTL_MS };
      await this.ctx.storage.put({ deck, room: this.s });
      await this.ctx.storage.setAlarm(this.s.expires);
      return json(200, { room: id, token: this.s.host, invite: this.s.invite });
    }

    if (!this.alive()) return json(404, { error: 'Oda artık açık değil. Yeni bir oda aç.' });

    if (op === 'join') {
      if (!same(p.invite, this.s.invite)) return json(404, { error: 'Davet geçerli değil.' });
      if (this.s.guest) return json(409, { error: 'Bu odada zaten iki oyuncu var.' });
      this.s.guest = uuid(); await this.save();
      await this.broadcast();
      return json(200, { token: this.s.guest, state: await this.view(1) });
    }

    const i = this.roleOf(p.token);
    if (i < 0) return json(403, { error: 'Bu oturum artık geçerli değil.' });
    const r = await this.act(op, p, i);
    if (r.changed) await this.broadcast();
    return reply(r);
  }

  async webSocketMessage(ws, raw) {
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    const send = o => { try { ws.send(JSON.stringify(o)); } catch {} };
    if (!this.alive()) { send({ type: 'error', code: 404, error: 'Oda artık açık değil. Yeni bir oda aç.' }); ws.close(4404, 'kapali'); return; }
    if (m.op === 'hello') {
      const i = this.roleOf(m.token);
      if (i < 0) { send({ type: 'error', code: 403, error: 'Bu oturum artık geçerli değil.' }); ws.close(4403, 'yetkisiz'); return; }
      ws.serializeAttachment({ i });
      send({ type: 'state', state: await this.view(i) });
      await this.broadcast(ws); // karşı tarafa "bağlandı" bilgisi
      return;
    }
    const a = ws.deserializeAttachment() || {};
    if (a.i !== 0 && a.i !== 1) { send({ type: 'error', code: 401, error: 'Önce bağlan.' }); return; }
    if (m.op !== 'vote' && m.op !== 'ready' && m.op !== 'state') return;
    const r = await this.act(m.op, m, a.i);
    if (r.status !== 200) send({ type: 'error', code: r.status, error: r.data.error, state: await this.view(a.i) });
    else send({ type: 'state', state: r.data });
    if (r.changed) await this.broadcast(ws);
  }

  async webSocketClose(ws) {
    try { ws.close(1000, 'kapandi'); } catch {}
    if (this.alive()) await this.broadcast(ws);
  }
  async webSocketError(ws) { await this.webSocketClose(ws); }

  async alarm() {
    for (const ws of this.ctx.getWebSockets()) { try { ws.close(4404, 'sure doldu'); } catch {} }
    await this.ctx.storage.deleteAll();
    this.s = null; this.deck = null;
  }
}
