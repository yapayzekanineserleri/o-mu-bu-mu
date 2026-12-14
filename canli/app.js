// O mu Bu mu · Canlı Oda istemcisi
// Bağlantı WebSocket ile; kurulamazsa birkaç saniyede bir HTTP ile durum sorulur.
// Oturum anahtarı sekmede (sessionStorage) ve oda bazında cihazda (localStorage) tutulur:
// sayfa yenilense ya da sekme kapanıp davet/oda bağlantısı tekrar açılsa da oyuncu kaldığı yerden devam eder.
const $ = id => document.getElementById(id);
const S_KEY = 'yze-canli', L_PRE = 'yze-canli:';
const LENGTHS = [10, 20, 50];

const msg = (t, bad) => { const el = $('status'); el.textContent = t || ''; el.style.color = bad ? '#981f33' : ''; };
const show = (...ids) => { for (const id of ['setup', 'lobby', 'joinbox', 'game', 'result']) $(id).hidden = !ids.includes(id); $('intro').hidden = !(ids.includes('setup') || ids.includes('joinbox') || ids.includes('lobby')); };
const read = (store, key) => { try { const v = JSON.parse(store.getItem(key)); return v && v.room && v.token ? v : null; } catch { return null; } };

let cfg = {}, data = null;
try { cfg = await fetch('config.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}); } catch {}
const API = (cfg.api || '').replace(/\/$/, '');
// Preserve the deck and wording for invitations issued before the catalog update.
const inviteParams = new URLSearchParams(location.hash.slice(1));
const requestedRoom = inviteParams.get('oda');
const previous = read(sessionStorage,S_KEY);
const savedRoom = previous?.room === requestedRoom ? previous : requestedRoom ? read(localStorage,L_PRE+requestedRoom) : previous;
const legacy = savedRoom ? !savedRoom.catalog : !!(requestedRoom && inviteParams.get('davet') && inviteParams.get('v')!=='2');
try { data = await fetch(legacy ? 'questions-v1.json' : 'questions.json?v=2', { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); }); }
catch { msg('Sorular yüklenemedi. İnternet bağlantını kontrol edip sayfayı yenile.', true); throw new Error('veri yok'); }

// ---------- Soru havuzları ----------
const rawIds = key => key === 'hepsi' ? [...rawIds('konular'), ...rawIds('hizli')]
  : data.groups[key] ? data.groups[key].flatMap(k => data.banks[k]) : (data.banks[key] || []);
function bankIds(key) {
  const ids = rawIds(key);
  if (!['hepsi','konular','hizli'].includes(key)) return ids;
  const seen = new Set();
  return ids.filter(id => {
    const pair = JSON.stringify(data.questions[id].slice(1,3).sort());
    if (seen.has(pair)) return false;
    seen.add(pair);
    return true;
  });
}
const bankName = key => ({ hepsi: 'Tüm anketler', konular: 'Tüm konu anketleri', hizli: 'Tüm Hızlı Seçim ikilemleri' })[key] || data.labels[key] || key;
(function fillBanks() {
  const sel = $('bank');
  const group = (label, keys) => { const g = document.createElement('optgroup'); g.label = label; for (const k of keys) g.append(new Option(bankName(k) + ' · ' + bankIds(k).length, k)); sel.append(g); };
  group('Karışık', ['konular', 'hizli', 'hepsi']);
  group('Konular', data.groups.konular);
  group('Hızlı Seçim', data.groups.hizli);
  sel.value = 'konular';
})();
let length = 10;
function fillLengths() {
  const n = bankIds($('bank').value).length, box = $('len');
  const opts = LENGTHS.filter(x => x < n).concat(['all']);
  if (!opts.includes(length)) length = opts[0];
  $('create').textContent = 'Odayı aç · ' + (length === 'all' ? n : length) + ' soru';
  box.replaceChildren(...opts.map(v => {
    const b = document.createElement('button'); b.type = 'button';
    b.textContent = v === 'all' ? 'Tümü · ' + n : v + ' soru';
    b.setAttribute('aria-pressed', String(v === length));
    b.onclick = () => { length = v; fillLengths(); };
    return b;
  }));
}
$('bank').onchange = () => { if(length === 'all') length=10; fillLengths(); }; fillLengths();

function shuffled(arr) {
  const a = arr.slice(), r = new Uint32Array(a.length); crypto.getRandomValues(r);
  for (let i = a.length - 1; i > 0; i--) { const j = r[i] % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---------- Oturum ----------
let cred = null, current = null, ws = null, wsOpen = false, retry = 0, retryTimer = 0, pollTimer = 0, pending = false, pendingTimer = 0, fatal = false;

function remember(c) {
  cred = c;
  const v = JSON.stringify({ ...c, ts: Date.now() });
  try { sessionStorage.setItem(S_KEY, v); } catch {}
  try {
    localStorage.setItem(L_PRE + c.room, v);
    for (let i = localStorage.length - 1; i >= 0; i--) { // 4 günden eski oda kayıtlarını temizle
      const k = localStorage.key(i);
      if (k && k.startsWith(L_PRE)) { const o = read(localStorage, k); if (!o || Date.now() - (o.ts || 0) > 4 * 864e5) localStorage.removeItem(k); }
    }
  } catch {}
}
function forget() {
  if (cred) { try { localStorage.removeItem(L_PRE + cred.room); } catch {} }
  try { sessionStorage.removeItem(S_KEY); } catch {}
  cred = null; current = null;
  if (ws) { try { ws.onclose = null; ws.close(); } catch {} ws = null; }
  wsOpen = false; clearTimeout(retryTimer); clearInterval(pollTimer); pollTimer = 0;
  $('conn').hidden = true;
}
function fail(text) { fatal = true; forget(); if (legacy) { location.replace(location.pathname); return; } history.replaceState(null, '', location.pathname); show('setup'); msg(text, true); fatal = false; }

async function http(op, p = {}) {
  const path = op === 'create' ? '/v1/create' : '/v1/' + op + '/' + (op === 'join' ? p.room : cred.room);
  let r, x;
  try { r = await fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: cred && cred.token, ...p }) }); x = await r.json(); }
  catch { throw Object.assign(new Error('Oda sunucusuna bağlanılamadı. İnternet bağlantını kontrol et.'), { net: true }); }
  if (!r.ok) throw Object.assign(new Error(x.error || 'Bir şeyler ters gitti.'), { code: r.status });
  return x;
}

function start(c) {
  remember(c);
  history.replaceState(null, '', location.pathname + '#oda=' + c.room);
  show(); msg('Odaya bağlanılıyor…');
  connect();
}

// ---------- Bağlantı ----------
function connect() {
  if (!cred || fatal) return;
  clearTimeout(retryTimer);
  if (ws) { try { ws.onclose = null; ws.close(); } catch {} }
  let sock;
  try { sock = new WebSocket(API.replace(/^http/, 'ws') + '/v1/ws/' + cred.room); } catch { return lost(); }
  ws = sock;
  sock.onopen = () => {
    if (ws !== sock) return;
    sock.send(JSON.stringify({ op: 'hello', token: cred.token }));
    setTimeout(() => { if (ws === sock && !wsOpen) { try { sock.close(); } catch {} } }, 6000); // açıldı ama cevap gelmiyorsa yedek yola geç
  };
  sock.onmessage = e => {
    if (ws !== sock || e.data === 'pong') return;
    let m; try { m = JSON.parse(e.data); } catch { return; }
    if (m.type === 'state') { wsOpen = true; retry = 0; clearInterval(pollTimer); pollTimer = 0; $('conn').hidden = true; draw(m.state); }
    else if (m.type === 'error') {
      if (m.code === 403 || m.code === 404) return fail(m.error);
      unpend(); msg(m.error, true); if (m.state) draw(m.state, true);
    }
  };
  sock.onclose = e => {
    if (ws !== sock) return;
    wsOpen = false; ws = null;
    if (e.code === 4403) return fail('Bu oturum artık geçerli değil. Yeni bir oda açabilirsin.');
    if (e.code === 4404) return fail('Oda artık açık değil. Yeni bir oda aç.');
    lost();
  };
}
function lost() {
  if (!cred || fatal) return;
  if (!current || !current.done) { $('conn').hidden = false; $('conn').className = 'conn bad'; $('conn').textContent = 'Bağlantı yeniden kuruluyor…'; }
  retry = Math.min(retry + 1, 6);
  retryTimer = setTimeout(connect, Math.min(15000, 600 * 2 ** retry));
  if (!pollTimer) pollTimer = setInterval(poll, 3000); // yedek: WebSocket yoksa HTTP ile durum sor
  poll();
}
async function poll() {
  if (!cred || wsOpen || (current && current.done)) { clearInterval(pollTimer); pollTimer = 0; return; }
  try { draw(await http('state')); } catch (e) { if (e.code === 403 || e.code === 404) fail(e.message); }
}
setInterval(() => { if (ws && ws.readyState === 1) ws.send('ping'); }, 25000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && cred && (!ws || ws.readyState > 1)) { retry = 0; connect(); }
});
window.addEventListener('online', () => { if (cred && (!ws || ws.readyState > 1)) { retry = 0; connect(); } });

async function send(op, p) {
  pending = true; clearTimeout(pendingTimer);
  pendingTimer = setTimeout(async () => { // WebSocket cevap vermezse aynı işlemi HTTP ile tekrarla (sunucu tekrarları zararsız sayar)
    if (!pending) return;
    try { draw(await http(op, p)); } catch (e) { if (e.code === 403 || e.code === 404) return fail(e.message); msg(e.message, true); }
    unpend();
  }, 5000);
  if (ws && ws.readyState === 1 && wsOpen) { ws.send(JSON.stringify({ op, ...p })); return; }
  clearTimeout(pendingTimer);
  try { draw(await http(op, p)); } catch (e) { if (e.code === 403 || e.code === 404) return fail(e.message); msg(e.message, true); }
  unpend();
}
function unpend() { pending = false; clearTimeout(pendingTimer); if (current) draw(current, true); }

// ---------- Ekran ----------
let shownKey = '';
function draw(s, force) {
  if (!s) return;
  if (current && s.room === current.room && s.revision < current.revision) return;
  if (!force) { pending = false; clearTimeout(pendingTimer); } // sunucudan gelen her durum bekleyen işlemi bitirir
  current = s;

  if (s.waiting) {
    show('lobby');
    if (cred.invite) $('invite').value = location.origin + location.pathname + '#oda=' + s.room + '&davet=' + cred.invite + (cred.catalog ? '&v=2' : '');
    msg(''); return;
  }
  if (s.done) return drawResult(s);
  show('game');

  const q = data.questions[s.question];
  if (!q) { msg('Bu soru cihazındaki listede yok. Sayfayı yenile.', true); return; }
  $('counter').textContent = (s.index + 1) + ' / ' + s.total;
  $('barFill').style.width = (100 * s.index / s.total) + '%';
  const p = s.partner, pe = $('partner');
  pe.className = 'partner ' + (p.online ? 'on' : 'off');
  pe.textContent = !p.online ? 'Arkadaşın bağlı değil'
    : s.revealed ? (p.ready ? 'Arkadaşın hazır' : 'Arkadaşın sonuca bakıyor')
    : p.answered ? 'Arkadaşın seçti' : 'Arkadaşın düşünüyor…';

  const key = s.room + ':' + s.index + ':' + s.question;
  if (key !== shownKey) {
    shownKey = key;
    $('question').textContent = q[0];
    $('choices').replaceChildren(...[0, 1].map(i => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'choice'; b.dataset.i = i;
      const art = document.createElement('span'); art.className = 'art';
      if (q[3] && q[3][i]) { const img = new Image(); img.alt = ''; img.decoding = 'async'; img.src = '../' + q[3][i]; img.onerror = () => { img.remove(); art.textContent = q[4][i] || ''; }; art.append(img); }
      else art.textContent = q[4][i] || '';
      const label = document.createElement('b'); label.textContent = q[1 + i];
      const tags = document.createElement('span'); tags.className = 'tags';
      b.append(art, label, tags);
      b.onclick = () => { if (!current || current.me.answered || pending) return; send('vote', { index: current.index, choice: i }); draw(current, true); };
      return b;
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  const me = s.me, rv = s.revealed;
  for (const b of $('choices').children) {
    const i = +b.dataset.i;
    b.disabled = me.answered || pending;
    b.classList.toggle('mine', me.choice === i);
    b.classList.toggle('dim', !!rv && rv[0] !== i && rv[1] !== i);
    b.setAttribute('aria-pressed', String(me.choice === i));
    const tags = b.querySelector('.tags'); tags.replaceChildren();
    if (rv) {
      if (rv[0] === i) tags.append(Object.assign(document.createElement('span'), { className: 'tag me', textContent: 'Sen' }));
      if (rv[1] === i) tags.append(Object.assign(document.createElement('span'), { className: 'tag them', textContent: 'Arkadaşın' }));
    }
  }
  const v = $('verdict');
  v.hidden = !rv;
  if (rv) { v.className = 'verdict ' + (rv[0] === rv[1] ? 'same' : 'diff'); v.textContent = rv[0] === rv[1] ? 'Aynı şıkkı seçtiniz!' : 'Farklı seçtiniz.'; }
  const nx = $('next');
  nx.hidden = !rv;
  if (rv) {
    nx.disabled = me.ready || pending;
    nx.textContent = me.ready ? 'Arkadaşın bekleniyor…' : s.index === s.total - 1 ? 'Sonucu gör' : 'Sonraki soru';
  }
  msg(rv ? (me.ready ? 'İkiniz de hazır olunca sonraki soru açılır.' : '')
    : me.answered ? 'Seçimin kaydedildi. Arkadaşın da seçince iki cevap birden açılacak.'
    : 'Şıkkını seç. Arkadaşın da seçmeden cevabın ona görünmez.');
}
$('next').onclick = () => { if (current && current.revealed && !current.me.ready && !pending) { send('ready', { index: current.index }); draw(current, true); } };

function drawResult(s) {
  show('result');
  const pct = s.total ? Math.round(100 * s.same / s.total) : 0;
  $('pct').textContent = '%' + pct;
  $('score').textContent = s.total + ' sorudan ' + s.same + ' tanesinde aynı şıkkı seçtiniz.';
  const list = $('hist'); list.replaceChildren();
  for (const [qid, a0, a1] of (s.history || [])) {
    const q = data.questions[qid]; if (!q) continue;
    const mine = s.host ? a0 : a1, theirs = s.host ? a1 : a0;
    const li = document.createElement('li'); li.className = mine === theirs ? 's' : 'd';
    const mark = document.createElement('span'); mark.textContent = mine === theirs ? '✓' : '≠';
    const t = document.createElement('div'); t.textContent = q[0];
    const sm = document.createElement('small'); sm.textContent = 'Sen: ' + q[1 + mine] + ' · Arkadaşın: ' + q[1 + theirs];
    t.append(sm); li.append(mark, t); list.append(li);
  }
  list.hidden = !list.children.length;
  msg(''); $('conn').hidden = true;
}

// ---------- Düğmeler ----------
$('setup').onsubmit = async e => {
  e.preventDefault();
  const btn = $('create'); if (btn.disabled) return;
  btn.disabled = true; msg('Oda açılıyor…');
  try {
    const key = $('bank').value, ids = shuffled(bankIds(key));
    const deck = length === 'all' ? ids : ids.slice(0, length);
    const x = await http('create', { deck, version: data.version, bank: key });
    start({ room: x.room, token: x.token, invite: x.invite, role: 'host', catalog:legacy ? 0 : 2 });
  } catch (err) { msg(err.message, true); }
  finally { btn.disabled = false; }
};
$('join').onclick = async () => {
  const btn = $('join'); if (btn.disabled) return;
  const hp = new URLSearchParams(location.hash.slice(1));
  btn.disabled = true; msg('Odaya katılıyorsun…');
  try {
    const x = await http('join', { room: hp.get('oda'), invite: hp.get('davet') });
    start({ room: hp.get('oda'), token: x.token, role: 'guest', catalog:legacy ? 0 : 2 });
    draw(x.state);
  } catch (err) {
    msg(err.code === 409 ? 'Bu odada zaten iki oyuncu var. Arkadaşından yeni bir davet iste.' : err.message, true);
  } finally { btn.disabled = false; }
};
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('invite').value); msg('Davet bağlantısı kopyalandı.'); }
  catch { $('invite').select(); msg('Bağlantıyı seçtim; kopyalayıp gönderebilirsin.'); }
};
$('share').onclick = async () => {
  const url = $('invite').value;
  if (navigator.share) { try { await navigator.share({ title: 'O mu Bu mu · Canlı oda', text: 'Benimle canlı oynar mısın? Aynı soruyu aynı anda cevaplayalım:', url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  $('copy').onclick();
};
$('invite').onfocus = () => $('invite').select();

$('newRoom').onclick = () => { forget(); location.replace(location.pathname); };
// ---------- Açılış ----------
(function boot() {
  if (!API) { show('setup'); msg('Canlı oda sunucusu henüz ayarlanmadı.', true); $('create').disabled = true; return; }
  const hp = new URLSearchParams(location.hash.slice(1)), room = hp.get('oda'), invite = hp.get('davet');
  const valid = v => /^[0-9a-f]{32}$/.test(v || '');
  let sess = read(sessionStorage, S_KEY);
  if (room && sess && sess.room !== room) sess = null;
  const local = valid(room) ? read(localStorage, L_PRE + room) : null;
  if (sess) return start(sess);
  if (valid(room) && valid(invite)) {
    if (local && local.role === 'guest') return start(local);
    show('joinbox'); $('joinMine').hidden = !(local && local.role === 'host'); msg(''); return;
  }
  if (valid(room) && local) return start(local);
  show('setup');
  if (room) msg('Bu oda bu cihazda kayıtlı değil. Davet bağlantısını tekrar açabilir ya da yeni oda açabilirsin.', true);
})();
