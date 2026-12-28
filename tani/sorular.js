/* Hazır sorular: soru|şık|şık|şık|şık. Testi hazırlayan kendi ağzından okur, çözen de onun sorusu olarak görür. */
const coz_ = t => t.trim().split("\n").map(l => { const p = l.split("|"); return { s: p[0], o: p.slice(1) }; });
const HAZIR = { yilbasi: coz_(`
Yılbaşı gecesi beni nerede bulursun?|Evde, battaniye altında|Kalabalık bir sofrada|Dışarıda, eğlencede|Çoktan uyumuşumdur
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
Biten yılı bir kelimeyle nasıl anlatırım?|Yorucu|Güzel|Karışık|Göz açıp kapayana kadar
Yılbaşı bileti alır mıyım?|Her yıl alırım|Ortak alırız|Hiç almam|Alır, bakmayı unuturum
Yeni yılda ilk neyi değiştiririm?|Saçımı|Uyku düzenimi|İşimi|Hiçbir şeyi
Yılbaşı fotoğrafında neredeyim?|En ortada|Çeken benim|Kenarda, gözüm kapalı|Fotoğrafa girmem
Hangi yılbaşı hediyesine sevinirim?|Kitap|Parfüm|Para|Birinin ördüğü atkı
Yılbaşı sofrasında görevim ne?|Yemeği yaparım|Sofrayı kurarım|Tadına bakarım|Bulaşığı yıkarım
Yeni yıla nerede girmek isterdim?|Karlı bir dağ evinde|Sıcak bir sahilde|Yurt dışında bir meydanda|Kendi evimde
Yeni yıla girerken üstümde ne renk olur?|Kırmızı|Siyah|Beyaz|Hiç düşünmem
Hediyeyi nasıl paketlerim?|Özene bezene|Mağazada paketletirim|Hediye çantasına koyarım|Paketlemeden veririm
Beğenmediğim bir hediye gelirse ne yaparım?|Belli etmem|Yüzümden anlaşılır|Değiştiririm|Başkasına veririm
Yılbaşı gecesi kaçta uyurum?|12 olmadan|12'yi görür görmez|2-3 gibi|Sabaha karşı
Yeni yıl mesajımı nasıl atarım?|Herkese tek tek yazarım|Herkese aynı mesaj|Yalnızca cevap veririm|Hikâye paylaşırım, yeter
Gece 12'ye geri sayımı nasıl yaparım?|Bağıra bağıra|Sessizce içimden|Telefonla çekerek|Genelde kaçırırım
Yılbaşı yemeğinden vazgeçemediğim ne?|Hindi ya da tavuk|İç pilav|Mezeler|Pasta
Tombalada nasılım?|Çinko diye bağırırım|Hep şanssızım|Taşları ben çekerim|Oynamadan izlerim
Yılbaşından önce evi süsler miyim?|Her yeri süslerim|Küçük bir ağaç yeter|Süslenmiş evlere bakarım|Hiç süslemem
Yılbaşı alışverişinde nasılım?|Listeyle giderim|Gördüğümü alırım|Fiyatlara söylenirim|Gitmemek için kaçarım
Yeni yıl hedeflerimi nereye yazarım?|Deftere|Telefona|Aklımda tutarım|Hedef koymam
Yılbaşında en çok neyi severim?|Sofrayı|Hediyeleri|Tatil olmasını|Işıkları ve süsleri
Yeni yılda hangi alışkanlığı kazanmak isterim?|Spor yapmak|Kitap okumak|Para biriktirmek|Erken kalkmak
Kışın en sevdiğim keyif hangisi?|Salep|Sıcak çikolata|Kestane|Battaniye altında film
Kardan adam yaparken görevim ne?|Gövdesini yuvarlarım|Yüzünü yaparım|Fotoğrafını çekerim|Camdan bakarım
Yılbaşı gecesi plan son anda iptal olsa ne yaparım?|Hemen yeni plan kurarım|Gizlice sevinirim|Çok üzülürüm|Erkenden uyurum
Yılbaşı gecesi mutfakta mıyım, salonda mı?|Hep mutfaktayım|Hep salondayım|İkisi arasında koşarım|Balkondayım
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
Kaybolunca ne yaparım?|Haritaya bakarım|Birine sorarım|Kaybolduğumu kabul etmem|Panik olurum
Beni bir kelimeyle anlat.|Sakin|Deli dolu|İnatçı|Duygusal
İlk izlenimim nasıldır?|Soğuk görünürüm|Hemen kaynaşırım|Utangacım|Çok konuşurum
Beni en kolay ne ağlatır?|Duygusal bir film|Sinirlenmek|Vedalar|Kolay kolay ağlamam
Dans pistinde nasılım?|İlk ben kalkarım|Zorla kaldırırlar|Yalnızca halay|Masayı beklerim
Hangi huyumu değiştirmek isterdim?|Ertelemeyi|Çok düşünmeyi|Çabuk sinirlenmeyi|Hayır diyememeyi
Sürprizleri sever miyim?|Bayılırım|Önceden bilmek isterim|Yapmayı severim|Hiç sevmem
Kıskanç mıyım?|Çok|Belli etmem|Biraz|Hiç
Bir günlüğüne kim olmak isterdim?|Ünlü biri|Bir kedi|Patronum|Çocukluğum
Kahvaltıda olmazsa olmazım ne?|Peynir|Yumurta|Zeytin|Simit ya da poğaça
Hangi içeceği sipariş ederim?|Ayran|Kola|Soda|Su
Acıyla aram nasıl?|Ne kadar acı, o kadar iyi|Azıcık olsun|Yiyemem|Severim ama pişman olurum
Hangi sebzeyi tabağımda bırakırım?|Bamya|Kereviz|Brokoli|Hepsini yerim
Gece acıkınca ne yaparım?|Dolabı boşaltırım|Sipariş veririm|Su içip uyurum|Gece hiç acıkmam
En iyi pişirdiğim şey ne?|Makarna|Menemen ya da yumurta|Ev yemekleri|Yalnızca çay
Dondurmada hangisini seçerim?|Çikolatalı|Vanilyalı ya da sade|Meyveli|Fıstıklı
Evde en çok nerede vakit geçiririm?|Yatakta|Koltukta|Mutfakta|Masa başında
Odam genelde ne durumda?|Tertemiz|Dağınık ama yerini bilirim|Sandalyede kıyafet dağı|Misafir gelince toplanır
Uyurken nasılım?|Ölü gibi uyurum|En ufak seste uyanırım|Yorganı çalarım|Konuşurum ya da horlarım
Gece kaçta uyurum?|11'den önce|12 civarı|1-2 gibi|Belli olmaz
Telefonumun şarjı genelde nasıl?|Hep dolu|Yarım|Yüzde 5, idare eder|Taşınabilir şarjla gezerim
Biri arayınca ne yaparım?|Hemen açarım|Çalmasını beklerim, sonra yazarım|Tanımıyorsam açmam|Telefonum hep sessizde
Sosyal medyada nasılım?|Sürekli paylaşırım|Yalnızca bakarım|Hikâye atarım, gönderi atmam|Neredeyse hiç girmem
Hangi uygulamayı silmek beni en çok zorlar?|Instagram|WhatsApp|YouTube|Bir oyun
Ne tür müzik dinlerim?|Türkçe pop|Rap|Türkü ya da arabesk|Yabancı müzik
Duşta ne yaparım?|Şarkı söylerim|Hayal kurarım|Hızlıca çıkarım|Tartışmaları baştan kazanırım
Filmde uyuyakalır mıyım?|İlk on dakikada|Sıkıcıysa|Asla|Uyurum ama inkâr ederim
Boş zamanımı en çok neyle geçiririm?|Telefonla|Arkadaşlarımla|Hobimle|Uyuyarak
Spor yapar mıyım?|Düzenli yaparım|Arada bir|Başlar, bırakırım|Yürümek de spor
Hangi takım sporunu izlerim?|Futbol|Basketbol|Voleybol|Spor izlemem
Denizde nasılım?|Hemen atlarım|Yavaş yavaş girerim|Ayağımı sokar çıkarım|Şezlongdan kalkmam
Bavulumu ne zaman hazırlarım?|Günler önce|Bir gece önce|Çıkmadan yarım saat önce|Başkası hazırlar
Yolculukta nerede otururum?|Cam kenarı|Koridor|Şoförün yanı|Direksiyonda
Yolculukta ne yaparım?|Uyurum|Müzik dinlerim|Sohbet ederim|Sürekli bir şey yerim
Tatilde nasılım?|Dakika dakika plan yaparım|Akışına bırakırım|Hep uyurum|Fotoğraf peşinde koşarım
Tatilden ne getiririm?|Magnet|Yiyecek|Bir sürü fotoğraf|Kirli çamaşır
Alışverişte nasılım?|Hemen seçer, çıkarım|Bütün mağazaları gezerim|İnternetten alırım|İndirim beklerim
En çok ne giyerim?|Eşofman|Kot pantolon|Şık şeyler|Bulduğumu
Dışarı çıkarken ne kadar sürede hazırlanırım?|On dakikada|Yarım saatte|Bir saatten uzun|"Hazırım" derim, değilimdir
Evden çıkarken en çok neyi unuturum?|Anahtarı|Şarj aletini|Şemsiyeyi|Hiçbir şeyi
Hangi hava bana göre?|Güneşli|Yağmurlu|Karlı|Serin ve rüzgârlı
Deniz mi, dağ mı?|Deniz|Dağ ve orman|İkisi de|Şehirden çıkmam
Hangi evcil hayvanı seçerdim?|Kedi|Köpek|Kuş ya da balık|Hayvan beslemem
Heyecanlanınca ne yaparım?|Çok konuşurum|Susarım|Terlerim|Gülerim
Kızdığımı nasıl anlarsın?|Sessizleşirim|Sesim yükselir|"Bir şey yok" derim|Hemen söylerim
Küsünce ne kadar dayanırım?|Beş dakika|Bir gün|Günlerce|Hiç küsmem
Özür dilemekle aram nasıl?|Hemen dilerim|Zor ama dilerim|Hiçbir şey olmamış gibi davranırım|Önce karşı taraf dilesin
Yalan söyleyince ne olur?|Gülerim|Yüzüm kızarır|Kimse anlamaz|Söyleyemem
Övülünce ne yaparım?|Utanırım|Teşekkür eder geçerim|"Biliyorum" derim|Konuyu değiştiririm
Arkadaş grubunda rolüm ne?|Planı yapan|Güldüren|Dert dinleyen|Hep geç kalan
Yeni insanlarla tanışınca nasılım?|Sohbeti ben açarım|Önce gözlemlerim|Tanıdık birine yapışırım|Eve gitmek isterim
Kalabalıkta ne kadar dayanırım?|Son çıkan ben olurum|Birkaç saat|Bir saat sonra kaçarım|Kalabalığa girmem
Derdimi ilk kime anlatırım?|En yakın arkadaşıma|Aileme|Sevgilime ya da eşime|Kimseye
Karar verirken neye güvenirim?|Mantığıma|Hislerime|Başkalarına sorarım|Yazı tura atarım
İşlerimi ne zaman yaparım?|Hemen|Sırayla, planlı|Son dakikada|Biri hatırlatınca
Bir şey bozulunca ne yaparım?|Kendim tamir ederim|Tamirci çağırırım|Kapatıp açarım|Bozuk kullanmaya devam ederim
Yeni bir dil öğrensem hangisini seçerdim?|İngilizce|İspanyolca|Korece ya da Japonca|Fransızca
Zamanda yolculuk yapsam nereye giderdim?|Çocukluğuma|Geleceğe|Osmanlı zamanına|Hiçbir yere gitmem
Okulda nasıl bir öğrenciydim?|Çalışkan|Son gece çalışan|Arka sıranın neşesi|Sessiz sakin
Okulda en sevdiğim ders neydi?|Beden eğitimi|Matematik ya da fen|Edebiyat ya da tarih|Teneffüs
Hangi konuda saatlerce konuşurum?|Spor|Dizi ve filmler|İnsan ilişkileri|İşim ya da okulum
En büyük zaafım ne?|Tatlı|Alışveriş|Uyku|Telefon
Fal ve burçlarla aram nasıl?|İnanırım|Eğlencesine bakarım|İnanmam|Yalnızca iyi çıkarsa inanırım
İçimdeki yaş kaç?|Hâlâ 5|18|Tam kendi yaşım|70, erken yatıyorum
`) };
