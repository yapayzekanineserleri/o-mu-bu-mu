/* Konu anketleri. Satır: [Başlık :: ]emoji seçenek / emoji seçenek
   Kasım 2026 kürasyonu: basit tercih soruları kaldırıldı, her soru gerçek bir ikilem. */
const RAW = [
{id:"guc", name:"Süper Güçler", em:"⚡", h:265, heads:["Tek bir hakkın var","Hangi gücü isterdin?","Bedeli var, seç"], q:`
Yavaş uçmak mı, nefeslik görünmezlik mi? :: 🕊️ Uçabilmek, ama sadece yürüme hızında / 🫥 Görünmez olabilmek, ama sadece nefesini tuttuğun sürece
Zihin okumak mı, geleceği görmek mi? :: 💭 Herkesin düşüncesini duymak, kapatamadan / 🔮 Geleceği görmek, ama değiştirememek
Zamanı durdurmak mı, geri almak mı? :: ⏸️ Zamanı durdurabilmek, ama o sırada sen yaşlanmaya devam edersin / ⏪ Günde bir kez son 5 dakikayı geri alabilmek
Altın dokunuş mu, şifalı dokunuş mu? :: ✨ Dokunduğun taşı altına çevirmek / 🤲 Dokunduğun hastayı iyileştirmek
Işınlanmak mı, her dili konuşmak mı? :: 🌀 Işınlanabilmek, ama sadece daha önce gittiğin yerlere / 🗣️ Dünyadaki bütün dilleri konuşabilmek
Sınırsız güç mü, sınırsız zekâ mı? :: 💪 Sınırsız güç / 🧠 Sınırsız zekâ
Uyku mu, yemek mi gereksiz olsun? :: 🌙 Bir daha hiç uyumaya ihtiyaç duymamak / 🍽️ Bir daha hiç yemeye ihtiyaç duymamak
Yalanı anlamak mı, herkesi ikna etmek mi? :: 🤥 Her yalanı anında anlamak / 🎤 Herkesi söylediğine ikna edebilmek
Şans mı, zarar görmemek mi? :: 🍀 Her zaman şanslı olmak / 🛡️ Hiçbir şeyden zarar görmemek
Kendini kopyalamak mı, boyut değiştirmek mi? :: 🪞 Kendini kopyalayabilmek, ama kopyanın yaptığı her şeyden sen sorumlusun / 🐜 İstediğin boyuta küçülüp büyüyebilmek
Anında iyileşmek mi, hiç acı duymamak mı? :: 🦎 Her yaran anında iyileşir, ama acıyı yine hissedersin / 🧬 Hiç acı hissetmezsin, ama yaraların normal iyileşir
Kimin rüyasına hükmetmek isterdin? :: 💤 Başkalarının rüyalarına girebilmek / 🎬 Kendi rüyalarını istediğin gibi yönetebilmek
Çizdiğin mi, yazdığın mı gerçek olsun? :: 🎨 Çizdiğin her şey gerçek olur, ama çizim yeteneğin aynı kalır / 📖 Yazdığın her şey gerçek olur, ama günde sadece 10 kelime
Tanınan kahraman mı, gizli kahraman mı? :: 🦸 Herkesin tanıdığı bir kahraman olmak / 🦹 Kimsenin bilmediği gizli bir kahraman olmak
Ezberlemek mi, her beceriyi kapmak mı? :: 📚 Okuduğun her şeyi ezberlemek / 🎹 Gördüğün her beceriyi anında öğrenmek
Hayvanları mı, bebekleri mi anlamak? :: 🐾 Hayvanlarla konuşabilmek / 👶 Bebeklerin ne istediğini anında anlayabilmek
Eşyaları oynatmak mı, duvardan geçmek mi? :: 🧲 Eşyaları zihninle oynatmak, ama sadece 1 kilodan hafifleri / 🧱 Duvarların içinden geçmek, ama kıyafetlerin geçemiyor
Havaya mı, bitkilere mi hükmetmek? :: 🌦️ Havayı kontrol etmek, ama sadece bulunduğun sokakta / 🌱 Dokunduğun bitkiyi saniyede büyütmek
Söylenenleri mi, düşünülenleri mi bilmek? :: 👂 Hakkında yapılan bütün konuşmaları duymak / 👁️ Herkesin senin hakkında ne düşündüğünü görmek
Geçmişi düzeltmek mi, geleceği sormak mı? :: ↩️ Hayatında tek bir kararı geri almak / 🎲 Gelecekle ilgili tek bir soruya kesin cevap almak
Bitmeyen şarj mı, her yerde internet mi? :: 🔋 Dokunduğun her cihazı şarj etmek / 📶 Gittiğin her yerde bedava ve hızlı internet
Kayıpları bulmak mı, kilitleri açmak mı? :: 🔎 Kaybettiğin her şeyi anında bulmak / 🔑 Her kilidi açabilmek
Hiç kaybolmamak mı, hiç gecikmemek mi? :: 🧭 Bir daha asla kaybolmamak / ⏰ Bir daha asla geç kalmamak
Yalnız sonsuzluk mu, birlikte bir ömür mü? :: ♾️ Ölümsüz olmak, ama sevdiklerin değil / ⏳ Sevdiklerinle birlikte normal bir ömür`},

{id:"para", name:"Para ve Servet", em:"💰", h:145, heads:["Hangisini alırdın?","Kasa açıldı","Kararını ver"], q:`
Otuz günlük kuruş hesabı :: 🪙 30 gün boyunca her gün ikiye katlanan 1 kuruş / 💼 Hemen şimdi 1 milyon lira
Gelecekteki senle bir saat :: 👴 Gelecekteki hâlinle 1 saat konuşmak / 💵 Hemen şimdi 1 milyon lira
Hayalindeki ev mi, bedava seyahat mi? :: 🏠 Hayalindeki ev, ama hiç taşınamazsın / ✈️ Evin yok, ama ömür boyu bedava seyahat
Zenginlik mi, şöhret mi? :: 💰 Zengin ama kimsenin tanımadığı biri olmak / 🌟 Ünlü ama orta hâlli biri olmak
Aylık güvence ve büyük ikramiye :: 📅 Ömür boyu her ay garanti 100 bin lira / 🎰 Yarı yarıya ihtimalle 100 milyon lira
Sevdiğin iş mi, yüksek maaş mı? :: 👔 Çok sevdiğin işte az maaş / 💸 Hiç sevmediğin işte çok maaş
Erken ve sade mi, geç ve lüks mü? :: 🏝️ 40 yaşında emekli olup sade yaşamak / 🏙️ 65 yaşına kadar çalışıp lüks yaşamak
Büyük ikramiyeyi kime söylerdin? :: 🎁 Büyük ikramiyeyi ailenle paylaşmak / 🤫 Kimseye söylemeden saklamak
Kimin için harcardın? :: 💳 Limitsiz kart, ama sadece başkaları için harcayabilirsin / 💵 Ayda 50 bin lira, sadece kendin için
Hayalindeki okul mu, hazır para mı? :: 🎓 Bedavaya dünyanın en iyi üniversitesi / 🧳 Okumadan, hemen 2 milyon lira
Yarı yarıya mı, ya hep ya hiç mi? :: 🤝 Parayı en yakın arkadaşınla yarı yarıya bölüşmek / 🎲 Yazı tura atıp hepsini birinizin alması
Dünya turu mu, ev peşinatı mı? :: 🌍 Bir yıl dünyayı gezmek / 🏡 O parayla ev peşinatı yatırmak
Beş dakika market, bir saat mağaza :: 🛒 Marketteki her şey bedava, ama 5 dakikan var / 🏬 Tek bir mağaza bedava, 1 saatin var
Aile şirketi mi, kendi yolun mu? :: 💼 Miras kalan aile şirketini yönetmek / 🧭 Satıp kendi yolunu çizmek
Zengin olsan nerede yaşardın? :: 🏘️ Zengin olup eski mahallende kalmak / 🏙️ Zengin olup yepyeni bir şehre taşınmak
Ev kredisi mi, kirada özgürlük mü? :: 🔑 Ev alıp 20 yıl kredi ödemek / 🧳 Hep kirada oturup parayı gezmeye harcamak
10 milyon lira mı, en yakın arkadaşın mı? :: 💸 10 milyon lira, ama en yakın arkadaşınla bir daha hiç konuşamazsın / 🫂 Para yok, arkadaşın yanında
Borç kapatmak, nakit almak :: 🧾 Bütün borçlarının bir anda silinmesi / 💰 Borçların kalsın, eline 2 milyon lira geçsin
Bugün 1 milyon mu, on yıl sonra 10 milyon mu? :: 📉 Bugün 1 milyon lira / 📈 10 yıl sonra 10 milyon lira
Ailenin rahatı mı, kendi servetin mi? :: 👨‍👩‍👧 Bütün aileni ömür boyu rahat ettirmek, sen orta hâlli kalırsın / 🚀 Sadece sen çok zengin olursun
Tam ikramiye mi, gizli kalmak mı? :: 🍀 Piyango çıksın ama herkes duysun / 🤐 Yarısı kadar çıksın ama kimse bilmesin
Kendi işin mi, garanti maaş mı? :: 🏢 Her şeyini riske atıp kendi işini kurmak / 🧑‍💼 Garanti maaşlı işinde kalmak
Bir yıl harcamak ya da beklemek :: 🛍️ Bir yıl istediğin her şeyi almak, sonra sıfıra dönmek / 🪙 Bir yıl hiçbir şey almamak, sonunda 1 milyon lira
Hazır miras mı, kendi emeğin mi? :: 🎁 Mirasla gelen büyük bir servet / 🧗 Sıfırdan, kendi emeğinle kazanılmış orta hâlli bir hayat`},

{id:"zaman", name:"Zaman ve Tarih", em:"⏳", h:35, heads:["Zaman makinesi hazır","Tarih seni çağırıyor","Hangisini yaşardın?"], q:`
Geçmişi değiştirmek mi, geleceği izlemek mi? :: ⏮️ Geçmişe gidip tek bir şeyi değiştirmek / ⏭️ Geleceğe gidip sadece izlemek
İstanbul'un fethi mi, Ay'a iniş mi? :: 🕌 1453'te İstanbul'un fethini izlemek / 🌕 1969'da Ay'a inişi izlemek
Dinozorlar mı, 3000 yılı mı? :: 🦕 Dinozorları canlı görmek / 🛸 3000 yılını görmek
İskenderiye mi, piramitler mi? :: 📖 Yanmadan önce İskenderiye Kütüphanesi'ni gezmek / 🗿 Piramitlerin yapılışını izlemek
Çocukluğun mu, yaşlılığın mı? :: 🧸 Çocukluğuna 1 günlüğüne dönmek / 🔮 Yaşlılığını 1 günlüğüne görmek
Geçmişine yazmak mı, geleceğinden okumak mı? :: 💌 10 yıl önceki kendine mektup yollamak / 📬 10 yıl sonraki kendinden mektup almak
Saraydaki şehzade mi, çiftlikteki tek çocuk mu? :: 👑 Beş abisi olan bir şehzade olarak doğmak / 🌾 Bir çiftçi ailesinin tek çocuğu olarak doğmak
100 yıl dondurulup sağ salim uyanmak ister miydin? :: 🧊 İsterdim / 🌅 İstemezdim
Tarihe dokunur muydun? :: ✏️ Tek bir olayı değiştirmek / 👀 Hiçbir şeye dokunmadan sadece izlemek
100 yıl önce mi, 100 yıl sonra mı? :: 🗓️ 100 yıl öncesinde bir hafta yaşamak / 🛰️ 100 yıl sonrasında bir hafta yaşamak
Geçmişten bir kare mi, geçmişe bir iz mi? :: 📸 Geçmişten tek bir fotoğraf çekip getirmek / 🎁 Geçmişe tek bir eşya bırakmak
Göbeklitepe mi, Truva efsanesi mi? :: 🏺 Göbeklitepe'yi yapanlarla tanışmak / 🐎 Truva atının şehre alındığı günü görmek
Büyük buluş mu, kalıcı isim mi? :: 🧪 Dünyayı değiştiren buluşu yapıp adının unutulması / 🗺️ Küçük bir keşif yapıp adının tarihe geçmesi
500 yıl geriye mi, 500 yıl ileriye mi? :: 🧠 Bugünkü bilginle 500 yıl öncesine gitmek / 🔭 500 yıl sonrasına gidip hiçbir şey anlamamak
Şerif mi, korsan mı? :: 🤠 Vahşi Batı'da şerif olmak / 🏴‍☠️ Karayipler'de korsan olmak
Osmanlı sarayı mı, Roma senatosu mu? :: 🏰 Osmanlı sarayında bir gün geçirmek / 🏛️ Antik Roma senatosunda bir gün geçirmek
En iyi günü yaşamak mı, en kötüsünü silmek mi? :: 🔁 Hayatının en güzel gününü bir kez daha yaşamak / 🧽 Hayatının en kötü gününü hafızandan silmek
Atalarınla mı, torunlarınla mı konuşmak? :: 👵 Atalarından biriyle bir saat konuşmak / 👶 Torununun torunuyla bir saat konuşmak
10 yaşına döner miydin? :: ⏪ 10 yaşına dönmek, bildiklerini unutarak / 🧳 Hiç dönmemek, bildiklerinle yoluna devam etmek
Televizyonsuz yıllar mı, robotlu yıllar mı? :: 📻 Televizyonun olmadığı yıllarda yaşamak / 🤖 Robotların her işi yaptığı yıllarda yaşamak
Gizli barış mı, kahramanca zafer mi? :: 🕊️ Bir savaşı önlemek, ama kimse bilmeyecek / 🏆 Bir savaşı kazanmak ve kahraman ilan edilmek
Mozart mı, Leonardo da Vinci mi? :: 🎼 Mozart'ı canlı dinlemek / 🎨 Leonardo da Vinci'yi çalışırken izlemek
Balo salonu mu, disko pisti mi? :: 🎻 1800'lerde bir baloda dans etmek / 🕺 1970'lerde bir diskoda dans etmek
Yeniden gençlik mi, fazladan on yıl mı? :: 🔙 Gençliğini baştan yaşamak / ➕ Bugünden sonrasına 10 yıl ekstra ömür`},

{id:"yemek", name:"Yemek ve Sofra", em:"🍽️", h:18, heads:["Sofra kuruldu","Ömür boyu kararı","Hangisine katlanırdın?"], q:`
Tatlısız mı, tuzlu atıştırmalıksız mı? :: 🍫 Ömür boyu tatlı yememek / 🧂 Ömür boyu tuzlu atıştırmalık yememek
Hep aynı yemek mi, hep sürpriz mi? :: 🍽️ Ömür boyu tek bir yemek yemek / 🎲 Her öğün ne çıkacağını bilmemek
Bulaşık mı, yemek mi? :: 👨‍🍳 Hiç yemek yapmamak, ama bulaşık hep sende / 🧽 Her gün yemek yapmak, ama bulaşık yok
Hep acı mı, hep tatlı mı? :: 🌶️ Her yemeğin çok acı olması / 🍬 Her yemeğin hafif tatlı olması
Çiğ sarımsak mı, çiğ soğan mı? :: 🧄 Bir ay her gün çiğ sarımsak / 🧅 Bir ay her gün çiğ soğan
Çaysız mı, kahvesiz mi? :: 🍵 Ömür boyu çaysız yaşamak / ☕ Ömür boyu kahvesiz yaşamak
Döner mi, pizza mı? :: 🥙 Bir yıl her gün döner / 🍕 Bir yıl her gün pizza
Türk mutfağı mı, diğer mutfaklar mı? :: 🌍 Ömür boyu sadece Türk mutfağı / 🌐 Ömür boyu Türk mutfağı hariç her şey
Ilık içecek mi, soğuk yemek mi? :: 🧊 Bütün içeceklerin ılık olması / 🍲 Bütün yemeklerin soğuk olması
Ekmeksiz mi, pilav ve makarnasız mı? :: 🍞 Bir yıl ekmeksiz / 🍝 Bir yıl pilavsız ve makarnasız
Anneanne eli mi, usta şeflik mi? :: 👵 Anneannenin bütün tariflerini kusursuz yapabilmek / 👨‍🍳 Dünyanın en iyi restoranında şef olmak
Sokak lezzeti mi, lüks restoran mı? :: 🛻 Seyyar arabada efsane bir lezzet / 🥂 Lüks restoranda tadı ortalama bir yemek
Kahvaltısız mı, akşam yemeksiz mi? :: 🍳 Kahvaltıyı ömür boyu kaçırmak / 🌙 Akşam yemeğini ömür boyu kaçırmak
Ömür boyu: lezzet mi, sağlık mı? :: 🥗 Ömür boyu sağlıklı ama sıradan yemekler / 🍟 Ömür boyu lezzetli ama zararlı yemekler
Yemeği bitirmek mi, dürüst olmak mı? :: 🍽️ Misafirlikte sevmediğin yemeği bitirmek / 🙊 Sevmediğini ev sahibine kibarca söylemek
Kaşıksız mı, çatalsız mı? :: 🥄 Bir yıl kaşıksız yaşamak / 🍴 Bir yıl çatalsız yaşamak
Şekersiz mi, kafeinsiz mi? :: 🍬 Şekeri tamamen bırakmak / ☕ Kafeini tamamen bırakmak
Menemen soğanlı mı, soğansız mı? :: 🧅 Menemen soğanlı / 🍅 Menemen soğansız
Mangalın başı mı, sofranın başı mı? :: 🍖 Mangalda bütün eti sen pişirirsin, sona kalanı yersin / 🪑 Hiçbir şey yapmazsın, en güzel parçalar senin ama herkes söylenir
Her gün anne yemeği mi, ayda bir lüks mü? :: 🥘 Her gün anne yemeği / 🍾 Ayda bir dünyanın en iyi restoranı
Sevip yapamamak mı, yapıp sevmemek mi? :: 👅 Yemek yapmayı çok sevip hiç becerememek / 😐 Çok iyi yapıp hiç sevmemek
Acı biber mi, limon mu? :: 🌶️ Acı biber yeme yarışmasına katılmak / 🍋 Limon ısırma yarışmasına katılmak
Karpuzsuz yaz mı, çorbasız kış mı? :: 🍉 Yazın bir daha hiç karpuz yememek / 🍜 Kışın bir daha hiç sıcak çorba içmemek
Hep aynı yemek mi, hep yeni tat mı? :: 🔁 Aynı yemeği bir hafta boyunca üç öğün / 🧪 Bir hafta boyunca sadece hiç tatmadığın yemekler`},

{id:"yasam", name:"Yaşam Tarzı", em:"🏡", h:195, heads:["Tarzın hangisi?","Ömür boyu","Hayat senden ne istiyor?"], q:`
Merkezde daire mi, uzakta bahçe mi? :: 🏙️ Şehrin tam ortasında küçük bir daire / 🏡 Şehirden 2 saat uzakta bahçeli bir ev
Telefonsuz mu, şekersiz mi? :: 📵 Bir yıl telefonsuz yaşamak / 🍭 Bir yıl şekersiz yaşamak
Sabah insanı mı, gece insanı mı? :: 🌅 Her gün 05.00'te kalkıp çok verimli olmak / 🌃 Öğlen kalkıp gece yarısından sonra yaşamak
Anıları saklamak mı, sadeleşmek mi? :: 🧳 Az eşyayla sade yaşamak / 🗃️ Her anıyı saklayıp biriktirmek
Hep aynı kıyafet mi, tek kullanımlık mı? :: 👕 Her gün aynı kıyafeti giymek / 👗 Bir kıyafeti sadece bir kez giyebilmek
Tam sessizlik mi, hiç susmamak mı? :: 🧘 Bir hafta tam sessizlik / 🗣️ Bir hafta hiç susmamak
Yağmurlu şehir mi, güneşli çöl mü? :: 🌧️ Hep yağmurlu bir şehirde yaşamak / 🏜️ Hep güneşli bir çöl kasabasında yaşamak
Hep erken mi, hep biraz geç mi? :: 🕰️ Her yere 1 saat erken gitmek / ⏰ Her yere 10 dakika geç kalmak
İyi komşu mu, büyük ev mi? :: 🏠 Küçük ev, harika komşular / 🏰 Büyük ev, çekilmez komşular
Yatağın mı, yastığın mı rahat? :: 🛏️ Çok rahat yatak ama kötü yastık / 🪨 Sert yatak ama mükemmel yastık
Liste mi, akış mı? :: 📝 Her şeyi listeyle planlayarak yaşamak / 🌊 Her şeyi akışına bırakmak
Her gün azar azar mı, haftada bir mi? :: 🧹 Her gün 10 dakika temizlik / 🧼 Haftada bir gün baştan sona temizlik
Dünyayı gezen mi, yerinde duran mı? :: 🌍 Her 2 yılda bir başka ülkede yaşamak / 🏡 Ömür boyu aynı evde yaşamak
Kalabalık aile mi, tek başına mı? :: 👨‍👩‍👧‍👦 Kalabalık bir ailenin içinde yaşamak / 🧍 Tamamen tek başına yaşamak
Sosyal medyasız mı, dizisiz mi? :: 📱 Sosyal medyanın hayatından tamamen çıkması / 📺 Dizi ve filmlerin hayatından tamamen çıkması
Bitmeyen yaz mı, bitmeyen kış mı? :: ☀️ Sonsuza kadar yaz / ❄️ Sonsuza kadar kış
Hafta sonu evde mi, dışarıda mı? :: 🛋️ Hafta sonu evden hiç çıkmamak / 🚗 Hafta sonu evde hiç durmamak
Dört saat mi, on saat mi uyku? :: 💤 Günde 4 saat uyuyup hiç yorulmamak / 😴 Günde 10 saat uyumak zorunda olmak
Orman kulübesi mi, gökdelen mi? :: 🌲 Ormanın içinde internetsiz bir kulübe / 🏢 Gökdelenin en üst katında küçük bir stüdyo
Kendin yapmak mı, para vermek mi? :: 🔧 Her şeyi kendin yapmak: yemek, tamir, temizlik / 💳 Her iş için birine para vermek
Sabahçı köpek mi, gececi kedi mi? :: 🐶 Köpek sahibi olup her sabah 6'da yürüyüş / 🐱 Kedi sahibi olup her gece 3'te koşturma
Sıfır mesaj mı, günde yarım saat iş mi? :: 🏖️ Tatilde hiç iş mesajı açmamak, dönüşte yığınla iş / 💻 Tatilde her gün 30 dakika çalışıp rahat dönmek
Hep paylaşmak mı, hiç paylaşmamak mı? :: 📸 Her anı fotoğraflayıp paylaşmak / 🤐 Hiçbir şey paylaşmadan yaşamak
Bildirimsiz mi, mesajsız mı? :: 🔕 Bir ay hiç bildirim almamak / 📬 Bir ay hiç e-posta ve mesaj açmamak`},

{id:"oyun", name:"Teknoloji ve Oyun", em:"🎮", h:225, heads:["Oyuncu kararı","Hangisini seçerdin?","Sistem soruyor"], q:`
Telefonsuz mu, bilgisayarsız mı? :: 📱 Bir ay telefonsuz / 💻 Bir ay bilgisayarsız
Kusursuz sanal hayat mı, sıradan gerçek mi? :: 🕶️ Sanal gerçeklikte kusursuz bir hayat / 🌍 Gerçek dünyada sıradan bir hayat
Çip mi, kendi emeğin mi? :: 🧠 Beynine çip taktırıp her şeyi bilmek / 📚 Hiçbir şey taktırmadan kendin öğrenmek
Duygularını koruyup ölümsüz bir robota dönüşür müydün? :: 🤖 Kabul / 🫀 Ret
Güzel grafik mi, akıcı oyun mu? :: 🐢 Sonsuza kadar 30 FPS ama harika grafik / 🐇 240 FPS ama eski grafik
Kayıtsız on saat mi, elli tekrar mı? :: 💾 Kayıt almadan 10 saat oynamak / 🔁 Aynı bölümü 50 kez tekrar etmek
Şampiyon oyuncu mu, efsane yapımcı mı? :: 🏆 Dünya şampiyonu bir e-sporcu olmak / 🛠️ Efsane bir oyunun yapımcısı olmak
Kahraman mı, son bölüm canavarı mı? :: 🦸 Bir oyunun kahramanı olmak / 😈 Bir oyunun son bölüm canavarı olmak
İlk denemede mi, yüzüncü denemede mi? :: 🐲 Son canavarı ilk denemede yenmek / 💪 100 denemede yenip hikâyesini anlatmak
Sınırsız envanter mi, sınırsız can mı? :: 🎒 Sınırsız envanter / ❤️ Sınırsız can
Sosyal ağ mı, video platformu mu? :: 📵 Bir yıl sosyal medyasız / 🎬 Bir yıl video platformsuz
Arama geçmişin mi, mesajların mı açılsın? :: 🔍 Arama geçmişinin herkese açılması / 💬 Bütün mesajlarının herkese açılması
Kararı yapay zekâ mı versin, yazı tura mı? :: 🤖 Bütün kararlarını yapay zekâya bırakmak / 🪙 Bütün kararlarını yazı turayla vermek
Eski favorin mi, yeni oyunlar mı gitsin? :: 🎮 En sevdiğin oyunu bir daha hiç oynayamamak / 🆕 Bir daha hiç yeni oyun oynayamamak
Çocukluk oyunu mu, yepyeni bir oyun mu? :: 🧸 Çocukluğunun oyununu yenilenmiş hâliyle oynamak / ✨ Hiç duyulmamış yepyeni bir oyun
Zombiler mi, uzaylılar mı? :: 🧟 Zombi kıyametinde hayatta kalmak / 🛸 Uzaylı istilasında hayatta kalmak
Sen oyuna mı gir, karakter dışarı mı çıksın? :: 🕹️ Bir günlüğüne oyunun içine girmek / 🧩 Oyun karakterinin bir günlüğüne gerçek dünyaya gelmesi
Fotoğraflar mı, numaralar mı silinsin? :: 📸 Telefonundaki bütün fotoğrafların silinmesi / 📇 Rehberindeki bütün numaraların silinmesi
Her anın kaydı mı, hiç kayıt mı? :: 🎥 Hayatının her anının otomatik kaydedilmesi / 🌫️ Hiçbir anının hiçbir kaydının olmaması
Bütün sırlar mı, hız rekoru mu? :: 🗝️ Oyundaki bütün gizli bölümleri bulmak / ⏱️ Oyunu rekor sürede bitirmek
Arkadaşla yenilgi mi, yabancıyla zafer mi? :: 🤝 Arkadaşlarınla aynı takımda kaybetmek / 🥇 Tanımadığın insanlarla kazanmak
Kırık ama hızlı mı, sağlam ama yavaş mı? :: 📲 Ekranı kırık ama çok hızlı bir telefon / 🐌 Ekranı sağlam ama çok yavaş bir telefon
Tek başına korku mu, kalabalık parti mi? :: 👻 Gece tek başına korku oyunu / 🎉 Kalabalıkla parti oyunu
Kopmayan internet mi, haftalık şarj mı? :: 📶 Hiç kopmayan internet / 🔋 Bir hafta giden şarj`},

{id:"eglence", name:"Film, Dizi ve Müzik", em:"🎬", h:315, heads:["Perde açılıyor","Bu akşam hangisi?","Hangisine razısın?"], q:`
Müziksiz mi, film ve dizisiz mi? :: 🎧 Bir yıl müziksiz / 🎞️ Bir yıl film ve dizisiz
Sevdiğin film mi, 100 yeni film mi? :: 🔁 En sevdiğin filmi ilk kez izliyormuş gibi yeniden izlemek / 🆕 Hiç izlemediğin 100 harika film
Fon müziği mi, anlatıcı mı? :: 🎶 Hayatının bir fon müziği olması / 🎙️ Hayatını bir anlatıcının seslendirmesi
Usta çalgıcı mı, güzel ses mi? :: 🎼 Bir enstrümanı usta gibi çalmak / 🎵 Harika bir sesinin olması
Hayatının filmi mi, kitabı mı? :: 🎟️ Kendi hayatının filmini izlemek / 📕 Kendi hayatının kitabını okumak
Tek şarkı mı, hep yeni şarkı mı? :: 🔂 Tek bir şarkıyı sonsuza dek dinlemek / 🔀 Hiçbir şarkıyı ikinci kez dinleyememek
Filmin başı mı, sonu mu? :: ⏪ Bütün filmlerin ilk 10 dakikasını kaçırmak / ⏩ Bütün filmlerin son 10 dakikasını kaçırmak
Haftalık bölüm mü, maraton mu? :: 📺 Her hafta bir bölüm bekleyerek izlemek / ⏩ Bütün sezonu bir gecede bitirmek
Filmin başrolü mü, yönetmeni mi? :: 🎭 Bir filmde başrol olmak / 📽️ O filmin yönetmeni olmak
Kahraman mı, kötü karakter mi? :: 🦸 Bir filmde kahramanı oynamak / 🦹 Bir filmde kötü karakteri oynamak
Dublaj mı, altyazı mı? :: 🗣️ Dublajlı izlemek / 💬 Altyazılı izlemek
Düğünde ilk dans mı, konuşma mı? :: 🕺 Düğünde ilk dansı senin açman / 🎙️ Düğünde konuşmayı senin yapman
Önce kitap mı, film mi? :: 📚 Önce kitabını okumak / 🍿 Önce filmini izlemek
Sevdiğin sanatçıyla sahne mi, stüdyo mu? :: 🎤 Sevdiğin sanatçıyla sahnede bir şarkı söylemek / 🎧 Onunla stüdyoda bir şarkı kaydetmek
Sonunu bilmek mi, hep geç kalmak mı? :: 🚫 Her şeyin sonunu önceden öğrenmek / 🕰️ Hiçbir şeyi zamanında izleyememek
Kötü final mi, yarım kalan dizi mi? :: 🎬 En sevdiğin dizinin berbat bir finalle bitmesi / ✂️ Hiç bitmeden iptal edilmesi
Solo şarkı mı, tek başına dans mı? :: 🎤 Herkesin önünde tek başına şarkı söylemek / 💃 Herkesin önünde tek başına dans etmek
90’lar mı, bu yılın şarkıları mı? :: 📻 Sadece 90'lar şarkılarını dinlemek / 📲 Sadece bu yılın şarkılarını dinlemek
Kısa şöhret mi, ömürlük müzik mi? :: 🎸 Ünlü bir grupta 5 yıl parlayıp dağılmak / 🎻 Hiç ünlü olmadan ömür boyu müzik yapmak
Sinemada hangisine katlanırdın? :: 🍿 Sinemada yanındakinin sürekli konuşması / 📱 Yanındakinin telefon ışığını hiç kapatmaması
Uzun destan mı, hızlı film mi? :: 🎞️ Üç saatlik destansı bir film / ⏱️ Doksan dakikalık hızlı bir film
Dizi figüranı mı, başkarakter sesi? :: 🎭 Ünlü bir dizide figüran olmak / 🎙️ Bir çizgi filmde ana karakteri seslendirmek
Gülememek mi, korkamamak mı? :: 😂 Komedi filmlerine hiç gülememek / 😱 Korku filmlerinden hiç korkamamak
Çalma listen mi, izleme geçmişin mi açılsın? :: 🎧 Çalma listenin herkese açık olması / 👀 İzleme geçmişinin herkese açık olması`},

{id:"spor", name:"Spor", em:"⚽", h:100, heads:["Düdük çaldı","Sahaya çık","Taraftar kararı"], q:`
Futbol sahası mı, film seti mi? :: ⚽ Dünyanın en iyi futbolcusu olmak / 🎬 Dünyanın en iyi oyuncusu olmak
Son dakika golü mü, kurtarış mı? :: 🎯 Son dakikada golü atmak / 🧤 Son dakikada penaltıyı kurtarmak
Dünya Kupası mı, olimpiyat altını? :: 🏆 Dünya Kupası kazanmak / 🥇 Olimpiyat altını kazanmak
İyi oyun mu, şanslı galibiyet mi? :: 😤 90 dakika iyi oynayıp kaybetmek / 🍀 Kötü oynayıp şansla kazanmak
Yedek kulübesi mi, yıldızlık mı? :: 🪑 Sevdiğin takımda yedek kalmak / ⭐ Küçük bir takımda yıldız olmak
Deplasman zaferi mi, evde kupa mı? :: 📣 Deplasmanda son dakika galibiyeti / 🏠 Kendi sahanda şampiyonluk kutlaması
Sağlam kariyer mi, kısa efsane mi? :: 🦵 Hiç sakatlanmayan ortalama bir sporcu olmak / 🌠 5 yıl parlayan bir efsane olmak
On yıl şampiyonluk mu, son hafta heyecanı mı? :: 🏆 Takımının 10 yıl üst üste şampiyon olması / 🎢 Her sezonun son haftada belli olması
Sahanın mı, kulübenin mi efsanesi? :: 🧢 Efsane bir teknik direktör olmak / 👟 Efsane bir oyuncu olmak
Spiker sesi mi, tribün uğultusu mu? :: 🎙️ Maçı spikersiz izlemek / 🔇 Maçı tribün sesi olmadan izlemek
Ezeli rakipte yıldız olur muydun? :: 🔄 Ezeli rakip takımda dünya yıldızı olmak / ❤️ Kendi takımında sıradan bir oyuncu olmak
Finalin skoru mu, senin oyunun mu? :: 🟥 Finalde kırmızı kart görüp takımının kazanması / ⚽ Finalde 2 gol atıp takımının kaybetmesi
Takımın kupası mı, senin maç keyfin mi? :: 🙈 Takımın şampiyon olur, ama sen bir yıl tek maç izleyemezsin / 📺 Her maçı izlersin, ama takımın şampiyon olamaz
Olimpiyat sırası mı, bölge altını? :: 🏅 Olimpiyatlarda dördüncü olmak / 🥇 Bölge şampiyonasında birinci olmak
Finali statta mı, evde mi izlersin? :: 🏟️ Final maçını statta izleyip golü kaçırmak / 📺 Evde izleyip her anı görmek
Millî başarı mı, kulüp kupası mı? :: 🌍 Millî takımın Dünya Kupası'nda yarı final oynaması / 🏆 Takımının Avrupa'da şampiyon olması
Satranç zaferi mi, koşu rekoru mu? :: 🧠 Satranç dünya şampiyonunu bir kez yenmek / 🏃 100 metrede bir kez dünya rekoru kırmak
Boks raundu mu, teke tek basket mi? :: 🥊 Profesyonel bir boksörle 1 raunt çıkmak / 🏀 Profesyonel bir basketbolcuyla 1'e 1 maç
Everest mi, Boğaz mı? :: 🧗 Everest'in zirvesine çıkmak / 🏊 Boğaz'ı yüzerek geçmek
Spiker mi, hakem mi olurdun? :: 🎙️ Maç spikeri olmak / 🟨 Hakem olmak
Penaltıyı atmak mı, kurtarmak mı? :: 🥅 Penaltıda kaleci sen, atan dünyanın en iyisi / ⚽ Penaltıyı sen atıyorsun, kalede dünyanın en iyisi
Halı sahada kale mi, forvet mi? :: 🧤 Halı sahada kaleci olmak / 🎯 Halı sahada forvet olmak
Yuhalanan yıldız mı, sevilen oyuncu mu? :: 📢 Taraftarın yuhaladığı bir yıldız olmak / 💙 Taraftarın tapındığı sıradan bir oyuncu olmak
Günlük adım mı, yoğun antrenman mı? :: 👟 Her gün 10 bin adım / 🏋️ Haftada üç gün yoğun antrenman`},

{id:"seyahat", name:"Seyahat ve Macera", em:"🧭", h:170, heads:["Bilet senden","Yola çık","Hangi macera?"], q:`
Çadırda bir ay mı, otelde bir hafta mı? :: 🏕️ Bir ay dağlarda çadırda / 🏨 Bir hafta beş yıldızlı otelde
Kalabalık şehir mi, ıssız ada mı? :: 🗼 Kalabalık bir dünya şehrinde bir ay / 🏝️ Issız bir adada bir ay
Karavanla Türkiye mi, gemiyle dünya mı? :: 🚐 Karavanla Türkiye turu / 🚢 Gemiyle dünya turu
Yalnız gezi mi, grup turu mu? :: 🧳 Tek başına gezmek / 👨‍👩‍👧 Kalabalık bir grupla gezmek
Gezide objektif mi, kendi gözün mü? :: 📸 Her anı fotoğraflamak / 👀 Hiç fotoğraf çekmeden yaşamak
Uzay mı, okyanusun dibi mi? :: 🚀 Uzaya turist olarak gitmek / 🤿 Okyanusun en derin noktasına inmek
Otuz ülke mi, bir ülkede bir ay mı? :: 🌍 30 ülkeyi birer gün görmek / 🏡 Tek bir ülkede 1 ay yaşamak
Alıştığın tatil mi, yeni rota mı? :: 📍 Her yıl aynı sevdiğin yere gitmek / 🆕 Her yıl hiç görmediğin bir yere gitmek
Kuzey ışıkları mı, çöl yıldızları mı? :: 🌌 Kuzey ışıklarını izlemek / 🏜️ Çölde yıldızların altında uyumak
Plansız gezi mi, rehberle mi? :: 🗺️ Haritasız ve plansız gezmek / 🧭 Her adımı rehberle gezmek
Afrika mı, Antarktika mı? :: 🦁 Afrika'da safari / 🐧 Antarktika'da penguenler
Yerel tatlar mı, bildiğin yemek mi? :: 🍜 Gittiğin her yerde sadece yerel yemek / 🍔 Her yerde hep bildiğin yemek
Uçakta orta koltuk mu, otobüste cam kenarı mı? :: ✈️ 12 saatlik uçuşta orta koltuk / 🚌 24 saatlik otobüs yolculuğunda cam kenarı
İlk gün bavul mu, telefon mu kayıp? :: 🧳 Tatilin ilk gününde bavulun kaybolması / 📱 Tatilin ilk gününde telefonun kaybolması
Yerel dili mi, şehri mi bilmek? :: 🗣️ Gittiğin her ülkenin dilini anında konuşmak / 🧭 Gittiğin her şehri yerlisi gibi bilmek
Dağ manzarası mı, otel konforu mu? :: ⛺ Dağ başında yıldızlar ama tuvalet yok / 🏨 Şehir otelinde konfor ama manzara yok
Maldivler mi, Japonya mı? :: 🏝️ Maldivler'de bir hafta / 🏯 Japonya'da bir hafta
Kısa lüks mü, uzun ucuz tatil mi? :: 💎 Lüks ama sadece bir hafta / 🎒 Ucuz ama tam üç ay
Trenle Avrupa mı, arabayla Anadolu mu? :: 🚂 Trenle Avrupa turu / 🛣️ Arabayla Anadolu turu
Tartışmalı tatil mi, yalnız tatil mi? :: 🤝 En yakın arkadaşınla tatil, ama sürekli tartışacaksınız / 🧍 Tek başına tatil, ama konuşacak kimse yok
Yanardağ mı, buzul mu? :: 🌋 Yanardağın kraterine bakmak / 🧊 Buzulların üzerinde yürümek
Kapadokya'da balon mu, Ege'de koylar mı? :: 🎈 Kapadokya'da balona binmek / 🏊 Ege'de koy koy yüzmek
Yurt dışı mı, Türkiye’de beş şehir? :: ✈️ Her yıl bir kez yurt dışı / 🇹🇷 Her yıl Türkiye'de 5 farklı şehir
Şatoda mı, ağaç evde mi bir gece? :: 🏰 Bir şatoda tek başına bir gece / 🌳 Ormanda bir ağaç evde tek başına bir gece`},

{id:"ikilem", name:"Zor İkilemler", em:"🤯", h:285, heads:["Mecbur kalsan","Kaçış yok","Seçmek zorundasın"], q:`
Konuşmaktan mı, müzikten mi vazgeçerdin? :: 🔇 Bir daha hiç konuşamamak / 🎵 Bir daha hiç müzik dinleyememek
Tüm anılar mı, silme hakkı mı? :: 🧠 Her şeyi hatırlamak / 🧽 İstediğin anıyı silebilmek
Ömrünü baştan bilmek ister misin? :: 📅 Kaç yıl yaşayacağını bilmek / ❓ Hiç bilmemek
Yalan söyleyememek mi, her yalana inanmak mı? :: 🤥 Hiç yalan söyleyememek / 🙉 Sana söylenen her yalana inanmak
Kimin düşünceleri açıkta kalsın? :: 👀 Herkesin senin düşüncelerini duyması / 📢 Senin herkesin düşüncelerini duyman
Aynı gün mü, atlanan bir yıl mı? :: 🔁 Aynı günü bir yıl boyunca yaşamak / ⏩ Hayatından bir yılı atlamak
Minik fil mi, dev karınca mı? :: 🐘 Karınca boyutunda bir fille dövüşmek / 🐜 Fil boyutunda bir karıncayla dövüşmek
Islak çorap mı, ayakkabıda taş mı? :: 🧦 Ömür boyu ıslak çorap / 👟 Ömür boyu içinde taş olan ayakkabı
İnternet mi, sevdiklerin mi? :: 📵 İnternet yok ama sevdiklerin yanında / 🌐 İnternet var ama tek başınasın
Evrenin sırrı sende kalsın mı? :: 🗝️ Evrenin sırrını öğrenmek ama kimseye anlatamamak / 🙈 Hiç öğrenmemek
Aynasız ay mı, canlı yayında ay mı? :: 🪞 Bir ay hiç ayna görmemek / 📸 Bir ay boyunca her anının canlı yayınlanması
Dünya barışı mı, açlığa son mu? :: 🕊️ Dünya barışı / 🍞 Dünyada açlığın sona ermesi
200 yıl mı, yaşlanmadan 80 yıl mı? :: ⌛ 200 yıl yaşamak / ✨ 80 yıl yaşayıp hiç yaşlanmamak
Boş dünya mı, kalabalık oda mı? :: 🌍 Dünyada tek başına kalmak, her yer senin / 👥 Kalabalık içinde 10 metrekarelik bir odada yaşamak
Fazladan bir saat: Gün mü, uyku mu? :: 🕰️ Her gün bir saat fazla zamanın olması / 💤 Her gün bir saat fazla uykunun olması
Film sonunu bilmek mi, unutmak mı? :: 🔮 İzlediğin her filmin sonunu önceden bilmek / 🙈 İzlediğin her filmin sonunu unutmak
Kokudan mı, tattan mı vazgeçersin? :: 👃 Bir daha hiç koku alamamak / 👅 Bir daha hiç tat alamamak
Düşünceni tutamamak mı, az konuşmak mı? :: 📢 Her düşündüğünü yüksek sesle söylemek / 🤐 Günde sadece 100 kelime konuşabilmek
Oturmadan mı, uzanmadan mı bir yıl? :: 🪑 Bir yıl hiç oturamamak / 🛏️ Bir yıl hiç uzanamamak
Düşük şarj mı, yavaş internet mi? :: 📱 Telefonunun hep %10 şarjda olması / 🐢 İnternetinin hep çok yavaş olması
Son 5 yıl mı, gelecek 5 yıl mı? :: 🔙 Son 5 yılını silip yeniden yaşamak / ⏭️ Önümüzdeki 5 yılı şimdiden bilmek
Unutulmak mı, herkesi unutmak mı? :: 😶 Herkesin seni unutması / 🙃 Senin herkesi unutman
Gülmeden mi, ağlamadan mı? :: 🥲 Bir daha hiç ağlayamamak / 😐 Bir daha hiç gülememek
Dingin bir hayat mı, dolu dolu duygular mı? :: 🌿 Ne büyük acı ne büyük sevinç, hep sakin bir hayat / ❤️‍🩹 Acısıyla sevinciyle her duyguyu sonuna kadar yaşamak`},

{id:"ask", name:"Aşk ve Arkadaşlık", em:"💞", h:338, heads:["Kalbin ne diyor?","Hangisini isterdin?","İlişki kararı"], q:`
Âşık etmek mi, zihnini okumak mı? :: 💘 Bir kişiyi kendine âşık edebilmek / 💭 O kişinin düşüncelerini okuyabilmek
İlk mesajı kim atsın? :: 💌 İlk mesajı senin atman / ⏳ Karşı tarafın yazmasını beklemek
Az ama öz mü, geniş çevre mi? :: 👫 Az ama öz arkadaş / 🎉 Kalabalık bir arkadaş grubu
Dostlukta dürüstlük mü, destek mi? :: 🤝 Acı gerçeği söyleyen bir arkadaş / 🤗 Her zaman destekleyen bir arkadaş
Büyük sürpriz mi, günlük jest mi? :: 🌹 Yılda bir büyük romantik sürpriz / ☕ Her gün küçük güzel jestler
Görkemli düğün mü, uzun balayı mı? :: 💍 Görkemli bir düğün / 🏝️ O parayla uzun bir balayı
Güldüren mi, düşündüren mi? :: 😂 Seni çok güldüren biri / 🧠 Seni çok düşündüren biri
Tartışmayı şimdi mi, sonra mı çözmek? :: 🏃 Tartışınca hemen konuşup çözmek / 🌙 Bir gece bekleyip sakin konuşmak
Çocukluk dostu mu, yeni çevre mi? :: 🕰️ Çocukluk arkadaşınla ömür boyu yakın kalmak / 🆕 Her on yılda yepyeni bir çevre kurmak
Hayalindeki iş mi, aynı şehir mi? :: 🧳 Sevdiğin kişiden ayrı şehirde hayalindeki iş / 🏠 Aynı şehirde sıradan bir iş
Bir bakışta aşk mı, dostluktan mı? :: 👀 İlk görüşte aşk / 🌱 Arkadaşlıktan doğan aşk
Sırrı saklamak mı, dostu korumak mı? :: 🤐 Arkadaşının sırrını ömür boyu saklamak / 🗣️ Onu korumak için sırrını söylemek
Kim daha çok sevsin: ailen mi, arkadaşların mı? :: 👨‍👩‍👧‍👦 Ailenin çok sevdiği biri / 👯 Arkadaşlarının çok sevdiği biri
Unutulan gün mü, yanlış hediye mi? :: 🎈 Yıl dönümünü unutmak / 🎁 Yıl dönümünde çok yanlış bir hediye almak
Zıt mı, benzer mi? :: 🧩 Zıt karakterler / 🪞 Birbirine çok benzeyenler
Affetmek hemen mi, zamanla mı? :: 🕊️ Hemen affetmek / ⏳ Zamanla affetmek
Telefonlar açık mı olsun, kapalı mı? :: 🔓 Telefonlarınızın birbirinize tamamen açık olması / 🔒 Tamamen kapalı olması
Eski sevgilinle hangisi daha zor? :: 🥂 Eski sevgilinle aynı düğünde, aynı masada oturmak / 🎤 Eski sevgilinin düğününde konuşma yapmak
Büyük aşk mı, huzurlu ömür mü? :: 💞 Bir büyük aşk yaşayıp kaybetmek / 🕊️ Hiç büyük aşk yaşamadan huzurlu bir ömür
Sevgilini kim sevmese daha zor? :: 👯 En yakın arkadaşının sevgilini hiç sevmemesi / 👨‍👩‍👧 Ailenin sevgilini hiç sevmemesi
Geçmişini bilmek ister miydin? :: 🗝️ Sevgilinin bütün geçmişini bilmek / 🌫️ Geçmişi hakkında hiçbir şey bilmemek
Verip unutmak mı, hiç vermemek mi? :: 💸 Arkadaşına borç verip geri istememek / 🙅 Kimseye hiç borç vermemek
Hep haklı mı, hiç tartışmasız mı? :: 💬 Her tartışmada haklı çıkmak / 🕊️ Hiç tartışmamak
Unutkan ama sevgi dolu mu, dikkatli ama sessiz mi? :: 📅 Sevgilin her özel günü unutuyor ama seni çok seviyor / 💐 Her şeyi hatırlıyor ama duygularını hiç söylemiyor`},

{id:"okul", name:"Okul ve İş", em:"🎒", h:50, heads:["Zil çaldı","Kariyer kararı","Hangisine razısın?"], q:`
Sayısal mı, sözel alan mı? :: 📐 Sayısalcı olmak / 📚 Sözelci olmak
İş yerin ev mi, ofis mi? :: 🏠 Hep evden çalışmak / 🏢 Hep ofisten çalışmak
Erken mesai mi, geç mesai mi? :: ⏰ Sabah 6'da başlayıp öğlen çıkmak / 🌙 Öğlen başlayıp akşam geç çıkmak
Sevecen hoca mı, öğretici hoca mı? :: 😊 Çok tatlı ama az öğreten hoca / 🧑‍🏫 Çok sert ama çok öğreten hoca
Dört uzun gün mü, altı kısa gün mü? :: 📅 Haftada 4 gün, günde 10 saat çalışmak / 🗓️ Haftada 6 gün, günde 6 saat çalışmak
İyi patron mu, heyecanlı iş mi? :: 🧑‍💼 Harika patron, sıkıcı iş / 🚀 Heyecanlı iş, çekilmez patron
Son gece mi, her gün yarım saat mi? :: 🌃 Sınavdan önceki gece sabahlamak / 🗂️ Her gün yarım saat düzenli çalışmak
Sevdiğin bölüm mü, iş garantisi mi? :: 🎓 Sevdiğin bölüm ama iş bulmak zor / 💼 Sevmediğin bölüm ama iş garanti
Servisle mi, yürüyerek mi? :: 🚌 Servisle 1 saat yol / 🚶 Yürüyerek 30 dakika yol
Toplantısız mı, e-postasız mı? :: ☕ Toplantısız bir hafta / 📧 E-postasız bir hafta
Toplu tatil mi, her ay bir hafta mı? :: 🏖️ Bir yıl hiç tatil yok, sonra 3 ay tatil / 📆 Her ay bir hafta tatil
Yurt dışında mı, ailenle mi okumak? :: 🌍 Yurt dışında okumak / 🏡 Ailenin yanında okumak
Sınıf birincisi mi, okulun gözdesi mi? :: 🏆 Sınıf birincisi olmak / 🤹 Okulun en sevilen öğrencisi olmak
Patronun öğretmenin mi, dostun mu? :: 💼 Hayalindeki iş, ama patronun en sevmediğin öğretmenin / 😐 Sıradan bir iş, ama patronun en yakın arkadaşın
Az gün mü, çok maaş mı? :: 🧑‍💼 Haftada 3 gün çalışıp yarı maaş / 💰 Haftada 6 gün çalışıp iki kat maaş
Hızlı diploma mı, efsane anılar mı? :: 🎓 Üniversiteyi 3 yılda bitirmek, sosyal hayat sıfır / 🎉 6 yılda bitirmek, efsane anılar
Sınıfta azar mı, veli çağrısı mı? :: 📣 Bütün sınıfın önünde azar işitmek / 📨 Velinin okula çağrılması
Ezberle yüksek not mu, anlayarak orta not mu? :: 🧠 Bütün sınavları ezberle geçmek / 💡 Gerçekten anlayıp ortalama not almak
Büyük şirket mi, kurucu ortaklık mı? :: 🏢 Herkesin tanıdığı dev bir şirkette sıradan biri / 🚀 Kimsenin bilmediği bir girişimde kurucu ortak
Meslek değiştirmek mi, ustalık mı? :: 🔄 Her yıl başka bir meslek denemek / 🎯 Ömür boyu tek meslekte usta olmak
Yanlış mesaj mı, açık mikrofon mu? :: 📧 Patron hakkındaki mesajı yanlışlıkla patrona atmak / 🎤 Toplantıda mikrofonun açık kaldığını fark etmemek
Kimin maaşı kime açık? :: 👀 Maaşının herkes tarafından bilinmesi / 🙊 Herkesin maaşını senin bilmen
Güvenli iş mi, gezgin projeler mi? :: 🏛️ Emekliliğe kadar aynı yerde güvenli bir iş / 🌍 Her yıl başka bir ülkede proje bazlı iş
Okula baştan mı, bir daha hiç mi? :: 🎒 Bugünkü aklınla okula baştan başlamak / 🎓 Okula bir daha asla dönmemek`},

{id:"turkiye", name:"Türkiye Usulü", em:"🧿", h:355, heads:["Bizden biri","Memleket meselesi","Hangisi daha bizden?"], q:`
Küçük İstanbul evi mi, büyük İzmir evi mi? :: 🌉 İstanbul'da küçük bir ev / 🌊 İzmir'de büyük bir ev
Bayramda memleket mi, tatil mi? :: 🏕️ Bayramda memlekete gitmek / ✈️ Bayramda tatile gitmek
Halayın başı mı, izlemek mi? :: 🎶 Düğünde halay başı olmak / 🪑 Düğünde masada oturup izlemek
Pazarlık mı, etiket fiyatı mı? :: 🛍️ Kapalıçarşı'da pazarlık etmek / 🏬 Alışveriş merkezinde etiket fiyatı
"Bir çay daha?" Evet mi, hayır mı? :: 🫖 Misafirlikte her "bir çay daha" teklifini kabul etmek / 🙅 Hiç kabul etmeyip her seferinde ısrar dinlemek
İstanbul’da hangi yol daha zor? :: 🚗 İstanbul trafiğinde arabada 2 saat / 🚌 Metrobüste ayakta 1 saat
Habersiz komşu mu, sık arayan anne mi? :: 👵 Komşu teyzenin her sabah habersiz gelmesi / 📞 Annenin günde 6 kez araması
Akraba sorusu: evlilik mi, maaş mı? :: 💍 Akrabaların "Ne zaman evleniyorsun?" sorusu / 💰 Akrabaların "Ne kadar maaş alıyorsun?" sorusu
Bayramda gezen mi, ağırlayan mı? :: 🛋️ Bayramda bir günde 15 evi gezmek / 🏠 Bütün akrabaların bir günde sizin eve gelmesi
Kimin yemeğini eleştirmek daha zor? :: 🥘 Annenin yemeğini eleştirmek / 🍽️ Kayınvalidenin yemeğini eleştirmek
Annenin verdiği montu giyer misin? :: 🧥 Annenin "Üşürsün" diye verdiği montu giymek / 🥶 Montu almayıp gerçekten üşümek
"Doktor ol" mu, "Bu da iş mi?" mi? :: 🩺 Herkesin "Doktor ol" dediği çocuk olmak / 🎨 Herkesin "Bu da iş mi?" dediği sanatçı olmak
Yazlıkta mı, yaylada mı? :: 🏖️ Bütün yazı yazlıkta geçirmek / 🏔️ Bütün yazı yaylada geçirmek
Hamsi mi, zeytinyağlı mı? :: 🐟 Karadeniz hamsisi / 🫒 Ege zeytinyağlıları
Konuşkan galip mi, sessiz mağlup mu? :: 🎲 Tavlada hep kazanıp çok konuşan olmak / 🀄 Okeyde hep kaybedip susan olmak
Aynı apartman mı, 1000 kilometre mi? :: 🏠 Ailenle aynı apartmanda oturmak / 🗺️ Ailenden 1000 kilometre uzakta yaşamak
Her molada durmak mı, hiç durmamak mı? :: 🚘 Aileyle uzun yolda her mola yerinde durmak / ⏱️ 10 saat hiç durmadan gitmek
Sabah simidi mi, akşam çayı mı? :: 🥯 Bir daha hiç sabah simidi yememek / 🍵 Bir daha hiç akşam çayı içmemek
Nazar boncuğu mu, tahtaya vurmak mı? :: 🧿 Nazara inanıp boncuk takmak / 🪵 Her iyi habere tahtaya vurmak
Pazar mı, market mi? :: 🛒 Pazarda tadarak seçmek, ama poşetleri eve taşımak / 🏪 Markette tatmadan almak, ama siparişin kapına gelmesi
Martılı vapur mu, nostaljik tramvay mı? :: 🚢 Vapurda martılara simit atmak / 🚋 Nostaljik tramvayla caddeyi gezmek
Haber saati mi, kumandasız hayat mı? :: 📺 Her akşam haberleri ailecek izlemek zorunda olmak / 🔇 Evde kumandanın hiçbir zaman sende olmaması
"Doydum" dedin, tabak yine doldu. Ne yaparsın? :: 🍽️ Misafirlikte "Doydum" dedikten sonra yine yemek / 😬 Yemeyip ev sahibini kırmak
Sınav sonucunu akrabalar bilsin mi? :: 🎓 Sınav sonucunu bütün akrabaların bilmesi / 🤫 Kimsenin bilmemesi ama her bayram sorulması`},

{id:"fantastik", name:"Fantastik ve Bilim Kurgu", em:"🐉", h:245, heads:["Kapı aralandı","Başka bir evrende","Hangisi olurdun?"], q:`
Büyü okulu mu, uzay akademisi mi? :: 🧙 Büyü okulunda öğrenci olmak / 🚀 Uzay akademisinde öğrenci olmak
Vampir mi, kurt adam mı? :: 🧛 Ölümsüz bir vampir olmak / 🐺 Dolunayda dönüşen bir kurt adam olmak
Uzaylıyla tanışmak mı, yeni gezegen mi? :: 👽 Uzaylılarla ilk teması kuran kişi olmak / 🌌 Yeni bir gezegene ilk ayak basan kişi olmak
Tek büyü sınırsız mı, her büyü bir kez mi? :: 🪄 Tek bir büyüyü sınırsız kullanmak / 📜 Her büyüyü sadece bir kez kullanmak
Robot düzeni mi, doğayla yaşam mı? :: 🤖 Robotların yönettiği kusursuz düzenli bir dünya / 🌿 Teknolojisiz, doğayla iç içe bir dünya
Koloni için Ay mı, Mars mı? :: 🌕 Ay'da koloni kurmak / 🔴 Mars'ta koloni kurmak
Dilekte sayı mı, güvence mi? :: 🧞 Üç dilek hakkı ama biri ters tepecek / ⭐ Tek dilek hakkı ama sorunsuz
Kara delik mi, evrenin sınırı mı? :: 🕳️ Bir kara deliğin içini görmek / 🌠 Evrenin sınırına ulaşmak
Hayaletlerle sohbet mi, kehanet mi? :: 👻 Hayaletlerle konuşabilmek / 🔮 Bir kehaneti bilen tek kişi olmak
Paralel benliğin mi, çocukluğun mu? :: 🚪 Paralel evrendeki kendinle tanışmak / 👶 Kendi çocukluğunla tanışmak
Ölümsüzlük mü, yeniden gençlik mi? :: 🧪 Ölümsüzlük iksirini içmek / 🧬 İstediğin zaman gençleşebilmek
Büyücünün çırağı mı, kahramanın dostu mu? :: 🦹 Kötü bir büyücünün çırağı olmak / 🧑‍🌾 Kahramanın köydeki en yakın arkadaşı olmak
Görünmezlik yüzüğü mü, uçuran pelerin mi? :: 💍 Seni görünmez yapan bir yüzük / 🧥 Seni uçuran bir pelerin
Portaldan geçer miydin? :: 🌀 Bir portaldan bilinmeyen bir dünyaya geçmek / 🔒 Portalı sonsuza dek kapatmak
Taht mı, baş büyücünün yeri mi? :: 👑 Bir krallığın hükümdarı olmak / 🧙 O krallığın baş büyücüsü olmak
Apartmanda ejderha mı, görünmez at mı? :: 🐉 Bir ejderha senin, ama apartmanda yaşıyorsun / 🦄 Bir tek boynuzlu at senin, ama onu sadece sen görebiliyorsun
Cin arkadaşına mı, tek dilek sana mı? :: 🧞 Lambadaki cin senin, ama dilekleri en yakın arkadaşın tutuyor / 🪄 Sadece bir dilek, ama tamamen senin
Başka evrende ün mü, kendi evrenin? :: 🌐 Ünlü olduğun bir evrene geçmek, ama sevdiklerin seni tanımıyor / 🏠 Kendi evreninde kalmak
Uzaylı ziyareti mi, kaçırılmak mı? :: 👽 Uzaylıların senin şehrine inmesi / 🛸 Uzaylıların seni bir günlüğüne kaçırması
Klonun mu, 70 yaşındaki hâlin mi? :: 🧬 Kendi klonunla tanışmak / 👴 70 yaşındaki hâlinle tanışmak
Yazılmış kader mi, kendi yolun mu? :: 🗡️ Kaderi belli olan seçilmiş kahraman olmak / 🎲 Kaderini kendin yazan sıradan biri olmak
Ev işi büyüsü mü, savaş büyüsü mü? :: 🧹 Sadece ev işlerini yapan büyüler / ⚔️ Sadece savaşta işe yarayan büyüler
Uzay gemisi mi, sevdiklerin mi? :: 🚀 Dünya'nın sonu yaklaşırken uzay gemisine binmek / 🏠 Sevdiklerinle Dünya'da kalmak
Deniz altı mı, bulutların üstü mü? :: 🧜 Deniz altı krallığında yaşamak / ☁️ Bulutların üstündeki şehirde yaşamak`},

{id:"vicdan", name:"Vicdan Terazisi", em:"⚖️", h:125, heads:["Vicdanın ne diyor?","Doğrusu hangisi?","Zor karar"], q:`
İçinde 5 bin lira olan bir cüzdan buldun, kimlik yok :: 🏛️ Karakola teslim etmek / 🤲 Parayı ihtiyacı olan birine vermek
Arkadaşının sevgilisini başkasıyla gördün :: 🗣️ Arkadaşına hemen söylemek / 🤐 Karışmayıp kendisinin fark etmesini beklemek
Hiç beğenmediğin bir hediye aldın :: 😊 "Bayıldım" demek / 🙂 Nazikçe gerçeği söylemek
Sınavda en yakın arkadaşın senden kopya istiyor :: 📄 Göstermek / 🙅 Göstermemek
Kasiyer sana fazladan para üstü verdi :: ↩️ Geri dönüp vermek / 🤷 Fark etmemiş gibi yapmak
Park etmiş bir arabayı hafifçe çizdin, kimse görmedi :: 📝 Telefon numaranı bırakmak / 🚶 Sessizce gitmek
Grup ödevinin hepsini sen yaptın, övgüyü herkes alıyor :: 📢 Hocaya söylemek / 🤝 Grup için susmak
En yakın arkadaşının eski sevgilisi sana ilgi duyuyor :: 💞 Şansını denemek / 🛑 Arkadaşlığı korumak
Seçimde en yakın arkadaşın da aday :: 🫂 Arkadaşına oy vermek / 🎯 En iyi adaya oy vermek
Arkadaşın gizlice bir yere gitti, ailesi sana soruyor :: 🤐 Onun için yalan söylemek / 🗣️ Gerçeği söylemek
Yolda yaralı bir köpek gördün, işe çok geç kalacaksın :: 🩺 Veterinere götürmek / 📞 Belediyeyi arayıp yoluna devam etmek
Patronun hata yaptı, suç sana kalıyor :: 🗣️ Herkesin önünde düzeltmek / 🤫 Sonra baş başa konuşmak
Ödülü kazandın ama jüride bir tanıdığın vardı :: 🏅 Ödülü almak / 🙅 Ödülü reddetmek
Mirasta kardeşine çok daha az kalmış :: ⚖️ Payını kardeşinle eşitlemek / 📜 Vasiyete olduğu gibi uymak
Arkadaşın çok kötü şarkı söylüyor ve yarışmaya katılacak :: 💬 Dürüstçe söylemek / 👏 Cesaretlendirip desteklemek
Yanlışlıkla sana gelen bir mesajda büyük bir sır öğrendin :: 🙈 Hiç okumamış gibi yapmak / 📩 Gönderene haber vermek
Kiracın aylardır ödeyemiyor, durumu çok kötü :: 🤝 Beklemeye devam etmek / 📄 Evden çıkmasını istemek
Küçük bir yalanla birini büyük bir üzüntüden kurtarabilirsin :: 🕊️ Yalanı söylemek / ⚖️ Gerçeği söylemek
Kardeşin küçük bir suç işledi, tek tanık sensin :: 🫂 Onu korumak / ⚖️ Gördüğünü anlatmak
Yarışı kazanmak üzeresin, rakibin düştü :: 🏁 Koşmaya devam etmek / 🤝 Durup yardım etmek
Annenin yemeği bu sefer gerçekten kötü olmuş :: 😋 "Eline sağlık, harika olmuş" / 🙂 "Bu sefer biraz tuzlu olmuş"
Rakip şirket iki katı maaş teklif ediyor, şirketin seni hep kolladı :: 💰 Teklifi kabul etmek / 🤝 Şirketinde kalmak
Bütün servetini bağışlarsan bir hastalığın tedavisi bulunacak :: 💝 Hepsini bağışlamak / 🏡 Ailen için saklamak
Arkadaşın senden referans istedi, ama işinde iyi değil :: ✍️ Yine de yazmak / 🙅 Nazikçe reddetmek`},

{id:"utanc", name:"Utandıran Anlar", em:"🫣", h:65, heads:["Hangisi daha kötü?","Yer yarılsın, içine gireyim","Rezil olmak hangisiyle?"], q:`
Annene giden mesaj mı, patrona giden mesaj mı? :: 💬 Sevgiline yazdığın mesajı yanlışlıkla annene atmak / 📤 Patronun hakkındaki mesajı yanlışlıkla patrona atmak
Boşa el sallamak mı, kapanmayan telefon mu? :: 👋 Biri sana değil arkasındakine el sallarken karşılık vermek / 📞 Telefonu kapattım sanıp arkasından konuşmak
Dökülen yemek mi, yanlış isim mi? :: 🍝 İlk buluşmada üstüne yemek dökmek / 🗣️ İlk buluşmada karşındakinin adını yanlış söylemek
Sesin titresin mi, donup kal mı? :: 🎤 Sunumda sesinin titremesi / 😶 Sunumda her şeyi unutup donup kalmak
Açık fermuar mı, dişte maydanoz mu? :: 👖 Bütün gün fermuarının açık kalması / 🥬 Bütün gün dişinde maydanozla gülümsemek
Eski fotoğraflar mı, eski video mu? :: 📸 Düğününde eski utanç verici fotoğraflarının gösterilmesi / 📹 Eski bir videonun internette ünlü olması
Öğretmene "Anne" mi, garsona "Size de" mi? :: 🙋 Öğretmene yanlışlıkla "Anne" demek / 🍽️ Garson "Afiyet olsun" deyince "Size de" demek
Reddedilen kart mı, unutulan cüzdan mı? :: 💳 Kasada kartın üç kez reddedilmesi / 🧾 Restoranda hesabı öderken cüzdanı evde unuttuğunu fark etmek
Doğum günü şarkısı mı, hediye açmak mı? :: 🎂 Herkesin sana doğum günü şarkısı söylediği o an / 🎁 Herkesin önünde hediye açmak
Ters kapı mı, merdivende tökezlemek mi? :: 🚪 "Çekiniz" yazan kapıyı herkesin önünde itmek / 🪜 Merdivende herkesin önünde tökezlemek
Oyunda mı, derste mi yakalanmak? :: 🎮 Annenin oyun sohbetine "Yemek hazır" diye girmesi / 💻 Online derste annenin arkadan bağırması
Horlamak mı, uykuda sır vermek mi? :: 😴 Derste kendi horlamanla uyanmak / 💤 Uykunda konuşup bütün odaya sır vermek
Açık kamera mı, açık mikrofon mu? :: 🤳 Görüntülü toplantıda kameranın açık olduğunu bilmemek / 🎙️ Mikrofonun açık olduğunu bilmemek
Duyulan şarkı mı, duyulan sohbet mi? :: 🎧 Kulaklık takılı sanıp herkesin içinde yüksek sesle şarkı söylemek / 🔊 Özel konuşmanın hoparlörden herkese duyulması
Yanlışlıkla beğeni mi, hikâyede yakalanmak mı? :: 👍 Hoşlandığın kişinin 3 yıl önceki fotoğrafını yanlışlıkla beğenmek / 👀 Hikâyesine 10 kez bakarken yakalanmak
Kırılan bardak mı, lekelenen koltuk mu? :: 🍵 Misafirlikte en güzel bardağı kırmak / 🛋️ Misafirlikte beyaz koltuğa çay dökmek
Tanıyamamak mı, yanlış kişiye sarılmak mı? :: 🧑‍🏫 Eski öğretmenine sokakta "Siz kimdiniz?" demek / 🤗 Tanımadığın birine sarılmak üzereyken fark etmek
Hapşırık krizi mi, paket hışırtısı mı? :: 🤧 Sessiz sınav salonunda hapşırık krizine girmek / 🍫 Sessiz salonda bitmeyen bir paket hışırtısı
Müşteriyi mi karıştırmak, müşteri mi seni? :: 🛍️ Mağazada çalışan sanıp bir müşteriye soru sormak / 🙋 Çalışan sanılıp bütün müşterilerin sana soru sorması
Gruptaki dedikodu mu, "Tümünü yanıtla" mı? :: 💬 Dedikodusunu yaptığın kişinin de grupta olduğunu fark etmek / 📧 Yanlışlıkla "Tümünü yanıtla"ya basmak
Kaçan otobüs mü, kapanan asansör mü? :: 🏃 Otobüse koşup yetişememek, herkes camdan izliyor / 🚪 Asansöre koşup kapının tam yüzüne kapanması
Pistte yalnız mı, karaokede sözsüz mü? :: 🕺 Düğünde kendini kaptırıp pistte tek başına kalmak / 🎤 Karaokede şarkının ortasında sözleri unutmak
Ters cevap mı, boşuna ayağa kalkmak mı? :: 🙃 "Nasılsın?" sorusuna "Sen de" diye cevap vermek / 🫡 Kalabalıkta başkasının adı okununca ayağa kalkmak
Yanlış görüntülü arama mı, açık kalan ekran mı? :: 📱 Telefonun yanlış kişiye görüntülü arama yapması / 🖼️ Ekranını paylaşırken arka planda bir şeyin açık kalması`},

{id:"hayvan", name:"Hayvanlar Âlemi", em:"🦊", h:80, heads:["Hangisi olurdun?","Doğa çağırıyor","Hangisini seçerdin?"], q:`
Kartal mı, yunus mu? :: 🦅 Bir günlüğüne kartal olmak / 🐬 Bir günlüğüne yunus olmak
Aslan cesareti mi, baykuş bilgeliği mi? :: 🦁 Aslan kadar cesur olmak / 🦉 Baykuş kadar bilge olmak
Filin gücü mü, çitanın hızı mı? :: 🐘 Fil kadar güçlü olmak / 🐆 Çita kadar hızlı olmak
Kelebeğin dönüşümü mü, uzun ömür mü? :: 🦋 Kelebek gibi baştan dönüşmek / 🐢 Kaplumbağa gibi 150 yıl yaşamak
Zürafa boyu mu, fare boyu mu? :: 🦒 Zürafa boyunda olmak / 🐁 Fare boyunda olmak
Sekiz kol mu, renk değiştirmek mi? :: 🐙 Ahtapot gibi sekiz kolun olması / 🦎 Bukalemun gibi renk değiştirebilmek
Sürünün lideri mi, yalnız şahin mi? :: 🐺 Kurt sürüsünün lideri olmak / 🦅 Tek başına süzülen bir şahin olmak
Yarasanın yönü mü, köpeğin burnu mu? :: 🦇 Yarasa gibi karanlıkta yön bulmak / 👃 Köpek gibi koku almak
Balina şarkısı mı, kuş ötüşü mü? :: 🐳 Balinaların şarkısını anlamak / 🐦 Kuşların ötüşünü anlamak
Timsahlı nehir mi, yılanlı orman mı? :: 🐊 Timsahlı bir nehri kanoyla geçmek / 🐍 Yılanlı bir ormanı yürüyerek geçmek
Otçul dinozor mu, mamut mu? :: 🦕 Otçul bir dinozoru evcilleştirmek / 🦣 Bir mamutu evcilleştirmek
Yaşlı köpek mi, yavru kedi mi? :: 🐾 Barınaktan yaşlı bir köpek sahiplenmek / 🐱 Sokaktan yavru bir kedi sahiplenmek
Tilki kurnazlığı mı, su samuru neşesi mi? :: 🦊 Tilki kadar kurnaz olmak / 🦦 Su samuru kadar oyuncu olmak
Kedini anlamak mı, köpeğine kendini anlatmak mı? :: 🐱 Kedinin söylediği her şeyi anlamak / 🐶 Köpeğinin senin söylediğin her şeyi anlaması
Köpek balığı mı, ayı mı? :: 🦈 Köpek balığıyla 1 dakika aynı havuzda / 🐻 Ayıyla 1 dakika aynı odada
Sokak hayvanları mı, tükenen bir tür mü? :: 🐾 Bütün sokak hayvanlarına yuva bulmak / 🌍 Nesli tükenmek üzere olan bir türü kurtarmak
Tekrarcı papağan mı, taklitçi maymun mu? :: 🦜 Her duyduğunu tekrarlayan bir papağan / 🐒 Her yaptığını taklit eden bir maymun
Doğaya dönen aslan mı, yanındaki köpek mi? :: 🦁 Bir aslan yavrusunu büyütüp doğaya bırakmak / 🐕 Bir köpeği ömür boyu yanında tutmak
Karınca gücü mü, çekirge sıçrayışı mı? :: 🐜 Karınca gibi kendi ağırlığının 50 katını taşımak / 🦗 Çekirge gibi boyunun 20 katı zıplamak
Yunus zekâsı mı, köpek sevgisi mi? :: 🐬 Yunus kadar akıllı bir evcil hayvan / 🐶 Sıradan ama sana tapan bir köpek
Kangal mı, vahşi kurt mu? :: 🐕 Bir Kangal'ın sahibi olmak / 🐺 Vahşi bir kurdun güvenini kazanmak
Kedi günü mü, köpek günü mü? :: 🐈 Bir günlüğüne kendi evinde kedi olmak / 🐕 Bir günlüğüne kendi evinde köpek olmak
Evde yılan mı, tarantula mı? :: 🐍 Evde yılan beslemek / 🕷️ Evde tarantula beslemek
Doğada kutup ayısı mı, kaplan mı? :: 🐻‍❄️ Kutup ayısını doğada görmek / 🐅 Kaplanı doğada görmek`},

{id:"nostalji", name:"Çocukluk ve Nostalji", em:"🪁", h:300, heads:["Çocukken hangisi?","Eski günler","Hangisini özledin?"], q:`
Uçurtma mı, bisiklet mi? :: 🪁 Uçurtma uçurmak / 🚲 Bisiklet sürmek
Saklambaç mı, yakalamaca mı? :: 🙈 Saklambaç / 🏃 Yakalamaca
Sabah çizgi filmi mi, akşam masalı mı? :: 📺 Sabah çizgi filmleri / 🌙 Akşam masalları
Bakkal şekeri mi, dondurmacının sesi mi? :: 🍭 Bakkaldan şeker almak / 🍦 Dondurmacının sesini duymak
Sokakta top mu, ip mi? :: ⚽ Sokakta top oynamak / 🪢 İp atlamak
Okulun ilk günü mü, karne günü mü? :: 🎒 Okulun ilk günü / 📜 Karne günü
Eski oyuncağın mı, bilinmeyen fotoğraflar mı? :: 🧸 En sevdiğin oyuncağı geri bulmak / 📷 Hiç görmediğin çocukluk fotoğraflarını bulmak
Atari salonu mu, internet kafe mi? :: 🕹️ Atari salonu / 💿 İnternet kafe
Kaset mi, radyo mu? :: 📼 Kasetten müzik dinlemek / 📻 Radyodan şarkı kaydetmek
Anneannede yaz mı, yaz kampı mı? :: 🏡 Yaz tatilini anneannende geçirmek / ⛺ Yaz kampına gitmek
Beslenme çantası mı, kantin mi? :: 🧃 Beslenme çantası / 🥪 Kantin sırası
Kokulu silgi mi, misket mi? :: ✏️ Kokulu silgi koleksiyonu / 🔮 Misket koleksiyonu
Su birikintisi mi, kar tatili mi? :: 🌧️ Yağmurda su birikintilerine basmak / ❄️ Kar tatili haberini almak
Ev telefonu mu, kapıya gelmek mi? :: 📞 Ev telefonuyla arkadaşını aramak / 🚪 Kapısını çalıp oyuna çağırmak
Doğum günü mü, bayram sabahı mı? :: 🎂 Çocukluk doğum günü partine dönmek / 🎆 Çocukluk bayram sabahına dönmek
Anne kurabiyesi mi, nine gözlemesi mi? :: 🍪 Annenin kurabiyesi / 🥞 Büyükannenin gözlemesi
İlk oyun mu, ilk film mi? :: 🎮 Çocukken oynadığın ilk oyunu yeniden oynamak / 🎬 Çocukken izlediğin ilk filmi yeniden izlemek
Mum ışığı mı, yorgan altı feneri mi? :: 🕯️ Elektrikler kesilince mum ışığında oturmak / 🔦 Yorgan altında fenerle kitap okumak
Mektup mu, hatıra defteri mi? :: 💌 Arkadaşına mektup yazmak / 📒 Hatıra defteri doldurmak
Kaptanlık mı, son gol mü? :: 🧢 Mahalle maçında kaptan olmak / 🥅 Mahalle maçında son golü atmak
İlkokula dönüş mü, hayalindeki meslek mi? :: 🧠 Bugünkü aklınla ilkokula dönmek / 🚀 Çocukluk hayalindeki mesleği yapmak
Çocukluk evin mi, çocukluk arkadaşların mı? :: 🏠 Çocukluk evine bir günlüğüne dönmek / 👫 Çocukluk arkadaşlarınla bir gün yine çocuk olmak
Yılan oyunu mu, oyun CD'si mi? :: 📟 Yılan oyunlu eski tuşlu telefon / 💿 Bilgisayardaki ilk oyun CD'n
Bayram harçlığı mı, yılbaşı çekilişi mi? :: 🪙 Bayram harçlığı toplamak / 🎁 Yılbaşı çekilişinde hediye beklemek`}
];

const MORE = {};

/* Maddi değişiklikler: ana sitede eski cevaplar yeni seçeneklere taşınmaz.
   RAW, mevcut oda soru arşivinin ve diğer tüketicilerin gönderilmiş bazıdır. */
const MAIN_POLL_REVISIONS = {
  okul20: {
    id: "okul20-r2",
    replaces: ["Patron hakkındaki mesajı yanlışlıkla patrona atmak", "Toplantıda mikrofonun açık kaldığını fark etmemek"],
    title: "Tek proje mi, dört küçük görev mi?",
    choices: ["📐 Konuyu sen seç; dönem notun tek projeden gelsin", "🗂️ Konuları öğretmen seçsin; dönem notun dört küçük göreve bölünsün"]
  },
  yasam17: {
    id: "yasam17-r2",
    replaces: ["Günde 4 saat uyuyup hiç yorulmamak", "Günde 10 saat uyumak zorunda olmak"],
    title: "Az uyku mu, esnek saat mi?",
    choices: ["🌙 Her gece 20.00–00.00 arasında 4 saat uyuyup dinç kalkmak", "🌤️ Başlangıç saatini seçip 10 saat uyuyarak dinç kalkmak"]
  }
};

// Konu sırasına bağlı kalmadan sürümlü metin güncellemeleri.
const POLL_20261229 = {
"guc0":["Kaçış için hangi gücü seçersin?","Yürüme hızında ama sınırsız uçmak","Günde üç kez birer dakika görünmez olmak",""],
"guc2":["Zamanı nasıl yönetmek isterdin?","Günde bir kez on dakika durdurmak","Günde bir kez beş dakika geri almak",""],
"guc5":["Bir saatliğine hangisini kazanmak isterdin?","Bir binayı kaldıracak güç","Bir dilin tamamını öğrenecek zihin",""],
"guc7":["Bir görüşmede hangi yeteneğin olsun?","Sana söylenen her yalanı fark etmek","Anlatmak istediğini yanlış anlaşılmadan aktarabilmek",""],
"guc11":["Rüyanda kimin yönetmen olmasını istersin?","Bir arkadaşınla ortak bir rüya görmek","Kendi rüyanı tek başına yönetmek",""],
"guc18":["Başkalarının görüşlerini ne kadar bilmek istersin?","Hakkında konuşulanları ayda bir kez dinlemek","Yılda bir kez birinin seninle ilgili düşüncelerini öğrenmek",""],
"guc21":["Hangi kaybı geri alabilmek isterdin?","Kaybolan eşyalarını anında bulmak","Unuttuğun anıları tüm ayrıntılarıyla hatırlamak","🔎🧠"],
"para5":["İki teklif de temel giderlerini karşılıyor. Hangisini seçersin?","Sevdiğin işte giderlerinden sonra ayda 5 bin TL kalsın","Sevmediğin işte giderlerinden sonra ayda 40 bin TL kalsın",""],
"para7":["İkramiyeyi kazandın. İlk gün ne yaparsın?","Ailene haber verirsin","Planını yapana kadar kimseye söylemezsin",""],
"para8":["Başkasından sana geri ödeme yok. Hangi kartı seçersin?","Her ay başkalarının ihtiyaçlarına 500 bin TL","Her ay kendi ihtiyaçlarına 50 bin TL",""],
"para9":["İkisini birlikte alamıyorsun. Hangisini seçersin?","İstediğin üniversitede öğrenim ve yaşam giderlerini karşılayan burs","Bugün kullanabileceğin 2 milyon TL",""],
"para10":["Bir arkadaşınla 2 milyon TL kazandınız. İkiniz de kabul ederseniz hangi paylaşım olsun?","Kişi başı kesin 1 milyon TL","Yazı turayla birinize 2 milyon TL, diğerine sıfır",""],
"para15":["Aynı aylık bütçeyle hangi hayatı seçersin?","Küçük bir evin taksidini ödeyip 15 yıl sonra sahibi olmak","Kirada kalıp aradaki farkla her yıl bir ay gezmek",""],
"para16":["Beş yıllık iş teklifi geldi. Hangisini seçersin?","Uzakta yaşayıp 5 yılda 10 milyon TL biriktirmek","Dostlarınla aynı şehirde kalıp 5 yılda 2 milyon TL biriktirmek",""],
"para18":["İki tutarın da bugünkü alım gücü korunuyor. Hangisini alırsın?","Bugün 1 milyon TL","Beş yıl sonra 2 milyon TL",""],
"para21":["Önünde iki yıllık bir karar var. Hangisini seçersin?","Birikiminin yarısıyla kendi işini denemek","Aynı maaşla mevcut işine devam etmek",""],
"zaman6":["Geçmişte bir yıl geçireceksin. Hangi hayatı seçersin?","Sarayda yoğun ders programıyla yetişen bir şehzade","Köyde ailesinin çiftliğini yöneten bir genç",""],
"zaman18":["Çocukluğuna dönebilirsin. Hangisini seçersin?","Bugünü hatırlamadan çocukluğumu yeniden yaşamak","Bugünkü aklımla çocukluğumda tek bir gün geçirmek",""],
"zaman23":["Sana on yıl hediye ediliyor. Nasıl kullanırsın?","Geçmişteki on yılı başka seçimlerle yeniden yaşamak","Gelecekte on yıl daha yaşamak",""],
"yemek1":["Öğle yemeklerin bir ay ücretsiz. Hangi kuralı kabul edersin?","Her gün seçtiğin aynı menü","Her gün önceden bilmediğin farklı bir menü",""],
"yemek10":["Hangi mutfak becerisi sende olsun?","Ailene ait bütün tarifleri ölçüsüz yapabilmek","Tattığın her restoran yemeğinin tarifini çıkarabilmek",""],
"yemek17":["Aynı malzemelerle hazırlanmış iki tavadan hangisi senin?","Soğanlı menemen","Soğansız menemen",""],
"yemek23":["Bir haftalık lezzet turu kazandın. Rotan ne olsun?","Yedi şehirde aynı yemeğin farklı yorumları","Tek şehirde yedi farklı yöresel yemek",""],
"yasam1":["Bir yıl boyunca hangisinden vazgeçmek daha kolay?","Akıllı telefon kullanmaktan","Tatlı ve şekerli içeceklerden",""],
"yasam13":["Aynı kira ve aynı semtte hangisini seçersin?","Ailenle geniş bir evde yaşamak","Tek başına küçük bir stüdyoda yaşamak",""],
"yasam23":["Mesajlarını nasıl takip etmek istersin?","Bildirimler kapalıyken dilediğin an bakmak","Tüm mesajları günde iki kez topluca almak","📵📬"],
"oyun0":["İş ve okul dışında oyun için tek cihazın kalacak. Hangisi?","Telefon","Bilgisayar",""],
"oyun11":["Yeni telefonuna yalnız bir arşiv aktarılacak. Hangisi?","Kaydettiğin web sayfaları","Yıllardır biriktirdiğin oyun kayıtları","🔖🎮"],
"oyun19":["Oyunda tek bir bilgi herkese açık olacak. Hangisi?","Toplam oyun süren","Kaybettiğin maçların tekrarları","⏱📺"],
"oyun22":["Aynı bütçeyle nasıl bir oyun gecesi seçersin?","Kulaklıkla tek kişilik korku oyunu","Dört arkadaşla aynı ekranda parti oyunu",""],
"eglence14":["Final bölümünü nasıl izlersin?","Bu akşam ama son sahneyi önceden öğrenerek","Bir ay sonra hiçbir sürprizi kaçırmadan",""],
"eglence19":["Dolu salonda iki yer kaldı. Hangisi daha az rahatsız eder?","Yanındaki kişinin sık sık konuşması","Yanındaki kişinin sürekli telefon ekranına bakması",""],
"spor6":["Hangi spor kariyerini isterdin?","On beş sezon boyunca düzenli ilk 11","Beş sezon boyunca ligin en büyük yıldızı",""],
"spor18":["Bir yıl hazırlık ve uzman ekip desteğiyle hangi hedefi seçerdin?","Everest’e tırmanmak","İstanbul Boğazı’nı yüzerek geçmek",""],
"spor23":["Haftada üç saat ayırabiliyorsun. Nasıl kullanırsın?","Altı gün yarımşar saat yürüyüş","Üç gün birer saat kuvvet antrenmanı",""],
"seyahat3":["Aynı rotayı nasıl gezmek istersin?","Kendi programımla tek başıma","Sabit programla on kişilik bir grupla",""],
"seyahat19":["Tatil arkadaşınla planlarınız uyuşmadı. Ne yaparsın?","Aynı şehirde kalıp günleri ayrı geçiririm","İki farklı şehre birlikte gider, sırayla plan yaparım","🏙🚂"],
"ikilem6":["Masal dünyasında hangi görevi üstlenirsin?","Avucuna sığan yüz fili kaybetmeden taşımak","Fil büyüklüğünde tek bir karıncayı yönlendirmek",""],
"ikilem8":["Bir haftalık ada tatilinde hangisini seçersin?","Sevdiklerinle internetsiz bir ev","Tek başına internetli bir ev",""],
"ikilem9":["Evrenle ilgili hangi keşif senin olsun?","En büyük sırrı öğrenmek ama anlatamamak","Küçük bir keşfi bütün dünyayla paylaşmak","🔑🌍"],
"ikilem12":["İki ömürden hangisini seçersin?","Yaşlanarak 150 yıl yaşamak","30 yaşındaki bedeninle 80 yıl yaşamak",""],
"ikilem18":["Uzun bir tren yolculuğunda tek hakkın var. Hangisi?","Geniş koltuk ve panoramik pencere","Penceresiz özel yataklı kabin","💺🛏"],
"ask0":["Duygularını ifade etmek için hangisini seçersin?","Yüz yüze konuşup hemen yanıt almak","Bir mektup bırakıp cevabını beklemek","💬💌"],
"ask12":["İlişkinde hangi uyum sana daha çok kolaylık sağlar?","Sevdiğin kişinin ailenle iyi anlaşması","Sevdiğin kişinin arkadaş çevrenle iyi anlaşması",""],
"ask16":["Birlikte gezi planlarken nasıl haberleşirsiniz?","Ortak bir takvim kullanarak","Her akşam kısa bir telefon görüşmesiyle","📅📞"],
"okul11":["Masraflar eşit ve iki okulun eğitimi aynı. Hangisini seçersin?","Başka bir ülkede yeni bir çevre kurmak","Yaşadığın şehirde mevcut çevreni korumak",""],
"okul14":["Haftada 30 saat dersin var. Programın nasıl olsun?","Beş gün altışar saat","Altı gün beşer saat","📅📚"],
"okul21":["İş ilanında tek bir ek bilgi görebilirsin. Hangisi?","Pozisyonun maaş aralığı","Ekibin gerçek haftalık çalışma süresi","💵⏰"],
"turkiye9":["Aynı yemeğin iki tarifi var. Sofraya hangisini çıkarırsın?","Ailende kuşaktan kuşağa aktarılan tarif","Yöresinde bir ustadan öğrendiğin tarif",""],
"turkiye14":["Kahvehanede son bir saat. Hangisini seçersin?","Tek rakiple beş el tavla","Dört kişilik masada bir tur okey",""],
"turkiye23":["Sınav sonucunu ilk kiminle kutlamak istersin?","Evde ailemle","Dışarıda arkadaşlarımla","🏠🎉"],
"fantastik6":["Dileklerinden vazgeçemezsin. Hangi anlaşmayı seçersin?","Üç dilekten rastgele biri tersine gerçekleşsin","Tek dileğin tam istediğin gibi gerçekleşsin",""],
"fantastik18":["Dost canlısı uzaylılarla ilk buluşma nerede olsun?","Kendi şehrinde bir günlük ziyaret","Onların gemisinde bir günlük yolculuk",""],
"vicdan0":["Yerde bulduğun cüzdanın sahibi ödül teklif etti. Ne yaparsın?","Teşekkür edip ödülü kabul ederim","Ödülü bir öğrenciye vermesini öneririm","👛🎓"],
"vicdan3":["Sınavdan önce arkadaşın senden son bir saatini istiyor. Ne yaparsın?","Ona konu anlatıp kendi tekrarımı kısaltırım","Kendi notlarımı verip tek başıma çalışırım",""],
"vicdan4":["Kasadaki hata yüzünden on kişi bekliyor. Sıran geldi. Ne yaparsın?","Az ürünü olan iki kişiye sıramı veririm","Sırayı bozmadan alışverişimi tamamlarım","🛒🧾"],
"vicdan5":["Apartmanda tek boş park yeri var. Nasıl kullanalım?","Her hafta başka bir daireye ayıralım","Her gün ilk gelene bırakalım","📅🚗"],
"vicdan6":["Grup çalışmasında bir kişi işi yetiştiremedi. Teslime bir saat var. Ne önerirsin?","Ek süre isteyip puan kaybını kabul etmek","Kalan işi paylaşarak hemen tamamlamak",""],
"vicdan8":["Kulübe temsilci seçiyorsun. İki aday da dürüst. Kimi seçersin?","Ekibi çok iyi tanıyan yeni üye","Başka kulüplerde deneyimli bir yönetici",""],
"vicdan10":["Mahallede hayvanlar için tek proje yapılacak. Hangisine oy verirsin?","Gezici veteriner hizmeti","Geçici bakım alanı","🩺🏠"],
"vicdan14":["Arkadaşın ilk sahne denemesinden yeni indi. Önce ne söylersin?","Bir sonraki gösteri için somut bir öneri","En başarılı bulduğum sahneyi",""],
"vicdan16":["Ortak bütçe bir işe yetiyor. Apartmanda önce hangisi yapılsın?","Herkesin faturasını azaltacak yalıtım","Herkesin kullanacağı ortak çalışma alanı","🏢📚"],
"vicdan18":["Kardeşin yarışmada senin rekorunu kırdı. Ödülü nasıl verirsin?","Herkesin önünde sürpriz yaparım","Baş başa kutlayıp hediyesini veririm","🏆🎁"],
"vicdan20":["Bir aile tarifini yarışmaya sokacaksın. Kimin adıyla katılırsın?","Tarifi öğreten büyüğümle birlikte","Bütün aileyi temsil eden bir ekip adıyla","👩👪"],
"vicdan22":["Tamamı bağışlanacak bir ödül kazandın. Nasıl dağıtırsın?","Tek öğrencinin dört yıllık bursu","Dört öğrencinin birer yıllık bursu","🎓📚"],
"utanc4":["Önemli bir toplantının sonunda hangisini fark etmek seni daha çok utandırır?","Gömleğini yanlış iliklediğini","Ayakkabılarının farklı çiftlerden olduğunu","👔👞"],
"utanc19":["Aile grubunda hangisini yanlışlıkla paylaşmak seni daha çok utandırır?","Kendi kendine prova ettiğin konuşmayı","Şarkı söylerken çektiğin videoyu","🎙🎤"],
"hayvan9":["Doğa belgeselinde uzaktan hangi sahneyi çekmek istersin?","Nehir kıyısında bekleyen timsahı","Göç yolundaki antilop sürüsünü","🐊🦌"],
"hayvan17":["Bir yıl boyunca hangi projeye destek olmak istersin?","Yaban hayvanlarının yaşam alanını korumak","Barınaktaki köpeklere yuva bulmak",""],
"hayvan22":["Bir doğa merkezinde hangi canlıyı camın ardından izlersin?","Bir yılanın deri değiştirmesini","Bir örümceğin ağ örmesini","🐍🕷"],
"nostalji13":["Bir akşamlığına geri gelse hangisini kullanırsın?","Ev telefonuyla uzun bir sohbet","Arkadaşına el yazısıyla mektup","☎✉"],
"nostalji20":["İlkokuluna bir saatliğine döneceksin. Nereye gidersin?","En sevdiğin öğretmenin dersine","Eski arkadaşlarının teneffüsüne","📚⚽"],
"ask23":["Özel bir günde uzak kaldınız. Hangisini tercih edersin?","Aynı anda görüntülü görüşmeyle kutlamak","Bir ay bekleyip yüz yüze kutlamak","📱🎁"],
"ask19":["Sevdiğin kişi başka bir şehirde işe başladı. Nasıl görüşürsünüz?","Her hafta sonu birkaç saatliğine","Ayda bir kez dört gün boyunca","🚆📅"],
"ikilem10":["Bir ay boyunca hangi görsel kısıtlamayı seçerdin?","Kendini aynada ve fotoğraflarda görememek","Yeni fotoğraf ve video çekememek","🪞📸"],
"ikilem15":["Bir filmi ikinci kez izlerken hangi yeteneğin olsun?","İlk izleyişte kaçırdığın bütün ipuçlarını fark etmek","Filmi tamamen unutup ilk kez izliyormuş gibi olmak",""],
"turkiye7":["Akraba sofrasında bütün akşam hangi sohbeti dinlersin?","Çocukken yaptığın yaramazlıkları","Ailenin eski yolculuk hikâyelerini","🧸🚗"],
"turkiye11":["Ailenden tek bir meslek tavsiyesi alacaksın. Hangisi olsun?","İyi yaptığın işi seç","Her sabah hevesle gideceğin işi seç","🎯☀"],
"turkiye16":["Altı saatlik otobüs yolculuğunda toplam mola süresi aynı. Ne seçersin?","Üç kez yirmişer dakika mola","İki kez otuzar dakika mola",""],
"vicdan1":["Arkadaşın sürpriz kutlamasının ipucunu buldu. Ne yaparsın?","Sürprizi açıklayıp hazırlığa onu da katarım","Sürprizin ayrıntılarını kutlama gününe saklarım","🎊🎁"],
"vicdan9":["Bir arkadaşın ortak projenizde isminin geçmesini istemiyor. Ne önerirsin?","Bütün ekibi tek bir adla tanıtmayı","Onun tercihiyle yalnızca diğer isimleri yazmayı","🤝📜"],
"vicdan17":["Arkadaşının sahneye çıkmasına beş dakika var. Düzeltebileceği küçük bir hatayı ne zaman söylersin?","Çıkmadan önce, düzeltme şansı varken","Gösteri bitince, dikkatini dağıtmadan","🎭⏳"],
"oyun10":["Bir ay boyunca eğlence için hangi hizmeti seçersin?","Yalnızca kısa videolardan oluşan bir platform","Yalnızca uzun belgesellerden oluşan bir platform","📱📺"]
};
