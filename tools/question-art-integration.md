# Soru görselleri: kaynak, eşleşme ve kabul kontrolü

Bu ek, mevcut soru metinleri, soru kimlikleri, soru tohumları, paket kodları, oyun/oylar ve sonuç mantığına dokunmadan eksik bölümlere fotoğraf eşler. Dizi görselleri ve 432 ana ikilem olduğu gibi kalır. Eksik veya henüz doğrulanmamış eşleşmeler tamamlanmış sayılmaz ve yer tutucu fotoğrafla doldurulmaz.

| Görünüm | Bu ek | Toplam kaynak kapsamı |
| --- | --- | --- |
| Hızlı seçim | Meyveler, Hayvanlar, Türkiye Şehirleri, Tatil Türleri, İçecekler, Tatlılar, Çorbalar, Manzaralar, Ulaşım, Enstrümanlar, Sokak Lezzetleri, Çiçekler, Dünya Şehirleri: 208 eşlenmiş aday, 1.560 tam ikilem | 24 × 16 aday, 2.880 üretilen ikilem |
| Turnuva | Türk Şehirleri, Türk İçecekleri, Türk Tatlıları, Çiçekler, Abur Cubur ve Lezzet Kupası: 176 kaynaklı aday kullanımı; mevcut Türk Dizileri korunur | 25 × 16 aday + 32 Çiçekler, 32 Abur Cubur ve 64 Lezzet Kupası adayı |
| Birlikte | Genel pakette meyve, Türkiye şehirleri, içecek ve tatlı sorularının tüm şıkları | 11 paket, 226 soru, 1.271 şık kullanımı |
| Testler | Şehir, içecek ve tatlı testlerinin 18 sonuca özgü fotoğrafı; **soru seçenekleri bu dilime dahil değil** | 10 test, 80 soru, 320 şık, 60 sonuç |

267 benzersiz görselin (üretilenler açıkça belirtilerek) site içinde kullanılan kopyaları yerel images/secimler klasöründedir. Diğer 11 Hızlı seçim listesi, 21 turnuva, 222 paket sorusu, 80 test sorusu ve 42 test sonucu sonraki dilimlerin kapsamındadır. Ana anket ve hikâye akışları bu listeden ayrıdır. Manzaralar ve Tatil Türleri, Yayla için aynı Pokut Yaylası fotoğrafını kullanır. Çorbalar listesindeki Yayla ise ayrı bir çorba fotoğrafıdır. Ulaşım ve Tatil Türleri, Karavan için aynı fotoğrafı kullanır.

## Yeni bir dilim

1. node tools/question-audit.cjs ile verideki tam şık metinlerini ve kapsamı doğrula. Hızlı seçim ve turnuvada aynı adayın fotoğrafı tüm eşleşmelerde kullanılır. Bölümler arasında yalnızca aynı özne için açık eşleme yap. Örneğin deniz kaplumbağası genel hayvan için doğru olabilir, ama evcil kara kaplumbağası şıkkına kendiliğinden aktarılmaz.
2. Şık öznesi gerçek, tanınabilir bir kişi/şehir/yemek ise doğru ve yeniden kullanıma izin veren kaynak tercih et. Lisans ve yazar açık olmalı. Yemeği, mekânı, sporcu yüzünü ve bitki türünü karıştırma. Duygu ve varsayımsal eylemler için birebir sahne görseli hazırla. Lisanslı fotoğraf bulunmadığında ticari telifli fotoğraf kopyalama.
3. Ayrı yerel WebP (önerilen 768 × 576) yaz; ağır fotoğrafları her ziyarette yeniden çekme. Yenilemede farklı dosya adı kullan: mevcut WebP adresleri çevrimdışı önbelleğe alınabilir. Kafa/kilit nesne kırpılmasını ve rakip görsellerinin dengesini telefon boyutunda kontrol et.
4. images/secimler/kaynaklar.json içindeki photos nesnesine fotoğrafın orijinal adı, yazar, kaynak sayfası ve lisansını ekle. choices anahtarları: ["quick", listeKimliği, şık], ["bracket", turnuvaKimliği, aday], ["pack", paketKimliği, soru, şık], ["test", testKimliği, soru, şık], ["test-result", testKimliği, sonuçKimliği]. Eşleme tam metinle yapılır; editör şıkkı değiştirirse eski fotoğraf farklı anlama taşınmaz.
5. python tools/compile-question-art.py ile kaynakça ve JS veri haritasını yeniden oluştur. Soru seçeneklerini yarım bırakma: Hızlı seçim ve çoktan seçmelide karşılaştırılan şıkların tamamı biliniyorsa fotoğraf düzenine geçilir. Turnuvayı aday listesi tam olduğunda yayınla.
6. Yerel statik sunucu ile tarayıcı kontrolü: python -m http.server 8214; Playwright kullanılabilirken node tools/verify-question-browser.cjs. BASE_URL ve CHROMIUM seçenekleri kullanılabilir. Ana sayfa, oyun, sonuç, kaynakça ve çevrimdışı dönüşü doğrula.

Tercih edilen sıra: önce 16 adayla 120 ikilem açan Hızlı listeler, sonra aynı özneyi paylaşan Turnuva listeleri, ardından aile/çift soruları ve testlerde soru başına tüm şıklar. Böylece genel tema görseli veya emoji sayarak kapsama hatası önlenir.

Tatlılar ve Sokak Lezzetleri, Lokma ve Dondurma için aynı fotoğrafları kullanır.
