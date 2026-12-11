# Sonuç testi görselleri

80 yerleşik soru fotoğrafı bağlamı gösterir; doğru bir şık olduğunu ima etmez. Görselleştirilen seçenek gruplarında dört şıkkın dördü de kendi görselini alır. Artımları ana anket, Hızlı Seçim, hikâye, grup paketi ve turnuva kayıtlarından bağımsızdır.

- Eşleştirme: test kimliği, sorunun tam metni ve dört şıkkın tam etiketi/sırası. Metin veya sıra değiştiğinde yanlış bir görsel taşınmaz; katalog ayrıca güncellenir.
- Başlık/yanıt görselleri yapay zekâ destekli özgün canlandırmalar; belgesel fotoğrafları veya tanınmış kişilerin portreleri değildir.
- Yalnız açılan sorunun WebP dosyaları istenir. Seçkinin adı, kaynak dosyaları veya sonucu değişmedi.
- Yeni sürümde aynı eşleşmenin dosyası değişecekse yeni dosya adı kullan; site görselleri önbellekten önce servis eder.

Yerel regresyon: deposunu bir statik HTTP sunucusunda açıp `YZE_URL=http://127.0.0.1:8817 node tests/test-visuals.cjs` çalıştır. Yerel Playwright kullanır; isteğe bağlı `CHROMIUM_PATH` ve `PLAYWRIGHT_PATH` ortam değişkenleri desteklenir. Test dış ağ isteklerini kapatarak depodaki gerçek ana sayfayı, 80 soruyu, geri gezinmeyi, mevcut puanlamayı ve mod geçişini sınar.
