# CLAUDE.md — YZEAnket çalışma kuralları

Bu dosya, bu depoda çalışan Claude oturumları için kalıcı kurallardır. Tasarımın ayrıntısı `DESIGN.md` dosyasında, bütün kodlama ajanları için ortak kurallar `AGENTS.md` dosyasındadır. Üçü birlikte okunur.

## Proje

- Site: **yzeanket.com**. Bu depo (`o-mu-bu-mu`) GitHub Pages ile `main` dalından yayınlanır. `main` dalına giren her şey canlıdır.
- `yzeanket-tr` deposu yalnızca `.com.tr` adresini buraya yönlendirir.
- Sahibi kodlama bilmez. Her açıklama sade Türkçeyle, teknik terim kullanmadan yapılır.
- Sesli oy, set, canlı oda ve "Beni ne kadar tanıyorsun" sunucuları Cloudflare Workers üzerindedir (`tools/*-sunucu`).
- `sw.js` önbellek çalışanıdır. Bir CSS veya JS dosyası değişince, onu çağıran sayfadaki `?v=` sürüm eki de değişir, yoksa ziyaretçi eski dosyayı görür.

## Asla bozulmayacak işlevler

Bir tasarım ya da kod değişikliği aşağıdakilerin hiçbirini bozamaz, kaldıramaz, gizleyemez:

- Anketler: konular (18 konu, 432 ikilem), rastgele ikilem, Günün ikilemi (`gun/`), turnuvalar, oy sayımı ve yüzdeler (`yze-oy` sunucusu), yorumlar.
- Testler: Sen kimsin? testleri (`data-test.js`), Uyum testi, Aile ve grup, Canlı oda (`canli/`), Beni ne kadar tanıyorsun ve kardan adam (`tani/`), set oluşturma (`set/`).
- Seçimli hikâyeler ve 105 sahne (`data-hikaye*.js`, `hikaye-gorseller.js`).
- Ne izlesem? (`oneri/`): TMDB verisi, öneri mantığı, Listem, platformlar, 90 dakikam var, Bu akşamın oyunları.
- Oyunlar: Son Sefer, Dosya Açık, Son Kayıt ve bakım kilidi (`bakim.js`, geliştirici girişi `?gelistirici=ac`).
- Kullanıcı tercihleri: Görünüm menüsü, kaydedilen cevaplar, ilerleme çubuğu, uygulamayı yükle.
- Yönetim paneli (`admin.html`) ve GitHub üzerinden içerik düzenleme.
- Paylaşım (`paylas.js`), gizlilik ve görsel kaynakları sayfaları, footer'daki iletişim adresi.

Bir işlevin nasıl çalıştığından emin değilsen, önce kodu oku, sonra değiştir. "Görünüşü değiştirdim" dediğin her ekranda işlevi de dene.

## Canlıya alma

- Tasarım değişiklikleri önce ayrı bir dalda yapılır. `main` dalına yalnızca sahibin açık "evet"i ile girilir.
- Onay almadan canlı tasarım değişmez. Önizleme, ekran görüntüsü ve kısa açıklama gösterilir, sonra sorulur.
- Başka bir oturumun sahiplendiği dosyalara dokunulmaz. Şu an `tools/tmdb-oneri.mjs`, `.github/workflows/tmdb-oneri.yml` ve `oneri/` veri dosyaları Ne izlesem oturumuna aittir.
- Gizli anahtarlar (TMDB_API_KEY vb.) yalnızca GitHub sırlarında durur. Koda, sohbete ya da notlara yazılmaz.

## Tasarım anayasası (özet)

Seçilen yön: **Arena** (29 Aralık 2026). Kâğıt zemin `#F3F1EB`, mürekkep `#0D0D12`, kobalt `#2337FF`, mandalina `#FF6A13`, nane `#14C98A`, limon `#FFD43B`. Başlık Unbounded, gövde Onest. Köşeler kare, görsel kartların sağ üst köşesi kesik. Görünüm `yze-arena.css` dosyasında; yeni bir sayfa ya da bileşen bu dosyadaki renk ve biçimleri kullanır, yeni renk ya da yuvarlak köşe eklemez. Ayrıntı `DESIGN.md` içinde. Kısaca:

1. Yapay zekâ yapımı gibi görünen alışkanlıklar yasak: her yerde yuvarlak köşeli kart, mor-mavi geçişler, başlık önünde emoji, birbirinin aynısı kutular, gereksiz rozetler, kapsül düğmeler, neon, cam efekti, hazır yönetim paneli görünümü. Gazete, dergi ve klasik editoryal görünüm de yasak: devasa serif logolar, siyah ince çizgiler, numaralı içerik listeleri, nostaljik baskı estetiği.
2. Sitenin kendine ait bir marka dili vardır: yazı tipi, renk sistemi, ikon ailesi, hareket dili. Bunlar `DESIGN.md` dışına çıkmaz.
3. Her bölümün kendi karakteri olur ama aynı markaya ait olduğu hissedilir.
4. Güçlü görsel hiyerarşi, asimetrik yerleşim, bol boşluk.
5. Mikro etkileşimler kısa, akıcı ve hafiftir. `prefers-reduced-motion` açıksa hareket kapanır.
6. Önce telefon. 320, 360, 375, 390, 412 ve 430 px genişliklerde kontrol edilir. Dokunma alanı en az 44 px.
7. Az tıklama, açık yol. Kullanıcı nerede olduğunu ve sonra ne yapacağını hep bilir.
8. Mevcut işlevler korunur.
9. Her tasarım işi gerçek ekran görüntüleriyle kontrol edilir ve bir sanat yönetmeni gibi eleştirilir.
10. Arayüz metinleri sade Türkçe; "Yapay zekâ olarak..." gibi açıklamalar yazılmaz.

## Kalite kontrol

- Değişiklikten sonra ilgili sayfayı tarayıcıda aç, telefon ve masaüstü genişliğinde ekran görüntüsü al, ne gördüğünü dürüstçe yaz.
- Konsolda hata kalmasın. Kırık görsel, taşan yazı, yatay kaydırma olmasın.
- Yazı tipleri sitenin kendi sunucusundan gelir (`fonts/`). Google Fonts gibi dış kaynaklara bağlanılmaz (KVKK).
- Henüz hazır olmayan bölüm "Beta" diye işaretlenir ama rozet yığını yapılmaz; tek ve sade bir işaret yeter.
