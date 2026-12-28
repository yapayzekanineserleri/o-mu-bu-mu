/* Hazır sorular: soru|şık|şık|şık|şık. Testi hazırlayan kendi ağzından okur, çözen de onun sorusu olarak görür. */
const coz_ = t => t.trim().split("\n").map(l => { const p = l.split("|"); return { s: p[0], o: p.slice(1) }; });
const HAZIR = { yilbasi: coz_(`
Yılbaşı gecesi beni nerede bulursun?|Evde, battaniye altında|Kalabalık bir sofrada|Dışarıda, eğlencede|Çoktan uyumuşumdur
2027'den en çok ne istiyorum?|Para|Aşk|Huzur|Bol bol gezmek
Yılbaşı çekilişinde ne çıksa bozulurum?|Çorap|Kupa bardak|Mum|Hiçbirine bozulmam
Yılbaşı sofrasında ilk neye uzanırım?|Mezeler|Ana yemek|Tatlı|Kuruyemiş
Yeni yıl kararlarım ne kadar dayanır?|Bir hafta|Bir ay|Bütün yıl|Hiç karar almam
Yılbaşı gecesi ne giyerim?|Pijama|Kırmızı bir şey|En şık kıyafetim|Ne bulursam
Gece 12'de ne yaparım?|Dilek tutarım|Herkese mesaj atarım|Sarılırım|Horluyor olurum
Yılbaşı hediyesini ne zaman alırım?|Haftalar önce|Son gün|İnternetten, geç gelir|Hediye almam
Yeni yıldan ilk dileğim ne olur?|Sağlık|Para|Aşk|Yeni bir iş
Yılbaşı gecesi hangi oyunu açarım?|Tombala|Okey|Tabu|Oyun oynamam
Çekilişte bana kim çıksın isterim?|En yakın arkadaşım|Sevdiğim kişi|Bütçesi bol biri|Kimse çıkmasın
Yılbaşında kiminle olmak isterim?|Ailemle|Sevgilimle|Arkadaşlarımla|Tek başıma
Ağacı süslerken ne yaparım?|Hepsini ben asarım|Yalnız yıldızı takarım|Oturup yönetirim|Ağaç kurmam
Yılbaşı gecesi televizyonda ne açık olur?|Yılbaşı programı|Film|Müzik|Televizyon kapalı
1 Ocak sabahı ne haldeyim?|Öğlene kadar uyurum|Erkenden ayaktayım|Kalan yemekleri yerim|Spora başlarım
Kar yağınca ilk ne yaparım?|Kartopu oynarım|Fotoğraf çekerim|Battaniyeye girerim|Yollara söylenirim
Bu yıl en çok neyi erteledim?|Sporu|Bir geziyi|Birini aramayı|Hepsini
2026'yı bir kelimeyle nasıl anlatırım?|Yorucu|Güzel|Karışık|Göz açıp kapayana kadar
Yılbaşı bileti alır mıyım?|Her yıl alırım|Ortak alırız|Hiç almam|Alır, bakmayı unuturum
Yeni yılda ilk neyi değiştiririm?|Saçımı|Uyku düzenimi|İşimi|Hiçbir şeyi
Yılbaşı fotoğrafında neredeyim?|En ortada|Çeken benim|Kenarda, gözüm kapalı|Fotoğrafa girmem
Hangi yılbaşı hediyesine sevinirim?|Kitap|Parfüm|Para|Birinin ördüğü atkı
Yılbaşı sofrasında görevim ne?|Yemeği yaparım|Sofrayı kurarım|Tadına bakarım|Bulaşığı yıkarım
Yeni yıla nerede girmek isterdim?|Karlı bir dağ evinde|Sıcak bir sahilde|Yurt dışında bir meydanda|Kendi evimde
`), normal: coz_(`
Beni en çok ne mutlu eder?|Güzel bir yemek|Sürpriz bir mesaj|Tatil planı|Evde boş bir gün
Neye sinirlenirim?|Bekletilmeye|Yalana|Dağınıklığa|Sözümün kesilmesine
Moralim bozukken ne yaparım?|Uyurum|Yemek yerim|Birini ararım|İçime atarım
Sabahları nasılım?|Enerjik uyanırım|Kahvesiz konuşmam|Alarmı beş kez ertelerim|Öğlene kadar uyurum
Telefonumda en çok neye bakarım?|Instagram|TikTok|YouTube|WhatsApp
En sevdiğim mevsim hangisi?|İlkbahar|Yaz|Sonbahar|Kış
Çay mı, kahve mi?|Demli çay|Türk kahvesi|Sütlü kahve|İkisi de değil
Hangi yemeğe asla hayır demem?|Lahmacun|Mantı|Pizza|Döner
Tatlıda tercihim ne?|Baklava|Sütlaç|Çikolatalı pasta|Tatlı sevmem
En sevmediğim ev işi hangisi?|Bulaşık|Ütü|Yerleri silmek|Hepsi
Hayalimdeki tatil hangisi?|Deniz ve güneş|Yurt dışında şehir gezisi|Karavanla yol|Dağda bir ev
Piyangoyu kazansam ilk ne alırım?|Ev|Araba|Dünya turu bileti|Aileme bir şey
Hangi süper gücü isterdim?|Görünmezlik|Zihin okumak|Uçmak|Zamanı durdurmak
Hangi hayvan bana benziyor?|Kedi|Köpek|Baykuş|Tembel hayvan
Film seçerken ne açarım?|Komedi|Korku|Romantik|Bilim kurgu
En çok neyden korkarım?|Böcek|Karanlık|Yükseklik|Yalnız kalmak
Bir tartışmada ne yaparım?|Hemen konuşurum|Susarım|Odadan çıkarım|Haklı çıkana kadar sürdürürüm
Buluşmaya nasıl gelirim?|Erken|Tam vaktinde|On dakika geç|"Yoldayım" derim, evdeyimdir
Mesajlara nasıl cevap veririm?|Hemen|Birkaç saat sonra|Görür, unuturum|Sesli mesajla
En iyi yaptığım şey ne?|Yemek|Dinlemek|Güldürmek|Plan yapmak
Beni hangi hediye en çok sevindirir?|El yapımı bir şey|Teknolojik bir şey|Kıyafet|Birlikte bir gün
Paramı en çok neye harcarım?|Yemeğe|Kıyafete|Gezmeye|Biriktiririm
Çocukken ne olmak istiyordum?|Öğretmen|Doktor|Futbolcu ya da sanatçı|Her hafta başka bir şey
Hangi konuda inatçıyım?|Yemek|Müzik|Yol tarifi|Her konuda
Arabada müziği kim seçer?|Ben, tartışmasız|Yanımdaki|Radyo|Sessizlik severim
Boş bir pazar günü ne yaparım?|Dizi bitiririm|Kahvaltıya çıkarım|Temizlik yaparım|Bütün gün yataktayım
En sevdiğim renk hangisi?|Siyah|Mavi|Yeşil|Kırmızı
Hangi şehirde yaşamak isterdim?|İstanbul|İzmir|Küçük bir sahil kasabası|Yurt dışında
Restoranda ne yaparım?|Hep aynı şeyi söylerim|Yeni bir şey denerim|Başkasının tabağına bakarım|Karar veremem
Bir sır verildiğinde ne yaparım?|Mezara götürürüm|Yalnız bir kişiye söylerim|Unuturum|Yüzümden anlaşılır
Fotoğraf çekilirken nasılım?|Yirmi poz veririm|Gözüm kapalı çıkar|Kaçarım|Çeken hep benim
En çok hangi bahaneyi kullanırım?|Trafik vardı|Telefonum sessizdeydi|Başım ağrıyor|Bahane bulmam
Gece aklıma ne gelir?|Eski rezillikler|Yarının işleri|Yemek|Hemen uyurum
Issız adaya kimi götürürdüm?|Sevgilimi|Annemi|En yakın arkadaşımı|Tek giderim
Bana en iyi gelen şey ne?|Sarılmak|Yürüyüş|Müzik|Uyku
Markette neye dayanamam?|Cips|Çikolata|Peynir reyonu|İndirim etiketi
Kaybolunca ne yaparım?|Haritaya bakarım|Birine sorarım|Kaybolduğumu kabul etmem|Seni ararım
Beni bir kelimeyle anlat.|Sakin|Deli dolu|İnatçı|Duygusal
İlk izlenimim nasıldır?|Soğuk görünürüm|Hemen kaynaşırım|Utangacım|Çok konuşurum
Ağladığımı en son ne gördün?|Film izlerken|Sinirden|Gülmekten|Hiç görmedin
Dans pistinde nasılım?|İlk ben kalkarım|Zorla kaldırırlar|Yalnızca halay|Masayı beklerim
Hangi huyumu değiştirmek isterdim?|Ertelemeyi|Çok düşünmeyi|Çabuk sinirlenmeyi|Hayır diyememeyi
Sürprizleri sever miyim?|Bayılırım|Önceden bilmek isterim|Yapmayı severim|Hiç sevmem
Kıskanç mıyım?|Çok|Belli etmem|Biraz|Hiç
Bir günlüğüne kim olmak isterdim?|Ünlü biri|Bir kedi|Patronum|Çocukluğum
`) };
