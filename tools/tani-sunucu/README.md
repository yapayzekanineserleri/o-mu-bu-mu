# "Beni ne kadar tanıyorsun?" sunucusu (`yze-tani`)

Kişi kendisiyle ilgili 3-10 soruluk bir test hazırlar (hazır sorularla ya da kendi yazdıklarıyla), 6 harfli kodunu ya da bağlantısını paylaşır. Çözenlerin sonucu testi hazırlayana görünür. Sayfa: `tani/`.

- Hesap yok. Hazırlayana gizli bir anahtar verilir; sunucuda yalnızca özeti durur. Sonuçları yalnızca bu anahtarla açılan sayfa gösterir.
- Doğru cevaplar, çözen kişi testi bitirmeden gönderilmez.
- Saklanan: hazırlayanın yazdığı ad ve sorular; çözenlerin yazdığı ad, cevapları ve zamanı. Test 60 gün sonra cevaplarıyla birlikte silinir. Sahibi istediği an silebilir.
- Saatlik sınırlar için IP saklanmaz, yalnızca tuzlanmış özetinin bir kısmı tutulur.

Kurulum: D1'de `yze-tani` veritabanı + `DB` bağlaması, `worker.js` yüklenir. Tabloları kendisi oluşturur. İsteğe bağlı gizli değer: `TUZ`.
