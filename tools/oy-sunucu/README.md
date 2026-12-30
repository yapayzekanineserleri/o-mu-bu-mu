# "Herkes ne seçti?" sunucusu (`yze-oy`)

Ana sayfadaki ikilemlerde seçim yapınca "herkes ne seçti" yüzdesini göstermek için küçük bir Cloudflare Worker.

- Her soru için yalnızca iki sayı tutulur (`a` ve `b`). Kimin seçtiği, zaman, cihaz ya da IP saklanmaz.
- Tarayıcı aynı soruya bir kez oy verir; seçimini değiştirirse eski oy yenisine taşınır.
- Kötüye kullanıma karşı bir bağlantı saatte en fazla 400 oy verebilir (IP saklanmaz, yalnızca tuzlanmış özetinin bir kısmı bir saat tutulur).
- Sunucu yoksa ya da cevap vermezse sitede yüzde görünmez, oyun normal devam eder.

## Kurulum

1. Cloudflare panelinde D1 > "yze-oylar" adında veritabanı oluştur, kimliğini `wrangler.toml` içine yaz.
2. `cd tools/oy-sunucu && npx wrangler deploy`
3. (İsteğe bağlı) Panelde Worker'a `TUZ` adında rastgele bir gizli değer ekle.

Adres: `https://yze-oy.yapayzekanineserleri.workers.dev`

## Anlık ziyaretçi

- `burada.js` her açık ve görünür sekmeden dakikada bir `POST /v1/burada` gönderir (rastgele, geçici numara ve bölüm adı). 100 saniye ses vermeyen sekme sayılmaz.
- Son bakıştan en az 30 dakika sonra gelene `y: 1` gider, günlük toplam artar (`ziyaret` tablosu); önceki ziyaretler `ONCEKI` sabitinde.
- `anlik/` sayfası sayıyı `POST /v1/anlik` ile okur. Yönetici anahtarı depoda yoktur, `worker.js` içinde yalnızca SHA-256 özeti (`PANEL_OZET`) durur.
