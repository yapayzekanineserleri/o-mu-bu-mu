# Canlı Oda sunucusu (`yze-canli-oda`)

İki ayrı cihazın aynı anketi aynı anda çözdüğü Canlı Oda modunun sunucusu. Sayfa: `canli/`.

- Ayrı bir Cloudflare Worker'dır. Dosya Açık sunucusuna (`dosya-acik-api`), Düello'ya ve kodla oynanan oyunlara bağlı değildir.
- Her oda bir Durable Object'tir (SQLite, Workers ücretsiz planında çalışır). Oda 72 saat sonra kendini siler.
- Bağlantı WebSocket Hibernation ile kurulur. Bekleyen oda süre harcamaz, mesajlar 20'de 1 istek sayılır. WebSocket açılamazsa istemci 3 saniyede bir HTTP ile durum sorar.
- Kurallar sunucudadır: iki oyuncu da seçmeden şıklar gönderilmez. İkisi de "Sonraki soru" demeden geçilmez. Üçüncü kişi alınmaz. Bir bağlantı saatte en fazla 30 oda açabilir.
- Soru metinleri sunucuda yoktur. Oda açan cihaz karıştırılmış soru kimliklerini gönderir, iki cihaz da metni `canli/questions.json` dosyasından okur.

## Soru ekleyince

Depo kökünde `node canli/build-data.cjs` komutunu çalıştırıp `canli/questions.json` dosyasını yeniden üretin. Sunucuyu yeniden yüklemek gerekmez.

## Yükleme

`wrangler deploy` (bu klasörde) ya da Cloudflare panelinden. Bağlamalar ve göç bilgisi `wrangler.toml` dosyasındadır.

## Adres

https://yze-canli-oda.yapayzekanineserleri.workers.dev

Bu adres değişirse `canli/config.json` ve `canli/index.html` içindeki CSP satırı güncellenmelidir.
