# DESIGN.md — YZEAnket marka ve tasarım standartları

> **Durum (29 Aralık 2026):** Marka yönü henüz seçilmedi. Aşağıda üç aday ana sayfa var (Akış, Arena, Galeri). Sahibi birini seçince bu dosya o yöne göre kesinleşir ve diğer ikisi silinir. O zamana kadar canlı sitenin görünümü değişmez.
>
> İlk turda hazırlanan gazete ve dergi tarzı yön (Matbaa) ile Gece Seansı ve Çarşı sahibi tarafından beğenilmedi ve kaldırıldı.
>
> Önizlemeler: `tasarim-onizleme/index.html` (üç ana sayfa) ve `tasarim-onizleme/karsilastir.html` (320–430 px telefon boyları yan yana).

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

## 4. Ortak kurallar (seçilen yön ne olursa olsun)

- **Önce telefon.** 320, 360, 375, 390, 412, 430 px ve masaüstü (1280–1440 px) kontrol edilir. Yatay kaydırma yok.
- **Dokunma alanı** en az 44×44 px. Odak halkası görünür.
- **Yazı:** gövde 16–17 px, satır en çok ~70 karakter. 13 px altına inilmez.
- **Renk:** bir baskın, bir destek, bir keskin vurgu. Metin her zaman net koyu-açık karşıtlığında (WCAG AA).
- **Hareket:** 150–600 ms, tek bir yumuşak eğri. Seçim anı, sonuç açılışı, sayfa geçişi, düğmeye basma, afiş üstüne gelme ve yükleme için tanımlı hareketler. `prefers-reduced-motion` açıksa hepsi kapanır.
- **Görseller:** büyük vitrinlerde en az 1200 px genişlik; WebP; `loading="lazy"` ilk ekran dışında. Ana sayfada gerçekçi insan fotoğrafı yok.
- **Yazı tipleri** `fonts/` klasöründen gelir (KVKK). Hepsi OFL lisanslı.
- **Beta işareti** tek, sade ve yönün diline uygun olur.

## 5. Aday ana sayfalar

### 1 · Akış
Koyu ve sinematik; hikâye (Stories) ve kısa video hissi.
- Renk: zemin `#07070A`, metin `#F4F2EE`, alev turuncusu `#FF5B2E`, buz mavisi `#7FE3FF`.
- Yazı: Archivo dar ve kalın, büyük harf (başlık), Onest (gövde).
- Giriş: tam ekran, kendi kendine ilerleyen hikâye vitrini; üstte ilerleme çubukları, sağa sola dokunarak geçiş.
- Ankette seçim: ekran ikiye bölünür, seçilmeyen taraf solar, yüzde ve çubuk dolar.
- Keşfet: uzun dikey kartlardan oluşan kaydırmalı şerit. Ne izlesem: ruh hâline göre arka planı değişen sinema alanı. Oyunlar: üzerine gelince genişleyen şeritler.

### 2 · Arena
Aydınlık, yarışma programı enerjisi.
- Renk: kâğıt `#F3F1EB`, mürekkep `#0D0D12`, kobalt `#2337FF`, mandalina `#FF6A13`, nane `#14C98A`, limon `#FFD43B`.
- Yazı: Unbounded kalın (başlık), Onest (gövde). İmza biçim: bir köşesi kesik kutu.
- Giriş: dev "Çay mı, kahve mi?" düellosu; çapraz bölünmüş iki fotoğraf ve ortada VS diski. Seçince çizgi kayar, konfeti patlar, yüzdeler belirir.
- Bölümler: renkli etiketli asimetrik görsel mozaik; Ne izlesem için çevrilen afiş çarkı; sayarak büyüyen istatistikler; oyunlar için "dosya" kartları.

### 3 · Galeri
Aydınlık ve premium; Apple ve Airbnb sadeliği.
- Renk: zemin `#F5F5F2`, metin `#0F0F12`, zümrüt `#0A8A66`.
- Yazı: Inter Tight. Görsel panellerde 22 px yuvarlak köşe (yalnız görsellerde).
- Giriş: yanındakinin ucu görünen büyük kaydırmalı vitrin, noktalarla.
- Ankette seçim: iki büyük fotoğraf, seçilene onay işareti, ince çubuklar dolar.
- Ne izlesem: sayfa kaydıkça büyüyüp tam ekran olan sinema penceresi, içinde arama ve ruh hâli düğmeleri.

## 6. Kalite kontrol listesi

Her tasarım işinin sonunda:
1. Altı telefon genişliğinde ve masaüstünde ekran görüntüsü al.
2. Bir sanat yönetmeni gözüyle eleştir: hiyerarşi net mi, ilk bakışta ne görülüyor, yasaklardan biri sızdı mı, bölümün karakteri var mı?
3. İşlevleri dene: oy ver, test bitir, Ne izlesem'de ara, Görünüm menüsünü aç, yönetim panelini aç.
4. Konsol hatası, taşan yazı, kırık görsel kalmasın.
