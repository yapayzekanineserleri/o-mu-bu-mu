/* Seçimli hikâyeler (düzenleme panelinden de güncellenir).
   # kimlik | Başlık | emoji | renk | giriş | sonucu belirleyen iki bölüm (1'den başlar)
   > ortak karar anı
   ! cesur (veya - temkinli) seçenek => hemen olan sonuç ~~ bir sonraki sahneye bu seçime özel geçiş
   = son başlığı :: son metni (sırasıyla: temkinli, karma, cesur) */
const STORY_RAW = `
# orman | Ormanda Kayıp | 🌲 | 130 | Yürüyüş grubundan koptun. Güneş batmak üzere, telefon çekmiyor. | 2,3
> Önünde iki yol var: aşağıda bir dere sesi geliyor, yukarıda ise tepe görünüyor.
! Tepeye tırman, etrafı yukarıdan gör => Zirveden uzakta bir duman görüyorsun ama iniş yolu karanlıkta kalıyor. ~~ Dumanı gözden kaybetmemek için tepeden inip aynı yamaçta kalıyorsun. Rüzgâr keskinleşince kuru bir sığınak arıyorsun.
- Dereyi takip et, su seni bir yere çıkarır => Derenin sesi yönünü korumana yardım ediyor. ~~ Derenin kıvrımında sudan uzak, yüksekçe bir yere çıkıyorsun. Çakıl sesi geride kalıyor; gece için kuru bir yer gerekiyor.
> Açıklığın yanında kuru bir mağara ağzı ve devrilmiş kocaman bir ağaç var.
- Ağacın altına dallardan sığınak yap => Uğraştırıyor ama rüzgârı kesen küçük bir yuvan oluyor. ~~ Devrik ağacın altındaki sığınağına yerleşiyorsun. Tam dalların arasından bakarken karşı yamaçta bir ışık yanıyor.
! Mağaranın ağzında kal => Giriş kuru. Derinden bir hırıltı duyunca içerilere ilerlemiyorsun. ~~ Mağaranın kuru ağzında, içeri girmeden çömeliyorsun. Karşı yamaçtaki bir ışık taş duvara vuruyor.
> Işık birkaç kez yanıp sönüyor. Arama ekibinin feneri olabilir.
! Karanlıkta ışığa doğru yürü => Dallara takıla takıla ilerliyorsun. Işık artık biraz daha yakında. ~~ Işığa varamadan sis çöküyor. Geriye dönmek yerine patikada kalıp günün ağarmasını bekliyorsun. Sabah yolun kenarında böğürtlenle kaplı bir açıklık var.
- Yerinde kal; küçük ateşinin başında sabahı bekle => Geceyi sığınağının yakınında, açıkta geçiriyorsun. ~~ Küçük ateşin başında sabahlıyorsun. Yakınlarda bir çalılığa düşen gün ışığı böğürtlenleri ve dallardaki bir kovanı belli ediyor.
> Açsın. Çalıda birkaç olgun böğürtlen var; kovanın yakınında daha çok meyve görünüyor.
- Sadece böğürtlen topla => Karnın tam doymuyor ama gücün yerine geliyor.
! Kovana yaklaş ama arılara dokunmadan geri çekil => Arıların uzağında, açıklığın öbür kenarında meyve arıyorsun.
= Sabırlı İzci :: O gün ormanın içinden seni çıkaran şey hız değil, arama ekibinin seni fark edebileceği kadar açıkta kalmandı.
= Ormanın Dostu :: Açıklığın hemen ilerisinde eski bir servis yolu buluyorsun. Ormancı seni kasabaya kadar götürüyor.
= Yaban Ruhu :: Geceden beri takip ettiğin yamacın öbür tarafında ilk çatı görünüyor. Köye yürüyerek ulaşıyorsun; ormanda kalansa yalnızca ayak izlerin.

# ada | Issız Ada | 🏝️ | 175 | Tekne battı. Gözünü açtığında bembeyaz bir kumsaldasın, yanında bir sandık var. | 3,4
> Sandıkta çakmak, ip ve bir şişe su var. Ada ormanla kaplı, kıyı boyunca kayalıklar uzanıyor.
- Önce kumsalda dev bir SOS yaz => Taşlarla yazdığın SOS gökyüzünden okunacak kadar büyük oluyor. ~~ Gün batarken taş yazıyı gelgitin erişmeyeceği yere taşıyorsun. Son taşı ararken kayalıkların ardında karaya vurmuş bir sandal fark ediyorsun.
! Hemen ormana dal, adanın içini keşfet => Bir tatlı su gölcüğü ve hindistan cevizi ağaçları buluyorsun. ~~ Gölcükten kıyıya dönerken ormanın kayalıklara açıldığı yerde eski bir sandal görüyorsun.
> Akşama doğru kayalıkların ardında eski bir sandalın yarısını görüyorsun.
! Sandalı onarıp denize açılmayı planla => İple tahtaları bağlıyorsun; sandal su alıyor ama yüzüyor. ~~ Sığda denediğin sandalı açık denize çıkarmadan kıyıya geri çekiyorsun. O sırada uzakta bir gemi görünüyor.
- Sandalın tahtalarından sağlam bir barınak yap => İlk gece yağan yağmurda kupkuru kalıyorsun. ~~ Yağmurdan sonra barınağın üstündeki damlaları silkeleyip kıyıya çıkıyorsun. Ufukta bir gemi var; artık kullanabileceğin bir sandal yok.
> Gemi ses menzilinin dışında. Kıyıdan dikkat çekmenin bir yolunu bulman gerekiyor.
- Ateşi ıslak yapraklarla besle, kalın duman çıkar => Duman sütunu göğe yükseliyor; gemi yön değiştiriyor mu, emin değilsin. ~~ Duman gemiden görülmüş olabilir ama gemi sisin arkasında kayboluyor. Gece kampa döndüğünde sandığın kapağında bir maymun görüyorsun.
! Kayalığın açık tarafına çık ve metal kapakla güneşi yansıt => Her parıltı birkaç saniye sürüyor; gemi ufka doğru yol almaya devam ediyor. ~~ Elindeki parlak kapak gündüz gemiye işaret oluyor; gemi kararmadan gözden kayboluyor. Sandığın kapağı tıkırdıyor; yuvasında bir maymun çakmağını inceliyor.
> Gece adada garip bir ses: bir maymun sandığını kurcalıyor.
! Maymunun peşinden ormana koş => Seni meyve dolu bir vadiye götürüyor, üstelik çakmağını da geri alıyorsun.
- Kalan eşyalarını topla ve sandığı kapat => Maymun uzaklaşıyor; ipin ve suyun sende kalıyor.
= Sabırlı Kazazede :: Günler sonra aynı kıyıya küçük bir balıkçı teknesi yaklaşıyor. Bu kez seni görüyorlar; açık denize çıkman gerekmiyor.
= Adanın Misafiri :: Gemi sabah adanın açıklarında yeniden görünüyor. Gönderdiği küçük servis teknesine binmeden önce kumsala son kez bakıyorsun.
= Dalgaların Kaptanı :: Meyve vadisinden dönerken daha önce görmediğin bir koy buluyorsun. Akşam demirleyen bir yelkenliye işaret ediyorsun; adaya son kez oradan bakıyorsun.

# uzay | İstasyonda Arıza | 🛰️ | 225 | Uzay istasyonunda nöbet sende. Alarm çalıyor: oksijen tankında kaçak var. | 3,4
> Ekip uyuyor. Kaçak, dış paneldeki bir çatlaktan geliyor.
! Kimseyi uyandırmadan uzay yürüyüşüne çık => Dışarıda tek başınasın; Dünya ayaklarının altında dönüyor. ~~ Dış paneldeki çatlağın yanına varıyorsun. Elindeki kutuda eksik parça olduğunu görünce hava kilidine geri süzülüyorsun.
- Komutanı uyandır, birlikte plan yapın => Değerli dakikalar gidiyor ama artık iki kişisiniz. ~~ Komutan kaçak bölümü geçici olarak izole ediyor. İkiniz hava kilidinin yanındaki acil durum dolabını açıyorsunuz.
> Yama kiti eksik. Depoda sadece yapıştırıcı bant ve yedek bir panel var.
- Yedek paneli usulünce monte et => Basınç kaybı yavaşlıyor; sızdırmazlık kontrolü sonunda tamamlanıyor. ~~ Yedek panel yerine oturunca kaçak duruyor. Basıncın normale döndüğünü kontrol ederken yer kontrol yeniden arıyor.
! Bantla hızlıca kapat, sonra bakarız => Sızıntı bir anda kesiliyor; bant ne kadar dayanır, bilinmez. ~~ Geçici kapama şimdilik tutuyor. Yedek paneli hazır tutup basıncı izlerken yer kontrol yeniden arıyor.
> Yer kontrol, bir uzay çöpü bulutunun yaklaştığını bildiriyor.
! İstasyonun motorlarını elle ateşle, yörüngeyi değiştir => İstasyon sarsılarak yükseliyor, yakıtın yarısı gidiyor. ~~ Yörünge değişikliği çarpışmayı önlüyor, fakat küçük bir parça güneş panelinin bir bölümünü bozuyor. Üstelik yakıt azaldı.
- Herkesi kurtarma kapsülüne al, bekleyin => Kapsülde nefesinizi tutarak çöplerin geçmesini bekliyorsunuz. ~~ Kurtarma kapsülünde küçük darbeleri duyuyorsunuz. İstasyona döndüğünüzde bir güneş kanadı kararmış.
> Tehlike geçti. Ama güneş panellerinden biri hasar gördü, enerji azalıyor.
- Gereksiz sistemleri kapat, deneyleri durdur => İstasyon bir süre karanlık ve soğuk kalıyor ama enerji yetiyor.
! Dışarı çıkıp paneli kendin onar => Eldivenlerinle kabloları birleştiriyorsun, ışıklar yeniden yanıyor.
= Soğukkanlı Mühendis :: Ekip istasyonu güvenli kipte tutuyor. Yardım aracı yanaşınca gece boyunca tuttuğunuz durum kaydı yeni ekibe devrediliyor.
= Yörünge Ustası :: İstasyon çalışır durumda kalıyor ama program kısalıyor. Ertesi gün ekip, yeniden açılan mutfakta birlikte kahve içiyor.
= Boşluğun Kahramanı :: Işıklar geri döndüğünde yer kontrol yeni enerji değerlerini doğruluyor. Bir sonraki günün ilk gün doğumunu istasyonun penceresinden karşılıyorsun.

# kasaba | Sessiz Kasaba | 🧟 | 95 | Tatilden döndüğünde kasabada kimse yok. Sokaklarda ağır ağır yürüyen tuhaf gölgeler var. | 2,4
> Evin kilitli ve sağlam. Karşıdaki markette ise yiyecek var.
- Evde kal, pencereleri kapat, elindekiyle idare et => İlk gece sakin geçiyor ama dolap neredeyse boş. ~~ Pencereleri örttüğün evde radyonun sesi ilk kez cızırtının içinden sıyrılıyor.
! Markete koş, alabildiğin kadar erzak al => Sırt çantan doluyor; dönüşte bir gölge seni fark ediyor. ~~ Market çantası kapının dibinde duruyor. Seni fark eden gölge yaklaşamadan eve dönüyorsun; o sırada radyonun cızırtısı değişiyor.
> Telsizden bir ses: “Okulun çatısındayız, helikopter yarın gelecek.”
! Gece karanlığında okula doğru yola çık => Arka bahçelerden geçerek yolu yarılıyorsun. ~~ Arka bahçeler seni okul yoluna yaklaştırıyor. Günün ilk ışığında çitin öbür yanında bir köpek havlıyor.
- Gün doğana kadar bekle, sonra git => Sabah sokaklar daha net görünüyor ama gölgeler de seni görüyor. ~~ Gün doğunca sokağa çıkıp okul yoluna giriyorsun. Bir çitin dibindeki köpeğin sesi sessizliği bozuyor.
> Yolda kapana kısılmış bir köpek havlıyor. Ses gölgeleri çekiyor.
- Sessizce yoluna devam et => İçin sızlıyor ama kimseye görünmeden geçiyorsun. ~~ Köpeği çitin arkasında bırakıp dar geçitten sıyrılıyorsun. Okula kimseye görünmeden tek başına varıyorsun.
! Dur ve köpeği kurtar => Köpek peşine takılıyor; koku almada senden çok daha iyi. ~~ Köpekle birlikte okul duvarına ulaşıyorsun. Kapıdan sızamayınca yukarıdakilere varmanın bir yolunu arıyorsun.
> Okulun kapısı zincirli. Yan tarafta paslı bir yangın merdiveni var.
! Merdivene tırman => İlk basamak sallanıyor ama çatıdakilerin açtığı servis kapağına ulaşıyorsun.
- Çatıdakilere seslen, dış servis kapağını açsınlar => Yukarıdakiler başlarını uzatıyor; duvarın arkasındaki güvenli merdiven yolunu gösteriyorlar.
= Sessiz Gölge :: Çatıda ilk iş nefesini topluyorsun. Helikopter geldiğinde kasabanın sessizliği nihayet motor sesiyle bozuluyor.
= Kasabanın Sonuncusu :: Helikoptere binmeden önce çatıdakilerin çantasını içeri alıyorsun. Kalkarken boş sokaklara son kez bakıyorsun.
= Korkusuz Yürek :: Çatıya son varanlardan biri olsan da kurtarma ekibi seni görüyor. Karanlık okul bahçesi kalkış sırasında gittikçe küçülüyor.

# hazine | Kaptanın Haritası | 🗺️ | 40 | Dedenin sandığından sararmış bir harita çıktı. Üzerinde kırmızı bir çarpı var. | 2,3
> Harita seni sahildeki eski bir fenere götürüyor. Kapı kilitli, pencere kırık.
! Kırık pencereden içeri gir => İçerisi toz ve örümcek ağı dolu; duvarda ikinci bir harita asılı. ~~ Duvardaki ikinci haritada kıyıya yakın bir batık çizilmiş. Fenerden çıkıp aşağıdaki rıhtıma iniyorsun.
- Fener bekçisinin kulübesine git, izin iste => Yaşlı bekçi çay ikram ediyor ve sana eski bir hikâye anlatıyor. ~~ Bekçi eski bir çizimi masaya seriyor. İşaretlediği batık, çay fincanının yanındaki pencere kadar yakında.
> Batık kıyıya yakın ve sığda. Kıyıda bir balıkçı teknesi var.
- Bir balıkçıdan tekne ve ekipman kirala => Para gidiyor ama oksijen tüpün ve bir yardımcın var. ~~ Balıkçının teknesinden suya iniyorsun. Yardımcın yerini teknenin üstünden izlerken güvertede paslı bir kasa beliriyor.
! Şnorkelle su üstünden keşfet => Berrak suda batığın güvertesini görüyorsun; nereye bakacağını artık biliyorsun. ~~ Şnorkelle sığ batığın üzerinden geçiyorsun. Hava almak için su üstüne dönüp kasanın yerini işaretliyorsun.
> Batığın çatısında paslı bir kasa; kayalıkların yanında parlak taşlarla çevrili kemerli bir oyuk var.
! Kemerli oyuğu dışarıdan görüntüle => Duvarlardaki ışımayı su üstünden kayda alıyorsun. ~~ Tünelin ağzındaki parlak taşları uzaktan görüntülüyor, sonra su üstüne dönüyorsun. Rıhtımda bir adam seni bekliyor.
- Kasayı rıhtımdakilerle birlikte yüzeye al => Paslı kasa ağır ağır yüzeye çıkıyor. ~~ Kasa yüzeye ulaşıyor. Üstündeki işaretin haritadakiyle aynı olduğunu fark ettiğin sırada rıhtıma biri geliyor.
> Kıyıda seni takım elbiseli biri bekliyor: “O harita bana ait, sat bana.”
- Haritayı satma; bulduğun yeri müzeye bildir => Müze seni dinliyor, adam rıhtımdan ayrılıyor.
! Haritayı satma; keşif öyküsünü gazeteye anlat => Sabah, gazetede fenerin ve haritanın fotoğrafı çıkıyor.
= Emanetçi :: Müze ekibi batığı kayıt altına alıyor. Dedenin haritası, arşivde artık yalnızca aile hikâyesi değil.
= Hazine Avcısı :: Bulduğun yer ve eldeki kayıtlar korumaya alınıyor. İlk sergi açıldığında kapıda dedenden söz ediyorsun.
= Derinlerin Efsanesi :: Batığın keşif haberi kıyıda yayılıyor. Fotoğrafların yayımlandığı gün en çok baktığın şey dedenin haritasındaki küçük çarpı.

# kosk | Perili Köşk | 🏚️ | 270 | Arkadaşlarınla iddiaya girdin: tepedeki terk edilmiş köşkte bir gece geçireceksin. | 3,4
> Kapı kendiliğinden aralanıyor. İçeriden piyano sesi geliyor.
! Sesin geldiği salona gir => Piyanonun tuşları kendi kendine iniyor; üzerinde bir kedi yürüyor. ~~ Kedi son tuşa basıp piyanodan iniyor ve merdivenlere yöneliyor. Sonra üst kattan ağır adımlar geliyor.
- Girişte kal, fenerle etrafı incele => Duvardaki eski fotoğraflarda hep aynı kadın var. ~~ Fotoğrafları incelerken üst kattan gelen bir sesle başını kaldırıyorsun. Merdivenin bir kısmı çökmüş.
> Üst kattan ayak sesleri geliyor. Merdivenlerin yarısı çürük.
- Aşağıdan seslen: “Kim var orada?” => Sesler kesiliyor; sonra bir kapı usulca kapanıyor. ~~ Kapı sesi kesilince girişte kalıyorsun. Merdivenin altından başlayan dar servis koridorunda yeni bir kapı görüyorsun.
! Çürük merdivenden yukarı çık => Bir basamak kırılıyor ama tırabzana tutunup çıkıyorsun. ~~ Merdiveni tırmandıktan sonra sahanlıktaki koridora varıyorsun. Yerde koyu renkli bir anahtar var.
> Koridorun sonunda kilitli bir oda, yerde de bir anahtar var.
! Odayı aç => İçeride yüzlerce eski mektup ve hâlâ çalışan bir gramofon buluyorsun. ~~ Gramofondaki melodi bir süre sonra kesiliyor. Koridora dönünce tavandaki küçük camdan çatıya doğru bir ışık vuruyor.
- Anahtarı cebine koy, odaya girme => Merakın seni yiyor ama için rahat. ~~ Kapıyı açmadan koridordan ayrılıyorsun. Çatı kapağının yakınından belli belirsiz bir ses duyuluyor.
> Gece yarısı ışıklar yanıp sönüyor ve fısıltı duyuyorsun: “Çatıya gel.”
- Sabaha kadar giriş salonunda bekle => Zamanla köşkün sesleri seyrekleşiyor; ilk ışık pencereden içeri vuruyor.
! Çatıya çık => Çatıda köşkün yaşlı bekçisi teleskopla yıldızlara bakıyor; sana da yer açıyor.
= Tedbirli Misafir :: Gün ağarırken köşkten çıkıyorsun. Arkadaşların kanıt sorunca en iyi kanıtın, geceyi orada geçirmiş olman.
= Köşkün Dostu :: Sabah kapıdan geçerken geceye ait bazı soruların hâlâ açık. Ama artık köşke ilk gördüğün kadar korkuyla bakmıyorsun.
= Hayalet Avcısı :: Teleskobun başındaki bekçi sana sabahı beklemeden önce bir yıldız gösteriyor. Köşkün gizemi, o anda bir hayalet öyküsünden daha ilginç geliyor.

# zaman | Zaman Makinesi | ⏳ | 35 | Bodrumda dedenden kalma garip bir makine buldun. Kadranında tek bir düğme yanıp sönüyor. | 1,4
> Düğmeye bastın. Etrafın dönüyor ve kendini 1920'lerde bir İstanbul sokağında buluyorsun.
- Kimseyle konuşma, sadece gözlemle => Atlı tramvaylar ve fesli insanlar arasında bir hayalet gibi dolaşıyorsun. ~~ Sokağı uzaktan izlerken rüzgâr makinenin kapağını açıyor. Bir parça sekiyor ve satıcının tezgâhına düşüyor.
! Bir kahveye gir, sohbete katıl => Kıyafetine şaşırıyorlar ama anlattığın “hayaller” herkesi büyülüyor. ~~ Kahveden çıkarken makinenin gevşeyen parçası avucundan kayıyor. Sokaktaki bir satıcı onu yerden alıp tezgâhına koyuyor.
> Makinenin bir parçası sokak satıcısının tezgâhına düşmüş.
! Parçayı kap ve koş => Satıcı arkandan bağırıyor, dar sokaklarda izini kaybettiriyorsun. ~~ Satıcıdan uzaklaşınca parçayı yuvasına takıyorsun. Ekranda, daha önce görmediğin iki tarih beliriyor.
- Satıcıyla pazarlık et, saatini ver => Kol saatine bakakalıyor; parça artık senin. ~~ Satıcı elindeki yeni saati incelerken sen parçayı yerine takıyorsun. Makine ilk kez iki hedef gösteriyor.
> Makine çalıştı ama kadran iki seçenek gösteriyor.
! Geleceğe git: 2200 yılı => Uçan araçlar ve gökyüzüne uzanan bahçeler görüyorsun. ~~ 2200 yılının parklarından birinden eve dönüyorsun. Bundan önce fark etmediğin gazete, makinenin dikişli çantasında.
- Doğruca evine, kendi zamanına dön => Bodrumdasın. Her şey bıraktığın gibi. ~~ Bodruma döner dönmez makinenin çantasındaki ince kâğıdı fark ediyorsun. Geçmişe ait görünen bir gazete, bugünün tarihini taşıyor.
> Gazetenin bugünkü haberi, eski tramvay hattının açılmayacağını yazıyor. Tarih henüz kapanmamış gibi.
- Gazeteyi oku ve sakla, kimseye gösterme => Sır sende kalıyor.
! Makineni kullanıp haberdeki kararı değiştirmeye çalış => Kadran titriyor. Zaman çizgisi değişmiş olabilir.
= Sessiz Tanık :: Gazeteyi bodrumda saklıyorsun. Yıllar sonra o günleri düşündüğünde elindeki tek kesin şey kendi anıların.
= Zaman Gezgini :: Makineyi örtünün altına geri koyuyorsun. Bir daha açmadan önce şimdi hangi soruyu soracağını biliyorsun.
= Tarihi Karıştıran :: Sabah uyandığında sokağınızdan bir tramvay geçiyor. Bunu garip bulan tek kişi sensin.

# korsan | Korsan Gemisi | 🏴‍☠️ | 5 | Limanda uyuyakaldığın sandık, bir korsan gemisine yüklenmiş. Açık denizdesin. | 2,4
> Tayfa seni fark etti. Kaptan sert bakışlarla yaklaşıyor.
! “Ben de korsan olmaya geldim” de => Kaptan kahkaha atıyor ve eline bir paspas tutuşturuyor. ~~ Güverteyi silerken rüzgâr kovanı devirmeye başlıyor. Bir dakika içinde tayfanın hepsi yelkenin altına toplanıyor.
- Yanlışlıkla bindiğini anlat, ilk limanda inmeyi iste => Kaptan omuz silkiyor: “O zamana kadar patates soyarsın.” ~~ Patatesleri soyduğun mutfağın kapağı fırtınada sarsılıyor. Kaptan, boşta kalan herkesin güverteye çıkmasını istiyor.
> Fırtına çıkıyor. Yelkenin ipi koptu, direğin tepesinde sallanıyor.
- Güvertede kal, halatları bağlamaya yardım et => Sırılsıklamsın ama iş görüyorsun. ~~ Kopan yelken ipini yeniden tutturunca hava açılıyor. Ufka bakan gözcü bir donanma gemisi görüyor.
! Direğe tırman, ipi yakala => Rüzgâr seni savuruyor; ipi yakalayınca tayfa tezahürat yapıyor. ~~ Bağladığın halat geminin toparlanmasına yardım ediyor. Dalgalar yatışınca gözcünün sesi geliyor.
> Ufukta kraliyet donanmasından bir gemi beliriyor.
! Kaptana sis bulutuna dalmayı öner => Gemi sisin içinde kayboluyor; kayalıkların arasından kıl payı geçiyorsunuz. ~~ Sisten çıktığınızda donanma geride kalmış. Kaptan ilk kez gülümseyip kuru bir harita açıyor.
- Beyaz bayrak çekilmesini öner => Tayfa homurdanıyor ama kimsenin burnu kanamıyor. ~~ Donanma gemisi yanaşmadan rota düzeltmenize izin veriyor. Geride kalan tehlikeyi izlerken kaptan sana bir harita uzatıyor.
> Kaptan sana bir harita uzatıyor: “Hazine adası. Gelir misin, iner misin?”
- İlk limanda in, evine dön => Cebinde kaptanın hediyesi bir altınla iskeleye adım atıyorsun.
! Hazine adasına onlarla git => Adada kazma senin elinde; kumun altından bir sandık çıkıyor.
= Limana Dönen :: İskelede kuru karaya basmak ilk kez bu kadar iyi geliyor. Kaptanın verdiği altını cebinde saklıyorsun.
= Güverte Çırağı :: Ayrılık günü kaptan şapkasını çıkarıyor. Gemide az kalmış olsan da vedaya tayfanın tamamı çıkıyor.
= Yedi Denizin Korsanı :: Hazine adasından ayrılırken tayfa sana ilk kez kendi içlerinden biri gibi sesleniyor. Yeni lakabın Fırtına.

# col | Çöl Kervanı | 🐫 | 28 | İpek Yolu'nda bir kervanın en genç üyesisin. Kum fırtınasından sonra rehber ortada yok. | 1,4
> Kervan sana bakıyor. Su üç günlük, vaha iki gün uzakta.
! Kısa yoldan, kum tepelerinin üzerinden git => Develer zorlanıyor ama bir günü kazanıyorsunuz. ~~ Kum tepelerini aşınca yol kısalıyor ama develer dinlenmek istiyor. Tam durduğunuzda ufukta su gibi parlayan bir çizgi beliriyor.
- Uzun ama bilinen taşlı yoldan git => Yol sıkıcı ve sıcak; kimse kaybolmuyor. ~~ Taşlı yoldan ilerlerken yol işaretlerini kaybetmiyorsunuz. Öğle sıcağında yolun doğusunda suya benzeyen bir yansıma görünüyor.
> Öğle sıcağında ufukta parlayan bir göl görünüyor.
- Serap olabilir; rotadan çıkma => Tayfa söyleniyor, göl de yavaş yavaş kayboluyor. ~~ Parıltı kaybolana kadar rotadan ayrılmıyorsunuz. Yol kenarındaki taşlıkta geceye hazırlanırken at sesleri duyuluyor.
! Göle doğru sap => Göl yok, ama aynı yönde terk edilmiş bir kuyu buluyorsunuz. ~~ Kuyunun başında mola verip kapları dolduruyorsunuz. Gün kararmışken kumun üzerinde atların adımları duyuluyor.
> Gece, haydut olabilecek atlılar yaklaşıyor.
! Ateşleri büyüt, kalabalık görünmek için gürültü yap => Atlılar duraksıyor ve uzaklaşıyor. ~~ Uzaktaki atlılar ateşleri görünce yön değiştiriyor. Sabah aynı ateşlerin yanından geçip vahanın ilk hurmalarını görüyorsunuz.
- Ateşleri söndür, sessizce bekleyin => Atlılar yanınızdan geçip gidiyor; nefesinizi tutuyorsunuz. ~~ Atlılar sizi fark etmeden geçiyor. Ateşleri yeniden yakmak yerine ilk aydınlıkta toparlanıp vahaya ulaşıyorsunuz.
> Vaha göründü. Bir tüccar yüklerin yarısına karşılık hızlı atlar öneriyor.
- Reddet, develerle yola devam et => Geç ama eksiksiz varacaksınız.
! Kabul et, atlarla şehre ilk siz girin => Pazara herkesten önce varıyor, en iyi fiyatı alıyorsunuz.
= Sağlam Rehber :: Kervan eski pazar kapısından bütün yükleriyle giriyor. Yol defterini bu kez rehber olarak sen imzalıyorsun.
= Çölün Çırağı :: Vahadan sonraki yol sakin geçiyor. Şehre vardığınızda diğer kervanlar dönüş yolu için senden haber almak istiyor.
= Kum Fırtınası :: Atların sayesinde pazara en erken varan sizsiniz. Arkada kalan yükün bedelini düşünerek yine de pazarın ilk anlaşmasını sen yapıyorsun.

# kutup | Kutup Seferi | 🧊 | 200 | Kutup araştırma üssünde tek başınasın. Ekip bir hafta sonra dönecek, jeneratör durdu. | 1,4
> Dışarısı eksi kırk derece. Jeneratör kulübesi yüz metre ötede.
- İçeride kal, battaniyelere sarın, telsizle yardım iste => Telsiz cızırdıyor; mesajın gitti mi, bilmiyorsun. ~~ Telsizdeki cızırtı kesilince bakım ekranını kontrol ediyorsun. Sorun, dış kulübedeki donmuş hortum; üssün bir acil kumandası da var.
! Giyin ve kulübeye yürü => Rüzgâr yüzünü yakıyor ama kulübenin kapısını buluyorsun. ~~ Jeneratör kulübesinin penceresinden donmuş hortumu fark ediyorsun. İçeri sığınıp çalışan bir bağlantı noktası arıyorsun.
> Jeneratörün yakıt hortumu donmuş.
! Yardımcı güç hattını dene => Ana jeneratör susuyor ama üssün koridor ışıkları geri geliyor. ~~ Yardımcı güç devreye girince bir koridor yeniden aydınlanıyor. Sabah pencereye yaklaştığında iki ayının izini görüyorsun.
- Acil ısıtmayı aç, jeneratörü sabaha bırak => Küçük oda ısınıyor; üssün gerisi buz gibi. ~~ Üssün içindeki küçük sıcak odada sabahı ediyorsun. Karın üzerinde taze ayı izleri var; pencerenin gerisinde kalıyorsun.
> Sabah kapının önünde bir kutup ayısı ve yavrusu dolaşıyor.
- Pencereden izle, çıkma => Ayılar bir saat sonra uzaklaşıyor; erzak çadırı dağılmış. ~~ Ayılar sessizce uzaklaşınca üssün çevresi boşalıyor. Bu kez telsizde ekibin sesi duyuluyor.
! Dış kameradan ayıları izle ve ekibe bilgi ver => Ayılar bir süre erzak çadırının yanında oyalanıp uzaklaşıyor. ~~ Dışarı çıkmak yerine dış kameradan onları takip ediyorsun. Görüntü karın içinde kaybolurken telsizden ekibin mesajı geliyor.
> Telsizden haber: ekibin kızağı buz çatlağında mahsur, on kilometre ötede.
! Kar motoruna atla, onları almaya git => Sisin içinde izleri takip ediyor, ekibi buluyorsun.
- Koordinatları merkeze bildir ve yardım ekibini bekle => Merkezin sesi telsizden geliyor; kurtarma aracı yola çıkıyor.
= Üssün Bekçisi :: Merkez ekibi usulünce üsse ulaştırıyor. Kapı açıldığında uzun zamandır ilk kez biri sana sıcak çay uzatıyor.
= Buz Gezgini :: Kızak yeniden yola çıkınca herkesin sesi telsizde daha rahat geliyor. Günün sonunda bütün ekip aynı masanın etrafında.
= Kutup Yıldızı :: Beyazlığın içinde ekibin işaretini ilk sen görüyorsun. Dönüşte üs, uzaktan ilk defa sıcak bir ev gibi görünüyor.

# ejderha | Ejderha Dağı | 🐉 | 350 | Köyünüzün sürülerini bir ejderha kaçırıyor. Muhtar gönüllü arıyor, bir sen el kaldırdın. | 3,4
> Demirci sana iki şey öneriyor: ağır bir kılıç ya da parlak bir kalkan.
! Kılıcı al => Kılıç ağır ama elinde olunca kendini masal kahramanı gibi hissediyorsun. ~~ Kılıcı sırtına bağlayıp yola koyuluyorsun. Dağın eteğinde gördüğün ilk kişi, bastonuna dayanmış yaşlı bir kadın.
- Kalkanı al => Kalkan hafif ve ayna gibi; arkasına saklanmak kolay. ~~ Kalkanın yüzeyi patikada ilk güneşi yansıtıyor. Işığı takip eder gibi yaşlı bir kadın karşına çıkıyor.
> Dağ yolunda yaşlı bir kadın sana bir bilmece soruyor: “Ateşten korkmayan tek şey nedir?”
- Dur, düşün ve cevapla: “Su” => Kadın gülümseyip sana bir matara buz gibi kaynak suyu veriyor. ~~ Matarayı alıp son kayalığı aşıyorsun. Mağara ağzındaki ağır soluk sesini duymak için duruyorsun.
! Vaktim yok deyip tırmanmaya devam et => Zirveye güneş batmadan varıyorsun. ~~ Kestirmeden tırmanınca mağaraya erkenden ulaşıyorsun. Bal rengi ışığın bittiği yerde düzenli, ağır bir soluk sesi var.
> Mağaranın ağzındasın. İçeriden horultu geliyor.
! Bağırarak içeri gir => Ejderha irkilerek uyanıyor; göz göze geliyorsunuz. ~~ Sesin ejderhayı uyandırıyor. Geriye çekilirken açık duran kanadında iri bir diken ve geride korkmuş sürüleri görüyorsun.
- Sessizce süzül, etrafa bak => Sürüler arkada sapasağlam; ejderhanın kanadında büyük bir diken var. ~~ Ejderhayı uyandırmadan içeriyi inceleyince dikenin yerini fark ediyorsun. Hayvan başını kaldırınca gözlerini başka yöne çeviriyorsun.
> Diken, ejderhanın kanadına öyle bir saplanmış ki kanat tam açılmıyor. Hayvanla aranda birkaç adım var.
- Uzaktan konuş, güvenini kazan, sonra yaklaş => Sesini alçaltıyorsun. Ejderha başını indirip kanadını sana çeviriyor.
! Kanadına tırman ve dikeni çek => Ejderha kükrüyor; diken elinde kalıyor.
= Bilge Çoban :: Ejderha sakinleşince diken çıkarılıyor, sürüler patikaya açılıyor. Köye dönerken artık ilk anlatacağın şey onun ne kadar büyük olduğu değil.
= Dağın Elçisi :: Sürüler mağaradan çıktıktan sonra ejderha bir süre başını kaldırmadan duruyor. O günden sonra köyle mağara arasındaki patikada kavga çıkmıyor.
= Ejderha Binicisi :: Ejderha sonunda kanadını açabiliyor. Sırtına yerleşince patikada saatlerce çıktığın yamacı bu kez gökyüzünden görüyorsun.

# buyu | Büyü Okulunda İlk Gün | 🧙 | 265 | Bacadan düşen bir mektup seni büyü okuluna çağırdı. Bugün ilk günün. | 3,4
> Giriş salonunda dört kapı var, hangisinin sınıf olduğunu kimse söylemiyor.
- Bir üst sınıf öğrencisine sor => Sana yolu gösteriyor ve bir de uyarıyor: “Üçüncü kata çıkma.” ~~ Üst sınıftaki öğrenci seni avluya götürüyor. Büyü okulundaki ilk ders tahtada değil, bir süpürgenin üzerinde.
! Parıldayan kapıyı aç => Kendini iksir deposunda buluyorsun; raflar fokurduyor. ~~ İksir şişelerinin arasından seni duyan bir öğretmen kapıyı açıyor. Birlikte süpürgelerin sıralandığı avluya geçiyorsunuz.
> İlk ders: süpürgeyle uçuş. Seninki yerinde duramıyor.
! Atla ve sıkı tutun => Süpürge kuleyi iki tur atıyor; inerken çimenlere yuvarlanıyorsun. ~~ Son turda çimenlere yumuşakça yuvarlanıyorsun. Cüppenden çimenleri silkeledikten sonra sessiz bir çalışma yeri bulmak için kütüphaneye gidiyorsun.
- Önce yerde, alçaktan dene => Yavaş ama düzgün uçan ilk öğrenci sensin. ~~ Alçak uçuş sayesinde derste ilk denge rozetini alıyorsun. Sonra ödev için kütüphaneye gidiyor, içeriden kendi kendine sayfa çeviren bir ses duyuyorsun.
> Kütüphanede yasak bölümün kapısı aralık kalmış.
- Kapıyı kapat, kütüphaneciye haber ver => Kütüphaneci sana teşekkür edip nadir bir kitap ödünç veriyor. ~~ Ödünç kitabı alıp yemek salonuna gidiyorsun. Kütüphanede gördüğün bir öğrenci mutfaktan koşa koşa geliyor.
! İçeri süzül => Kendi kendine sayfa çeviren bir kitap sana bir büyü fısıldıyor. ~~ Fısıltıyı tam anlamadan kitabı kapatıp salona dönüyorsun. Yemekte yan masadaki öğrenciler mutfaktan gelen yeni bir sesten söz ediyor.
> Akşam yemeğinde biri mutfaktaki ejder yumurtasının çatladığını söylüyor.
! Mutfağa koş, yavruyu sen karşıla => Yavru ilk seni görüyor ve peşinden ayrılmıyor.
- Profesörleri çağır => Profesörler yumurtayı güvenle alıyor, sana da ek puan veriyorlar.
= Yılın Öğrencisi :: Öğretmen ertesi sabah teşekkür ediyor. Okulun uzun koridorları, daha ilk haftada içinde yolunu bulabileceğin bir yere dönüşüyor.
= Meraklı Çırak :: Yemeğe geç dönüyorsun. İlk günün en ilginç kısmını anlatman bittiğinde masada kimse kalkmak istemiyor.
= Okulun Efsanesi :: Yavru seni görünce peşinden geliyor. Müdür kümes tarafında onun için küçük bir yuva hazırlanmasını istiyor ve seni de ilk ziyaretçi yazıyor.

# dedektif | Kayıp Tablo | 🕵️ | 215 | Müzeden ünlü bir tablo çalındı. Dedektif olarak ilk davan bu. | 3,4
> Olay yerinde bir eldiven ve açık bir çatı penceresi var.
! Çatıya çık, hırsızın kaçış yolunu izle => Kiremitlerin üzerinde boya lekeli ayak izleri buluyorsun. ~~ Çatıdaki boya izini fotoğraflayıp müzeye dönüyorsun. Müze kayıtları, o boyaya erişimi olan üç kişiyi işaret ediyor.
- Eldiveni laboratuvara gönder, bekle => Sonuç yarın çıkacak; elinde sağlam bir kanıt olacak. ~~ Laboratuvar sonucu eldivenin restorasyon malzemeleriyle temas ettiğini gösteriyor. Müzede bu malzemelere erişebilen üç kişiyi belirliyorsun.
> Üç şüpheli var: gece bekçisi, tablo restoratörü ve zengin bir koleksiyoncu.
- Hepsini tek tek, sakin sakin sorgula => Restoratörün ifadesinde saatler tutmuyor. ~~ Restoratörün tutmayan saatini not ederken masaya yeni bir ihbar düşüyor. Bu kez söz konusu yer, geceleri yük taşınan liman.
! Koleksiyoncunun malikânesine habersiz git => Kapıda uşak seni oyalarken içeriden bir çerçeve sesi geliyor. ~~ Malikânedeki çerçeve sesinden kesin kanıt çıkmıyor. Kapıdan ayrıldıktan sonra gelen liman ihbarının aynı saate denk geldiğini fark ediyorsun.
> Gece bir ihbar geliyor: “Tablo bu gece limandan çıkacak.”
! Tek başına limana git => Sisin içinde bir tekneye yüklenen sandığı görüyorsun. ~~ Sis dağılınca sandık kıyıda kalıyor. İçindeki tablonun cilası henüz kurumamış; aslının peşinde olduğunu artık kesin biliyorsun.
- Ekip çağır, limanı sardır => Ekipler yerleşirken tekne motorunu çalıştırıyor. ~~ Ekip kıyıdaki sandığın açılmasına izin veriyor. Müzenin arşivindeki örnekle karşılaştırılan yeni cila, bunun bir kopya olduğunu gösteriyor.
> Sandık açıldı: içindeki tablo sahte. Gerçeği hâlâ kayıp.
- Müzeye dön, kayıtları baştan incele => Güvenlik kaydı, tablonun bir gün önce atölyeye götürüldüğünü gösteriyor; ekip aslına ulaşıyor.
! Ekiple birlikte restoratörün atölyesine git => Örtünün altında gerçek tabloyu buluyorsunuz ve ekip buluntuyu kayda alıyor.
= Titiz Dedektif :: Müzenin kayıtları gerçek tablonun nereye götürüldüğünü ortaya çıkarıyor. Dava dosyası kapanırken her delilin nereden geldiği kayıtlarda.
= Sezgili Dedektif :: Birbirinden ayrı görünen ihbarlar sonunda aynı kopyaya çıkıyor. Gerçek tablo müzeye döndüğünde ışıklar yine onun üzerine çevriliyor.
= Gece Kuşu :: Atölyedeki örtü kalkınca tablonun aslı gün ışığı görüyor. Son çerçeve yerine dönene kadar müzeden ayrılmıyorsun.

# saray | Saray Entrikası | 👑 | 310 | Sarayda genç bir kâtipsin. Bir gece, hazine odasının anahtarının kopyalandığını duydun. | 3,4
> Bunu duyan tek kişi sensin. Koridorda vezirin adamları dolaşıyor.
- Duyduğunu yaz, mühürle ve sakla => Kanıtın cebinde; kimse senden şüphelenmiyor. ~~ Mühürlü kâğıdı cebinde tutuyorsun. Ertesi gün seni mutfakta bekleyen çırak, uzaktan eline küçük bir not sıkıştırıyor.
! Hemen sultanın özel kâtibine koş => Kâtip seni dinliyor ama kapıdaki nöbetçi de dinliyor. ~~ Özel kâtibin odasından ayrılırken nöbetçinin hâlâ kapıda durduğunu görüyorsun. Ertesi gün mutfakta sana isimsiz bir kâğıt geliyor.
> Ertesi gün mutfakta sana isimsiz bir not veriliyor: “Sus, ödüllendirilirsin.”
! Notu getiren çırağı takip et => Çırak seni sarayın arkasındaki gizli bir kapıya götürüyor. ~~ Çırak gizli kapıyı açınca uzakta ağır sandıkları görüyorsun. Gözcü gelmeden orada ne olduğunu öğrenmen gerekiyor.
- Notu yak, hiçbir şey olmamış gibi davran => Kimse üzerine gelmiyor; gözler başka yere çevriliyor. ~~ Notu yakıyorsun ama çırağın döndüğü koridoru aklında tutuyorsun. Sonra az kullanılan servis geçidinden aynı depoyu görüyorsun.
> Gizli kapının ardında hazineyi taşımaya hazırlanan sandıklar var.
- Sandıkları say, yerini ezberle, geri çekil => Kafanda eksiksiz bir döküm var. ~~ Sandık sayısını ve yerini ezberleyip geri dönüyorsun. Divan başlamadan bunları bir kâğıda geçiriyorsun.
! Sandıklardan birinin mührünü kopar, kanıt al => Mühür cebinde; biri ayak sesini duyuyor. ~~ Mührü saklayıp depodan uzaklaşıyorsun. Divana giden koridorda, mührün hangi sandıktan alındığını kendine tekrar ediyorsun.
> Divan toplanıyor. Sultan, “Söyleyecek sözü olan var mı?” diye soruyor.
! Öne çık ve herkesin önünde anlat => Salon buz kesiyor; vezir sararıyor.
- Gördüklerini yazıp sessizce sultana ilettir => Sultan kâğıdı okuyor; konuşmayı bitirmeden iki görevliye işaret ediyor.
= Gölgedeki Kalem :: Hazine yerinde kalıyor. Bir ay sonra seni başkâtip yardımcısı yaptıklarında neyi sessizce önlediğini yalnız birkaç kişi biliyor.
= Sarayın Gözü :: Sandıklar yerinde bulunduğunda gördüklerinin önemi anlaşılıyor. Sultan bundan sonra önemli divanlarda gözlerini senin tarafta arıyor.
= Divanın Sesi :: Salondaki herkes duyduğuna tanık oluyor. Görevliler sandıkları yerinde bulduğunda, kimsenin saklayabileceği bir sır kalmıyor.

# denizalti | Derin Mavi | 🌊 | 205 | Araştırma denizaltısında okyanusun dibine iniyorsun. Derinlik göstergesi üç bin metreyi geçti. | 3,4
> Farlar, bilinmeyen dev bir canlının gölgesini yakalıyor.
! Peşinden git, görüntü al => Canlı, ışıklarla süslü dev bir kalamar; kameran her şeyi kaydediyor. ~~ Kalamarın ışıkları karanlığa karıştığında kaydı saklıyorsun. Denizaltı ilerlerken farlar eski bir geminin bordasını aydınlatıyor.
- Motoru durdur, uzaktan izle => Gölge yavaşça karanlığa karışıyor. ~~ Canlıyı ürkütmeden motoru yeniden çalıştırıyorsunuz. Farların önünde bu kez ağır, sabit bir gölge var: bir gemi batığı.
> Batık bir geminin yanındasınız. Gövdesinde denizaltının geçebileceği bir yarık var.
- Robot kolu gönder, dışarıdan incele => Kameranın ucunda gemi çanı ile tabaklar görünüyor; yerlerini kaydediyorsun. ~~ Robot kol dışarıdaki nesnenin görüntüsünü kaydederken batarya uyarısı geliyor. Şimdi gemiden uzaklaşmanız da hesaba katılmalı.
! Yarıktan içeri gir => Geminin ambarı sandıklarla dolu; çıkış ise dar. ~~ Ambarın içini kaydettikten sonra geldiğiniz açıklıktan çıkıyorsunuz. Gemi geride kalırken batarya ekranı sarıya dönüyor.
> Alarm: batarya yüzde yirmi. Yüzeye çıkış yüzde on beş istiyor.
! Beş dakika daha kal, oluşumu görüntüle => Seyrek rastlanan parıltılı bir oluşumu kaydediyorsun, bataryadaki yedek pay azalıyor. ~~ Görüntü kaydını kapatıp yükseliyorsunuz. Artık enerjinin neredeyse tamamı dönüşe ayrılmışken akıntı rotayı değiştiriyor.
- Hemen yükselişe geç => Denizaltı yavaşça yukarı süzülüyor. ~~ Erken yükselmeniz bir miktar yedek enerji bırakıyor. Yine de akıntı, başladığınız hattın dışına sürüklüyor.
> Yükselirken akıntı sizi bir su altı kanyonuna sürüklüyor.
- En kısa güvenli rotadan yüksel => Kanyon görüşten çıkıyor; ekrandaki batarya payı yüzeye varmana yetiyor.
! Güvenli payı kontrol edip kanyonun girişini haritala => Sonar bilinmeyen bir geçidin ana çizgilerini kaydediyor; uzamadan yükselişe geçiyorsunuz.
= Güvenli Dalış :: Yüzey ekibi vardığınız saati protokole yazıyor. Bataryada kalan pay, akıntının yaşandığı dalışın en değerli verisi.
= Okyanus Kâşifi :: Denizaltı güverteye alınırken içerideki kayıtlar dışarıdaki ekibe aktarılıyor. Sonraki dalışın rotası bu kayıtlardan çizilecek.
= Derinlerin Efendisi :: Kanyonun çizgileri sonar ekranında tamamlanınca su yüzeyine dönüyorsunuz. Kıyıya götürdüğünüz en önemli şey o yeni geçidin haritası.

# yanardag | Yanardağ Adası | 🌋 | 15 | Tatil için geldiğin adada yer sarsılıyor. Yanardağın tepesinden duman yükseliyor. | 2,4
> Otel boşaltılıyor. Limana giden otobüsler dolu.
! Kiralık motosiklete atla, kendi başına git => Trafiğin arasından sıyrılıp ilerliyorsun. ~~ Motosiklet otobüs sırasını geride bırakıyor. Liman sapağında yol kenarından iki kişi sana el sallıyor.
- Sıraya gir, bir sonraki otobüsü bekle => Yarım saat sonra bir koltuk buluyorsun. ~~ Yeni otobüs aşağı inerken yol kenarında durmuş bir araç görüyorsun. İki kişi, otobüs yavaşlayınca el sallıyor.
> Yol kenarında yaşlı bir çift, arabaları bozulmuş, el sallıyor.
- Görevlilere haber ver, konumlarını bildir => Arkadan gelen bir kamyonet onları alıyor. ~~ Görevliler aracın yerini not edip yardım yolluyor. Liman yolu ileride yeniden daralıyor; bu kez hasarlı bir köprü var.
! Durup çifte yardım et => Görevliye birlikte ulaşıyorsunuz; çift araca geri dönmeden yardım alıyor. ~~ Çiftin aracına yardım ettikten sonra birlikte kavşağa ulaşıyorsunuz. Köprünün başındaki görevli yolun hasar gördüğünü anlatıyor.
> Köprü çatlamış. Yan tarafta eski bir orman yolu var.
! Görevlinin açtığı servis geçidinden git => Köprüye girmeden yolun kısa kısmından limana ulaşıyorsun. ~~ Yetkililerin işaret ettiği kısa yoldan kıyıya ulaşıyorsun. İskele kapısında aileler son gemiye binmeye çalışıyor.
- Orman yoluna sap => Yol uzun ve tozlu; sağ salim iniyorsun. ~~ Çamların arasındaki uzun yol seni limanın arka girişine çıkarıyor. Gemi düdüğünü duyarken kapının yanında ağlayan bir çocuk görüyorsun.
> Limanda son gemi kalkmak üzere. İskelede kaybolmuş bir çocuk ağlıyor.
! Çocuğu yanında tut, ailesini görevliyle ara => İskeleden anons yapılınca annesi geliyor; son sırada birlikte gemiye biniyorsunuz.
- Çocuğu görevliye teslim et, gemiye bin => Görevli anonsu yapıyor, aile koşarak geliyor.
= Soğukkanlı Yolcu :: Görevlilerin yönlendirmesiyle gemiye binip iskeleden ayrılıyorsun. Uzakta yavaş yavaş kaybolan adaya son kez bakıyorsun.
= İyi Yürekli Yolcu :: Gemi kıyıdan açılırken yardım alanlar için iskelede bırakılan liste de tamamlanıyor. Hareketli kalabalık sonunda sessizleşiyor.
= Adanın Kahramanı :: Güvertede çocuğun ailesiyle sakinleştiğini görüyorsun. Gün boyu koşuşturmadan sonra ilk kez ne kadar yorulduğunu fark ediyorsun.

# kazi | Kayıp Şehir | 🏺 | 45 | Bir arkeoloji kazısında gönüllüsün. Küreğin boş bir odaya açılan taşa çarptı. | 2,4
> Taşın arkasında aşağı inen bir merdiven var. Ekip şefi şehirde.
- Alanı işaretle, şefi bekle => Şef akşam geliyor ve seni kutluyor. ~~ Şef geldiğinde işaretlediğin taşın arkasındaki merdiveni birlikte inceliyorsunuz. Aşağıdaki ilk kavşakta iki ayrı ses var.
! Feneri al, aşağı in => Duvarlar boyunca rengi hiç solmamış resimler uzanıyor. ~~ Duvar resimlerine dokunmadan ilk sahanlığa iniyorsun. Karşındaki koridor ikiye ayrılıyor.
> Koridor ikiye ayrılıyor. Birinden serin hava, diğerinden su sesi geliyor.
! Su sesine git => Yer altında, kimsenin bilmediği bir sarnıç buluyorsun. ~~ Sarnıcın yolunu çizip geri dönüyorsun. Tam kavşağın yanında taş kapaklı bir oda fark ediyorsun.
- Hava gelen koridora git => Koridor seni güvenle ikinci bir çıkışa götürüyor. ~~ Hava gelen yol ikinci çıkışı gösteriyor. Geldiğin tarafa dönerken kavşağın yanındaki taş kapak gözüne çarpıyor.
> Bir odada taş bir sandık var. Kapağında yazı var.
- Yazıyı ışıkla görünür kıl ve fotoğraflayıp sandığa dokunma => Yazının net bir görüntüsünü alıyorsun. ~~ Yazının görüntüsünü kaydedip yüzeye dönüyorsun. Noktayı işaretleyecekken kazı çitinin ötesinde yabancı sesler duyuyorsun.
! Kapağın mevcut aralığından fenerle bak => İçeride altın işlemeli bir maske görüyor, hiçbir şeyi yerinden oynatmıyorsun. ~~ Maske yerinde kalıyor. Onu haber vermek için yüzeye çıktığında çitin yakınında beklenmedik ayak sesleri var.
> Dışarıdan sesler: define avcıları kazı alanına girmiş.
! Güvenli yerden diğer gönüllüleri uyar => Ekip alanı boşaltıyor; çitin arkasından hareketi görevlilere bildiriyorsunuz.
- Saklan ve jandarmayı ara => Yarım saat sonra alan çevriliyor.
= Örnek Gönüllü :: Kazı ekibi odayı yerinde inceleyip korunmasını sağlıyor. İlk raporda, merdiveni işaretleyen gönüllünün adı olarak seninki geçiyor.
= Genç Arkeolog :: Odanın kaydı tamamlandığında bütün bulgular uzmanlara teslim ediliyor. Sen bir sonraki kazıya gönüllü olarak yeniden dönüyorsun.
= Yer Altının Kâşifi :: Sarnıç, kazı haritasına ilk kez senin kayıtlarınla işleniyor. Alan güvene alınınca şef, keşfi ekibe bizzat senin anlatmanı istiyor.

# robot | Robot Fabrikası | 🤖 | 190 | Gece vardiyasında robot fabrikasında stajyersin. Bir robot kendi kendine çalışmaya başladı. | 3,4
> Robot sana dönüyor: “Benim görevim ne?”
! “Görevini sen seç” de => Robot bir an duruyor, sonra duvara bir çiçek çizmeye başlıyor. ~~ Çizilen ilk yaprak henüz tamamlanmışken merkez ekranında yeni bir uyarı beliriyor. Robot fırçayı yere bırakıp ekrana bakıyor.
- Kılavuzdaki standart görevi oku => Robot kutuları dizmeye koyuluyor. ~~ Kutular düzgünce diziliyor. Yine de standart işin dışında çalışan bir bölüm, ana bilgisayarda uyarı veriyor.
> Ana bilgisayar uyarı veriyor: “Yetkisiz yazılım. Silinsin mi?”
- Mühendisleri ara, karar onların => Telefon çalarken robot seni izliyor. ~~ Mühendislerden yanıt gelene kadar yazılım aynen kalıyor. Robot sessizce, yanında duran diğer makineyi işaret ediyor.
! “Hayır”a bas, robotu kendi hâline bırak => Ekrandaki uyarı kapanıyor; robot sana bakıp başını eğiyor. ~~ Uyarıyı kapatınca robot önce sana, sonra aynı sıradaki kapalı makinelere dönüyor. Başlattığı işi tek başına yapabilmek istemiyor.
> Robot diğer robotları da uyandırmak istiyor.
! İzin ver, bakalım ne olacak => Fabrika bir anda renkli çizimler ve müzikle doluyor. ~~ Diğer makineler uyanınca çizimden müziğe kadar ayrı denemeler başlıyor. Sabah müdür bunların ortasında kapıda beliriyor.
- “Önce sadece biriyle deneyelim” de => İki robot birlikte satranç oynamaya başlıyor. ~~ Sadece iki makine çalışıyor. Satranç tahtasında beyazlar şah çektiğinde müdür kapıyı açıyor.
> Müdür gördüklerine anlam vermeye çalışıyor. Gece boyunca olanları nasıl anlatacaksın?
- Olanları baştan sona dürüstçe raporla => Müdür kaşlarını çatıyor, sonra kayıtları izlemeye başlıyor.
! Denemenin fabrikaya ne katabileceğini göster => Müdür önce kaşlarını çatıyor, sonra makinelerin birlikte ne yaptığını izliyor.
= Güvenilir Stajyer :: Müdür kayıtları inceleyip ayrı bir deneme odası açıyor. İlk vardiyanın görevini güvenli koşullarda yeniden denetlemeni istiyor.
= Robotların Öğretmeni :: Fabrikanın bir köşesi eşi görülmemiş yeni bir sergiye ayrılıyor. İnsanlar makineleri değil, onların nasıl birlikte çalıştığını izliyor.
= Yeni Çağın Kaşifi :: Renkli çizimler yeni atölyenin duvarlarına taşınıyor. Yıl sonundaki serginin ilk gününde, robotların yapacağı çizimi bu kez hiçbiriniz önceden bilmiyorsunuz.

# uzayli | İlk Temas | 🛸 | 150 | Köyün dışındaki tarlaya parlak bir cisim indi. Oraya ilk varan sensin. | 2,4
> Cismin kapağı açılıyor. İçeriden yumuşak bir ışık süzülüyor.
- Uzaktan el salla, yaklaşma => Işık da sana doğru bir kez yanıp sönüyor. ~~ Işık geri yanıp söndüğünde kapağın yanında bekliyorsun. Varlık eşiğe kadar çıkıp elindekini sana uzatıyor.
! İçeri adım at => İçerisi sıcak; duvarlar nefes alır gibi kımıldıyor. ~~ İçerideki duvarlarda ışığın hareket ettiğini görüyorsun. Köşeden çıkan varlık, avuçlarında bir küre taşıyor.
> Küçük, parlak bir varlık sana bir küre uzatıyor.
! Küreyi al => Kafanın içinde görüntüler beliriyor: başka gökyüzleri, mor denizler. ~~ Görüntüler çekilirken dışarıdaki sirenin sesi zihnine sızıyor. Varlık da aynı anda kapağa dönüyor.
- Sen de ona cebindeki elmayı uzat => Varlık elmayı inceliyor ve hafifçe titriyor; gülüyor olabilir. ~~ Elmayı elinde çevirirken uzaktan siren duyuluyor. Küreyi indiren varlık çıkışa doğru geri çekiliyor.
> Uzaktan sirenler duyuluyor. Varlık telaşlanıyor.
- Görevlileri karşıla, sakin olmalarını söyle => Araçlar durup farlarını söndürüyor. ~~ Görevliler farlarını söndürüp bekliyor. Varlık, artık biraz daha sakin, son kez gökyüzüne bakıyor.
! Gemiyi samanlığa doğru yönlendirmesine yardım et => Söndürülmüş ışıklar saman duvarının gölgesine karışıyor; araçlar uzaklaşıyor. ~~ Cisim tarla kenarına çekilince saman gölgesi onu kısa süre örtüyor. Siren uzaklaşırken varlık kapağı yeniden açıyor.
> Varlık gitmeden önce sana gökyüzünü işaret ediyor: bir davet.
! Gemiye bin, kısa bir tur at => Dünya pencerenin dışında mavi bir bilye kadar küçülüyor.
- Teşekkür et, yeryüzünde kal => Gemi sessizce yükseliyor; tarlada dairesel bir iz kalıyor.
= Nazik Ev Sahibi :: Tarla sessizleştiğinde geriye yalnızca yerdeki halka kalıyor. Ertesi sabah ona bakarken ilk karşılaşmayı anlatmak yerine bir süre kendine saklıyorsun.
= Dünyanın Elçisi :: Bir süre sonra aynı tarlada yeniden tanıdık bir ışık görüyorsun. Bu kez onu görünce korkmuyorsun; bıraktığınız konuşma kaldığı yerden başlayabilir.
= Yıldız Yolcusu :: Gemiden döndüğünde köyün ışıkları daha küçük, gökyüzü daha yakın görünüyor. Gördüğün gökyüzünü kimseye aynı biçimde tarif edemiyorsun.

# final | Son Dakika | ⚽ | 100 | Kupa finali, skor 1-1, doksanıncı dakika. Teknik direktör seni oyuna alıyor. | 1,4
> İlk top sana geldi. Önünde iki savunmacı var.
! Çalım at, ikisinin arasından geç => Tribün ayağa kalkıyor; ceza sahasına giriyorsun. ~~ Ceza sahasının önünde ayağına takılıyorlar. Düdük çalıyor; duran topun başına seni çağırıyorlar.
- Kanada pas ver, boşa çık => Top takımda kalıyor, tempo düşmüyor. ~~ Kanat oyuncusu topu sana geri çevirirken rakip forma çekiyor. Serbest vuruşun başına kaptan seni gönderiyor.
> Hakem serbest vuruş verdi. Kaptan topu sana uzatıyor.
- Topu arka direğe ortala => Savunma karışıyor, korner oluyor. ~~ Kornerde fırsatı değerlendiremiyorsunuz. Rakip ikinci topu alıp hızla sahana dönüyor.
! Doğrudan kaleye vur => Top barajın üzerinden süzülüp direğe çarpıyor. ~~ Direkten seken topu rakip önüne alıyor. En geride kalan sen olduğun için karşı hücum sana doğru geliyor.
> Rakip hızlı hücuma çıktı. Son adam sensin.
! Kayarak müdahale et => Topu temiz alıyorsun; tribün gol olmuş gibi bağırıyor. ~~ Kazandığın topla takımını çıkartıyorsun. O pozisyon bitmiyor ama uzatmanın son hücumunda bir penaltı geliyor.
- Rakibi kenara doğru yönlendir, yardım bekle => Arkadaşların yetişiyor, tehlike savuşuyor. ~~ Arkadaşların arayı kapatınca topu yeniden alıyorsunuz. Uzatmanın son anında rakibin ceza alanında düdük ikinci kez çalıyor.
> Uzatmanın son saniyesi. Penaltı kazandınız. Top yine sende.
- Kalecinin gittiği yönü bekle, köşeye plase vur => Top ağlara süzülüyor.
! Tam ortaya, yumuşak bir vuruş yap => Kaleci yana uçuyor; top ağır ağır çizgiyi geçiyor.
= Takımın Sigortası :: Top ağlara girince takım arkadaşların önce sana, sonra birbirine koşuyor. Kupa kalkarken seni kenardan ilk karşılayan teknik direktör.
= Finalin Adamı :: Maç sonunda kupanın önünde tek başına durmuyorsun. Seçimlerin seni oraya getirdi ama savunmadan hücuma herkes son karede yanında.
= Tribünlerin Sevgilisi :: Tribün penaltının ağır ağır çizgiyi geçişini birkaç saniye sessiz izliyor. Sonra o kadar yüksek bağırıyorlar ki bitiş düdüğünü duymuyorsun.

# yarisma | Büyük Final | 🍳 | 20 | Yemek yarışmasının finalindesin. Süre altmış dakika, jüri karşında. | 1,4
> Sepette kuzu, patlıcan ve nar var. Ne pişireceksin?
- Annenin tarifiyle hünkârbeğendi => Ellerin ezbere çalışıyor. ~~ Annenin tarifindeki patlıcanlar tam istediğin gibi közleniyor. Sosa geçtiğinde kıvamın ayrıldığını fark ediyorsun.
! Hiç denemediğin, kendi icadın bir tabak => Tezgâhında daha önce yan yana gelmemiş malzemeler duruyor. ~~ Yeni tabakta narla patlıcanın birlikte nasıl durduğunu keşfediyorsun. İş sosu birleştirmeye gelince kıvam dağılıyor.
> Sosun kesildi. Kırk dakika kaldı.
! Sosu çöpe at, yepyeni bir sos kur => Narı ve tereyağını birleştiriyorsun; kokusu salonu sarıyor. ~~ Yeni sosun kokusu yayılırken yan tezgahtan metal sesi geliyor. Rakibinin ocağındaki alev bir anda sönmüş.
- Sosu süzüp kurtarmaya çalış => Tadı fena değil; kıvamı biraz ince. ~~ Süzgeç eski sosu kurtarıyor; ufak bir payın daha var. Tam tabağa dönecekken rakibinin çalışmayan ocağını görüyorsun.
> Rakibinin ocağı bozuldu, sana bakıyor.
- İşine odaklan, süre kısıtlı => Tabağın tam zamanında hazır olacak. ~~ Boş gözde kendi işini zamanında bitiriyorsun. Geriye tabağa son bir bakış ve jüriye yürümek kalıyor.
! Ocağının bir gözünü ona ver => Tezgâhın kalabalıklaşıyor ama rakibin sana minnetle bakıyor. ~~ Rakibin ocağına yetişince mutfak ikinize dar geliyor. Tencereni son kez indirirken jürinin süreyi hatırlattığını duyuyorsun.
> Son beş dakika. Tabak hazır ama bir şey eksik gibi.
! En üste riskli bir dokunuş: tatlı tuzlu bir kıtır => Tabak bambaşka bir şeye dönüşüyor.
- Sade bırak, kenarlarını sil => Tabak tertemiz ve dengeli görünüyor.
= Geleneğin Ustası :: Tabağın jüriden uzun bir sessizlik alıyor. Sonunda herkesin söylediği tek ortak söz aynı: neyi neden tabağa koyduğun belli.
= Dengeli Şef :: Jüri tabağındaki dengeyi beğeniyor. Yarışma bittiğinde elinde sonuç kâğıdından önce yeni bir defter fikri var.
= Çılgın Şef :: Tabağındaki beklenmedik tat jüriyi ikiye bölüyor; üçüncü jüri üyesi ise ayrılmadan önce tarifini yazmanı istiyor.

# yayin | Yayın Gecesi | 🎙️ | 285 | İlk büyük yayının. İzleyici sayısı hızla artıyor: bin, iki bin, beş bin. | 2,4
> Sohbet sana meydan okuyor: “En zor modda oyna!”
! Kabul et, en zor modu aç => İlk beş dakikada üç kez kaybediyorsun; sohbet kahkahadan kırılıyor. ~~ Arka arkaya gelen kayıplardan birini klibe çeviriyorlar. O sırada sohbete tanıdık bir yayıncının adı düşüyor.
- Önce normal modda ısın => Güzel bir seri yakalıyorsun; sohbet tezahürat yapıyor. ~~ Isınma serisi sohbette hareket başlatıyor. Yorumlara bakan bir yayıncı seni birlikte oynamaya çağırıyor.
> Ünlü bir yayıncı sohbete yazdı: “Birlikte oynayalım mı?”
- Kibarca teşekkür et, planına devam et => Sana başarılar dileyip yayında kalıyor. ~~ Kendi yayınına dönüyorsun; daveti gönderen kişi sohbette kalıyor. Görüntü donunca ilk “ses var mı?” mesajını o yazıyor.
! Hemen davet et, yayını ortak yap => Ekran ikiye bölünüyor; izleyici sayısı ikiye katlanıyor. ~~ Ekranın ikiye bölünmesi kalabalığı artırıyor. Tam ortak oyun başladığında yayın görüntüsü donar gibi oluyor.
> Tam o sırada internet yavaşlıyor, görüntü donuyor.
! Telefonun internetine geç, yayını kesme => Görüntü biraz bulanık ama yayın sürüyor. ~~ Telefon bağlantısı akışı düşük kalitede kurtarıyor. Yayın saati dolarken sohbet aynı isteği tekrar tekrar yazıyor.
- Beş dakika ara ver, modemi yeniden başlat => Döndüğünde izleyicilerin çoğu seni bekliyor. ~~ Aradan döndüğünde çoğu izleyici hâlâ orada. Yayın bitişine yaklaşırken bu kez mesajlar başka bir meydan okumadan söz ediyor.
> Yayının sonu. İzleyiciler “24 saat yayın yap!” diye yazıyor.
- “Bugünlük bu kadar, yarın aynı saatte” de => Sohbet kalplerle doluyor.
! Yayını bir süre daha uzat, yeni bir tur aç => Yeni turun ilk dakikalarında sohbet yeniden hızlanıyor.
= Düzenli Yayıncı :: Yayını kapatıp ertesi güne dinlenmiş giriyorsun. Aynı saatte yeniden açtığında ilk mesajı, dün de orada olan bir izleyici yazıyor.
= Yükselen Yayıncı :: O geceden kalan klip ertesi gün yeni izleyicilere ulaşıyor. Kanalın sanki bir akşamlığına salondan çıkıp başka evlere yayılmış gibi.
= Gecenin Yıldızı :: Sabah olurken ortak yayından çıkan en çok paylaşılan klibi görüyorsun. Gece bitiyor ama sohbetin o anı anmayı sürüyor.

# okul | Yeni Okul | 🎒 | 55 | Yeni şehir, yeni okul, ilk gün. Sınıfa girdiğinde herkes sana bakıyor. | 1,4
> Öğretmen “Kendini tanıtır mısın?” diyor.
- Adını ve nereden geldiğini söyle, yerine otur => Kısa ve net; kimse bir şey demiyor. ~~ Yerine oturunca arka sıradaki biri sana okulun zil saatlerini fısıldıyor. İlk teneffüs geldiğinde iki ayrı kalabalık dağılıyor.
! Komik bir hikâyeyle kendini tanıt => Sınıf gülüyor; arka sıradan biri sana göz kırpıyor. ~~ Gülüşmeler sürerken sınıftan ilk kez rahatça etrafa bakıyorsun. Teneffüste birkaç kişi seni bahçeye çağırıyor.
> Teneffüste futbol oynayanlar bir kişi arıyor, kütüphanede de satranç kulübü toplanıyor.
! Hiç tanımadığın çocukların maçına gir => İlk topta kayıp düşüyorsun, ikincisinde gol atıyorsun. ~~ Bahçedeki maçtan üstün başın toz içinde çıkıyorsun. Yemek salonunda birkaç oyuncu el sallarken yalnız oturan birini fark ediyorsun.
- Kütüphaneye git, sessizce izle => Biri sana boş bir sandalye gösteriyor. ~~ Kütüphanede bir oyun izledikten sonra herkes öğle ziliyle kalkıyor. Yemek salonunda satranç masasından biri sana el sallıyor.
> Öğle yemeğinde tek başına oturan biri var; kalabalık masadan da sana sesleniyorlar.
- Kalabalık masaya otur => Bir sürü isim öğreniyorsun, yarısını unutuyorsun. ~~ Masadaki isimler birbirine karışsa da bir duyuru hepsini susturuyor. Okul gösterisinde görev alacak kişi aranıyor.
! Tek başına oturanın yanına git => Meğer o da geçen ay gelmiş; hemen anlaşıyorsunuz. ~~ Yanına oturduğun kişi senin gibi yeni. İkiniz kantinden çıkarken ilan panosuna asılan gösteri duyurusunu okuyorsunuz.
> Okul gösterisi için gönüllü aranıyor: sahne arkası ya da başrol.
! Başrol için elini kaldır => Seçmelerde sesin titriyor ama rolü alıyorsun.
- Sahne arkasına yazıl => Işıkların sorumlusu sensin; her provada oradasın.
= Sessiz ve Derinden :: Gösteri akşamı ışıklar doğru anda yanıyor. Çıkışta kimse seni sahnede görmediğini söylüyor ama oyunda bir payın olduğunu biliyorsun.
= Çabuk Uyum Sağlayan :: İlk haftanın sonunda selam verdiğin yüzler artıyor. Gösteriden sonra okul, ilk günkü kadar kocaman görünmüyor.
= Okulun Yeni Yüzü :: Perde kapanınca salondaki alkışı ilk kez kendi adınla duyuyorsun. Bir hafta önce herkesin sana bakmasından bu kadar korktuğuna inanamıyorsun.

# kesinti | Karanlık Gece | 🕯️ | 240 | Bütün şehirde elektrik kesildi. Apartmanda en üst katta, tek başınasın. | 3,4
> Telefonunun şarjı yüzde on. Çekmecede bir mum ve bir el feneri var.
- Telefonu kapat, mumu yak => Oda titrek, sıcak bir ışıkla doluyor. ~~ Odadaki mum ışığı pencerede titrerken sahanlıktan bir yardım sesi duyuyorsun. Telefonu yeniden açıp kapıya çıkıyorsun.
! Fenerle apartmanı dolaş, komşulara bak => Alt kattaki yaşlı teyze kapıyı açıp “İyi ki geldin” diyor. ~~ Komşunun yanından dönerken kapalı asansörden biri sesleniyor. Feneri düğmelerden çekip çağrının geldiği tarafa çeviriyorsun.
> Asansörden ses geliyor: biri içeride kalmış.
! Asansördekiyle konuşup bina görevlisini kapıda karşıla => Görevli acil ekibi arıyor; sen içeridekinin sesini duymasını sağlıyorsun. ~~ Bina görevlisi gelip durumu bildiriyor. Asansördeki kişi güvenle çıktıktan sonra apartmanın önünde insanlar toplanıyor.
- İtfaiyeyi ara, içeridekiyle konuşup onu sakinleştir => Ekipler gelene kadar ona şarkı söylüyorsun. ~~ Ekip içerideki kişiyi güvenle çıkarıyor. Sahanlıkta teşekkürleri duyduktan sonra sokaktan yeni bir kalabalık sesi geliyor.
> Sokaktan sesler: komşular kapı önünde toplanmış.
- Balkondan izle => Aşağıda biri saz çalmaya başlıyor. ~~ Balkondaki saz sesinden sonra yukarı bakıyorsun. Kent normalde aydınlık olduğu için hiç görmediğin bir gökyüzü var.
! Aşağı in, dolaptaki dondurmayı da götür => Eriyecek dondurmalar elden ele dolaşıyor; sokak şenliğe dönüyor. ~~ Dondurma elden ele dolaşırken biri gürültüsü olmayan gecede yıldızların göründüğünü söylüyor. Aceleyle yukarı bakıyorsun.
> Gökyüzünde normalde görünmeyen yıldızlar belirmiş. Çatıya çıkmadan, apartmanın güvenli ortak bahçesinden iyi görünüyorlar.
! Komşuları bahçeden yıldız izlemeye çağır => Herkes battaniyesiyle geliyor; biri takımyıldızları gösteriyor.
- Pencerenden tek başına sessizce izle => Bir yıldız kayıyor; dileğini kimse duymuyor.
= Huzurlu Gece :: Sabah ilk lamba yeniden yanıyor. Yine de bir süre perdeleri açıp geceyi izlediğin yerde kalıyorsun.
= İyi Komşu :: Elektrik geldiğinde apartman ilk kez birbirinin adını bilen komşularla dolu. Günün ilk küçük selamı, sahanlıkta geliyor.
= Mahallenin Işığı :: Lambalar yanmadan önce birlikte gökyüzüne son kez bakıyorsunuz. Apartmandakiler bu buluşmayı yılda bir kere yeniden yapmayı konuşuyor.

# kar | Karlı Geçit | 🏔️ | 210 | Dağ yolunda araban kara saplandı. En yakın köy on kilometre, hava kararıyor. | 2,4
> Depo yarım, bagajda bir battaniye ve termosta çay var.
- Arabada kal ve battaniyeye sarın => Kuru kalıyor, camdan yolu bir süre daha izliyorsun. ~~ Arabanın içinde beklerken termostaki çayı payına payına içiyorsun. Kar hafifleyince tali yolun ucunda sabit bir ışık fark ediyorsun.
! Yürüyerek köye inmeyi dene => Kar dizine geliyor; ilerledikçe ısınıyorsun. ~~ Karın içinde ilerledikçe arabanın tavanı da gözden kayboluyor. İleride, yolun az ötesinde bir kulübe ışığı yanıyor.
> Yolda yanan bir ışık görüyorsun: bir çoban kulübesi olabilir, köy yolundan sapıyor.
! Işığa doğru sap => Kulübede yaşlı bir çoban ve gürül gürül yanan bir soba var. ~~ Kulübede çoban sana kuru bir atkı veriyor. Hava yumuşayınca köy yoluna dönüyorsun; ilk duyduğun ses, uzaktan gelen bir uluma.
- Yoldan ayrılma => Yol direkleri seni kaybolmaktan koruyor. ~~ İşaret direklerinden kopmadan ilerliyorsun. Geride bıraktığın kulübe ışığı görünmezken vadide bir uluma duyuluyor.
> Uzaktan kurt ulumaları geliyor.
- Bir ağacın dibine sırtını ver, fenerini yak, bekle => Ulumalar yaklaşmıyor. ~~ Uluma uzaklaşana kadar bekliyorsun. Gün ağarırken yolun başka bir kolunda sarı farlar beliriyor.
! Şarkı söyleyerek, bağırarak yürümeye devam et => Sesin vadide yankılanıyor; ulumalar kesiliyor. ~~ Sesinin yankısı kaybolunca işaret direklerini yeniden görüyorsun. Tam o sırada kar küreme aracının farları önündeki virajı dönüyor.
> Kar küreme aracı yolun diğer kolunda. İki yolun arasında işaretli bir yaya geçidi var.
! İşaretli yaya geçidinden araca doğru yürü => Geçidin sonundaki işaret, şoförün seni fark ettiği anda ışığa giriyor.
- Fenerle işaret ver, seni fark etmesini bekle => Araç duruyor, şoför el sallıyor.
= Sabırlı Yolcu :: Şoför seni sabahın ilk çayına yetiştiriyor. Köyden geriye bakınca gece boyunca gördüğün yolu seçmek artık mümkün.
= Dağ Yolcusu :: Karla kaplı geçit arkanda kalıyor. Kahvede dinlenirken aracın gelişinden çok, karar vermeden önce beklediğin anları hatırlıyorsun.
= Kış Kurdu :: İşaretli geçitten öbür tarafa vardığında şoför seni görüyor. Köyde o geceyi anlatırken en çok ışığın ilk belirdiği anı hatırlıyorsun.

# tren | Gece Treni | 🚂 | 325 | Gece treninde kompartımandasın. Karşındaki yolcu bavulunu bırakıp gitti ve dönmedi. | 3,4
> Bavuldan düzenli bir tıkırtı geliyor.
! Bavulu aç => İçinde onlarca eski cep saati var; hepsi aynı anda çalışıyor. ~~ Bavuldaki saatlerin tıkırtısı dinince sapının altında sıkışmış bileti fark ediyorsun. Üzerinde, listede olmayan 13 sayısı var.
- Kondüktöre haber ver => Kondüktör kaşlarını kaldırıyor: “O koltuğa bu gece bilet kesilmedi.” ~~ Kondüktör ayrılırken koridordaki bileti eliyle gösteriyor. Listede böyle bir vagon olmadığı için sana da tuhaf geliyor.
> Biletin üzerinde bu trenin listesinde olmayan bir vagon numarası yazıyor: 13.
- Bileti kondüktöre teslim et => Kondüktör bileti görünce bembeyaz kesiliyor. ~~ Kondüktör biletin üzerine bakıp seni trenin arkasına çağırıyor. Oradaki kapıyı görünce ilk kez o da susuyor.
! Trenin sonuna kadar yürü, 13. vagonu ara => Son vagonun arkasında, olmaması gereken bir kapı var. ~~ Son vagonun arkasındaki kapının camından sarı bir ışık geliyor. Mantıksız olsa da camın gerisinde başka bir vagon var.
> Kapının ardında eski tarz, mum ışıklı bir vagon var. Yolcular başka bir çağdan gibi giyinmiş.
! İçeri gir, boş koltuğa otur => Karşındaki kadın sana gülümseyip çay uzatıyor. ~~ Kadın çayını uzatırken camda kayıp yolcunun yansımasını görüyorsun. Tren o sırada tünele giriyor.
- Kapının eşiğinden izle => Kayıp yolcu orada, cam kenarında; sana başıyla selam veriyor. ~~ Eşikten bakarken kayıp yolcu seni gözleriyle izliyor. Tünelin sesi yükselince ilk kez konuşuyor.
> Kayıp yolcu sesleniyor: “Tünel bitmeden karar ver: Bizimle mi, onlarla mı?”
- Kendi kompartımanına dön => Tünelden çıktığınızda kapı da vagon da yok.
! Tünel bitene kadar orada kal => Tünelden çıkınca vagon boş; koltukta sadece bir cep saati var.
= Uyanık Yolcu :: Sabah istasyonda iniyorsun. O kapının yerinde şimdi yalnızca vagonlar arasındaki geçişin soğuk demiri var.
= Meraklı Yolcu :: İstasyona varınca trenin sonuna bir kez daha bakıyorsun. Kalan tek kesinlik, 13 sayısını artık sıradan bir sayı gibi görememen.
= 13. Vagonun Yolcusu :: Sabah cebine aldığın saat hep on iki dakika ileri gidiyor. Bir sonraki trene bindiğinde istasyonun saatine önce onunla bakıyorsun.

# muze | Müzede Gece | 🏛️ | 180 | Okul gezisinde müzede uyuyakaldın. Uyandığında ışıklar sönük, kapılar kilitli. | 3,4
> Dinozor iskeletinin olduğu salondan tıkırtılar geliyor.
- Güvenlik odasını bul => Oda boş ama monitörler açık; Mısır salonunda hareket var. ~~ Monitördeki gölge Mısır bölümüne doğru kayıyor. Kontrol odasının kapısından çıkıp koridordan o tarafa gidiyorsun.
! Salona git => İskeletin kuyruğu hafifçe sallanıyor; sebebi açık kalan havalandırma. ~~ Dinozorun kuyruğundaki tıkırtı kesilince önce rahatlıyorsun. Bir sonraki salonun aralık kapısından ışık vuruyor.
> Mısır bölümünde bir lahdin kapağı aralık.
! Aralıktan içeri bak => İçeride bir restorasyon ekibinin unuttuğu fener ve sandviç var. ~~ Lahitte başka bir ekipten kalan eşyaları görüp kapağa tekrar dokunmuyorsun. Koridor ekranında iki kişinin başka bir salona girdiğini fark ediyorsun.
- Uzaktan fotoğrafını çek, devam et => Fotoğrafta, lahdin yanında bir gölge çıkıyor. ~~ Fotoğraftaki gölge bir sonraki salonun kapısına ilerliyor. Koridordaki güvenlik ekranına bakınca yalnız olmadığını anlıyorsun.
> Güvenlik ekranında maskeli iki kişi, mücevher salonuna doğru ilerliyor.
- Yangın alarmını çalıştır => Sirenler ötüyor; maskeliler kaçacak yer arıyor. ~~ Alarmın yankısı mücevher salonundan uzaklaşıyor. Güvenlik ekibi dışarıdan girip seni kapıda görüyor.
! Şövalye zırhının içine gir, önlerine çık => Zırh tangır tungur yürüyünce ikisi de çığlık atıp kaçıyor. ~~ Zırhın metal sesi maskelileri ürkütüyor. Zırhı çıkarıp güvenlik ekibine koridorda neler olduğunu anlatıyorsun.
> Polis geldi. Müdür sana soruyor: “Buraya nasıl girdin?”
! “Aslında müzeyi ben kurtardım” diye başla => Müdür monitör kayıtlarını izleyince kahkahayı basıyor.
- Uyuyakaldığını dürüstçe anlat => Müdür başını sallıyor ve sana sıcak çikolata getirtiyor.
= Sorumlu Ziyaretçi :: Güvenlik raporuna neden orada olduğunu ve ne gördüğünü yazıyor. Çıkarken müdür sana müzeye bu kez açıkken gelmeni söylüyor.
= Gece Bekçisi :: Ertesi gün okulda herkes geceyi senden dinlemek istiyor. Anlatırken müzenin kapılarının çıkarabildiği sesleri ilk defa taklit ediyorsun.
= Zırhlı Kahraman :: Müdür görüntülerde zırhın yürüyüşünü görünce gülmeden duramıyor. Müzede en sevdiğin eşya o günden sonra sessizce sergilenen bir zırh.

# kedi | Kayıp Kedi | 🐈 | 30 | Komşun Müzeyyen Hanım'ın kedisi Pamuk kayboldu. Bütün mahalle seferber. | 2,4
> Son görüldüğü yer balıkçının önü. Balıkçı “Vapura doğru gitti” diyor.
! Kalkmak üzere olan vapura atla => Vapur iskeleden ayrılırken güvertede beyaz bir kuyruk görüyorsun. ~~ Vapurda gördüğün beyaz kuyruğun başka bir kediye ait olduğu anlaşılıyor. Dönüş seferinde iskeleye yaklaşırken çay bahçesinin çatısından tanıdık bir miyav duyuyorsun.
- İskelede bekle, etrafa sor => Simitçi, kedinin çay bahçesine girdiğini söylüyor. ~~ Simitçinin işaret ettiği çay bahçesine gidiyorsun. Başını kaldırınca kiremitlerin üstünde Pamuk’u görüyorsun.
> Pamuk bir çatıya çıkmış, miyavlıyor. Yan binada yangın merdiveni var.
- Mama kutusunu şıkırdat, aşağı inmesini bekle => Pamuk kulaklarını dikiyor ama yerinden kıpırdamıyor. ~~ Mama kutusunu aşağıda sallarken Pamuk öteki tarafa kaçıyor. Tam o sırada aşağıdaki açık kasaya atlıyor.
! Yangın merdiveninden çatıya çık => Kiremitlerin üzerinde Pamuk'la göz göze geliyorsun. ~~ Kiremitlerde göz göze gelince Pamuk bir çatıdan diğerine kaçmak yerine aşağıdaki açık kasaya sıçrıyor.
> Pamuk çatıdan bir kamyonetin kasasına atlıyor. Kamyonet hareket ediyor.
! Bisikletle peşine düş => Yokuş aşağı rüzgâr gibi iniyorsun. ~~ Bisikleti balık halinin kapısında bırakıyorsun. Kamyonet bekliyor ama beyaz kuyruk, ıslak tezgâhların arasına karışmış.
- Kamyonetin yönünü not al, esnaftan şoföre haber vermelerini iste => Balık haline giden şoförün kapıda bekleyeceğini öğreniyorsun. ~~ Şoförü durduran mahalle esnafı sana balık halinden el sallıyor. Açık kasaya bakınca Pamuk’un çoktan indiğini görüyorsun.
> Kamyonet bir balık halinde durdu. Pamuk tezgâhların arasında keyifle dolaşıyor.
- Uzaktan seslen, kucağını aç => Pamuk önce nazlanıyor, sonra yavaş yavaş geliyor.
! Tezgâhların arasına dal, onu yakala => Bir kasa hamsi devriliyor ama Pamuk kucağında.
= Sabırlı Komşu :: Pamuk evin kapısından içeri girer girmez her zamanki minderine kıvrılıyor. Müzeyyen Hanım sana bir tepsi börek getiriyor.
= Mahallenin Dedektifi :: Pamuk artık seni görünce bacaklarına dolanıyor. Balık halindeki satıcılar onu hâlâ beyaz kuyruğundan tanıyor.
= Çatıların Ustası :: Pamuk kucağında eve dönüyorsun. Balıkçı devrilen hamsiler için para istemiyor; sonraki gün hepsi koca bir mahalle öyküsüne dönüşüyor.

# dugun | Köy Düğünü | 🥁 | 0 | Kuzeninin düğününde organizasyon sana kaldı. Davullar yarım saat sonra başlıyor. | 3,4
> Düğün pastası yolda devrilmiş. Fırıncı “Yenisi iki saat sürer” diyor.
! Köydeki bütün teyzelerden baklava topla, kule yap => Tepsiler üst üste diziliyor; baklava kulesi pastadan daha çok alkış alıyor. ~~ Baklava kulesinin üst tepsisini yerleştirince avludan tek bir davul sesi geliyor. Zurnacının henüz gelmediği fark ediliyor.
- Pastanın sağlam katını kurtar, çiçekle süsle => Küçük ama zarif bir pasta masada duruyor. ~~ Pastanın sağlam katını çiçeklerin arasına oturtuyorsun. Masadan uzaklaşmadan davulcuyu, zurnacı için kapıda beklerken buluyorsun.
> Davulcu geldi ama zurnacı yok.
- Hoparlörden müzik aç => Halay başlıyor; kimse farkı anlamıyor. ~~ Hoparlörden ilk türkü açılıyor; avluya çıkanlar el ele tutuşuyor. Açık havadaki düğüne ilk damlalar düşüyor.
! Köyün çobanını kavalıyla sahneye çıkar => Kaval ve davul birlikte öyle bir hava tutturuyor ki herkes ayakta. ~~ Kaval ilk uzun notayı çalınca davulcu onu duyup ritmini değiştiriyor. Tam halay uzarken gökyüzü kararıyor.
> Yağmur çiseliyor. Düğün açık havada.
! “Yağmur berekettir” diye anons et, halaya devam => Herkes ıslanarak oynuyor; fotoğraflar efsane oluyor. ~~ Herkes ıslansa da meydanı terk etmiyor. Halay kısa bir ara verdiğinde mikrofonu mendille kurulayıp sana uzatıyorlar.
- Herkesi hızlıca köy konağına al => Konak sıcak ve kuru; düğün içeride devam ediyor. ~~ Konaktaki masaları açıp misafirlere yer veriyorsunuz. Kuru salonda sıra takıya gelince mikrofon eline geçiyor.
> Takı töreninde mikrofon sana uzatılıyor.
- Kısa ve içten bir iyi dilek söyle => Gelinin gözleri doluyor.
! Doğaçlama, komik bir konuşma yap => Damadın çocukluk hikâyesini anlatınca düğün kahkahaya boğuluyor.
= Sakin Organizatör :: Gelin ve damat, telaşın görünmeden nasıl yönetildiğini ancak ertesi gün duyuyor. Düğünden sana kalan şey masanın ucundaki küçük bir teşekkür notu.
= Düğünün Kurtarıcısı :: Kuzenin, salon boşalırken sana sarılıp teşekkür ediyor. Plandaki değişiklikleri artık aksilikten çok düğünün bir parçası gibi hatırlıyorsunuz.
= Efsane Düğüncü :: Yağmurun altındaki kahkahalar köyde günlerce anlatılıyor. Bir sonraki düğün için ilk aradıkları kişi sen oluyorsun.

# balon | Balonda Fırtına | 🎈 | 22 | Kapadokya'da gün doğumunda balondasın. Pilot birden rahatsızlandı ve yere çöktü. | 3,4
> Sepette altı kişisiniz. Telsiz cızırdıyor, brülör kolu boşta.
! Yolcuları sakinleştir, pilot için yer aç => İki yolcu pilotun yanında kalıyor; başka biri yer ekibiyle bağlantı kuruyor. ~~ Sepettekilere rahatsızlanan pilot için yer açtırıyorsun. Sakin kalan bir yolcu yer ekibine ulaştığında balon peribacalarına yaklaşıyor.
- Telsizle yer ekibine ulaş, talimat iste => Sakin bir ses sana adım adım ne yapacağını anlatıyor. ~~ Telsizdeki iniş ekibi yerinizi görüyor. Pilotun yanına bir yolcu otururken rüzgâr sepeti kayalıklara doğru taşıyor.
> Rüzgâr sizi peribacalarına doğru sürüklüyor.
- Yer ekibinden kayaların üzerinden geçen güvenli rotayı iste => Ekip konumunuzu görüyor; bir süre sonra kayaların üzerinden geçiyorsunuz. ~~ Üstten geçince vadi gözünüzün altında kalıyor. Kararan ufukta yer ekibi size iki olası iniş noktası tarif ediyor.
! Vadi içindeki daha alçak rotayı ekiple değerlendir => Gözcü önünüzü kontrol ediyor; güvenli geçiş hattına yönlendiriliyorsunuz. ~~ Vadiye yakın geçişte kayanın gölgesi sepetin altından kayıyor. Ufukta fırtınayı görünce yer ekibi iniş noktalarını yeniden değerlendiriyor.
> Ufukta kara bulutlar var. Yakında bir üzüm bağı, biraz ileride geniş bir düzlük görünüyor.
! Ekip onay verince yakındaki bağın kenarındaki açıklığı seç => Asmaların dışındaki açıklığa iniyorsunuz; sepet yere değince sallanıyor. ~~ Bağın kenarına inince sepet birkaç kez sallanıyor. Dışarıdaki görevli, halat için ekibiyle koşuyor.
- Ekipten daha ilerideki açıklığa yönlendirmesini iste => Bulutlar yaklaşırken geniş düzlüğe ulaşıyorsunuz. ~~ Düzlüğe inince sert rüzgâr sepeti yana itiyor. Yer ekibi yavaşlamanızı bekleyip biraz öteden sepetin yanına geliyor.
> Sepet yere değdi ama rüzgâr balonu sürüklüyor.
- Yolcularla sepet içinde kal ve ekibin yardımını bekle => Yer ekibi sepet durunca herkesin sırayla inmesine yardım ediyor.
! Ekip hazır olduğunda halatla destek iste => Görevliler sepeti emniyete alınca pilot güvenli biçimde çıkarılıyor.
= Soğukkanlı Yolcu :: Yer ekibi herkesi bir bir güvenli bölgeye alıyor. Pilot daha sonra hastaneden bütün yolculara teşekkür ediyor.
= Gökyüzü Çırağı :: Sepet durduğunda önce pilota bakıyorsunuz. Vadinin karanlık bulutları dağılırken aşağıdaki herkesin sesi yeniden duyuluyor.
= Kapadokya Kaptanı :: Bağın kenarındaki ekip halatı alınca sepet sonunda duruyor. Bağ sahibi siz toparlanırken yukarı çıkıp herkese pekmezli birer bardak uzatıyor.
`;
