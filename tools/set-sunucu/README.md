# Kendi setini oluştur · sunucu (`yze-set`)

Kod bilmeyen birinin arkadaşları, ailesi ya da partneri için fotoğraflı "O mu, Bu mu?" seti hazırlayıp linkle oynatabildiği özelliğin sunucusu. Sayfalar `set/` klasöründe: `olustur.html` hazırlama, `index.html` oynatma.

- Ayrı bir Cloudflare Worker (`yze-set`) ve ayrı bir D1 veritabanı (`yze-setler`). Anket verisine, turnuvaya, Canlı Oda'ya ve Dosya Açık'a bağlı değildir.
- **Hesap yok.** Set oluşturulunca gizli bir düzenleme anahtarı üretilir. Anahtar cihazda saklanır, sunucuda yalnızca SHA-256 özeti durur. "Başka cihazdan düzenle" bağlantısı bu anahtarı taşır.
- **Paylaşım varsayılan olarak kapalı.** Sahibi açana kadar link çalışmaz. Paylaşım kapatılınca hem set hem görseller anında 404 döner.
- **Katalog ve arama yok.** Kimlikler 128 bitlik rastgele değerlerdir. Oynatma sayfasında `noindex` vardır, sunucu da `X-Robots-Tag: noindex` döner. Setler hiçbir listeye girmez.
- **Oyuncudan veri yok.** Oynatma sayfası sunucuya yalnızca seti okumak için istek atar. Seçimler sayfada kalır, hiçbir yere gönderilmez.
- **Görseller.** Telefonda en uzun kenarı 1000 piksel ve 350 KB altı olacak şekilde küçültülür (WebP, olmazsa JPEG). Sunucu yalnızca JPEG ve WebP kabul eder, bir görsel en fazla 400 KB olabilir. Kullanılmayan görseller kayıt sırasında silinir, set silinince hepsi gider.
- **Sınırlar.** Set başına en fazla 30 soru. Bir bağlantı saatte en fazla 12 set oluşturabilir ve 200 görsel yükleyebilir. Saatlik sayaç için IP saklanmaz, yalnızca tuzlanmış özetinin bir kısmı tutulur.

## Önizleme

Worker, `set/` sayfalarını kendi adresinde de sunar: https://yze-set.yapayzekanineserleri.workers.dev/set/olustur.html

Canlı sitede (yzeanket.com/set/) sayfaları GitHub Pages sunar, API aynı Worker'dır.

## Derleme ve yükleme

```
node tools/set-sunucu/build.mjs        # set/ sayfalarını gömüp dist/worker.js yazar
cd tools/set-sunucu && wrangler deploy  # ya da Cloudflare panelinden
```

`set/` altında bir dosya değişince önizlemenin de güncellenmesi için yeniden derleyip yükleyin.
