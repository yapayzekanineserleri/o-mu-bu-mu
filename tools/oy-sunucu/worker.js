// YZEAnket · "Herkes ne seçti?" sayaç sunucusu (ayrı Cloudflare Worker: yze-oy, veritabanı: D1 yze-oylar)
// - Her anket sorusu için yalnızca iki toplam tutulur: kaç kişi üsttekini (a), kaç kişi alttakini (b) seçti.
// - Kim seçti, ne zaman seçti, hangi cihazdan seçti saklanmaz. Hesap ya da çerez yok.
// - Aynı soruya bir tarayıcı bir kez oy verir (bunu tarayıcı kendisi hatırlar).
// - Kötüye kullanıma karşı saatlik sınır: IP adresi saklanmaz, yalnızca tuzlanmış özetinin bir kısmı bir saatlik sayaçta durur.
const ORIGINS = ['https://yzeanket.com', 'https://www.yzeanket.com', 'https://yzeanket.com.tr', 'https://www.yzeanket.com.tr'];
const QID = /^[a-z0-9-]{1,40}:[0-9a-z]{1,10}$/;
const SAATLIK_OY = 400, TOPLU_EN_FAZLA = 40;

let ready = null;
function schema(db) {
  return ready ||= db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS oylar (q TEXT PRIMARY KEY, a INTEGER NOT NULL DEFAULT 0, b INTEGER NOT NULL DEFAULT 0)'),
    db.prepare('CREATE TABLE IF NOT EXISTS sinir (anahtar TEXT PRIMARY KEY, n INTEGER NOT NULL, saat INTEGER NOT NULL)'),
    db.prepare('CREATE TABLE IF NOT EXISTS tuz (saat INTEGER PRIMARY KEY, t TEXT NOT NULL)')
  ]).catch(e => { ready = null; throw e; });
}
function headers(origin) {
  const h = { 'Content-Type': 'application/json; charset=utf-8', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', 'Vary': 'Origin' };
  if (ORIGINS.includes(origin)) Object.assign(h, { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' });
  return h;
}
const json = (origin, body, status = 200) => new Response(JSON.stringify(body), { status, headers: headers(origin) });
async function sinirda(env, req) {
  // IP hiçbir yere yazılmaz: her saat değişen ve silinen rastgele bir tuzla özetlenip yalnızca sayaç için kullanılır.
  const saat = Math.floor(Date.now() / 3600000), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const y = await env.DB.prepare('INSERT OR IGNORE INTO tuz (saat, t) VALUES (?1, ?2)').bind(saat, hex(crypto.getRandomValues(new Uint8Array(16)))).run();
  if (y.meta.changes) await env.DB.batch([env.DB.prepare('DELETE FROM sinir WHERE saat < ?1').bind(saat), env.DB.prepare('DELETE FROM tuz WHERE saat < ?1').bind(saat)]);
  const { t } = await env.DB.prepare('SELECT t FROM tuz WHERE saat = ?1').bind(saat).first();
  const k = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t + '|' + (req.headers.get('CF-Connecting-IP') || '')))).slice(0, 16);
  const r = await env.DB.prepare(`INSERT INTO sinir (anahtar, n, saat) VALUES (?1, 1, ?2)
    ON CONFLICT(anahtar) DO UPDATE SET n = n + 1 RETURNING n`).bind(k, saat).first();
  return r && r.n > SAATLIK_OY;
}
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: headers(origin) });
    try {
      await schema(env.DB);
      // GET /v1/oylar?q=id1,id2 → { oylar: { id1: {a,b}, ... } }
      if (req.method === 'GET' && url.pathname === '/v1/oylar') {
        const ids = (url.searchParams.get('q') || '').split(',').filter(x => QID.test(x)).slice(0, TOPLU_EN_FAZLA);
        const oylar = {};
        if (ids.length) {
          const r = await env.DB.prepare(`SELECT q, a, b FROM oylar WHERE q IN (${ids.map((_, i) => '?' + (i + 1)).join(',')})`).bind(...ids).all();
          for (const x of r.results || []) oylar[x.q] = { a: x.a, b: x.b };
        }
        return json(origin, { oylar });
      }
      // POST /v1/oy { q, s: "a"|"b", eski?: "a"|"b" } → { a, b }
      if (req.method === 'POST' && url.pathname === '/v1/oy') {
        if (!ORIGINS.includes(origin)) return json(origin, { hata: 'İzin yok.' }, 403);
        let x; try { x = await req.json(); } catch { x = {}; }
        const q = String(x.q || ''), s = x.s, eski = x.eski;
        if (!QID.test(q) || (s !== 'a' && s !== 'b') || (eski !== undefined && eski !== 'a' && eski !== 'b')) return json(origin, { hata: 'Geçersiz istek.' }, 400);
        if (await sinirda(env, req)) return json(origin, { hata: 'Biraz yavaşla.' }, 429);
        let r;
        if (eski && eski !== s) {
          // Seçimini değiştiren: eski şıktan bir düş, yenisine bir ekle (sıfırın altına inmez).
          r = await env.DB.prepare(`INSERT INTO oylar (q, a, b) VALUES (?1, ?2, ?3) ON CONFLICT(q) DO UPDATE SET
            a = MAX(0, a + ?2 - ?4), b = MAX(0, b + ?3 - ?5) RETURNING a, b`)
            .bind(q, s === 'a' ? 1 : 0, s === 'b' ? 1 : 0, eski === 'a' ? 1 : 0, eski === 'b' ? 1 : 0).first();
        } else {
          r = await env.DB.prepare(`INSERT INTO oylar (q, a, b) VALUES (?1, ?2, ?3) ON CONFLICT(q) DO UPDATE SET
            a = a + ?2, b = b + ?3 RETURNING a, b`).bind(q, s === 'a' ? 1 : 0, s === 'b' ? 1 : 0).first();
        }
        return json(origin, { a: r.a, b: r.b });
      }
      return json(origin, { hata: 'Bulunamadı.' }, 404);
    } catch (e) {
      return json(origin, { hata: 'Sunucu hatası.' }, 500);
    }
  }
};
