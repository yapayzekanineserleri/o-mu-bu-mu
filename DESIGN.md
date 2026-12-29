# DESIGN.md — YZEAnket marka ve tasarım standartları

> **Durum (29 Aralık 2026):** Sahibi **Arena** yönünü seçti. Bütün site bu dile geçiriliyor. Akış ve Galeri adayları bırakıldı. Gazete ve dergi tarzı yön (Matbaa), Gece Seansı ve Çarşı da beğenilmedi; geri dönülmez.
>
> Uygulama: `yze-arena.css` (görünüm katmanı, en son yüklenir), `arena.js` (ana sayfa sahnesi ve sayılar), `yze-yazi.css` (yazı tipleri). Alt sayfalar kendi CSS dosyalarının sonundaki "Arena" bölümüyle aynı dile geçer.

## 1. Kim için, ne hissettirmeli

YZEAnket, Türkiye'ye özgü bir dijital eğlence ve keşif platformu: ikilemler, kişilik testleri, film ve dizi önerileri, oyunlar. Giren kişi başka bir sitede görmediği bir deneyim yaşamalı. Hazır şablon, yönetim paneli ya da "yapay zekâ yapmış" görüntüsü vermemeli.

Esin kaynakları (kopyalanmaz, sentezlenir): Apple (sadelik, ritim), Netflix ve MUBI (sinematik vitrin), Letterboxd (afiş kültürü), Spotify (cesur renk alanları), Airbnb (net yol), Duolingo (oyunbaz geri bildirim), Awwwards seviyesindeki etkileşimli siteler.

Site genç, dinamik, teknolojik, etkileşimli ve görsel açıdan zengin olmalı. Ziyaretçi vakit geçirmek, keşfetmek, seçim yapmak ve arkadaşlarıyla paylaşmak istemeli. Görseller tasarımın merkezindedir: küçük kategori resimleri yerine her bölümün atmosferini veren büyük görseller kullanılır.

## 2. Yasaklar

- Her yerde yuvarlak köşeli kart ve aynı kalıbın tekrarı.
- Mor-mavi geçişler, bulanık renkli lekeler (aurora), neon, cam efekti.
- Başlık önünde emoji, ikon yerine emoji.
- Kapsül (hap biçimli) düğme yığınları, gereksiz rozetler ("YENİ", "BETA", "Yeni" bir arada).
- Hazır SaaS ya da yönetim paneli görünümü.
- Gazete, dergi, haber sitesi ve klasik editoryal görünüm: devasa serif logolar, siyah ince sütun çizgileri, numaralandırılmış içerik listeleri, nostaljik baskı estetiği.
- Küçücük kategori görselleri; görsel her zaman bölümün atmosferini taşıyacak kadar büyük olur.
- "Yapay zekâ olarak senin için..." tarzı açıklamalar, gereksiz yönlendirme metinleri.
- Bricolage Grotesque (şu anki başlık yazı tipi; çok yaygınlaştı).

## 3. Her bölümün karakteri

| Bölüm | Hedef |
|---|---|
| Ana sayfa | Büyük görsel vitrin, asimetrik yerleşim, özgün keşif alanları |
| Anketler | Instagram hikâyeleri kadar sürükleyici; seçim anı ödüllendirici |
| Ne izlesem? | Netflix, MUBI, Letterboxd seviyesinde sinematik |
| Sen kimsin? | Dergi kapağı kalitesinde, paylaşılmak istenen sonuç ekranı |
| Oyunlar | Her oyunun kendi atmosferini yansıtan giriş |
| İstatistikler | Animasyonlu, anlaşılır, özgün veri görselleri |
| Telefon | Uygulama hissi; başparmakla kullanılır |

## 4. Ortak kurallar

- **Önce telefon.** 320, 360, 375, 390, 412, 430 px ve masaüstü (1280–1920 px) kontrol edilir. Yatay kaydırma yok.
- **Dokunma alanı** en az 44×44 px. Odak halkası görünür (mandalina).
- **Yazı:** gövde 16–17 px, satır en çok ~70 karakter. 13 px altına inilmez.
- **Hareket:** 150–700 ms. Seçim anı, sonuç açılışı, düğmeye basma, kart üstüne gelme için tanımlı hareketler. `prefers-reduced-motion` açıksa hepsi kapanır.
- **Görseller:** büyük vitrinlerde en az 1200 px genişlik; WebP; ilk ekran dışında `loading="lazy"`.
- **Yazı tipleri** `fonts/` klasöründen gelir (KVKK). Hepsi OFL lisanslı.
- **Beta işareti** tek: kare, limon zemin, mürekkep yazı.

## 5. Arena (seçilen yön)

Aydınlık, yarışma programı enerjisi. Ziyaretçi bir sahneye çıkmış gibi hisseder: seçer, sonucu görür, bir sonrakine geçer.

### Renkler (yalnızca bunlar)
| Ad | Değer | Nerede |
|---|---|---|
| Kâğıt | `#F3F1EB` | Sayfa zemini |
| Beyaz | `#FFFFFF` | Kart ve panel içi |
| Mürekkep | `#0D0D12` | Metin, alt bilgi zemini, görsel etiketleri |
| Soluk | `#55545C` | İkincil metin |
| Çizgi | `#DAD6CC` | Ayırıcılar |
| Kobalt | `#2337FF` | Baskın renk: üst çubuk, sahne, oyun ekranı, ana düğme, A tarafı |
| Mandalina | `#FF6A13` | VS diski, B tarafı, uyarı ve "bakımda" yazısı, odak halkası |
| Nane | `#14C98A` | "Canlı" noktası, B seçimi, doğru cevap |
| Limon | `#FFD43B` | Oyun ekranındaki ana düğme, seçilen şık, beta işareti, vurgu kelimesi |

Mor, lavanta, pembe ve her türlü renk geçişi (gradyan) yasaktır. Yalnız kardan adam kartında kobalttan koyu kobalta tek bir ışık vardır.

### Yazı
- Başlık: **Unbounded** 800, harf aralığı −0,04 em, satır 1–1,05. Büyük harf zorlanmaz.
- Gövde: **Onest** 400–700.
- Rakamlar (yüzde, sayaç, puan) her zaman Unbounded.

### Biçim
- **Köşe yuvarlaklığı yok.** Düğme, kart, giriş kutusu, rozet: hepsi kare. Yuvarlak olan tek şey VS diski ve küçük durum noktalarıdır.
- **İmza: kesik köşe.** Görsel kartların sağ üst köşesi 16–18 px çapraz kesilir (`clip-path`). Her kutuda değil; görselli kartlarda ve vitrinlerde.
- **Etiket bandı:** görselin üstündeki başlık, düz renkli bir bant içinde, sol alt köşeye yaslı durur. Bant renkleri sırayla kobalt, mandalina, nane, limon, mürekkep.
- **Gölge yok**, yalnız oyun ekranındaki şıkların altında 6 px düz mürekkep gölgesi (basılabilir his).
- **Cam efekti, neon, parıltı yok.**

### Bileşenler
- **Üst çubuk:** kobalt. Telefonda iki sıra: logo, altında kaydırılabilir sekme şeridi. Bulunulan bölüm limon zeminle işaretlenir.
- **Sahne (ana sayfa):** kobalt alan; günün ikilemi çapraz bölünmüş iki fotoğrafla, ortada mandalina VS diski. Seçince çizgi oy oranına göre kayar, konfeti patlar, yüzdeler belirir. Oy, Günün ikilemi sayfasıyla aynı kayda gider.
- **Mozaik:** farklı boyda görsel kartlar (büyük, uzun, geniş). Telefonda 2, masaüstünde 4 sütun. Kartlar 8–12 px aralıklı.
- **Sayılar:** dört renkli kutu, rakamlar sayarak büyür. Değerler gerçek veriden gelir, elle yazılmaz.
- **Oyun kartları:** telefonda yana kaydırmalı, masaüstünde üç sütun. Bakımdayken görsel soluklaşır ve "Bakımda, yakında" yazar.
- **Düğmeler:** dolu kobalt (kâğıt zeminde) ya da dolu limon (kobalt zeminde). İkincil düğme 2 px çerçeveli. Basınca %95'e küçülür.
- **Oyun ekranı:** kobalt zemin, beyaz başlık. Şıklar beyaz kutu; A harfi limon, B harfi nane. Seçilen şık kendi rengine boyanır. İlerleme çubuğu limon.
- **Test ve hikâye:** kâğıt zemin, Unbounded soru. Seçilen şık limon.
- **Alt bilgi:** mürekkep zemin, beyaz metin, limon başlıklar.

### Bölümlerin karakteri
- Anketler: sahne ve oyun ekranı kobalt, hızlı ve oyunbaz.
- Testler ve sonuçlar: kâğıt zemin, büyük sonuç başlığı, dergi kapağı ciddiyetinde ama renkli etiketlerle.
- Beni ne kadar tanıyorsun: kobalt zemin, kar yağışı ve kardan adam korunur.
- Canlı oda ve Kendi setini hazırla: kâğıt zemin, kobalt vurgu.
- Ne izlesem: kendi sinema karanlığını korur (ayrı oturumun işi; görünümüne bu dil zorla uygulanmaz).
- Oyunlar (Son Kayıt, Son Sefer, Dosya Açık): kendi atmosferlerini korur; yalnız ana sayfadaki kartları Arena'dır.

### Yasaklar (Arena'ya özel)
- Hap (kapsül) düğme, yuvarlak köşeli kart.
- Lavanta ve mint rozetler (eski Aurora görünümünün kalıntıları).
- Etiketsiz, birbirinin aynısı kart ızgarası: her mozaikte en az iki farklı kart boyu olur.

## 6. Kalite kontrol listesi

Her tasarım işinin sonunda:
1. Altı telefon genişliğinde ve masaüstünde ekran görüntüsü al.
2. Bir sanat yönetmeni gözüyle eleştir: hiyerarşi net mi, ilk bakışta ne görülüyor, yasaklardan biri sızdı mı, bölümün karakteri var mı?
3. İşlevleri dene: ana sayfadaki günün ikilemine oy ver, anket oyna, test bitir, turnuva aç, Ne izlesem'de ara, Görünüm menüsünü aç, yönetim panelini aç.
4. Konsol hatası, taşan yazı, kırık görsel kalmasın.
