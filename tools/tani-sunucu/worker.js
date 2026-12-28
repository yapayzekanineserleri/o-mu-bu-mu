// YZEAnket · "Beni ne kadar tanıyorsun?" sunucusu (ayrı Cloudflare Worker: yze-tani, veritabanı: D1 yze-tani)
// Ayrıntılar README.md içinde. Hesap ve çerez yok; testler 30 gün sonra silinir.
const ORIGINS = ['https://yzeanket.com', 'https://www.yzeanket.com', 'https://yzeanket.com.tr', 'https://www.yzeanket.com.tr'];
const HARF = 'ABCDEFGHJKLMNPRSTUVYZ23456789', KOD = /^[A-Z2-9]{6}$/, ANAHTAR = /^[0-9a-f]{32}$/;
const GUN = 86400000, OMUR = 30 * GUN, EN_COK_CEVAP = 500, LIMIT = { test: 20, cevap: 120, not: 60 };
const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async s => hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))));
const temiz = (x, n) => typeof x === 'string' ? x.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n) : '';
const yeniKod = () => { let s = ''; while (s.length < 6) for (const b of crypto.getRandomValues(new Uint8Array(12))) if (b < 232 && s.length < 6) s += HARF[b % 29]; return s; };

// Küfür süzgeci: suzgec.js ile aynı işlev
/*SUZGEC*/
function kabaMi(metin) {
  const KOK = /^(am(k|q|ina|ını|ına|cık|cik|cığ|cig|ınako\S*|inako\S*|salak)\S*|a(q|mq)|sik|sik(tir|tiğ|tig|tim|tik|er|ey|eyim|im|imde|imi|ik|iş|ec|me)\S*|ya(rr|r)a[kğ]\S*|dalyara\S*|göt(ü|üm|ün|üne|ünü|üme|ümü|e|ten|lü|veren\S*|le[kğ]\S*|oş\S*)?|or[ou]s[pb]u\S*|piç(ler|lik|i|in|e|sin|siniz)?|kahpe\S*|pezeven[kg]\S*|ibne\S*|puşt\S*|gavat\S*|kaltak\S*|sürtük\S*|yavşa[kğ]\S*|fahişe\S*|taşş?a[kğ]\S*|şerefsiz\S*|gotveren\S*|orosp\S*|fuck\S*|bitch\S*|porno\S*)$/;
  const MASUM = /^(taşak|sikke\S*|yarak(ı|lı)?ş\S*|yarat\S*)$/;
  let s = String(metin || "").replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase().normalize("NFC").replace(/[\u200b-\u200f]/g, "");
  s = s.replace(/[^\s]+/g, w => /[a-zçğıöşü]/.test(w) && /[0-9@$!]/.test(w) ? w.replace(/[@4]/g, "a").replace(/3/g, "e").replace(/0/g, "o").replace(/[1!](?=.)/g, "i").replace(/[$5]/g, "s") : w);
  s = s.replace(/([a-zçğıöşü])[.\-_*'’]+(?=[a-zçğıöşü](?:[.\-_*'’]|\b|$))/g, "$1"); // a.q, s-i-k
  s = s.replace(/(?:^|\s)((?:[a-zçğıöşü]\s+){2,}[a-zçğıöşü])(?=\s|$)/g, (m, g) => " " + g.replace(/\s+/g, "")); // s i k t i r
  return (s.match(/[a-zçğıöşü]+/g) || []).some(w => { const t = w.replace(/(.)\1{2,}/g, "$1"), k = w.replace(/(.)\1+/g, "$1"); return !MASUM.test(w) && (KOK.test(w) || KOK.test(t) || KOK.test(k)); });
}
/*SUZGEC-SON*/
const KABA = 'Burada uygunsuz bir kelime var. Başka türlü yazar mısın?';

let hazir = null;
function sema(db) {
  return hazir ||= db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS testler (kod TEXT PRIMARY KEY, anahtar TEXT NOT NULL, ad TEXT NOT NULL, sorular TEXT NOT NULL, zaman INTEGER NOT NULL)'),
    db.prepare('CREATE TABLE IF NOT EXISTS cevaplar (id INTEGER PRIMARY KEY AUTOINCREMENT, kod TEXT NOT NULL, ad TEXT NOT NULL, c TEXT NOT NULL, puan INTEGER NOT NULL, zaman INTEGER NOT NULL)'),
    db.prepare('CREATE INDEX IF NOT EXISTS cevap_kod ON cevaplar(kod)'),
    db.prepare('CREATE TABLE IF NOT EXISTS sinir (anahtar TEXT PRIMARY KEY, n INTEGER NOT NULL, saat INTEGER NOT NULL)'),
    db.prepare('CREATE TABLE IF NOT EXISTS tuz (saat INTEGER PRIMARY KEY, t TEXT NOT NULL)'),
    db.prepare('CREATE TABLE IF NOT EXISTS notlar (cevap INTEGER PRIMARY KEY, kod TEXT NOT NULL, jeton TEXT NOT NULL, metin TEXT NOT NULL)'), // her yeni cevaba bir satır; metin sonradan yazılır
    db.prepare('CREATE INDEX IF NOT EXISTS not_kod ON notlar(kod)')
  ]).catch(e => { hazir = null; throw e; });
}
// Bağlantı adresi (IP) hiçbir yere yazılmaz: her saat değişen ve silinen rastgele bir tuzla özetlenip yalnızca sayaç için kullanılır.
async function asti(env, req, tur, ctx) {
  const saat = Math.floor(Date.now() / 3600000), db = env.DB;
  const y = await db.prepare('INSERT OR IGNORE INTO tuz (saat, t) VALUES (?1, ?2)').bind(saat, hex(crypto.getRandomValues(new Uint8Array(16)))).run();
  if (y.meta.changes) ctx.waitUntil(supur(db)); // saatte bir: süresi dolan testler, cevaplar ve sayaçlar silinir
  const { t } = await db.prepare('SELECT t FROM tuz WHERE saat = ?1').bind(saat).first();
  const k = tur + ':' + (await sha(t + '|' + (req.headers.get('CF-Connecting-IP') || ''))).slice(0, 16);
  const r = await db.prepare('INSERT INTO sinir (anahtar, n, saat) VALUES (?1, 1, ?2) ON CONFLICT(anahtar) DO UPDATE SET n = n + 1 RETURNING n').bind(k, saat).first();
  return r.n > LIMIT[tur];
}
async function supur(db) {
  const e = Date.now() - OMUR;
  await db.batch([
    db.prepare('DELETE FROM notlar WHERE kod IN (SELECT kod FROM testler WHERE zaman < ?1)').bind(e),
    db.prepare('DELETE FROM cevaplar WHERE kod IN (SELECT kod FROM testler WHERE zaman < ?1)').bind(e),
    db.prepare('DELETE FROM testler WHERE zaman < ?1').bind(e),
    db.prepare('DELETE FROM sinir WHERE saat < ?1').bind(Math.floor(Date.now() / 3600000)),
    db.prepare('DELETE FROM tuz WHERE saat < ?1').bind(Math.floor(Date.now() / 3600000))
  ]);
}
export default {
  async scheduled(_, env) { await sema(env.DB); await supur(env.DB); },
  async fetch(req, env, ctx) {
    const origin = req.headers.get('Origin') || '', izinli = ORIGINS.includes(origin) || (!!env.EK_KOKEN && origin === env.EK_KOKEN);
    const h = { 'Content-Type': 'application/json; charset=utf-8', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', 'Vary': 'Origin' };
    if (izinli) Object.assign(h, { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, X-Anahtar', 'Access-Control-Max-Age': '86400' });
    const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: h });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    try {
      const db = env.DB, yol = new URL(req.url).pathname.split('/').filter(Boolean); // v1/test/KOD/(cevap|not|sonuclar) ya da cevap/ID
      if (yol[0] !== 'v1' || yol[1] !== 'test' || yol.length > 5 || (yol.length === 5 && !(yol[3] === 'cevap' && req.method === 'DELETE'))) return json({ hata: 'Bulunamadı.' }, 404);
      if (req.method !== 'GET' && !izinli) return json({ hata: 'İzin yok.' }, 403);
      await sema(db);
      let x = {};
      if (req.method === 'POST') {
        const t = await req.text(); if (t.length > 12000) return json({ hata: 'Çok uzun.' }, 413);
        try { x = JSON.parse(t) || {}; } catch { return json({ hata: 'Geçersiz istek.' }, 400); }
      }
      if (yol.length === 2 && req.method === 'POST') {
        const ad = temiz(x.ad, 24), S = Array.isArray(x.sorular) ? x.sorular.slice(0, 11) : [];
        const sorular = S.map(q => ({ s: temiz(q && q.s, 120), o: (Array.isArray(q && q.o) ? q.o : []).slice(0, 4).map(o => temiz(o, 60)), d: q && q.d }));
        if (!ad || sorular.length !== 10 || sorular.some(q => !q.s || q.o.length < 2 || q.o.some(o => !o) || !Number.isInteger(q.d) || q.d < 0 || q.d >= q.o.length)) return json({ hata: 'Adını ve 10 soruyu tamamla.' }, 400);
        if (kabaMi([ad, ...sorular.flatMap(q => [q.s, ...q.o])].join(' '))) return json({ hata: KABA }, 400);
        if (await asti(env, req, 'test', ctx)) return json({ hata: 'Çok fazla test hazırladın. Bir saat sonra yeniden dene.' }, 429);
        const anahtar = hex(crypto.getRandomValues(new Uint8Array(16))), oz = await sha(anahtar);
        for (let i = 0; i < 5; i++) {
          const kod = yeniKod(), r = await db.prepare('INSERT OR IGNORE INTO testler (kod, anahtar, ad, sorular, zaman) VALUES (?1, ?2, ?3, ?4, ?5)').bind(kod, oz, ad, JSON.stringify(sorular), Date.now()).run();
          if (r.meta.changes) { return json({ kod, anahtar }); }
        }
        return json({ hata: 'Kod üretilemedi, yeniden dene.' }, 500);
      }
      const kod = String(yol[2] || '').toUpperCase(); if (!KOD.test(kod)) return json({ hata: 'Kod 6 harf ya da rakamdan oluşur.' }, 400);
      const t = await db.prepare('SELECT anahtar, ad, sorular, zaman FROM testler WHERE kod = ?1 AND zaman > ?2').bind(kod, Date.now() - OMUR).first();
      if (!t) return json({ hata: 'Bu test bulunamadı. Kodu kontrol et; süresi dolmuş ya da silinmiş olabilir.' }, 404);
      const sorular = JSON.parse(t.sorular), son = yol[3];
      if (!son && req.method === 'GET') return json({ kod, ad: t.ad, sorular: sorular.map(({ s, o }) => ({ s, o })) });
      if (son === 'cevap' && req.method === 'POST') {
        const ad = temiz(x.ad, 24), c = x.c;
        if (!ad || !Array.isArray(c) || c.length !== sorular.length || c.some((v, i) => !Number.isInteger(v) || v < 0 || v >= sorular[i].o.length)) return json({ hata: 'Adını yaz ve bütün soruları cevapla.' }, 400);
        if (kabaMi(ad)) return json({ hata: KABA }, 400);
        if (await asti(env, req, 'cevap', ctx)) return json({ hata: 'Biraz yavaşla, sonra yeniden dene.' }, 429);
        const puan = c.filter((v, i) => v === sorular[i].d).length;
        const r = await db.prepare('INSERT INTO cevaplar (kod, ad, c, puan, zaman) SELECT ?1, ?2, ?3, ?4, ?5 WHERE (SELECT COUNT(*) FROM cevaplar WHERE kod = ?1) < ?6 RETURNING id').bind(kod, ad, JSON.stringify(c), puan, Date.now(), EN_COK_CEVAP).first();
        const jeton = r ? hex(crypto.getRandomValues(new Uint8Array(16))) : undefined;
        if (r) await db.prepare('INSERT INTO notlar (cevap, kod, jeton, metin) VALUES (?1, ?2, ?3, ?4)').bind(r.id, kod, await sha(jeton), '').run();
        const s = await db.prepare('SELECT COUNT(*) AS n, SUM(puan > ?2) AS ust FROM cevaplar WHERE kod = ?1').bind(kod, puan).first();
        // Sıralamada yalnızca adının görüneceği söylenerek çözenler (notlar satırı olanlar) yer alır.
        const l = await db.prepare('SELECT c.id, c.ad, c.puan FROM cevaplar c JOIN notlar n ON n.cevap = c.id WHERE c.kod = ?1 ORDER BY c.puan DESC, c.id ASC LIMIT 100').bind(kod).all();
        return json({ cevap: r && r.id, jeton, liste: l.results.map(k => ({ ad: k.ad, puan: k.puan, ben: !!r && k.id === r.id })), puan, dogru: sorular.map(q => q.d), sira: (s.ust || 0) + 1, kisi: s.n, kaydedildi: !!r });
      }
      if (son === 'not' && req.method === 'POST') {
        const metin = temiz(x.metin, 200);
        if (!metin || !Number.isInteger(x.cevap) || !ANAHTAR.test(x.jeton)) return json({ hata: 'Önce bir şey yaz.' }, 400);
        if (kabaMi(metin)) return json({ hata: KABA }, 400);
        if (await asti(env, req, 'not', ctx)) return json({ hata: 'Biraz yavaşla, sonra yeniden dene.' }, 429);
        const r = await db.prepare('UPDATE notlar SET metin = ?1 WHERE cevap = ?2 AND kod = ?3 AND jeton = ?4').bind(metin, x.cevap, kod, await sha(x.jeton)).run();
        return r.meta.changes ? json({ tamam: true }) : json({ hata: 'Bu not gönderilemedi.' }, 403);
      }
      const a = req.headers.get('X-Anahtar') || '';
      if (!ANAHTAR.test(a) || await sha(a) !== t.anahtar) return json({ hata: 'Bu sayfayı yalnızca testi hazırlayan açabilir.' }, 403);
      if (son === 'sonuclar' && req.method === 'GET') {
        const r = await db.prepare('SELECT c.id, c.ad, c.c, c.puan, c.zaman, n.metin FROM cevaplar c LEFT JOIN notlar n ON n.cevap = c.id WHERE c.kod = ?1 ORDER BY c.puan DESC, c.id ASC').bind(kod).all();
        return json({ kod, ad: t.ad, sorular, bitis: t.zaman + OMUR, kisiler: r.results.map(k => ({ id: k.id, ad: k.ad, c: JSON.parse(k.c), puan: k.puan, zaman: k.zaman, not: k.metin || '' })) });
      }
      if (yol.length === 5) {
        const id = Number(yol[4]); if (!Number.isInteger(id)) return json({ hata: 'Bulunamadı.' }, 404);
        await db.batch([db.prepare('DELETE FROM notlar WHERE cevap = ?1 AND kod = ?2').bind(id, kod), db.prepare('DELETE FROM cevaplar WHERE id = ?1 AND kod = ?2').bind(id, kod)]);
        return json({ silindi: true });
      }
      if (!son && req.method === 'DELETE') {
        await db.batch([db.prepare('DELETE FROM notlar WHERE kod = ?1').bind(kod), db.prepare('DELETE FROM cevaplar WHERE kod = ?1').bind(kod), db.prepare('DELETE FROM testler WHERE kod = ?1').bind(kod)]);
        return json({ silindi: true });
      }
      return json({ hata: 'Bulunamadı.' }, 404);
    } catch (e) { return json({ hata: 'Sunucuda bir sorun oldu, yeniden dene.' }, 500); }
  }
};
