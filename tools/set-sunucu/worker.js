// YZEAnket · Kendi setini oluştur sunucusu (ayrı Cloudflare Worker: yze-set, veritabanı: D1 yze-setler)
// - Hesap yok. Seti oluşturan kişiye gizli bir düzenleme anahtarı verilir; sunucu anahtarın yalnızca özetini saklar.
// - Set, sahibi paylaşımı açana kadar oynanamaz. Paylaşım kapatılınca link ve görseller hemen erişilemez olur.
// - Setler hiçbir listede, aramada ya da katalogda yer almaz. Kimlikler tahmin edilemez.
// - Oyuncudan hiçbir şey alınmaz ve kaydedilmez. Sunucu oyuncunun seçimlerini görmez.
// - Saatlik sınırlar için IP adresi saklanmaz, yalnızca tuzlanmış özeti bir saatlik sayaçta tutulur.
// Anket verisine, turnuvaya, Canlı Oda'ya ve Dosya Açık'a bağlı değildir.
// FILES: önizleme için set/ sayfaları (derleme betiği doldurur). Canlı sitede bu sayfaları GitHub Pages sunar.
const FILES = typeof __FILES__ !== 'undefined' ? __FILES__ : {};

const ORIGINS = ['https://yzeanket.com', 'https://www.yzeanket.com', 'https://yzeanket.com.tr', 'https://www.yzeanket.com.tr'];
const MAX_Q = 30, MAX_IMG = 400 * 1024, MAX_NAME = 60, MAX_TEXT = 80, MAX_TITLE = 100;
const LIMITS = { olustur: 12, kaydet: 600, gorsel: 200 }; // bir bağlantıdan saatte
const ID = /^[A-Za-z0-9_-]{22}$/, GID = /^[A-Za-z0-9_-]{22}$/, TOKEN = /^[0-9a-f]{48}$/;
const TEMALAR = ['arkadas', 'aile', 'cift', 'bos'];

const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const newId = () => b64url(crypto.getRandomValues(new Uint8Array(16)));
const hex = bytes => [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
const sha = async s => hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))));

let ready = null;
function schema(db) {
  return ready ||= db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS setler (id TEXT PRIMARY KEY, anahtar TEXT NOT NULL, ad TEXT NOT NULL, tema TEXT, veri TEXT NOT NULL,
      acik INTEGER NOT NULL DEFAULT 0, rev INTEGER NOT NULL DEFAULT 1, olusturma INTEGER, guncelleme INTEGER)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS gorseller (id TEXT PRIMARY KEY, set_id TEXT NOT NULL, tur TEXT NOT NULL, veri BLOB NOT NULL, boyut INTEGER, olusturma INTEGER)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS gorsel_set ON gorseller(set_id)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS sinir (anahtar TEXT PRIMARY KEY, n INTEGER NOT NULL, saat INTEGER NOT NULL)`)
  ]).catch(e => { ready = null; throw e; });
}

function headers(origin, extra = {}) {
  const h = { 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', ...extra };
  if (ORIGINS.includes(origin)) Object.assign(h, { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '600', 'Vary': 'Origin' });
  return h;
}

// Şablonlar sunucuda: yeni set bunlardan biriyle doldurulur. Hepsi düzenlenebilir.
const SABLON = {
  arkadas: { ad: 'Arkadaş grubumuz', sorular: [
    ['Hafta sonu planı', 'Evde film gecesi', 'Dışarıda gece hayatı'], ['Kahvaltı', 'Serpme kahvaltı', 'Ayakta simit çay'],
    ['Grup sohbetinde', 'Sesli mesaj', 'Uzun uzun yazmak'], ['Doğum günü', 'Sürpriz parti', 'Küçük bir akşam yemeği'],
    ['Yolculukta', 'Şoför koltuğu', 'Muavin koltuğu'], ['Oyun gecesi', 'Tabu', 'Monopoly'],
    ['Tatil', 'Deniz kenarı', 'Dağ evi'], ['Fotoğrafta', 'Pozlu kare', 'Doğal an']] },
  aile: { ad: 'Bizim aile', sorular: [
    ['Pazar kahvaltısı', 'Evde uzun kahvaltı', 'Dışarıda kahvaltı'], ['Bayramda', 'Memlekete gitmek', 'Tatile gitmek'],
    ['Akşam yemeği', 'Ev yemeği', 'Dışarıdan sipariş'], ['Kumanda kimde?', 'Haberler', 'Dizi'],
    ['Yaz tatili', 'Yazlık', 'Kamp'], ['Misafirlik', 'Misafir gelsin', 'Biz gidelim'],
    ['Ev işi', 'Bulaşık', 'Çamaşır'], ['Aile fotoğrafı', 'Herkes poz versin', 'Doğal çekilsin']] },
  cift: { ad: 'İkimiz', sorular: [
    ['İlk buluşma', 'Kahve', 'Akşam yemeği'], ['Film gecesi', 'Romantik komedi', 'Korku filmi'],
    ['Hediye', 'Sürpriz', 'Birlikte seçmek'], ['Tatil', 'Şehir turu', 'Sahil'],
    ['Tartışınca', 'Hemen konuşmak', 'Bir gece bekleyip konuşmak'], ['Yıl dönümü', 'Büyük kutlama', 'Baş başa sade bir akşam'],
    ['Pazar günü', 'Evde dinlenmek', 'Dışarıda gezmek'], ['Mesajlaşma', 'Gün boyu yazışmak', 'Akşam uzun sohbet']] },
  bos: { ad: 'Yeni set', sorular: [['', '', '']] }
};
const fromTemplate = k => SABLON[k].sorular.map(([t, a, b]) => ({ id: newId().slice(0, 8), t, a: { x: a, g: null }, b: { x: b, g: null } }));

// Gelen soru listesini temizler. Yayındaki sette her şıkta yazı ya da görsel olmalı.
function clean(list) {
  if (!Array.isArray(list) || list.length > MAX_Q) throw new Error('En fazla ' + MAX_Q + ' soru eklenebilir.');
  const str = (v, n) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);
  const opt = o => ({ x: str(o && o.x, MAX_TEXT), g: o && typeof o.g === 'string' && GID.test(o.g) ? o.g : null });
  const out = list.map((q, i) => ({ id: str(q && q.id, 12) || String(i), t: str(q && q.t, MAX_TITLE), a: opt(q && q.a), b: opt(q && q.b) }));
  return out;
}

async function limit(db, ip, kind) {
  const hour = Math.floor(Date.now() / 3600e3);
  const key = kind + ':' + (await sha('yze-set|' + ip)).slice(0, 24) + ':' + hour;
  const r = await db.prepare('INSERT INTO sinir (anahtar, n, saat) VALUES (?, 1, ?) ON CONFLICT(anahtar) DO UPDATE SET n = n + 1 RETURNING n').bind(key, hour).first();
  if (Math.random() < 0.02) await db.prepare('DELETE FROM sinir WHERE saat < ?').bind(hour - 2).run();
  return r.n <= LIMITS[kind];
}

async function owner(db, req, id) {
  const m = /^Bearer ([0-9a-f]{48})$/.exec(req.headers.get('Authorization') || '');
  if (!m) return null;
  const row = await db.prepare('SELECT * FROM setler WHERE id = ?').bind(id).first();
  return row && row.anahtar === await sha(m[1]) ? row : null;
}

function isImage(b) {
  const jpg = b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  const webp = b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50;
  return jpg ? 'image/jpeg' : webp ? 'image/webp' : null;
}

const view = (row, own) => {
  const veri = JSON.parse(row.veri);
  return own ? { id: row.id, ad: row.ad, tema: row.tema, sorular: veri, acik: !!row.acik, rev: row.rev } : { id: row.id, ad: row.ad, sorular: veri };
};

export default {
  async fetch(req, env) {
    const url = new URL(req.url), origin = req.headers.get('Origin') || '';
    const send = (status, data, extra) => new Response(JSON.stringify(data), { status, headers: headers(origin, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra }) });
    const fail = (status, error) => send(status, { error });

    // Önizleme sayfaları (yalnızca workers.dev adresinde; canlı sitede GitHub Pages sunar)
    if (!url.pathname.startsWith('/v1/')) {
      if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('', { status: 405 });
      if (url.pathname === '/' || url.pathname === '/set') return Response.redirect(url.origin + '/set/olustur.html', 302);
      const f = FILES[url.pathname === '/set/' ? '/set/index.html' : url.pathname];
      if (!f) return new Response('Bulunamadı', { status: 404, headers: headers('') });
      return new Response(f[1], { headers: headers('', { 'Content-Type': f[0], 'Cache-Control': 'no-cache' }) });
    }

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: headers(origin) });
    if (origin && origin !== url.origin && !ORIGINS.includes(origin)) return fail(403, 'Bu adresten erişilemez.');

    const db = env.DB;
    await schema(db);
    const ip = req.headers.get('CF-Connecting-IP') || 'yok';
    const p = url.pathname.split('/').slice(2); // ['set', id, 'gorsel'] ya da ['g', gid]

    const body = async max => {
      const t = await req.text();
      if (t.length > max) throw new Error('İstek çok büyük.');
      return JSON.parse(t || '{}');
    };

    try {
      // Görsel: paylaşım açıksa herkese, kapalıysa yalnızca sahibine
      if (p[0] === 'g' && p.length === 2 && req.method === 'GET') {
        if (!GID.test(p[1])) return fail(404, 'Görsel yok.');
        const img = await db.prepare('SELECT g.tur, g.veri, g.set_id, s.acik FROM gorseller g JOIN setler s ON s.id = g.set_id WHERE g.id = ?').bind(p[1]).first();
        if (!img) return fail(404, 'Görsel yok.');
        const own = img.acik ? null : await owner(db, req, img.set_id);
        if (!img.acik && !own) return fail(404, 'Görsel yok.');
        const bytes = img.veri instanceof ArrayBuffer ? new Uint8Array(img.veri) : Uint8Array.from(img.veri); // D1 BLOB'u sayı dizisi olarak döndürür
        return new Response(bytes, { headers: headers(origin, { 'Content-Type': img.tur, 'Cache-Control': img.acik ? 'public, max-age=300' : 'private, no-store', 'Content-Security-Policy': "default-src 'none'" }) });
      }

      if (p[0] !== 'set') return fail(404, 'Bu işlem yok.');

      // Yeni set
      if (p.length === 1 && req.method === 'POST') {
        if (!await limit(db, ip, 'olustur')) return fail(429, 'Çok fazla set oluşturuldu. Biraz sonra tekrar dene.');
        const b = await body(2000);
        const tema = TEMALAR.includes(b.tema) ? b.tema : 'bos';
        const ad = (typeof b.ad === 'string' ? b.ad.trim().slice(0, MAX_NAME) : '') || SABLON[tema].ad;
        const id = newId(), token = hex(crypto.getRandomValues(new Uint8Array(24))), now = Date.now();
        const sorular = fromTemplate(tema);
        await db.prepare('INSERT INTO setler (id, anahtar, ad, tema, veri, acik, rev, olusturma, guncelleme) VALUES (?, ?, ?, ?, ?, 0, 1, ?, ?)')
          .bind(id, await sha(token), ad, tema, JSON.stringify(sorular), now, now).run();
        return send(200, { id, token, ad, tema, sorular, acik: false, rev: 1 });
      }

      const id = p[1];
      if (!ID.test(id || '')) return fail(404, 'Set bulunamadı.');

      if (p.length === 2 && req.method === 'GET') {
        const own = await owner(db, req, id);
        if (own) return send(200, view(own, true));
        const row = await db.prepare('SELECT id, ad, veri, acik FROM setler WHERE id = ?').bind(id).first();
        if (!row || !row.acik) return fail(404, 'Bu set bulunamadı ya da paylaşıma kapatılmış.');
        return send(200, view(row, false));
      }

      const own = await owner(db, req, id);
      if (!own) return fail(403, 'Bu seti düzenleme yetkin yok.');

      if (p.length === 2 && req.method === 'PUT') {
        if (!await limit(db, ip, 'kaydet')) return fail(429, 'Çok sık kaydedildi. Biraz sonra tekrar dene.');
        const b = await body(40000);
        if (b.rev !== own.rev) return send(409, { error: 'Bu set başka bir sekmede ya da cihazda değiştirildi. Sayfayı yenile.', rev: own.rev });
        const sorular = clean(b.sorular, false); // eksik sorular oyunda atlanır; yazarken kayıt engellenmez
        const ad = (typeof b.ad === 'string' ? b.ad.trim().slice(0, MAX_NAME) : '') || own.ad;
        const used = new Set(sorular.flatMap(q => [q.a.g, q.b.g]).filter(Boolean));
        if (used.size) {
          const mine = await db.prepare(`SELECT id FROM gorseller WHERE set_id = ? AND id IN (${[...used].map(() => '?').join(',')})`).bind(id, ...used).all();
          const ok = new Set(mine.results.map(r => r.id));
          for (const q of sorular) for (const o of [q.a, q.b]) if (o.g && !ok.has(o.g)) o.g = null;
        }
        const rev = own.rev + 1, keep = [...used];
        await db.batch([
          db.prepare('UPDATE setler SET ad = ?, veri = ?, rev = ?, guncelleme = ? WHERE id = ?').bind(ad, JSON.stringify(sorular), rev, Date.now(), id),
          // Artık kullanılmayan görselleri hemen sil (10 dakikadan yeni olanlar henüz kaydedilmemiş olabilir)
          db.prepare(`DELETE FROM gorseller WHERE set_id = ? AND olusturma < ?${keep.length ? ` AND id NOT IN (${keep.map(() => '?').join(',')})` : ''}`).bind(id, Date.now() - 600e3, ...keep)
        ]);
        return send(200, { rev, ad, sorular });
      }

      if (p.length === 3 && p[2] === 'paylasim' && req.method === 'POST') {
        const b = await body(200);
        if (b.acik && clean(JSON.parse(own.veri), false).filter(q => (q.a.x || q.a.g) && (q.b.x || q.b.g)).length < 2)
          return fail(400, 'Paylaşmak için en az 2 tam soru gerekli. Her iki şıkta da yazı ya da fotoğraf olmalı.');
        await db.prepare('UPDATE setler SET acik = ?, guncelleme = ? WHERE id = ?').bind(b.acik ? 1 : 0, Date.now(), id).run();
        return send(200, { acik: !!b.acik });
      }

      if (p.length === 3 && p[2] === 'gorsel' && req.method === 'POST') {
        if (!await limit(db, ip, 'gorsel')) return fail(429, 'Çok fazla görsel yüklendi. Biraz sonra tekrar dene.');
        const buf = new Uint8Array(await req.arrayBuffer());
        if (!buf.length || buf.length > MAX_IMG) return fail(413, 'Görsel çok büyük.');
        const tur = isImage(buf);
        if (!tur) return fail(415, 'Bu görsel türü desteklenmiyor.');
        const count = await db.prepare('SELECT COUNT(*) AS n FROM gorseller WHERE set_id = ?').bind(id).first();
        if (count.n >= MAX_Q * 2 + 10) return fail(409, 'Bu sette görsel sınırına ulaşıldı.');
        const gid = newId();
        await db.prepare('INSERT INTO gorseller (id, set_id, tur, veri, boyut, olusturma) VALUES (?, ?, ?, ?, ?, ?)').bind(gid, id, tur, buf, buf.length, Date.now()).run();
        return send(200, { g: gid });
      }

      if (p.length === 2 && req.method === 'DELETE') {
        await db.batch([db.prepare('DELETE FROM gorseller WHERE set_id = ?').bind(id), db.prepare('DELETE FROM setler WHERE id = ?').bind(id)]);
        return send(200, { silindi: true });
      }
      return fail(404, 'Bu işlem yok.');
    } catch (e) {
      if (e instanceof SyntaxError) return fail(400, 'İstek geçerli değil.');
      if (e && e.message && !/D1_|SQLITE/.test(e.message)) return fail(400, e.message);
      return fail(500, 'Sunucuda bir sorun oldu. Biraz sonra tekrar dene.');
    }
  }
};
