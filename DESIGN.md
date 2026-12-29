# DESIGN.md — YZEAnket marka ve tasarım standartları

> **Durum (29 Aralık 2026):** Marka yönü henüz seçilmedi. Aşağıda üç aday yön var. Sahibi birini seçince bu dosya o yöne göre kesinleşir ve diğer ikisi silinir. O zamana kadar canlı sitenin görünümü değişmez.
>
> Önizlemeler: `tasarim-onizleme/index.html` (her yön için beş ekran) ve `tasarim-onizleme/karsilastir.html` (320–430 px telefon boyları yan yana).

## 1. Kim için, ne hissettirmeli

YZEAnket, Türkiye'ye özgü bir dijital eğlence ve keşif platformu: ikilemler, kişilik testleri, film ve dizi önerileri, oyunlar. Giren kişi başka bir sitede görmediği bir deneyim yaşamalı. Hazır şablon, yönetim paneli ya da "yapay zekâ yapmış" görüntüsü vermemeli.

Esin kaynakları (kopyalanmaz, sentezlenir): Apple (sadelik, ritim), Netflix ve MUBI (sinematik vitrin), Letterboxd (afiş ve liste kültürü), Spotify (cesur renk alanları), Airbnb (net yol), Duolingo (oyunbaz geri bildirim), Awwwards seviyesindeki editoryal siteler.

## 2. Yasaklar

- Her yerde yuvarlak köşeli kart ve aynı kalıbın tekrarı.
- Mor-mavi geçişler, bulanık renkli lekeler (aurora), neon, cam efekti.
- Başlık önünde emoji, ikon yerine emoji.
- Kapsül (hap biçimli) düğme yığınları, gereksiz rozetler ("YENİ", "BETA", "Yeni" bir arada).
- Hazır SaaS ya da yönetim paneli görünümü.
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

## 5. Aday yönler

### A · Matbaa
Türk gazete ve dergi geleneği. Sakin, akıllı, okunaklı.
- Renk: gazete kâğıdı `#F3F2EE`, mürekkep `#17140F`, baskı kırmızısı `#D7141A`.
- Yazı: Fraunces (başlık, italik vurgu), IBM Plex Mono (tarih ve künye satırları), Onest (gövde).
- Biçim: köşe yuvarlaklığı yok, ince sütun çizgileri, numaralı bölümler, büyük ilk harf.
- Ankette seçim: seçilen fotoğraf büyür, öbürü siyah beyaza döner, iri yüzde basılır.
- Sen kimsin: dergi kapağı. Ne izlesem: siyah zeminli "sinema eki". Oyunlar: polisiye tefrika.

### B · Gece Seansı
Sinema salonu. Dramatik, sürükleyici.
- Renk: gece `#0B0A09`, kemik beyazı `#EDE6D6`, perde kırmızısı `#E0313F`.
- Yazı: Big Shoulders (dar, uzun afiş harfleri), Onest (gövde).
- Biçim: tam ekran fotoğraflar, sinemaskop kesimler, jenerik dizgisi, "seans programı" listesi.
- Ankette seçim: ekran ikiye bölünür, seçilen taraf aydınlanır, öbürü kararır, yüzde büyür.
- Sen kimsin: film afişi ve jenerik. Ne izlesem: kaydırılan afiş rafı. Oyunlar: "Yakında" fragmanı.

### C · Çarşı
Renkli, oyunbaz, elle tutulur.
- Renk: krem `#FFF4E0`, lacivert mürekkep `#1E1A3A`, nar `#E63950`, turkuaz `#12A4A0`, hardal `#F4B400`.
- Yazı: Archivo geniş ve kalın (başlık), Onest (gövde).
- Biçim: 2,5 px kalın çerçeve, köşesiz kutular, basınca içeri gömülen sert gölge.
- Ankette seçim: iki bilet, seçilene "Seçtin" mührü basılır, renkli doluluk çubukları dolar.
- Sen kimsin: koleksiyon kartı ve özellik çubukları. Ne izlesem: gişe ve afiş duvarı. Oyunlar: jeton salonu.

## 6. Kalite kontrol listesi

Her tasarım işinin sonunda:
1. Altı telefon genişliğinde ve masaüstünde ekran görüntüsü al.
2. Bir sanat yönetmeni gözüyle eleştir: hiyerarşi net mi, ilk bakışta ne görülüyor, yasaklardan biri sızdı mı, bölümün karakteri var mı?
3. İşlevleri dene: oy ver, test bitir, Ne izlesem'de ara, Görünüm menüsünü aç, yönetim panelini aç.
4. Konsol hatası, taşan yazı, kırık görsel kalmasın.
