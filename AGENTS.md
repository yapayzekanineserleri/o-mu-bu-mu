# AGENTS.md — Bu depoda çalışan bütün kodlama ajanları için ortak kurallar

Claude, Codex, Cursor ya da başka bir ajan fark etmez. Bu kurallar herkes için geçerlidir. Ayrıntılı çalışma kuralları `CLAUDE.md`, tasarım kuralları `DESIGN.md` içindedir.

## Temel kurallar

1. `main` dalı canlı sitedir (yzeanket.com). Doğrudan `main` dalına yazma. Ayrı bir dalda çalış, sahibin onayıyla birleştir.
2. Mevcut işlevleri bozma. Liste `CLAUDE.md` içindedir: anketler, oylar, testler, hikâyeler, Ne izlesem, oyunlar, tercihler, yönetim paneli, yorumlar.
3. Tasarımı `DESIGN.md` dışına taşıma. Site **Arena** dilindedir: kâğıt, mürekkep, kobalt, mandalina, nane, limon; Unbounded ve Onest; kare köşe, kesik köşeli görsel kart. Yeni renk, yeni yazı tipi, köşe yuvarlaklığı, gölge ya da renk geçişi ekleme. Gerekirse önce `DESIGN.md` güncellenir ve sahibe sorulur.
4. Başka bir oturumun ya da ajanın üzerinde çalıştığı dosyayı değiştirme. Şu an `oneri/` verisi ve `tools/tmdb-oneri.mjs` Ne izlesem işine aittir.
5. Gizli anahtar, şifre ya da token'ı koda, commit mesajına, sohbete yazma. GitHub sırlarını kullan.
6. Dış yazı tipi, dış analiz ya da izleme kodu ekleme. Yazı tipleri `fonts/` klasöründen gelir.
7. CSS ya da JS dosyası değişince, onu çağıran HTML'deki `?v=` ekini de güncelle (`sw.js` önbelleği yüzünden).
8. İşi bitirmeden önce telefon (320–430 px) ve masaüstü genişliğinde gerçek ekran görüntüsüyle kontrol et.

## Klasörler

| Yol | Ne |
|---|---|
| `index.html`, `app2.js`, `app3.js`, `motor.js` | Ana sayfa, anketler, testler, hikâyeler |
| `data-*.js` | Anket, test, hikâye, turnuva içerikleri |
| `gun/` | Günün ikilemi |
| `tani/` | Beni ne kadar tanıyorsun, kardan adam |
| `set/` | Kendi setini oluştur |
| `canli/` | Canlı oda |
| `oneri/` | Ne izlesem? (TMDB) |
| `son-sefer/`, `dosya-acik/`, `son-kayit/` | Oyunlar (şu an bakımda) |
| `admin.html` | Yönetim paneli |
| `tools/*-sunucu` | Cloudflare Workers sunucuları |
| `tasarim-onizleme/` | Tasarım yönü önizlemeleri (canlı sitede bağlantısı yok) |
| `fonts/` | Kendi sunucumuzdaki yazı tipleri |
| `yze-arena.css`, `arena.js` | Arena görünümü ve ana sayfa sahnesi |

## İletişim

Sahibi kodlama bilmez. Ona yazarken sade Türkçe kullan, teknik terimleri açıkla ya da hiç kullanma, ne yaptığını ve ondan ne beklediğini kısaca söyle.
