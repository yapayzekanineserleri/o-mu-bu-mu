/* Konu anketleri. Satır: [Başlık :: ]emoji seçenek / emoji seçenek
   Kasım 2026 kürasyonu: basit tercih soruları kaldırıldı, her soru gerçek bir ikilem. */
const RAW = [
{id:"guc", name:"Süper Güçler", em:"⚡", h:265, heads:["Tek bir hakkın var","Hangi gücü isterdin?","Bedeli var, seç"], q:`
🕊️ Uçabilmek, ama sadece yürüme hızında / 🫥 Görünmez olabilmek, ama sadece nefesini tuttuğun sürece
💭 Herkesin düşüncesini duymak, kapatamadan / 🔮 Geleceği görmek, ama değiştirememek
⏸️ Zamanı durdurabilmek, ama o sırada sen yaşlanmaya devam edersin / ⏪ Günde bir kez son 5 dakikayı geri alabilmek
✨ Dokunduğun taşı altına çevirmek / 🤲 Dokunduğun hastayı iyileştirmek
🌀 Işınlanabilmek, ama sadece daha önce gittiğin yerlere / 🗣️ Dünyadaki bütün dilleri konuşabilmek
💪 Sınırsız güç / 🧠 Sınırsız zekâ
🌙 Bir daha hiç uyumaya ihtiyaç duymamak / 🍽️ Bir daha hiç yemeye ihtiyaç duymamak
🤥 Her yalanı anında anlamak / 🎤 Herkesi söylediğine ikna edebilmek
🍀 Her zaman şanslı olmak / 🛡️ Hiçbir şeyden zarar görmemek
🪞 Kendini kopyalayabilmek, ama kopyanın yaptığı her şeyden sen sorumlusun / 🐜 İstediğin boyuta küçülüp büyüyebilmek
🦎 Her yaran anında iyileşir, ama acıyı yine hissedersin / 🧬 Hiç acı hissetmezsin, ama yaraların normal iyileşir
💤 Başkalarının rüyalarına girebilmek / 🎬 Kendi rüyalarını istediğin gibi yönetebilmek
🎨 Çizdiğin her şey gerçek olur, ama çizim yeteneğin aynı kalır / 📖 Yazdığın her şey gerçek olur, ama günde sadece 10 kelime
Güç bir günlüğüne senin :: 🦸 Herkesin tanıdığı bir kahraman olmak / 🦹 Kimsenin bilmediği gizli bir kahraman olmak
📚 Okuduğun her şeyi ezberlemek / 🎹 Gördüğün her beceriyi anında öğrenmek
🐾 Hayvanlarla konuşabilmek / 👶 Bebeklerin ne istediğini anında anlayabilmek
🧲 Eşyaları zihninle oynatmak, ama sadece 1 kilodan hafifleri / 🧱 Duvarların içinden geçmek, ama kıyafetlerin geçemiyor
🌦️ Havayı kontrol etmek, ama sadece bulunduğun sokakta / 🌱 Dokunduğun bitkiyi saniyede büyütmek
👂 Hakkında yapılan bütün konuşmaları duymak / 👁️ Herkesin senin hakkında ne düşündüğünü görmek
↩️ Hayatında tek bir kararı geri almak / 🎲 Gelecekle ilgili tek bir soruya kesin cevap almak
🔋 Dokunduğun her cihazı şarj etmek / 📶 Gittiğin her yerde bedava ve hızlı internet
🔎 Kaybettiğin her şeyi anında bulmak / 🔑 Her kilidi açabilmek
🧭 Bir daha asla kaybolmamak / ⏰ Bir daha asla geç kalmamak
♾️ Ölümsüz olmak, ama sevdiklerin değil / ⏳ Sevdiklerinle birlikte normal bir ömür`},

{id:"para", name:"Para ve Servet", em:"💰", h:145, heads:["Hangisini alırdın?","Kasa açıldı","Kararını ver"], q:`
🪙 30 gün boyunca her gün ikiye katlanan 1 kuruş / 💼 Hemen şimdi 1 milyon lira
👴 Gelecekteki hâlinle 1 saat konuşmak / 💵 Hemen şimdi 1 milyon lira
🏠 Hayalindeki ev, ama hiç taşınamazsın / ✈️ Evin yok, ama ömür boyu bedava seyahat
💰 Zengin ama kimsenin tanımadığı biri olmak / 🌟 Ünlü ama orta hâlli biri olmak
📅 Ömür boyu her ay garanti 100 bin lira / 🎰 Yarı yarıya ihtimalle 100 milyon lira
👔 Çok sevdiğin işte az maaş / 💸 Hiç sevmediğin işte çok maaş
🏝️ 40 yaşında emekli olup sade yaşamak / 🏙️ 65 yaşına kadar çalışıp lüks yaşamak
🎁 Büyük ikramiyeyi ailenle paylaşmak / 🤫 Kimseye söylemeden saklamak
💳 Limitsiz kart, ama sadece başkaları için harcayabilirsin / 💵 Ayda 50 bin lira, sadece kendin için
🎓 Bedavaya dünyanın en iyi üniversitesi / 🧳 Okumadan, hemen 2 milyon lira
🤝 Parayı en yakın arkadaşınla yarı yarıya bölüşmek / 🎲 Yazı tura atıp hepsini birinizin alması
🌍 Bir yıl dünyayı gezmek / 🏡 O parayla ev peşinatı yatırmak
🛒 Marketteki her şey bedava, ama 5 dakikan var / 🏬 Tek bir mağaza bedava, 1 saatin var
💼 Miras kalan aile şirketini yönetmek / 🧭 Satıp kendi yolunu çizmek
🏘️ Zengin olup eski mahallende kalmak / 🏙️ Zengin olup yepyeni bir şehre taşınmak
🔑 Ev alıp 20 yıl kredi ödemek / 🧳 Hep kirada oturup parayı gezmeye harcamak
💸 10 milyon lira, ama en yakın arkadaşınla bir daha hiç konuşamazsın / 🫂 Para yok, arkadaşın yanında
🧾 Bütün borçlarının bir anda silinmesi / 💰 Borçların kalsın, eline 2 milyon lira geçsin
📉 Bugün 1 milyon lira / 📈 10 yıl sonra 10 milyon lira
👨‍👩‍👧 Bütün aileni ömür boyu rahat ettirmek, sen orta hâlli kalırsın / 🚀 Sadece sen çok zengin olursun
🍀 Piyango çıksın ama herkes duysun / 🤐 Yarısı kadar çıksın ama kimse bilmesin
🏢 Her şeyini riske atıp kendi işini kurmak / 🧑‍💼 Garanti maaşlı işinde kalmak
🛍️ Bir yıl istediğin her şeyi almak, sonra sıfıra dönmek / 🪙 Bir yıl hiçbir şey almamak, sonunda 1 milyon lira
🎁 Mirasla gelen büyük bir servet / 🧗 Sıfırdan, kendi emeğinle kazanılmış orta hâlli bir hayat`},

{id:"zaman", name:"Zaman ve Tarih", em:"⏳", h:35, heads:["Zaman makinesi hazır","Tarih seni çağırıyor","Hangisini yaşardın?"], q:`
⏮️ Geçmişe gidip tek bir şeyi değiştirmek / ⏭️ Geleceğe gidip sadece izlemek
🕌 1453'te İstanbul'un fethini izlemek / 🌕 1969'da Ay'a inişi izlemek
🦕 Dinozorları canlı görmek / 🛸 3000 yılını görmek
📖 Yanmadan önce İskenderiye Kütüphanesi'ni gezmek / 🗿 Piramitlerin yapılışını izlemek
🧸 Çocukluğuna 1 günlüğüne dönmek / 🔮 Yaşlılığını 1 günlüğüne görmek
💌 10 yıl önceki kendine mektup yollamak / 📬 10 yıl sonraki kendinden mektup almak
👑 Beş abisi olan bir şehzade olarak doğmak / 🌾 Bir çiftçi ailesinin tek çocuğu olarak doğmak
100 yıl dondurulmak, %100 başarılı :: 🧊 İsterdim / 🌅 İstemezdim
Tarihi değiştirme şansın var :: ✏️ Tek bir olayı değiştirmek / 👀 Hiçbir şeye dokunmadan sadece izlemek
🗓️ 100 yıl öncesinde bir hafta yaşamak / 🛰️ 100 yıl sonrasında bir hafta yaşamak
📸 Geçmişten tek bir fotoğraf çekip getirmek / 🎁 Geçmişe tek bir eşya bırakmak
🏺 Göbeklitepe'yi yapanlarla tanışmak / 🐎 Truva atının şehre alındığı günü görmek
🧪 Dünyayı değiştiren buluşu yapıp adının unutulması / 🗺️ Küçük bir keşif yapıp adının tarihe geçmesi
🧠 Bugünkü bilginle 500 yıl öncesine gitmek / 🔭 500 yıl sonrasına gidip hiçbir şey anlamamak
🤠 Vahşi Batı'da şerif olmak / 🏴‍☠️ Karayipler'de korsan olmak
🏰 Osmanlı sarayında bir gün geçirmek / 🏛️ Antik Roma senatosunda bir gün geçirmek
🔁 Hayatının en güzel gününü bir kez daha yaşamak / 🧽 Hayatının en kötü gününü hafızandan silmek
👵 Atalarından biriyle bir saat konuşmak / 👶 Torununun torunuyla bir saat konuşmak
⏪ 10 yaşına dönmek, bildiklerini unutarak / 🧳 Hiç dönmemek, bildiklerinle yoluna devam etmek
📻 Televizyonun olmadığı yıllarda yaşamak / 🤖 Robotların her işi yaptığı yıllarda yaşamak
🕊️ Bir savaşı önlemek, ama kimse bilmeyecek / 🏆 Bir savaşı kazanmak ve kahraman ilan edilmek
🎼 Mozart'ı canlı dinlemek / 🎨 Leonardo da Vinci'yi çalışırken izlemek
🎻 1800'lerde bir baloda dans etmek / 🕺 1970'lerde bir diskoda dans etmek
🔙 Gençliğini baştan yaşamak / ➕ Bugünden sonrasına 10 yıl ekstra ömür`},

{id:"yemek", name:"Yemek ve Sofra", em:"🍽️", h:18, heads:["Sofra kuruldu","Ömür boyu kararı","Hangisine katlanırdın?"], q:`
🍫 Ömür boyu tatlı yememek / 🧂 Ömür boyu tuzlu atıştırmalık yememek
🍽️ Ömür boyu tek bir yemek yemek / 🎲 Her öğün ne çıkacağını bilmemek
👨‍🍳 Hiç yemek yapmamak, ama bulaşık hep sende / 🧽 Her gün yemek yapmak, ama bulaşık yok
🌶️ Her yemeğin çok acı olması / 🍬 Her yemeğin hafif tatlı olması
🧄 Bir ay her gün çiğ sarımsak / 🧅 Bir ay her gün çiğ soğan
🍵 Ömür boyu çaysız yaşamak / ☕ Ömür boyu kahvesiz yaşamak
🥙 Bir yıl her gün döner / 🍕 Bir yıl her gün pizza
🌍 Ömür boyu sadece Türk mutfağı / 🌐 Ömür boyu Türk mutfağı hariç her şey
🧊 Bütün içeceklerin ılık olması / 🍲 Bütün yemeklerin soğuk olması
🍞 Bir yıl ekmeksiz / 🍝 Bir yıl pilavsız ve makarnasız
👵 Anneannenin bütün tariflerini kusursuz yapabilmek / 👨‍🍳 Dünyanın en iyi restoranında şef olmak
🛻 Seyyar arabada efsane bir lezzet / 🥂 Lüks restoranda tadı ortalama bir yemek
🍳 Kahvaltıyı ömür boyu kaçırmak / 🌙 Akşam yemeğini ömür boyu kaçırmak
🥗 Ömür boyu sağlıklı ama sıradan yemekler / 🍟 Ömür boyu lezzetli ama zararlı yemekler
🍽️ Misafirlikte sevmediğin yemeği bitirmek / 🙊 Sevmediğini ev sahibine kibarca söylemek
🥄 Bir yıl kaşıksız yaşamak / 🍴 Bir yıl çatalsız yaşamak
🍬 Şekeri tamamen bırakmak / ☕ Kafeini tamamen bırakmak
🧅 Menemen soğanlı / 🍅 Menemen soğansız
🍖 Mangalda bütün eti sen pişirirsin, sona kalanı yersin / 🪑 Hiçbir şey yapmazsın, en güzel parçalar senin ama herkes söylenir
🥘 Her gün anne yemeği / 🍾 Ayda bir dünyanın en iyi restoranı
👅 Yemek yapmayı çok sevip hiç becerememek / 😐 Çok iyi yapıp hiç sevmemek
🌶️ Acı biber yeme yarışmasına katılmak / 🍋 Limon ısırma yarışmasına katılmak
🍉 Yazın bir daha hiç karpuz yememek / 🍜 Kışın bir daha hiç sıcak çorba içmemek
🔁 Aynı yemeği bir hafta boyunca üç öğün / 🧪 Bir hafta boyunca sadece hiç tatmadığın yemekler`},

{id:"yasam", name:"Yaşam Tarzı", em:"🏡", h:195, heads:["Tarzın hangisi?","Ömür boyu","Hayat senden ne istiyor?"], q:`
🏙️ Şehrin tam ortasında küçük bir daire / 🏡 Şehirden 2 saat uzakta bahçeli bir ev
📵 Bir yıl telefonsuz yaşamak / 🍭 Bir yıl şekersiz yaşamak
🌅 Her gün 05.00'te kalkıp çok verimli olmak / 🌃 Öğlen kalkıp gece yarısından sonra yaşamak
🧳 Az eşyayla sade yaşamak / 🗃️ Her anıyı saklayıp biriktirmek
👕 Her gün aynı kıyafeti giymek / 👗 Bir kıyafeti sadece bir kez giyebilmek
🧘 Bir hafta tam sessizlik / 🗣️ Bir hafta hiç susmamak
🌧️ Hep yağmurlu bir şehirde yaşamak / 🏜️ Hep güneşli bir çöl kasabasında yaşamak
🕰️ Her yere 1 saat erken gitmek / ⏰ Her yere 10 dakika geç kalmak
🏠 Küçük ev, harika komşular / 🏰 Büyük ev, çekilmez komşular
🛏️ Çok rahat yatak ama kötü yastık / 🪨 Sert yatak ama mükemmel yastık
📝 Her şeyi listeyle planlayarak yaşamak / 🌊 Her şeyi akışına bırakmak
🧹 Her gün 10 dakika temizlik / 🧼 Haftada bir gün baştan sona temizlik
🌍 Her 2 yılda bir başka ülkede yaşamak / 🏡 Ömür boyu aynı evde yaşamak
👨‍👩‍👧‍👦 Kalabalık bir ailenin içinde yaşamak / 🧍 Tamamen tek başına yaşamak
📱 Sosyal medyanın hayatından tamamen çıkması / 📺 Dizi ve filmlerin hayatından tamamen çıkması
☀️ Sonsuza kadar yaz / ❄️ Sonsuza kadar kış
🛋️ Hafta sonu evden hiç çıkmamak / 🚗 Hafta sonu evde hiç durmamak
💤 Günde 4 saat uyuyup hiç yorulmamak / 😴 Günde 10 saat uyumak zorunda olmak
🌲 Ormanın içinde internetsiz bir kulübe / 🏢 Gökdelenin en üst katında küçük bir stüdyo
🔧 Her şeyi kendin yapmak: yemek, tamir, temizlik / 💳 Her iş için birine para vermek
🐶 Köpek sahibi olup her sabah 6'da yürüyüş / 🐱 Kedi sahibi olup her gece 3'te koşturma
🏖️ Tatilde hiç iş mesajı açmamak, dönüşte yığınla iş / 💻 Tatilde her gün 30 dakika çalışıp rahat dönmek
📸 Her anı fotoğraflayıp paylaşmak / 🤐 Hiçbir şey paylaşmadan yaşamak
🔕 Bir ay hiç bildirim almamak / 📬 Bir ay hiç e-posta ve mesaj açmamak`},

{id:"oyun", name:"Teknoloji ve Oyun", em:"🎮", h:225, heads:["Oyuncu kararı","Hangisini seçerdin?","Sistem soruyor"], q:`
📱 Bir ay telefonsuz / 💻 Bir ay bilgisayarsız
🕶️ Sanal gerçeklikte kusursuz bir hayat / 🌍 Gerçek dünyada sıradan bir hayat
🧠 Beynine çip taktırıp her şeyi bilmek / 📚 Hiçbir şey taktırmadan kendin öğrenmek
Robota dönüşeceksin, asla ölmeyeceksin ama duyguların kalacak :: 🤖 Kabul / 🫀 Ret
🐢 Sonsuza kadar 30 FPS ama harika grafik / 🐇 240 FPS ama eski grafik
💾 Kayıt almadan 10 saat oynamak / 🔁 Aynı bölümü 50 kez tekrar etmek
🏆 Dünya şampiyonu bir e-sporcu olmak / 🛠️ Efsane bir oyunun yapımcısı olmak
🦸 Bir oyunun kahramanı olmak / 😈 Bir oyunun son bölüm canavarı olmak
🐲 Son canavarı ilk denemede yenmek / 💪 100 denemede yenip hikâyesini anlatmak
🎒 Sınırsız envanter / ❤️ Sınırsız can
📵 Bir yıl sosyal medyasız / 🎬 Bir yıl video platformsuz
🔍 Arama geçmişinin herkese açılması / 💬 Bütün mesajlarının herkese açılması
🤖 Bütün kararlarını yapay zekâya bıraktırmak / 🪙 Bütün kararlarını yazı turayla vermek
🎮 En sevdiğin oyunu bir daha hiç oynayamamak / 🆕 Bir daha hiç yeni oyun oynayamamak
🧸 Çocukluğunun oyununu yenilenmiş hâliyle oynamak / ✨ Hiç duyulmamış yepyeni bir oyun
🧟 Zombi kıyametinde hayatta kalmak / 🛸 Uzaylı istilasında hayatta kalmak
🕹️ Bir günlüğüne oyunun içine girmek / 🧩 Oyun karakterinin bir günlüğüne gerçek dünyaya gelmesi
📸 Telefonundaki bütün fotoğrafların silinmesi / 📇 Rehberindeki bütün numaraların silinmesi
🎥 Hayatının her anının otomatik kaydedilmesi / 🌫️ Hiçbir anının hiçbir kaydının olmaması
🗝️ Oyundaki bütün gizli bölümleri bulmak / ⏱️ Oyunu rekor sürede bitirmek
🤝 Arkadaşlarınla aynı takımda kaybetmek / 🥇 Tanımadığın insanlarla kazanmak
📲 Ekranı kırık ama çok hızlı bir telefon / 🐌 Ekranı sağlam ama çok yavaş bir telefon
👻 Gece tek başına korku oyunu / 🎉 Kalabalıkla parti oyunu
📶 Hiç kopmayan internet / 🔋 Bir hafta giden şarj`},

{id:"eglence", name:"Film, Dizi ve Müzik", em:"🎬", h:315, heads:["Perde açılıyor","Bu akşam hangisi?","Hangisine razısın?"], q:`
🎧 Bir yıl müziksiz / 🎞️ Bir yıl film ve dizisiz
🔁 En sevdiğin filmi ilk kez izliyormuş gibi yeniden izlemek / 🆕 Hiç izlemediğin 100 harika film
🎶 Hayatının bir fon müziği olması / 🎙️ Hayatını bir anlatıcının seslendirmesi
🎼 Bir enstrümanı usta gibi çalmak / 🎵 Harika bir sesinin olması
🎟️ Kendi hayatının filmini izlemek / 📕 Kendi hayatının kitabını okumak
🔂 Tek bir şarkıyı sonsuza dek dinlemek / 🔀 Hiçbir şarkıyı ikinci kez dinleyememek
⏪ Bütün filmlerin ilk 10 dakikasını kaçırmak / ⏩ Bütün filmlerin son 10 dakikasını kaçırmak
📺 Her hafta bir bölüm bekleyerek izlemek / ⏩ Bütün sezonu bir gecede bitirmek
🎭 Bir filmde başrol olmak / 📽️ O filmin yönetmeni olmak
🦸 Bir filmde kahramanı oynamak / 🦹 Bir filmde kötü karakteri oynamak
🗣️ Dublajlı izlemek / 💬 Altyazılı izlemek
🕺 Düğünde ilk dansı senin açman / 🎙️ Düğünde konuşmayı senin yapman
📚 Önce kitabını okumak / 🍿 Önce filmini izlemek
🎤 Sevdiğin sanatçıyla sahnede bir şarkı söylemek / 🎧 Onunla stüdyoda bir şarkı kaydetmek
🚫 Her şeyin sonunu önceden öğrenmek / 🕰️ Hiçbir şeyi zamanında izleyememek
🎬 En sevdiğin dizinin berbat bir finalle bitmesi / ✂️ Hiç bitmeden iptal edilmesi
🎤 Herkesin önünde tek başına şarkı söylemek / 💃 Herkesin önünde tek başına dans etmek
📻 Sadece 90'lar şarkılarını dinlemek / 📲 Sadece bu yılın şarkılarını dinlemek
🎸 Ünlü bir grupta 5 yıl parlayıp dağılmak / 🎻 Hiç ünlü olmadan ömür boyu müzik yapmak
🍿 Sinemada yanındakinin sürekli konuşması / 📱 Yanındakinin telefon ışığını hiç kapatmaması
🎞️ Üç saatlik destansı bir film / ⏱️ Doksan dakikalık hızlı bir film
🎭 Ünlü bir dizide figüran olmak / 🎙️ Bir çizgi filmde ana karakteri seslendirmek
😂 Komedi filmlerine hiç gülememek / 😱 Korku filmlerinden hiç korkamamak
🎧 Çalma listenin herkese açık olması / 👀 İzleme geçmişinin herkese açık olması`},

{id:"spor", name:"Spor", em:"⚽", h:100, heads:["Düdük çaldı","Sahaya çık","Taraftar kararı"], q:`
⚽ Dünyanın en iyi futbolcusu olmak / 🎬 Dünyanın en iyi oyuncusu olmak
🎯 Son dakikada golü atmak / 🧤 Son dakikada penaltıyı kurtarmak
🏆 Dünya Kupası kazanmak / 🥇 Olimpiyat altını kazanmak
😤 90 dakika iyi oynayıp kaybetmek / 🍀 Kötü oynayıp şansla kazanmak
🪑 Sevdiğin takımda yedek kalmak / ⭐ Küçük bir takımda yıldız olmak
📣 Deplasmanda son dakika galibiyeti / 🏠 Kendi sahanda şampiyonluk kutlaması
🦵 Hiç sakatlanmayan ortalama bir sporcu olmak / 🌠 5 yıl parlayan bir efsane olmak
🏆 Takımının 10 yıl üst üste şampiyon olması / 🎢 Her sezonun son haftada belli olması
🧢 Efsane bir teknik direktör olmak / 👟 Efsane bir oyuncu olmak
🎙️ Maçı spikersiz izlemek / 🔇 Maçı tribün sesi olmadan izlemek
🔄 Ezeli rakip takımda dünya yıldızı olmak / ❤️ Kendi takımında sıradan bir oyuncu olmak
🟥 Finalde kırmızı kart görüp takımının kazanması / ⚽ Finalde 2 gol atıp takımının kaybetmesi
Takımın şampiyon olacak ama :: 🙈 Sen bir yıl boyunca tek maç izleyemeyeceksin / 📺 Her maçı izlersin, takım şampiyon olamaz
🏅 Olimpiyatlarda dördüncü olmak / 🥇 Bölge şampiyonasında birinci olmak
🏟️ Final maçını statta izleyip golü kaçırmak / 📺 Evde izleyip her anı görmek
🌍 Milli takımın Dünya Kupası'nda yarı final oynaması / 🏆 Takımının Avrupa'da şampiyon olması
🧠 Satranç dünya şampiyonunu bir kez yenmek / 🏃 100 metrede bir kez dünya rekoru kırmak
🥊 Profesyonel bir boksörle 1 raunt çıkmak / 🏀 Profesyonel bir basketbolcuyla 1'e 1 maç
🧗 Everest'in zirvesine çıkmak / 🏊 Boğaz'ı yüzerek geçmek
🎙️ Maç spikeri olmak / 🟨 Hakem olmak
🥅 Penaltıda kaleci sen, atan dünyanın en iyisi / ⚽ Penaltıyı sen atıyorsun, kalede dünyanın en iyisi
🧤 Halı sahada kaleci olmak / 🎯 Halı sahada forvet olmak
📢 Taraftarın yuhaladığı bir yıldız olmak / 💙 Taraftarın tapındığı sıradan bir oyuncu olmak
👟 Her gün 10 bin adım / 🏋️ Haftada üç gün yoğun antrenman`},

{id:"seyahat", name:"Seyahat ve Macera", em:"🧭", h:170, heads:["Bilet senden","Yola çık","Hangi macera?"], q:`
🏕️ Bir ay dağlarda çadırda / 🏨 Bir hafta beş yıldızlı otelde
🗼 Kalabalık bir dünya şehrinde bir ay / 🏝️ Issız bir adada bir ay
🚐 Karavanla Türkiye turu / 🚢 Gemiyle dünya turu
🧳 Tek başına gezmek / 👨‍👩‍👧 Kalabalık bir grupla gezmek
📸 Her anı fotoğraflamak / 👀 Hiç fotoğraf çekmeden yaşamak
🚀 Uzaya turist olarak gitmek / 🤿 Okyanusun en derin noktasına inmek
🌍 30 ülkeyi birer gün görmek / 🏡 Tek bir ülkede 1 ay yaşamak
📍 Her yıl aynı sevdiğin yere gitmek / 🆕 Her yıl hiç görmediğin bir yere gitmek
🌌 Kuzey ışıklarını izlemek / 🏜️ Çölde yıldızların altında uyumak
🗺️ Haritasız ve plansız gezmek / 🧭 Her adımı rehberle gezmek
🦁 Afrika'da safari / 🐧 Antarktika'da penguenler
🍜 Gittiğin her yerde sadece yerel yemek / 🍔 Her yerde hep bildiğin yemek
✈️ 12 saatlik uçuşta orta koltuk / 🚌 24 saatlik otobüs yolculuğunda cam kenarı
🧳 Tatilin ilk gününde bavulun kaybolması / 📱 Tatilin ilk gününde telefonun kaybolması
🗣️ Gittiğin her ülkenin dilini anında konuşmak / 🧭 Gittiğin her şehri yerlisi gibi bilmek
⛺ Dağ başında yıldızlar ama tuvalet yok / 🏨 Şehir otelinde konfor ama manzara yok
🏝️ Maldivler'de bir hafta / 🏯 Japonya'da bir hafta
💎 Lüks ama sadece bir hafta / 🎒 Ucuz ama tam üç ay
🚂 Trenle Avrupa turu / 🛣️ Arabayla Anadolu turu
🤝 En yakın arkadaşınla tatil, ama sürekli tartışacaksınız / 🧍 Tek başına tatil, ama konuşacak kimse yok
🌋 Yanardağın kraterine bakmak / 🧊 Buzulların üzerinde yürümek
🎈 Kapadokya'da balona binmek / 🏊 Ege'de koy koy yüzmek
✈️ Her yıl bir kez yurt dışı / 🇹🇷 Her yıl Türkiye'de 5 farklı şehir
🏰 Bir şatoda tek başına bir gece / 🌳 Ormanda bir ağaç evde tek başına bir gece`},

{id:"ikilem", name:"Zor İkilemler", em:"🤯", h:285, heads:["Mecbur kalsan","Kaçış yok","Seçmek zorundasın"], q:`
🔇 Bir daha hiç konuşamamak / 🎵 Bir daha hiç müzik dinleyememek
🧠 Her şeyi hatırlamak / 🧽 İstediğin anıyı silebilmek
📅 Kaç yıl yaşayacağını bilmek / ❓ Hiç bilmemek
🤥 Hiç yalan söyleyememek / 🙉 Sana söylenen her yalana inanmak
👀 Herkesin senin düşüncelerini duyması / 📢 Senin herkesin düşüncelerini duyman
🔁 Aynı günü bir yıl boyunca yaşamak / ⏩ Hayatından bir yılı atlamak
🐘 Karınca boyutunda bir fille dövüşmek / 🐜 Fil boyutunda bir karıncayla dövüşmek
🧦 Ömür boyu ıslak çorap / 👟 Ömür boyu içinde taş olan ayakkabı
📵 İnternet yok ama sevdiklerin yanında / 🌐 İnternet var ama tek başınasın
🗝️ Evrenin sırrını öğrenmek ama kimseye anlatamamak / 🙈 Hiç öğrenmemek
🪞 Bir ay hiç ayna görmemek / 📸 Bir ay boyunca her anının canlı yayınlanması
🕊️ Dünya barışı / 🍞 Dünyada açlığın sona ermesi
⌛ 200 yıl yaşamak / ✨ 80 yıl yaşayıp hiç yaşlanmamak
🌍 Dünyada tek başına kalmak, her yer senin / 👥 Kalabalık içinde 10 metrekarelik bir odada yaşamak
🕰️ Her gün bir saat fazla zamanın olması / 💤 Her gün bir saat fazla uykunun olması
🔮 İzlediğin her filmin sonunu önceden bilmek / 🙈 İzlediğin her filmin sonunu unutmak
👃 Bir daha hiç koku alamamak / 👅 Bir daha hiç tat alamamak
📢 Her düşündüğünü yüksek sesle söylemek / 🤐 Günde sadece 100 kelime konuşabilmek
🪑 Bir yıl hiç oturamamak / 🛏️ Bir yıl hiç uzanamamak
📱 Telefonunun hep %10 şarjda olması / 🐢 İnternetinin hep çok yavaş olması
🔙 Son 5 yılını silip yeniden yaşamak / ⏭️ Önümüzdeki 5 yılı şimdiden bilmek
😶 Herkesin seni unutması / 🙃 Senin herkesi unutman
🥲 Bir daha hiç ağlayamamak / 😐 Bir daha hiç gülememek
💔 Hiç büyük aşk yaşamamak ama hiç acı da çekmemek / ❤️‍🩹 İkisini de sonuna kadar yaşamak`},

{id:"ask", name:"Aşk ve Arkadaşlık", em:"💞", h:338, heads:["Kalbin ne diyor?","Hangisini isterdin?","İlişki kararı"], q:`
💘 Bir kişiyi kendine âşık edebilmek / 💭 O kişinin düşüncelerini okuyabilmek
💌 İlk mesajı senin atman / ⏳ Karşı tarafın yazmasını beklemek
👫 Az ama öz arkadaş / 🎉 Kalabalık bir arkadaş grubu
🤝 Acı gerçeği söyleyen bir arkadaş / 🤗 Her zaman destekleyen bir arkadaş
🌹 Yılda bir büyük romantik sürpriz / ☕ Her gün küçük güzel jestler
💍 Görkemli bir düğün / 🏝️ O parayla uzun bir balayı
😂 Seni çok güldüren biri / 🧠 Seni çok düşündüren biri
🏃 Tartışınca hemen konuşup çözmek / 🌙 Bir gece bekleyip sakin konuşmak
🕰️ Çocukluk arkadaşınla ömür boyu yakın kalmak / 🆕 Her on yılda yepyeni bir çevre kurmak
🧳 Sevdiğin kişiden ayrı şehirde hayalindeki iş / 🏠 Aynı şehirde sıradan bir iş
👀 İlk görüşte aşk / 🌱 Arkadaşlıktan doğan aşk
🤐 Arkadaşının sırrını ömür boyu saklamak / 🗣️ Onu korumak için sırrını söylemek
👨‍👩‍👧‍👦 Ailenin çok sevdiği biri / 👯 Arkadaşlarının çok sevdiği biri
🎈 Yıl dönümünü unutmak / 🎁 Yıl dönümünde çok yanlış bir hediye almak
🧩 Zıt karakterler / 🪞 Birbirine çok benzeyenler
🕊️ Hemen affetmek / ⏳ Zamanla affetmek
🔓 Telefonlarınızın birbirinize tamamen açık olması / 🔒 Tamamen kapalı olması
🥂 Eski sevgilinle aynı düğünde, aynı masada oturmak / 🎤 Eski sevgilinin düğününde konuşma yapmak
💞 Bir büyük aşk yaşayıp kaybetmek / 🕊️ Hiç büyük aşk yaşamadan huzurlu bir ömür
👯 En yakın arkadaşının sevgilini hiç sevmemesi / 👨‍👩‍👧 Ailenin sevgilini hiç sevmemesi
🗝️ Sevgilinin bütün geçmişini bilmek / 🌫️ Geçmişi hakkında hiçbir şey bilmemek
💸 Arkadaşına borç verip geri istememek / 🙅 Kimseye hiç borç vermemek
💬 Her tartışmada haklı çıkmak / 🕊️ Hiç tartışmamak
📅 Sevgilin her özel günü unutuyor ama seni çok seviyor / 💐 Her şeyi hatırlıyor ama duygularını hiç söylemiyor`},

{id:"okul", name:"Okul ve İş", em:"🎒", h:50, heads:["Zil çaldı","Kariyer kararı","Hangisine razısın?"], q:`
📐 Sayısalcı olmak / 📚 Sözelci olmak
🏠 Hep evden çalışmak / 🏢 Hep ofisten çalışmak
⏰ Sabah 6'da başlayıp öğlen çıkmak / 🌙 Öğlen başlayıp akşam geç çıkmak
😊 Çok tatlı ama az öğreten hoca / 🧑‍🏫 Çok sert ama çok öğreten hoca
📅 Haftada 4 gün, günde 10 saat çalışmak / 🗓️ Haftada 6 gün, günde 6 saat çalışmak
🧑‍💼 Harika patron, sıkıcı iş / 🚀 Heyecanlı iş, çekilmez patron
🌃 Sınavdan önceki gece sabahlamak / 🗂️ Her gün yarım saat düzenli çalışmak
🎓 Sevdiğin bölüm ama iş bulmak zor / 💼 Sevmediğin bölüm ama iş garanti
🚌 Servisle 1 saat yol / 🚶 Yürüyerek 30 dakika yol
☕ Toplantısız bir hafta / 📧 E-postasız bir hafta
🏖️ Bir yıl hiç tatil yok, sonra 3 ay tatil / 📆 Her ay bir hafta tatil
🌍 Yurt dışında okumak / 🏡 Ailenin yanında okumak
🏆 Sınıf birincisi olmak / 🤹 Okulun en sevilen öğrencisi olmak
💼 Hayalindeki iş, ama patronun en sevmediğin öğretmenin / 😐 Sıradan bir iş, ama patronun en yakın arkadaşın
🧑‍💼 Haftada 3 gün çalışıp yarı maaş / 💰 Haftada 6 gün çalışıp iki kat maaş
🎓 Üniversiteyi 3 yılda bitirmek, sosyal hayat sıfır / 🎉 6 yılda bitirmek, efsane anılar
📣 Bütün sınıfın önünde azar işitmek / 📨 Velinin okula çağrılması
🧠 Bütün sınavları ezberle geçmek / 💡 Gerçekten anlayıp ortalama not almak
🏢 Herkesin tanıdığı dev bir şirkette sıradan biri / 🚀 Kimsenin bilmediği bir girişimde kurucu ortak
🔄 Her yıl başka bir meslek denemek / 🎯 Ömür boyu tek meslekte usta olmak
📧 Patron hakkındaki mesajı yanlışlıkla patrona atmak / 🎤 Toplantıda mikrofonun açık kaldığını fark etmemek
👀 Maaşının herkes tarafından bilinmesi / 🙊 Herkesin maaşını senin bilmen
🏛️ Emekliliğe kadar aynı yerde güvenli bir iş / 🌍 Her yıl başka bir ülkede proje bazlı iş
🎒 Bugünkü aklınla okula baştan başlamak / 🎓 Okula bir daha asla dönmemek`},

{id:"turkiye", name:"Türkiye Usulü", em:"🧿", h:355, heads:["Bizden biri","Memleket meselesi","Hangisi daha bizden?"], q:`
🌉 İstanbul'da küçük bir ev / 🌊 İzmir'de büyük bir ev
🏕️ Bayramda memlekete gitmek / ✈️ Bayramda tatile gitmek
🎶 Düğünde halay başı olmak / 🪑 Düğünde masada oturup izlemek
🛍️ Kapalıçarşı'da pazarlık etmek / 🏬 Alışveriş merkezinde etiket fiyatı
🫖 Misafirlikte her "bir çay daha" teklifini kabul etmek / 🙅 Hiç kabul etmeyip her seferinde ısrar dinlemek
🚗 İstanbul trafiğinde arabada 2 saat / 🚌 Metrobüste ayakta 1 saat
👵 Komşu teyzenin her sabah habersiz gelmesi / 📞 Annenin günde 6 kez araması
💍 Akrabaların "Ne zaman evleniyorsun?" sorusu / 💰 Akrabaların "Ne kadar maaş alıyorsun?" sorusu
🛋️ Bayramda bir günde 15 evi gezmek / 🏠 Bütün akrabaların bir günde sizin eve gelmesi
🥘 Annenin yemeğini eleştirmek / 🍽️ Kayınvalidenin yemeğini eleştirmek
🧥 Annenin "Üşürsün" diye verdiği montu giymek / 🥶 Montu almayıp gerçekten üşümek
🩺 Herkesin "Doktor ol" dediği çocuk olmak / 🎨 Herkesin "Bu da iş mi?" dediği sanatçı olmak
🏖️ Bütün yazı yazlıkta geçirmek / 🏔️ Bütün yazı yaylada geçirmek
🐟 Karadeniz hamsisi / 🫒 Ege zeytinyağlıları
🎲 Tavlada hep kazanıp çok konuşan olmak / 🀄 Okeyde hep kaybedip susan olmak
🏠 Ailenle aynı apartmanda oturmak / 🗺️ Ailenden 1000 kilometre uzakta yaşamak
🚘 Aileyle uzun yolda her mola yerinde durmak / ⏱️ 10 saat hiç durmadan gitmek
🥯 Bir daha hiç sabah simidi yememek / 🍵 Bir daha hiç akşam çayı içmemek
🧿 Nazara inanıp boncuk takmak / 🪵 Her iyi habere tahtaya vurmak
🛒 Pazarda her şeyi tadarak almak / 🏪 Markette hiçbir şeyi tatmadan almak
🚢 Vapurda martılara simit atmak / 🚋 Nostaljik tramvayla caddeyi gezmek
📺 Akşam haberlerini ailecek izlemek / 🔇 Kumandanın ömür boyu hiç sende olmaması
🍽️ Misafirlikte "Doydum" dedikten sonra yine yemek / 😬 Yemeyip ev sahibini kırmak
🎓 Sınav sonucunu bütün akrabaların bilmesi / 🤫 Kimsenin bilmemesi ama her bayram sorulması`},

{id:"fantastik", name:"Fantastik ve Bilim Kurgu", em:"🐉", h:245, heads:["Kapı aralandı","Başka bir evrende","Hangisi olurdun?"], q:`
🧙 Büyü okulunda öğrenci olmak / 🚀 Uzay akademisinde öğrenci olmak
🧛 Ölümsüz bir vampir olmak / 🐺 Dolunayda dönüşen bir kurt adam olmak
👽 Uzaylılarla ilk teması kuran kişi olmak / 🌌 Yeni bir gezegene ilk ayak basan kişi olmak
🪄 Tek bir büyüyü sınırsız kullanmak / 📜 Her büyüyü sadece bir kez kullanmak
🤖 Robotların yönettiği kusursuz düzenli bir dünya / 🌿 Teknolojisiz, doğayla iç içe bir dünya
🌕 Ay'da koloni kurmak / 🔴 Mars'ta koloni kurmak
🧞 Üç dilek hakkı ama biri ters tepecek / ⭐ Tek dilek hakkı ama sorunsuz
🕳️ Bir kara deliğin içini görmek / 🌠 Evrenin sınırına ulaşmak
👻 Hayaletlerle konuşabilmek / 🔮 Bir kehaneti bilen tek kişi olmak
🚪 Paralel evrendeki kendinle tanışmak / 👶 Kendi çocukluğunla tanışmak
🧪 Ölümsüzlük iksirini içmek / 🧬 İstediğin zaman gençleşebilmek
🦹 Kötü bir büyücünün çırağı olmak / 🧑‍🌾 Kahramanın köydeki en yakın arkadaşı olmak
💍 Seni görünmez yapan bir yüzük / 🧥 Seni uçuran bir pelerin
🌀 Bir portaldan bilinmeyen bir dünyaya geçmek / 🔒 Portalı sonsuza dek kapatmak
👑 Bir krallığın hükümdarı olmak / 🧙 O krallığın baş büyücüsü olmak
🐉 Bir ejderha senin, ama apartmanda yaşıyorsun / 🦄 Bir tek boynuzlu at senin, ama onu sadece sen görebiliyorsun
🧞 Lambadaki cin senin, ama dilekleri en yakın arkadaşın tutuyor / 🪄 Sadece bir dilek, ama tamamen senin
🌐 Ünlü olduğun bir evrene geçmek, ama sevdiklerin seni tanımıyor / 🏠 Kendi evreninde kalmak
👽 Uzaylıların senin şehrine inmesi / 🛸 Uzaylıların seni bir günlüğüne kaçırması
🧬 Kendi klonunla tanışmak / 👴 70 yaşındaki hâlinle tanışmak
🗡️ Kaderi belli olan seçilmiş kahraman olmak / 🎲 Kaderini kendin yazan sıradan biri olmak
🧹 Sadece ev işlerini yapan büyüler / ⚔️ Sadece savaşta işe yarayan büyüler
🚀 Dünya'nın sonu yaklaşırken uzay gemisine binmek / 🏠 Sevdiklerinle Dünya'da kalmak
🧜 Deniz altı krallığında yaşamak / ☁️ Bulutların üstündeki şehirde yaşamak`},

{id:"vicdan", name:"Vicdan Terazisi", em:"⚖️", h:125, heads:["Vicdanın ne diyor?","Doğrusu hangisi?","Zor karar"], q:`
Yerde içinde 5 bin lira olan bir cüzdan buldun, kimlik yok :: 🏛️ Karakola teslim etmek / 🤲 Parayı ihtiyacı olan birine vermek
Arkadaşının sevgilisinin onu aldattığını gördün :: 🗣️ Hemen söylemek / 🤐 Emin olana kadar susmak
Hiç beğenmediğin bir hediye aldın :: 😊 "Bayıldım" demek / 🙂 Nazikçe gerçeği söylemek
Sınavda en yakın arkadaşın senden kopya istiyor :: 📄 Göstermek / 🙅 Göstermemek
Kasiyer sana fazladan para üstü verdi :: ↩️ Geri dönüp vermek / 🤷 Fark etmemiş gibi yapmak
Park etmiş bir arabayı hafifçe çizdin, kimse görmedi :: 📝 Telefon numaranı bırakmak / 🚶 Sessizce gitmek
Grup ödevinin hepsini sen yaptın, övgüyü herkes alıyor :: 📢 Hocaya söylemek / 🤝 Grup için susmak
En yakın arkadaşının eski sevgilisi sana ilgi duyuyor :: 💞 Şansını denemek / 🛑 Arkadaşlığı korumak
Seçimde en yakın arkadaşın da aday :: 🫂 Arkadaşına oy vermek / 🎯 En iyi adaya oy vermek
Arkadaşın gizlice bir yerdeydi, ailesi sana soruyor :: 🤐 Onun için yalan söylemek / 🗣️ Gerçeği söylemek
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
💬 Sevgiline yazdığın mesajı yanlışlıkla annene atmak / 📤 Patronun hakkındaki mesajı yanlışlıkla patrona atmak
👋 Biri sana değil arkasındakine el sallarken karşılık vermek / 📞 Telefonu kapattım sanıp arkasından konuşmak
🍝 İlk buluşmada üstüne yemek dökmek / 🗣️ İlk buluşmada karşındakinin adını yanlış söylemek
🎤 Sunumda sesinin titremesi / 😶 Sunumda her şeyi unutup donup kalmak
👖 Bütün gün fermuarının açık kalması / 🥬 Bütün gün dişinde maydanozla gülümsemek
📸 Düğününde eski utanç verici fotoğraflarının gösterilmesi / 📹 Eski bir videonun internette ünlü olması
🙋 Öğretmene yanlışlıkla "Anne" demek / 🍽️ Garson "Afiyet olsun" deyince "Size de" demek
💳 Kasada kartın üç kez reddedilmesi / 🧾 Restoranda hesabı öderken cüzdanı evde unuttuğunu fark etmek
🎂 Herkesin sana doğum günü şarkısı söylediği o an / 🎁 Herkesin önünde hediye açmak
🚪 "Çekiniz" yazan kapıyı herkesin önünde itmek / 🪜 Merdivende herkesin önünde tökezlemek
🎮 Annenin oyun sohbetine "Yemek hazır" diye girmesi / 💻 Online derste annenin arkadan bağırması
😴 Derste kendi horlamanla uyanmak / 💤 Uykunda konuşup bütün odaya sır vermek
🤳 Görüntülü toplantıda kameranın açık olduğunu bilmemek / 🎙️ Mikrofonun açık olduğunu bilmemek
🎧 Kulaklık takılı sanıp herkesin içinde yüksek sesle şarkı söylemek / 🔊 Özel konuşmanın hoparlörden herkese duyulması
👍 Hoşlandığın kişinin 3 yıl önceki fotoğrafını yanlışlıkla beğenmek / 👀 Hikâyesine 10 kez bakarken yakalanmak
🍵 Misafirlikte en güzel bardağı kırmak / 🛋️ Misafirlikte beyaz koltuğa çay dökmek
🧑‍🏫 Eski öğretmenine sokakta "Siz kimdiniz?" demek / 🤗 Tanımadığın birine sarılmak üzereyken fark etmek
🤧 Sessiz sınav salonunda hapşırık krizine girmek / 🍫 Sessiz salonda bitmeyen bir paket hışırtısı
🛍️ Mağazada çalışan sanıp bir müşteriye soru sormak / 🙋 Çalışan sanılıp bütün müşterilerin sana soru sorması
💬 Dedikodusunu yaptığın kişinin de grupta olduğunu fark etmek / 📧 Yanlışlıkla "Tümünü yanıtla"ya basmak
🏃 Otobüse koşup yetişememek, herkes camdan izliyor / 🚪 Asansöre koşup kapının tam yüzüne kapanması
🕺 Düğünde kendini kaptırıp pistte tek başına kalmak / 🎤 Karaokede şarkının ortasında sözleri unutmak
🙃 "Nasılsın?" sorusuna "Sen de" diye cevap vermek / 🫡 Kalabalıkta adın yanlış okununca yine de ayağa kalkmak
📱 Telefonun yanlış kişiye görüntülü arama yapması / 🖼️ Ekranını paylaşırken arka planda bir şeyin açık kalması`},

{id:"hayvan", name:"Hayvanlar Âlemi", em:"🦊", h:80, heads:["Hangisi olurdun?","Doğa çağırıyor","Hangisini seçerdin?"], q:`
🦅 Bir günlüğüne kartal olmak / 🐬 Bir günlüğüne yunus olmak
🦁 Aslan kadar cesur olmak / 🦉 Baykuş kadar bilge olmak
🐘 Fil kadar güçlü olmak / 🐆 Çita kadar hızlı olmak
🦋 Kelebek gibi baştan dönüşmek / 🐢 Kaplumbağa gibi 150 yıl yaşamak
🦒 Zürafa boyunda olmak / 🐁 Fare boyunda olmak
🐙 Ahtapot gibi sekiz kolun olması / 🦎 Bukalemun gibi renk değiştirebilmek
🐺 Kurt sürüsünün lideri olmak / 🦅 Tek başına süzülen bir şahin olmak
🦇 Yarasa gibi karanlıkta yön bulmak / 👃 Köpek gibi koku almak
🐳 Balinaların şarkısını anlamak / 🐦 Kuşların ötüşünü anlamak
🐊 Timsahlı bir nehri kanoyla geçmek / 🐍 Yılanlı bir ormanı yürüyerek geçmek
🦕 Otçul bir dinozoru evcilleştirmek / 🦣 Bir mamutu evcilleştirmek
🐾 Barınaktan yaşlı bir köpek sahiplenmek / 🐱 Sokaktan yavru bir kedi sahiplenmek
🦊 Tilki kadar kurnaz olmak / 🦦 Su samuru kadar oyuncu olmak
🐱 Kedinin söylediği her şeyi anlamak / 🐶 Köpeğinin senin söylediğin her şeyi anlaması
🦈 Köpek balığıyla 1 dakika aynı havuzda / 🐻 Ayıyla 1 dakika aynı odada
🐾 Bütün sokak hayvanlarına yuva bulmak / 🌍 Nesli tükenmek üzere olan bir türü kurtarmak
🦜 Her duyduğunu tekrarlayan bir papağan / 🐒 Her yaptığını taklit eden bir maymun
🦁 Bir aslan yavrusunu büyütüp doğaya bırakmak / 🐕 Bir köpeği ömür boyu yanında tutmak
🐜 Karınca gibi kendi ağırlığının 50 katını taşımak / 🦗 Çekirge gibi boyunun 20 katı zıplamak
🐬 Yunus kadar akıllı bir evcil hayvan / 🐶 Sıradan ama sana tapan bir köpek
🐕 Bir Kangal'ın sahibi olmak / 🐺 Vahşi bir kurdun güvenini kazanmak
🐈 Bir günlüğüne kendi evinde kedi olmak / 🐕 Bir günlüğüne kendi evinde köpek olmak
🐍 Evde yılan beslemek / 🕷️ Evde tarantula beslemek
🐻‍❄️ Kutup ayısını doğada görmek / 🐅 Kaplanı doğada görmek`},

{id:"nostalji", name:"Çocukluk ve Nostalji", em:"🪁", h:300, heads:["Çocukken hangisi?","Eski günler","Hangisini özledin?"], q:`
🪁 Uçurtma uçurmak / 🚲 Bisiklet sürmek
🙈 Saklambaç / 🏃 Yakalamaca
📺 Sabah çizgi filmleri / 🌙 Akşam masalları
🍭 Bakkaldan şeker almak / 🍦 Dondurmacının sesini duymak
⚽ Sokakta top oynamak / 🪢 İp atlamak
🎒 Okulun ilk günü / 📜 Karne günü
🧸 En sevdiğin oyuncağı geri bulmak / 📷 Hiç görmediğin çocukluk fotoğraflarını bulmak
🕹️ Atari salonu / 💿 İnternet kafe
📼 Kasetten müzik dinlemek / 📻 Radyodan şarkı kaydetmek
🏡 Yaz tatilini anneannende geçirmek / ⛺ Yaz kampına gitmek
🧃 Beslenme çantası / 🥪 Kantin sırası
✏️ Kokulu silgi koleksiyonu / 🔮 Misket koleksiyonu
🌧️ Yağmurda su birikintilerine basmak / ❄️ Kar tatili haberini almak
📞 Ev telefonuyla arkadaşını aramak / 🚪 Kapısını çalıp oyuna çağırmak
🎂 Çocukluk doğum günü partine dönmek / 🎆 Çocukluk bayram sabahına dönmek
🍪 Annenin kurabiyesi / 🥞 Büyükannenin gözlemesi
🎮 Çocukken oynadığın ilk oyunu yeniden oynamak / 🎬 Çocukken izlediğin ilk filmi yeniden izlemek
🕯️ Elektrikler kesilince mum ışığında oturmak / 🔦 Yorgan altında fenerle kitap okumak
💌 Arkadaşına mektup yazmak / 📒 Hatıra defteri doldurmak
🧢 Mahalle maçında kaptan olmak / 🥅 Mahalle maçında son golü atmak
🧠 Bugünkü aklınla ilkokula dönmek / 🚀 Çocukluk hayalindeki mesleği yapmak
🏠 Çocukluk evine bir günlüğüne dönmek / 👫 Çocukluk arkadaşlarınla bir gün yine çocuk olmak
📟 Yılan oyunlu eski tuşlu telefon / 💿 Bilgisayardaki ilk oyun CD'n
🪙 Bayram harçlığı toplamak / 🎁 Yılbaşı çekilişinde hediye beklemek`}
];

const MORE = {};
