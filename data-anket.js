/* Konu anketleri. Satır: [Başlık :: ]emoji seçenek / emoji seçenek
   Kasım 2026 kürasyonu: basit tercih soruları kaldırıldı, her soru gerçek bir ikilem. */
const RAW = [
{id:"guc", name:"Süper Güçler", em:"⚡", h:265, heads:["Tek bir hakkın var","Hangi gücü isterdin?","Bedeli var, seç"], q:`
Uçuş hızı, görünmezlik süresi :: 🕊️ Uçabilmek, ama sadece yürüme hızında / 🫥 Görünmez olabilmek, ama sadece nefesini tuttuğun sürece
Zihinleri duymak, yarını görmek :: 💭 Herkesin düşüncesini duymak, kapatamadan / 🔮 Geleceği görmek, ama değiştirememek
Zamanı durdurmak ya da geri almak :: ⏸️ Zamanı durdurabilmek, ama o sırada sen yaşlanmaya devam edersin / ⏪ Günde bir kez son 5 dakikayı geri alabilmek
Bir dokunuş neleri değiştirir? :: ✨ Dokunduğun taşı altına çevirmek / 🤲 Dokunduğun hastayı iyileştirmek
Işınlanmak mı, her dili konuşmak mı? :: 🌀 Işınlanabilmek, ama sadece daha önce gittiğin yerlere / 🗣️ Dünyadaki bütün dilleri konuşabilmek
Sınırsız güç ya da sınırsız zekâ :: 💪 Sınırsız güç / 🧠 Sınırsız zekâ
Uyku mu, yemek mi gereksiz olsun? :: 🌙 Bir daha hiç uyumaya ihtiyaç duymamak / 🍽️ Bir daha hiç yemeye ihtiyaç duymamak
Yalanı anlamak, herkesi ikna etmek :: 🤥 Her yalanı anında anlamak / 🎤 Herkesi söylediğine ikna edebilmek
Şans mı, zarar görmemek mi? :: 🍀 Her zaman şanslı olmak / 🛡️ Hiçbir şeyden zarar görmemek
Kopyan ya da değişen boyun :: 🪞 Kendini kopyalayabilmek, ama kopyanın yaptığı her şeyden sen sorumlusun / 🐜 İstediğin boyuta küçülüp büyüyebilmek
Acısızlık ve anında iyileşme :: 🦎 Her yaran anında iyileşir, ama acıyı yine hissedersin / 🧬 Hiç acı hissetmezsin, ama yaraların normal iyileşir
Rüyaların içindeki yetki :: 💤 Başkalarının rüyalarına girebilmek / 🎬 Kendi rüyalarını istediğin gibi yönetebilmek
Çizgiyle veya sözle yaratmak :: 🎨 Çizdiğin her şey gerçek olur, ama çizim yeteneğin aynı kalır / 📖 Yazdığın her şey gerçek olur, ama günde sadece 10 kelime
Tanınan kahraman mı, gizli kahraman mı? :: 🦸 Herkesin tanıdığı bir kahraman olmak / 🦹 Kimsenin bilmediği gizli bir kahraman olmak
Bilgiyi ve beceriyi edinmek :: 📚 Okuduğun her şeyi ezberlemek / 🎹 Gördüğün her beceriyi anında öğrenmek
Hayvanları ve bebekleri anlamak :: 🐾 Hayvanlarla konuşabilmek / 👶 Bebeklerin ne istediğini anında anlayabilmek
Eşyaların ve duvarların sınırı :: 🧲 Eşyaları zihninle oynatmak, ama sadece 1 kilodan hafifleri / 🧱 Duvarların içinden geçmek, ama kıyafetlerin geçemiyor
Sokağın havası, bitkinin büyümesi :: 🌦️ Havayı kontrol etmek, ama sadece bulunduğun sokakta / 🌱 Dokunduğun bitkiyi saniyede büyütmek
Arkandan söylenenler, düşünülenler :: 👂 Hakkında yapılan bütün konuşmaları duymak / 👁️ Herkesin senin hakkında ne düşündüğünü görmek
Bir karar, bir kesin cevap :: ↩️ Hayatında tek bir kararı geri almak / 🎲 Gelecekle ilgili tek bir soruya kesin cevap almak
Her yerde şarj ya da internet :: 🔋 Dokunduğun her cihazı şarj etmek / 📶 Gittiğin her yerde bedava ve hızlı internet
Kayıp eşyalar, kapalı kilitler :: 🔎 Kaybettiğin her şeyi anında bulmak / 🔑 Her kilidi açabilmek
Yolu bulmak, vaktinde varmak :: 🧭 Bir daha asla kaybolmamak / ⏰ Bir daha asla geç kalmamak
Ömür ve sevdiklerin :: ♾️ Ölümsüz olmak, ama sevdiklerin değil / ⏳ Sevdiklerinle birlikte normal bir ömür`},

{id:"para", name:"Para ve Servet", em:"💰", h:145, heads:["Hangisini alırdın?","Kasa açıldı","Kararını ver"], q:`
Otuz günlük kuruş hesabı :: 🪙 30 gün boyunca her gün ikiye katlanan 1 kuruş / 💼 Hemen şimdi 1 milyon lira
Gelecekteki senle bir saat :: 👴 Gelecekteki hâlinle 1 saat konuşmak / 💵 Hemen şimdi 1 milyon lira
Hayalindeki ev ve ömürlük gezi :: 🏠 Hayalindeki ev, ama hiç taşınamazsın / ✈️ Evin yok, ama ömür boyu bedava seyahat
Servet ve şöhret ayrılırsa :: 💰 Zengin ama kimsenin tanımadığı biri olmak / 🌟 Ünlü ama orta hâlli biri olmak
Aylık güvence ve büyük ikramiye :: 📅 Ömür boyu her ay garanti 100 bin lira / 🎰 Yarı yarıya ihtimalle 100 milyon lira
Sevdiğin işin maaşı :: 👔 Çok sevdiğin işte az maaş / 💸 Hiç sevmediğin işte çok maaş
Kırkta emeklilik, 65'te lüks :: 🏝️ 40 yaşında emekli olup sade yaşamak / 🏙️ 65 yaşına kadar çalışıp lüks yaşamak
Büyük ikramiyenin sırrı :: 🎁 Büyük ikramiyeyi ailenle paylaşmak / 🤫 Kimseye söylemeden saklamak
Kimin için harcardın? :: 💳 Limitsiz kart, ama sadece başkaları için harcayabilirsin / 💵 Ayda 50 bin lira, sadece kendin için
Dünya çapında eğitim ya da para :: 🎓 Bedavaya dünyanın en iyi üniversitesi / 🧳 Okumadan, hemen 2 milyon lira
Parayı bölmek ya da yazı tura :: 🤝 Parayı en yakın arkadaşınla yarı yarıya bölüşmek / 🎲 Yazı tura atıp hepsini birinizin alması
Bir yıllık gezi ve ev peşinatı :: 🌍 Bir yıl dünyayı gezmek / 🏡 O parayla ev peşinatı yatırmak
Beş dakika market, bir saat mağaza :: 🛒 Marketteki her şey bedava, ama 5 dakikan var / 🏬 Tek bir mağaza bedava, 1 saatin var
Miras kalan şirketin geleceği :: 💼 Miras kalan aile şirketini yönetmek / 🧭 Satıp kendi yolunu çizmek
Zenginken eski mahalle ya da şehir :: 🏘️ Zengin olup eski mahallende kalmak / 🏙️ Zengin olup yepyeni bir şehre taşınmak
Yirmi yıl kredi ya da kirada hayat :: 🔑 Ev alıp 20 yıl kredi ödemek / 🧳 Hep kirada oturup parayı gezmeye harcamak
Para ve en yakın arkadaşın :: 💸 10 milyon lira, ama en yakın arkadaşınla bir daha hiç konuşamazsın / 🫂 Para yok, arkadaşın yanında
Borç kapatmak, nakit almak :: 🧾 Bütün borçlarının bir anda silinmesi / 💰 Borçların kalsın, eline 2 milyon lira geçsin
Bugünkü para, on yıl sonraki para :: 📉 Bugün 1 milyon lira / 📈 10 yıl sonra 10 milyon lira
Ailenin refahı, kişisel servet :: 👨‍👩‍👧 Bütün aileni ömür boyu rahat ettirmek, sen orta hâlli kalırsın / 🚀 Sadece sen çok zengin olursun
Piyangoda para ve mahremiyet :: 🍀 Piyango çıksın ama herkes duysun / 🤐 Yarısı kadar çıksın ama kimse bilmesin
Kendi işinin riski, maaşın güvencesi :: 🏢 Her şeyini riske atıp kendi işini kurmak / 🧑‍💼 Garanti maaşlı işinde kalmak
Bir yıl harcamak ya da beklemek :: 🛍️ Bir yıl istediğin her şeyi almak, sonra sıfıra dönmek / 🪙 Bir yıl hiçbir şey almamak, sonunda 1 milyon lira
Miras ve kendi emeğin :: 🎁 Mirasla gelen büyük bir servet / 🧗 Sıfırdan, kendi emeğinle kazanılmış orta hâlli bir hayat`},

{id:"zaman", name:"Zaman ve Tarih", em:"⏳", h:35, heads:["Zaman makinesi hazır","Tarih seni çağırıyor","Hangisini yaşardın?"], q:`
Geçmişe dokunmak, geleceği izlemek :: ⏮️ Geçmişe gidip tek bir şeyi değiştirmek / ⏭️ Geleceğe gidip sadece izlemek
Fetihten Ay'a iki tarihî an :: 🕌 1453'te İstanbul'un fethini izlemek / 🌕 1969'da Ay'a inişi izlemek
Dinozorlardan 3000 yılına :: 🦕 Dinozorları canlı görmek / 🛸 3000 yılını görmek
İskenderiye ve piramitler :: 📖 Yanmadan önce İskenderiye Kütüphanesi'ni gezmek / 🗿 Piramitlerin yapılışını izlemek
Çocukluğa ya da yaşlılığa bir gün :: 🧸 Çocukluğuna 1 günlüğüne dönmek / 🔮 Yaşlılığını 1 günlüğüne görmek
Geçmişe yazmak, gelecekten okumak :: 💌 10 yıl önceki kendine mektup yollamak / 📬 10 yıl sonraki kendinden mektup almak
Sarayda ya da çiftlikte doğmak :: 👑 Beş abisi olan bir şehzade olarak doğmak / 🌾 Bir çiftçi ailesinin tek çocuğu olarak doğmak
100 yıl dondurulmak, %100 başarılı :: 🧊 İsterdim / 🌅 İstemezdim
Tarihi değiştirme şansın var :: ✏️ Tek bir olayı değiştirmek / 👀 Hiçbir şeye dokunmadan sadece izlemek
Yüzyıl ötede bir hafta :: 🗓️ 100 yıl öncesinde bir hafta yaşamak / 🛰️ 100 yıl sonrasında bir hafta yaşamak
Geçmişe iz bırakmak, iz getirmek :: 📸 Geçmişten tek bir fotoğraf çekip getirmek / 🎁 Geçmişe tek bir eşya bırakmak
Göbeklitepe mi, Truva efsanesi mi? :: 🏺 Göbeklitepe'yi yapanlarla tanışmak / 🐎 Truva atının şehre alındığı günü görmek
Buluşun büyüklüğü, adının izi :: 🧪 Dünyayı değiştiren buluşu yapıp adının unutulması / 🗺️ Küçük bir keşif yapıp adının tarihe geçmesi
Beş yüz yıllık bilgi farkı :: 🧠 Bugünkü bilginle 500 yıl öncesine gitmek / 🔭 500 yıl sonrasına gidip hiçbir şey anlamamak
Vahşi Batı ve Karayipler :: 🤠 Vahşi Batı'da şerif olmak / 🏴‍☠️ Karayipler'de korsan olmak
Sarayda ya da senatoda bir gün :: 🏰 Osmanlı sarayında bir gün geçirmek / 🏛️ Antik Roma senatosunda bir gün geçirmek
En iyi günü yaşamak, kötüyü silmek :: 🔁 Hayatının en güzel gününü bir kez daha yaşamak / 🧽 Hayatının en kötü gününü hafızandan silmek
Soyunun iki ucuyla bir saat :: 👵 Atalarından biriyle bir saat konuşmak / 👶 Torununun torunuyla bir saat konuşmak
On yaşına yeniden dönmek :: ⏪ 10 yaşına dönmek, bildiklerini unutarak / 🧳 Hiç dönmemek, bildiklerinle yoluna devam etmek
Televizyonsuz ya da robotlu çağ :: 📻 Televizyonun olmadığı yıllarda yaşamak / 🤖 Robotların her işi yaptığı yıllarda yaşamak
Savaşı önlemek ya da kazanmak :: 🕊️ Bir savaşı önlemek, ama kimse bilmeyecek / 🏆 Bir savaşı kazanmak ve kahraman ilan edilmek
Mozart ve da Vinci'nin yanında :: 🎼 Mozart'ı canlı dinlemek / 🎨 Leonardo da Vinci'yi çalışırken izlemek
Balo salonu ve disko pisti :: 🎻 1800'lerde bir baloda dans etmek / 🕺 1970'lerde bir diskoda dans etmek
Gençliğe dönüş, ömre on yıl :: 🔙 Gençliğini baştan yaşamak / ➕ Bugünden sonrasına 10 yıl ekstra ömür`},

{id:"yemek", name:"Yemek ve Sofra", em:"🍽️", h:18, heads:["Sofra kuruldu","Ömür boyu kararı","Hangisine katlanırdın?"], q:`
Tatlı ve tuzlu atıştırmalık vedası :: 🍫 Ömür boyu tatlı yememek / 🧂 Ömür boyu tuzlu atıştırmalık yememek
Tek menü, sürpriz öğünler :: 🍽️ Ömür boyu tek bir yemek yemek / 🎲 Her öğün ne çıkacağını bilmemek
Mutfak tezgâhı ve bulaşık nöbeti :: 👨‍🍳 Hiç yemek yapmamak, ama bulaşık hep sende / 🧽 Her gün yemek yapmak, ama bulaşık yok
Her tabakta acı ya da tatlı :: 🌶️ Her yemeğin çok acı olması / 🍬 Her yemeğin hafif tatlı olması
Bir ay çiğ sarımsak ya da soğan :: 🧄 Bir ay her gün çiğ sarımsak / 🧅 Bir ay her gün çiğ soğan
Bir ömür çaysız ya da kahvesiz :: 🍵 Ömür boyu çaysız yaşamak / ☕ Ömür boyu kahvesiz yaşamak
Bir yıl her gün döner ya da pizza :: 🥙 Bir yıl her gün döner / 🍕 Bir yıl her gün pizza
Türk mutfağı mı, diğer mutfaklar mı? :: 🌍 Ömür boyu sadece Türk mutfağı / 🌐 Ömür boyu Türk mutfağı hariç her şey
Ilık içecekler, soğuk yemekler :: 🧊 Bütün içeceklerin ılık olması / 🍲 Bütün yemeklerin soğuk olması
Ekmeksiz mi, pilav ve makarnasız mı? :: 🍞 Bir yıl ekmeksiz / 🍝 Bir yıl pilavsız ve makarnasız
Anneanne tarifleri ve şeflik :: 👵 Anneannenin bütün tariflerini kusursuz yapabilmek / 👨‍🍳 Dünyanın en iyi restoranında şef olmak
Sokak tezgâhı ve lüks restoran :: 🛻 Seyyar arabada efsane bir lezzet / 🥂 Lüks restoranda tadı ortalama bir yemek
Kahvaltıya ya da akşam öğününe veda :: 🍳 Kahvaltıyı ömür boyu kaçırmak / 🌙 Akşam yemeğini ömür boyu kaçırmak
Ömür boyu: lezzet mi, sağlık mı? :: 🥗 Ömür boyu sağlıklı ama sıradan yemekler / 🍟 Ömür boyu lezzetli ama zararlı yemekler
Misafir sofrasında dürüstlük :: 🍽️ Misafirlikte sevmediğin yemeği bitirmek / 🙊 Sevmediğini ev sahibine kibarca söylemek
Bir yıl kaşıksız ya da çatalsız :: 🥄 Bir yıl kaşıksız yaşamak / 🍴 Bir yıl çatalsız yaşamak
Şeker ya da kafein vedası :: 🍬 Şekeri tamamen bırakmak / ☕ Kafeini tamamen bırakmak
Menemenin soğan meselesi :: 🧅 Menemen soğanlı / 🍅 Menemen soğansız
Mangal nöbeti ve son lokma :: 🍖 Mangalda bütün eti sen pişirirsin, sona kalanı yersin / 🪑 Hiçbir şey yapmazsın, en güzel parçalar senin ama herkes söylenir
Ev yemeğinin ve lüksün sıklığı :: 🥘 Her gün anne yemeği / 🍾 Ayda bir dünyanın en iyi restoranı
Pişirmeyi sevmek, iyi pişirmek :: 👅 Yemek yapmayı çok sevip hiç becerememek / 😐 Çok iyi yapıp hiç sevmemek
Acı biber ya da limon yarışı :: 🌶️ Acı biber yeme yarışmasına katılmak / 🍋 Limon ısırma yarışmasına katılmak
Yazın karpuz, kışın çorba :: 🍉 Yazın bir daha hiç karpuz yememek / 🍜 Kışın bir daha hiç sıcak çorba içmemek
Bir haftalık tekrar ya da yenilik :: 🔁 Aynı yemeği bir hafta boyunca üç öğün / 🧪 Bir hafta boyunca sadece hiç tatmadığın yemekler`},

{id:"yasam", name:"Yaşam Tarzı", em:"🏡", h:195, heads:["Tarzın hangisi?","Ömür boyu","Hayat senden ne istiyor?"], q:`
Merkezde daire, uzakta bahçe :: 🏙️ Şehrin tam ortasında küçük bir daire / 🏡 Şehirden 2 saat uzakta bahçeli bir ev
Bir yıl telefonsuz ya da şekersiz :: 📵 Bir yıl telefonsuz yaşamak / 🍭 Bir yıl şekersiz yaşamak
Sabah beşte, gece yarısından sonra :: 🌅 Her gün 05.00'te kalkıp çok verimli olmak / 🌃 Öğlen kalkıp gece yarısından sonra yaşamak
Anıları saklamak mı, sadeleşmek mi? :: 🧳 Az eşyayla sade yaşamak / 🗃️ Her anıyı saklayıp biriktirmek
Tek kıyafet ya da tek kullanım :: 👕 Her gün aynı kıyafeti giymek / 👗 Bir kıyafeti sadece bir kez giyebilmek
Bir hafta sessizlik ya da konuşma :: 🧘 Bir hafta tam sessizlik / 🗣️ Bir hafta hiç susmamak
Yağmurlu şehir, güneşli çöl :: 🌧️ Hep yağmurlu bir şehirde yaşamak / 🏜️ Hep güneşli bir çöl kasabasında yaşamak
Bir saat erken, on dakika geç :: 🕰️ Her yere 1 saat erken gitmek / ⏰ Her yere 10 dakika geç kalmak
Evin büyüklüğü ve komşular :: 🏠 Küçük ev, harika komşular / 🏰 Büyük ev, çekilmez komşular
Yatağın mı, yastığın mı rahat? :: 🛏️ Çok rahat yatak ama kötü yastık / 🪨 Sert yatak ama mükemmel yastık
Listeyle ya da akışında yaşamak :: 📝 Her şeyi listeyle planlayarak yaşamak / 🌊 Her şeyi akışına bırakmak
Her gün ya da haftada bir temizlik :: 🧹 Her gün 10 dakika temizlik / 🧼 Haftada bir gün baştan sona temizlik
İki yılda bir ülke, ömürlük ev :: 🌍 Her 2 yılda bir başka ülkede yaşamak / 🏡 Ömür boyu aynı evde yaşamak
Kalabalık aile ya da yalnız ev :: 👨‍👩‍👧‍👦 Kalabalık bir ailenin içinde yaşamak / 🧍 Tamamen tek başına yaşamak
Sosyal medya ve dizi-film vedası :: 📱 Sosyal medyanın hayatından tamamen çıkması / 📺 Dizi ve filmlerin hayatından tamamen çıkması
Bitmeyen yaz ya da kış :: ☀️ Sonsuza kadar yaz / ❄️ Sonsuza kadar kış
Hafta sonu evde veya dışarıda :: 🛋️ Hafta sonu evden hiç çıkmamak / 🚗 Hafta sonu evde hiç durmamak
Dört saat mi, on saat mi uyku? :: 💤 Günde 4 saat uyuyup hiç yorulmamak / 😴 Günde 10 saat uyumak zorunda olmak
Orman kulübesi ve gökdelen :: 🌲 Ormanın içinde internetsiz bir kulübe / 🏢 Gökdelenin en üst katında küçük bir stüdyo
Her işi kendin yapmak ya da ödemek :: 🔧 Her şeyi kendin yapmak: yemek, tamir, temizlik / 💳 Her iş için birine para vermek
Sabah köpek, gece kedi mesaisi :: 🐶 Köpek sahibi olup her sabah 6'da yürüyüş / 🐱 Kedi sahibi olup her gece 3'te koşturma
Tatil boyunca işin sınırı :: 🏖️ Tatilde hiç iş mesajı açmamak, dönüşte yığınla iş / 💻 Tatilde her gün 30 dakika çalışıp rahat dönmek
Paylaşılan ve özel kalan anlar :: 📸 Her anı fotoğraflayıp paylaşmak / 🤐 Hiçbir şey paylaşmadan yaşamak
Bir ay bildirim ve mesaj düzeni :: 🔕 Bir ay hiç bildirim almamak / 📬 Bir ay hiç e-posta ve mesaj açmamak`},

{id:"oyun", name:"Teknoloji ve Oyun", em:"🎮", h:225, heads:["Oyuncu kararı","Hangisini seçerdin?","Sistem soruyor"], q:`
Bir ay telefon ya da bilgisayar yok :: 📱 Bir ay telefonsuz / 💻 Bir ay bilgisayarsız
Hayatın sanal ya da gerçek hâli :: 🕶️ Sanal gerçeklikte kusursuz bir hayat / 🌍 Gerçek dünyada sıradan bir hayat
Çiple bilmek, kendi başına öğrenmek :: 🧠 Beynine çip taktırıp her şeyi bilmek / 📚 Hiçbir şey taktırmadan kendin öğrenmek
Robota dönüşeceksin, asla ölmeyeceksin ama duyguların kalacak :: 🤖 Kabul / 🫀 Ret
30 ve 240 FPS arasında :: 🐢 Sonsuza kadar 30 FPS ama harika grafik / 🐇 240 FPS ama eski grafik
Kayıtsız on saat, elli tekrar :: 💾 Kayıt almadan 10 saat oynamak / 🔁 Aynı bölümü 50 kez tekrar etmek
Oyunda kupa ya da yapımcılık :: 🏆 Dünya şampiyonu bir e-sporcu olmak / 🛠️ Efsane bir oyunun yapımcısı olmak
Kahraman mı, son bölüm canavarı mı? :: 🦸 Bir oyunun kahramanı olmak / 😈 Bir oyunun son bölüm canavarı olmak
Son canavar: Bir ya da yüz deneme :: 🐲 Son canavarı ilk denemede yenmek / 💪 100 denemede yenip hikâyesini anlatmak
Sınırsız envanter ve can :: 🎒 Sınırsız envanter / ❤️ Sınırsız can
Sosyal ağ mı, video platformu mu? :: 📵 Bir yıl sosyal medyasız / 🎬 Bir yıl video platformsuz
Arama geçmişi ve özel mesajlar :: 🔍 Arama geçmişinin herkese açılması / 💬 Bütün mesajlarının herkese açılması
Kararı yapay zekâya ya da şansa :: 🤖 Bütün kararlarını yapay zekâya bıraktırmak / 🪙 Bütün kararlarını yazı turayla vermek
En sevdiğin oyun ve yenileri :: 🎮 En sevdiğin oyunu bir daha hiç oynayamamak / 🆕 Bir daha hiç yeni oyun oynayamamak
Çocukluk oyunu ya da yeni keşif :: 🧸 Çocukluğunun oyununu yenilenmiş hâliyle oynamak / ✨ Hiç duyulmamış yepyeni bir oyun
Zombi ya da uzaylı istilası :: 🧟 Zombi kıyametinde hayatta kalmak / 🛸 Uzaylı istilasında hayatta kalmak
Oyunla gerçek dünya bir günlüğüne :: 🕹️ Bir günlüğüne oyunun içine girmek / 🧩 Oyun karakterinin bir günlüğüne gerçek dünyaya gelmesi
Fotoğraf albümü ve telefon rehberi :: 📸 Telefonundaki bütün fotoğrafların silinmesi / 📇 Rehberindeki bütün numaraların silinmesi
Her anın kaydı ya da hiç kayıt yok :: 🎥 Hayatının her anının otomatik kaydedilmesi / 🌫️ Hiçbir anının hiçbir kaydının olmaması
Gizli bölümler ve bitirme rekoru :: 🗝️ Oyundaki bütün gizli bölümleri bulmak / ⏱️ Oyunu rekor sürede bitirmek
Arkadaşlarla yenilgi, yabancılarla zafer :: 🤝 Arkadaşlarınla aynı takımda kaybetmek / 🥇 Tanımadığın insanlarla kazanmak
Telefonun hızı ve kırık ekranı :: 📲 Ekranı kırık ama çok hızlı bir telefon / 🐌 Ekranı sağlam ama çok yavaş bir telefon
Tek kişilik korku, kalabalık parti :: 👻 Gece tek başına korku oyunu / 🎉 Kalabalıkla parti oyunu
Kesintisiz internet, haftalık şarj :: 📶 Hiç kopmayan internet / 🔋 Bir hafta giden şarj`},

{id:"eglence", name:"Film, Dizi ve Müzik", em:"🎬", h:315, heads:["Perde açılıyor","Bu akşam hangisi?","Hangisine razısın?"], q:`
Müziksiz mi, film ve dizisiz mi? :: 🎧 Bir yıl müziksiz / 🎞️ Bir yıl film ve dizisiz
Sevdiğin film mi, 100 yeni film mi? :: 🔁 En sevdiğin filmi ilk kez izliyormuş gibi yeniden izlemek / 🆕 Hiç izlemediğin 100 harika film
Hayatının müziği ve anlatıcısı :: 🎶 Hayatının bir fon müziği olması / 🎙️ Hayatını bir anlatıcının seslendirmesi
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
Sonu erken bilmek, geç izlemek :: 🚫 Her şeyin sonunu önceden öğrenmek / 🕰️ Hiçbir şeyi zamanında izleyememek
Kötü final mi, yarım kalan dizi mi? :: 🎬 En sevdiğin dizinin berbat bir finalle bitmesi / ✂️ Hiç bitmeden iptal edilmesi
Solo şarkı mı, tek başına dans mı? :: 🎤 Herkesin önünde tek başına şarkı söylemek / 💃 Herkesin önünde tek başına dans etmek
90’lar mı, bu yılın şarkıları mı? :: 📻 Sadece 90'lar şarkılarını dinlemek / 📲 Sadece bu yılın şarkılarını dinlemek
Kısa şöhret mi, ömürlük müzik mi? :: 🎸 Ünlü bir grupta 5 yıl parlayıp dağılmak / 🎻 Hiç ünlü olmadan ömür boyu müzik yapmak
Sinemada hangisine katlanırdın? :: 🍿 Sinemada yanındakinin sürekli konuşması / 📱 Yanındakinin telefon ışığını hiç kapatmaması
Uzun destan mı, hızlı film mi? :: 🎞️ Üç saatlik destansı bir film / ⏱️ Doksan dakikalık hızlı bir film
Dizi figüranı mı, başkarakter sesi? :: 🎭 Ünlü bir dizide figüran olmak / 🎙️ Bir çizgi filmde ana karakteri seslendirmek
Gülememek mi, korkamamak mı? :: 😂 Komedi filmlerine hiç gülememek / 😱 Korku filmlerinden hiç korkamamak
Açık çalma listesi, izleme geçmişi :: 🎧 Çalma listenin herkese açık olması / 👀 İzleme geçmişinin herkese açık olması`},

{id:"spor", name:"Spor", em:"⚽", h:100, heads:["Düdük çaldı","Sahaya çık","Taraftar kararı"], q:`
Futbol sahası mı, film seti mi? :: ⚽ Dünyanın en iyi futbolcusu olmak / 🎬 Dünyanın en iyi oyuncusu olmak
Son dakika golü mü, kurtarış mı? :: 🎯 Son dakikada golü atmak / 🧤 Son dakikada penaltıyı kurtarmak
Dünya Kupası mı, olimpiyat altını? :: 🏆 Dünya Kupası kazanmak / 🥇 Olimpiyat altını kazanmak
İyi oyun mu, şanslı galibiyet mi? :: 😤 90 dakika iyi oynayıp kaybetmek / 🍀 Kötü oynayıp şansla kazanmak
Yedek kulübesi mi, yıldızlık mı? :: 🪑 Sevdiğin takımda yedek kalmak / ⭐ Küçük bir takımda yıldız olmak
Deplasman zaferi mi, evde kupa mı? :: 📣 Deplasmanda son dakika galibiyeti / 🏠 Kendi sahanda şampiyonluk kutlaması
Sağlam kariyer mi, kısa efsane mi? :: 🦵 Hiç sakatlanmayan ortalama bir sporcu olmak / 🌠 5 yıl parlayan bir efsane olmak
Kupa serisi, son hafta heyecanı :: 🏆 Takımının 10 yıl üst üste şampiyon olması / 🎢 Her sezonun son haftada belli olması
Sahanın mı, kulübenin mi efsanesi? :: 🧢 Efsane bir teknik direktör olmak / 👟 Efsane bir oyuncu olmak
Spiker sesi mi, tribün uğultusu mu? :: 🎙️ Maçı spikersiz izlemek / 🔇 Maçı tribün sesi olmadan izlemek
Ezeli rakipte yıldız olmak :: 🔄 Ezeli rakip takımda dünya yıldızı olmak / ❤️ Kendi takımında sıradan bir oyuncu olmak
Finalin skoru mu, senin oyunun mu? :: 🟥 Finalde kırmızı kart görüp takımının kazanması / ⚽ Finalde 2 gol atıp takımının kaybetmesi
Maçları izlemek mi, kupayı görmek mi? :: 🙈 Sen bir yıl boyunca tek maç izleyemeyeceksin / 📺 Her maçı izlersin, takım şampiyon olamaz
Olimpiyat sırası mı, bölge altını? :: 🏅 Olimpiyatlarda dördüncü olmak / 🥇 Bölge şampiyonasında birinci olmak
Finali statta mı, evde mi izlersin? :: 🏟️ Final maçını statta izleyip golü kaçırmak / 📺 Evde izleyip her anı görmek
Millî başarı mı, kulüp kupası mı? :: 🌍 Milli takımın Dünya Kupası'nda yarı final oynaması / 🏆 Takımının Avrupa'da şampiyon olması
Satranç zaferi mi, koşu rekoru mu? :: 🧠 Satranç dünya şampiyonunu bir kez yenmek / 🏃 100 metrede bir kez dünya rekoru kırmak
Boks raundu mu, teke tek basket mi? :: 🥊 Profesyonel bir boksörle 1 raunt çıkmak / 🏀 Profesyonel bir basketbolcuyla 1'e 1 maç
Everest zirvesi, Boğaz geçişi :: 🧗 Everest'in zirvesine çıkmak / 🏊 Boğaz'ı yüzerek geçmek
Spiker mi, hakem mi olurdun? :: 🎙️ Maç spikeri olmak / 🟨 Hakem olmak
Penaltıyı atmak mı, kurtarmak mı? :: 🥅 Penaltıda kaleci sen, atan dünyanın en iyisi / ⚽ Penaltıyı sen atıyorsun, kalede dünyanın en iyisi
Halı sahada kale mi, forvet mi? :: 🧤 Halı sahada kaleci olmak / 🎯 Halı sahada forvet olmak
Yuhalanan yıldız, sevilen oyuncu :: 📢 Taraftarın yuhaladığı bir yıldız olmak / 💙 Taraftarın tapındığı sıradan bir oyuncu olmak
Günlük adım mı, yoğun antrenman mı? :: 👟 Her gün 10 bin adım / 🏋️ Haftada üç gün yoğun antrenman`},

{id:"seyahat", name:"Seyahat ve Macera", em:"🧭", h:170, heads:["Bilet senden","Yola çık","Hangi macera?"], q:`
Dağda bir ay, otelde bir hafta :: 🏕️ Bir ay dağlarda çadırda / 🏨 Bir hafta beş yıldızlı otelde
Kalabalık şehir, ıssız ada :: 🗼 Kalabalık bir dünya şehrinde bir ay / 🏝️ Issız bir adada bir ay
Karavanla Türkiye, gemiyle dünya :: 🚐 Karavanla Türkiye turu / 🚢 Gemiyle dünya turu
Yalnız gezi mi, grup turu mu? :: 🧳 Tek başına gezmek / 👨‍👩‍👧 Kalabalık bir grupla gezmek
Gezide objektif mi, kendi gözün mü? :: 📸 Her anı fotoğraflamak / 👀 Hiç fotoğraf çekmeden yaşamak
Uzayın boşluğu, okyanusun dibi :: 🚀 Uzaya turist olarak gitmek / 🤿 Okyanusun en derin noktasına inmek
Otuz ülke mi, bir ülkede bir ay mı? :: 🌍 30 ülkeyi birer gün görmek / 🏡 Tek bir ülkede 1 ay yaşamak
Alıştığın tatil mi, yeni rota mı? :: 📍 Her yıl aynı sevdiğin yere gitmek / 🆕 Her yıl hiç görmediğin bir yere gitmek
Kuzey ışıkları, çöl yıldızları :: 🌌 Kuzey ışıklarını izlemek / 🏜️ Çölde yıldızların altında uyumak
Plansız gezi mi, rehberle mi? :: 🗺️ Haritasız ve plansız gezmek / 🧭 Her adımı rehberle gezmek
Afrika safarisi, Antarktika gezisi :: 🦁 Afrika'da safari / 🐧 Antarktika'da penguenler
Yerel tatlar mı, bildiğin yemek mi? :: 🍜 Gittiğin her yerde sadece yerel yemek / 🍔 Her yerde hep bildiğin yemek
Uçakta orta, otobüste cam kenarı :: ✈️ 12 saatlik uçuşta orta koltuk / 🚌 24 saatlik otobüs yolculuğunda cam kenarı
İlk gün bavul mu, telefon mu kayıp? :: 🧳 Tatilin ilk gününde bavulun kaybolması / 📱 Tatilin ilk gününde telefonun kaybolması
Yerel dili mi, şehri mi bilmek? :: 🗣️ Gittiğin her ülkenin dilini anında konuşmak / 🧭 Gittiğin her şehri yerlisi gibi bilmek
Dağ manzarası mı, otel konforu mu? :: ⛺ Dağ başında yıldızlar ama tuvalet yok / 🏨 Şehir otelinde konfor ama manzara yok
Maldivler mi, Japonya mı? :: 🏝️ Maldivler'de bir hafta / 🏯 Japonya'da bir hafta
Kısa lüks mü, uzun ucuz tatil mi? :: 💎 Lüks ama sadece bir hafta / 🎒 Ucuz ama tam üç ay
Trenle Avrupa, arabayla Anadolu :: 🚂 Trenle Avrupa turu / 🛣️ Arabayla Anadolu turu
Tartışmalı tatil, yalnız tatil :: 🤝 En yakın arkadaşınla tatil, ama sürekli tartışacaksınız / 🧍 Tek başına tatil, ama konuşacak kimse yok
Kraterin kenarı, buzulun üstü :: 🌋 Yanardağın kraterine bakmak / 🧊 Buzulların üzerinde yürümek
Kapadokya balonu, Ege koyları :: 🎈 Kapadokya'da balona binmek / 🏊 Ege'de koy koy yüzmek
Yurt dışı mı, Türkiye’de beş şehir? :: ✈️ Her yıl bir kez yurt dışı / 🇹🇷 Her yıl Türkiye'de 5 farklı şehir
Şatoda mı, ağaç evde mi bir gece? :: 🏰 Bir şatoda tek başına bir gece / 🌳 Ormanda bir ağaç evde tek başına bir gece`},

{id:"ikilem", name:"Zor İkilemler", em:"🤯", h:285, heads:["Mecbur kalsan","Kaçış yok","Seçmek zorundasın"], q:`
Konuşmaktan mı, müzikten mi vazgeçerdin? :: 🔇 Bir daha hiç konuşamamak / 🎵 Bir daha hiç müzik dinleyememek
Tüm anılar mı, silme hakkı mı? :: 🧠 Her şeyi hatırlamak / 🧽 İstediğin anıyı silebilmek
Ömrünü baştan bilmek ister misin? :: 📅 Kaç yıl yaşayacağını bilmek / ❓ Hiç bilmemek
Yalan söyleyememek, yalana inanmak :: 🤥 Hiç yalan söyleyememek / 🙉 Sana söylenen her yalana inanmak
Kimin düşünceleri açıkta kalsın? :: 👀 Herkesin senin düşüncelerini duyması / 📢 Senin herkesin düşüncelerini duyman
Aynı gün döngüsü, atlanan yıl :: 🔁 Aynı günü bir yıl boyunca yaşamak / ⏩ Hayatından bir yılı atlamak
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
Açık düşünceler, sınırlı konuşma :: 📢 Her düşündüğünü yüksek sesle söylemek / 🤐 Günde sadece 100 kelime konuşabilmek
Oturmadan mı, uzanmadan mı bir yıl? :: 🪑 Bir yıl hiç oturamamak / 🛏️ Bir yıl hiç uzanamamak
Düşük şarj mı, yavaş internet mi? :: 📱 Telefonunun hep %10 şarjda olması / 🐢 İnternetinin hep çok yavaş olması
Son 5 yıl mı, gelecek 5 yıl mı? :: 🔙 Son 5 yılını silip yeniden yaşamak / ⏭️ Önümüzdeki 5 yılı şimdiden bilmek
Unutulmak mı, herkesi unutmak mı? :: 😶 Herkesin seni unutması / 🙃 Senin herkesi unutman
Gülmeden mi, ağlamadan mı? :: 🥲 Bir daha hiç ağlayamamak / 😐 Bir daha hiç gülememek
Büyük aşk mı, acısız bir hayat mı? :: 💔 Hiç büyük aşk yaşamamak ama hiç acı da çekmemek / ❤️‍🩹 İkisini de sonuna kadar yaşamak`},

{id:"ask", name:"Aşk ve Arkadaşlık", em:"💞", h:338, heads:["Kalbin ne diyor?","Hangisini isterdin?","İlişki kararı"], q:`
Âşık etmek mi, zihnini okumak mı? :: 💘 Bir kişiyi kendine âşık edebilmek / 💭 O kişinin düşüncelerini okuyabilmek
İlk mesajı kim atsın? :: 💌 İlk mesajı senin atman / ⏳ Karşı tarafın yazmasını beklemek
Çekirdek dostluk, geniş çevre :: 👫 Az ama öz arkadaş / 🎉 Kalabalık bir arkadaş grubu
Dostlukta dürüstlük mü, destek mi? :: 🤝 Acı gerçeği söyleyen bir arkadaş / 🤗 Her zaman destekleyen bir arkadaş
Büyük sürpriz mi, günlük jest mi? :: 🌹 Yılda bir büyük romantik sürpriz / ☕ Her gün küçük güzel jestler
Görkemli düğün mü, uzun balayı mı? :: 💍 Görkemli bir düğün / 🏝️ O parayla uzun bir balayı
Güldüren mi, düşündüren mi? :: 😂 Seni çok güldüren biri / 🧠 Seni çok düşündüren biri
Tartışmayı şimdi mi, sonra mı çözmek? :: 🏃 Tartışınca hemen konuşup çözmek / 🌙 Bir gece bekleyip sakin konuşmak
Çocukluk dostu mu, yeni çevre mi? :: 🕰️ Çocukluk arkadaşınla ömür boyu yakın kalmak / 🆕 Her on yılda yepyeni bir çevre kurmak
Hayalindeki iş mi, aynı şehir mi? :: 🧳 Sevdiğin kişiden ayrı şehirde hayalindeki iş / 🏠 Aynı şehirde sıradan bir iş
Bir bakışta aşk mı, dostluktan mı? :: 👀 İlk görüşte aşk / 🌱 Arkadaşlıktan doğan aşk
Sırrı saklamak mı, dostu korumak mı? :: 🤐 Arkadaşının sırrını ömür boyu saklamak / 🗣️ Onu korumak için sırrını söylemek
Ailenin gözdesi, dostlarının gözdesi :: 👨‍👩‍👧‍👦 Ailenin çok sevdiği biri / 👯 Arkadaşlarının çok sevdiği biri
Unutulan yıl dönümü, yanlış hediye :: 🎈 Yıl dönümünü unutmak / 🎁 Yıl dönümünde çok yanlış bir hediye almak
Zıt mı, benzer mi? :: 🧩 Zıt karakterler / 🪞 Birbirine çok benzeyenler
Affetmek hemen mi, zamanla mı? :: 🕊️ Hemen affetmek / ⏳ Zamanla affetmek
İlişkide telefon mahremiyeti :: 🔓 Telefonlarınızın birbirinize tamamen açık olması / 🔒 Tamamen kapalı olması
Eski sevgiliyle düğünde :: 🥂 Eski sevgilinle aynı düğünde, aynı masada oturmak / 🎤 Eski sevgilinin düğününde konuşma yapmak
Büyük aşk mı, huzurlu ömür mü? :: 💞 Bir büyük aşk yaşayıp kaybetmek / 🕊️ Hiç büyük aşk yaşamadan huzurlu bir ömür
Sevgilini kim sevmese daha zor? :: 👯 En yakın arkadaşının sevgilini hiç sevmemesi / 👨‍👩‍👧 Ailenin sevgilini hiç sevmemesi
Sevgilinin geçmişini bilmek :: 🗝️ Sevgilinin bütün geçmişini bilmek / 🌫️ Geçmişi hakkında hiçbir şey bilmemek
Arkadaşa borç vermek, hiç vermemek :: 💸 Arkadaşına borç verip geri istememek / 🙅 Kimseye hiç borç vermemek
Hep haklı mı, hiç tartışmasız mı? :: 💬 Her tartışmada haklı çıkmak / 🕊️ Hiç tartışmamak
Özel günler ve sevgi dili :: 📅 Sevgilin her özel günü unutuyor ama seni çok seviyor / 💐 Her şeyi hatırlıyor ama duygularını hiç söylemiyor`},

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
Sınıf birincisi, okulun gözdesi :: 🏆 Sınıf birincisi olmak / 🤹 Okulun en sevilen öğrencisi olmak
Patronun öğretmenin mi, dostun mu? :: 💼 Hayalindeki iş, ama patronun en sevmediğin öğretmenin / 😐 Sıradan bir iş, ama patronun en yakın arkadaşın
Çalışma günü ve maaş dengesi :: 🧑‍💼 Haftada 3 gün çalışıp yarı maaş / 💰 Haftada 6 gün çalışıp iki kat maaş
Hızlı diploma, uzun öğrenci hayatı :: 🎓 Üniversiteyi 3 yılda bitirmek, sosyal hayat sıfır / 🎉 6 yılda bitirmek, efsane anılar
Sınıfta azar mı, veli çağrısı mı? :: 📣 Bütün sınıfın önünde azar işitmek / 📨 Velinin okula çağrılması
Ezberle geçmek, anlayarak öğrenmek :: 🧠 Bütün sınavları ezberle geçmek / 💡 Gerçekten anlayıp ortalama not almak
Büyük şirket mi, kurucu ortaklık mı? :: 🏢 Herkesin tanıdığı dev bir şirkette sıradan biri / 🚀 Kimsenin bilmediği bir girişimde kurucu ortak
Meslek değiştirmek mi, ustalık mı? :: 🔄 Her yıl başka bir meslek denemek / 🎯 Ömür boyu tek meslekte usta olmak
Yanlış mesaj mı, açık mikrofon mu? :: 📧 Patron hakkındaki mesajı yanlışlıkla patrona atmak / 🎤 Toplantıda mikrofonun açık kaldığını fark etmemek
Kimin maaşı kime açık? :: 👀 Maaşının herkes tarafından bilinmesi / 🙊 Herkesin maaşını senin bilmen
Güvenli iş, yurt dışında projeler :: 🏛️ Emekliliğe kadar aynı yerde güvenli bir iş / 🌍 Her yıl başka bir ülkede proje bazlı iş
Okula baştan mı, bir daha hiç mi? :: 🎒 Bugünkü aklınla okula baştan başlamak / 🎓 Okula bir daha asla dönmemek`},

{id:"turkiye", name:"Türkiye Usulü", em:"🧿", h:355, heads:["Bizden biri","Memleket meselesi","Hangisi daha bizden?"], q:`
Küçük İstanbul evi, büyük İzmir evi :: 🌉 İstanbul'da küçük bir ev / 🌊 İzmir'de büyük bir ev
Bayramda memleket mi, tatil mi? :: 🏕️ Bayramda memlekete gitmek / ✈️ Bayramda tatile gitmek
Halayın başı mı, izlemek mi? :: 🎶 Düğünde halay başı olmak / 🪑 Düğünde masada oturup izlemek
Pazarlık mı, etiket fiyatı mı? :: 🛍️ Kapalıçarşı'da pazarlık etmek / 🏬 Alışveriş merkezinde etiket fiyatı
Misafirlikte bir çay daha :: 🫖 Misafirlikte her "bir çay daha" teklifini kabul etmek / 🙅 Hiç kabul etmeyip her seferinde ısrar dinlemek
İstanbul’da hangi yol daha zor? :: 🚗 İstanbul trafiğinde arabada 2 saat / 🚌 Metrobüste ayakta 1 saat
Habersiz komşu, sık arayan anne :: 👵 Komşu teyzenin her sabah habersiz gelmesi / 📞 Annenin günde 6 kez araması
Akraba sorusu: evlilik mi, maaş mı? :: 💍 Akrabaların "Ne zaman evleniyorsun?" sorusu / 💰 Akrabaların "Ne kadar maaş alıyorsun?" sorusu
Bayramda gezen mi, ağırlayan mı? :: 🛋️ Bayramda bir günde 15 evi gezmek / 🏠 Bütün akrabaların bir günde sizin eve gelmesi
Annenin yemeği, kayınvalide sofrası :: 🥘 Annenin yemeğini eleştirmek / 🍽️ Kayınvalidenin yemeğini eleştirmek
Annenin verdiği mont :: 🧥 Annenin "Üşürsün" diye verdiği montu giymek / 🥶 Montu almayıp gerçekten üşümek
Doktor baskısı, sanatçıya tepki :: 🩺 Herkesin "Doktor ol" dediği çocuk olmak / 🎨 Herkesin "Bu da iş mi?" dediği sanatçı olmak
Yazlıkta mı, yaylada mı? :: 🏖️ Bütün yazı yazlıkta geçirmek / 🏔️ Bütün yazı yaylada geçirmek
Hamsi mi, zeytinyağlı mı? :: 🐟 Karadeniz hamsisi / 🫒 Ege zeytinyağlıları
Tavlada kazanmak, okeyde kaybetmek :: 🎲 Tavlada hep kazanıp çok konuşan olmak / 🀄 Okeyde hep kaybedip susan olmak
Aynı apartman ya da 1000 km :: 🏠 Ailenle aynı apartmanda oturmak / 🗺️ Ailenden 1000 kilometre uzakta yaşamak
Uzun yolda mola kararı :: 🚘 Aileyle uzun yolda her mola yerinde durmak / ⏱️ 10 saat hiç durmadan gitmek
Sabah simidi mi, akşam çayı mı? :: 🥯 Bir daha hiç sabah simidi yememek / 🍵 Bir daha hiç akşam çayı içmemek
Nazar boncuğu mu, tahtaya vurmak mı? :: 🧿 Nazara inanıp boncuk takmak / 🪵 Her iyi habere tahtaya vurmak
Pazarda tatmak, markette seçmek :: 🛒 Pazarda her şeyi tadarak almak / 🏪 Markette hiçbir şeyi tatmadan almak
Martılı vapur, nostaljik tramvay :: 🚢 Vapurda martılara simit atmak / 🚋 Nostaljik tramvayla caddeyi gezmek
Akşam haberleri ve kumanda :: 📺 Akşam haberlerini ailecek izlemek / 🔇 Kumandanın ömür boyu hiç sende olmaması
Misafirlikte “Doydum” demek :: 🍽️ Misafirlikte "Doydum" dedikten sonra yine yemek / 😬 Yemeyip ev sahibini kırmak
Sınav sonucu ve akraba merakı :: 🎓 Sınav sonucunu bütün akrabaların bilmesi / 🤫 Kimsenin bilmemesi ama her bayram sorulması`},

{id:"fantastik", name:"Fantastik ve Bilim Kurgu", em:"🐉", h:245, heads:["Kapı aralandı","Başka bir evrende","Hangisi olurdun?"], q:`
Büyü okulu mu, uzay akademisi mi? :: 🧙 Büyü okulunda öğrenci olmak / 🚀 Uzay akademisinde öğrenci olmak
Ölümsüz vampir, dolunayda kurt adam :: 🧛 Ölümsüz bir vampir olmak / 🐺 Dolunayda dönüşen bir kurt adam olmak
Uzaylıyla tanışmak, gezegene inmek :: 👽 Uzaylılarla ilk teması kuran kişi olmak / 🌌 Yeni bir gezegene ilk ayak basan kişi olmak
Tek büyü sınırsız, her büyü bir kez :: 🪄 Tek bir büyüyü sınırsız kullanmak / 📜 Her büyüyü sadece bir kez kullanmak
Robot düzeni mi, doğayla yaşam mı? :: 🤖 Robotların yönettiği kusursuz düzenli bir dünya / 🌿 Teknolojisiz, doğayla iç içe bir dünya
Koloni için Ay mı, Mars mı? :: 🌕 Ay'da koloni kurmak / 🔴 Mars'ta koloni kurmak
Dilekte sayı mı, güvence mi? :: 🧞 Üç dilek hakkı ama biri ters tepecek / ⭐ Tek dilek hakkı ama sorunsuz
Kara deliğin içi, evrenin sınırı :: 🕳️ Bir kara deliğin içini görmek / 🌠 Evrenin sınırına ulaşmak
Hayaletlerle sohbet mi, kehanet mi? :: 👻 Hayaletlerle konuşabilmek / 🔮 Bir kehaneti bilen tek kişi olmak
Paralel benliğin mi, çocukluğun mu? :: 🚪 Paralel evrendeki kendinle tanışmak / 👶 Kendi çocukluğunla tanışmak
Ölümsüzlük mü, yeniden gençlik mi? :: 🧪 Ölümsüzlük iksirini içmek / 🧬 İstediğin zaman gençleşebilmek
Büyücünün çırağı, kahramanın dostu :: 🦹 Kötü bir büyücünün çırağı olmak / 🧑‍🌾 Kahramanın köydeki en yakın arkadaşı olmak
Görünmezlik yüzüğü, uçuş pelerini :: 💍 Seni görünmez yapan bir yüzük / 🧥 Seni uçuran bir pelerin
Bilinmeyen dünyaya açılan portal :: 🌀 Bir portaldan bilinmeyen bir dünyaya geçmek / 🔒 Portalı sonsuza dek kapatmak
Taht mı, baş büyücünün yeri mi? :: 👑 Bir krallığın hükümdarı olmak / 🧙 O krallığın baş büyücüsü olmak
Apartmanda ejderha, görünmez at :: 🐉 Bir ejderha senin, ama apartmanda yaşıyorsun / 🦄 Bir tek boynuzlu at senin, ama onu sadece sen görebiliyorsun
Cin arkadaşına, tek dilek sana :: 🧞 Lambadaki cin senin, ama dilekleri en yakın arkadaşın tutuyor / 🪄 Sadece bir dilek, ama tamamen senin
Başka evrende ün mü, kendi evrenin? :: 🌐 Ünlü olduğun bir evrene geçmek, ama sevdiklerin seni tanımıyor / 🏠 Kendi evreninde kalmak
Uzaylı ziyareti mi, kaçırılmak mı? :: 👽 Uzaylıların senin şehrine inmesi / 🛸 Uzaylıların seni bir günlüğüne kaçırması
Klonun mu, 70 yaşındaki hâlin mi? :: 🧬 Kendi klonunla tanışmak / 👴 70 yaşındaki hâlinle tanışmak
Yazılmış kader mi, kendi yolun mu? :: 🗡️ Kaderi belli olan seçilmiş kahraman olmak / 🎲 Kaderini kendin yazan sıradan biri olmak
Ev işi büyüsü mü, savaş büyüsü mü? :: 🧹 Sadece ev işlerini yapan büyüler / ⚔️ Sadece savaşta işe yarayan büyüler
Dünya’da kalmak mı, gemiye binmek? :: 🚀 Dünya'nın sonu yaklaşırken uzay gemisine binmek / 🏠 Sevdiklerinle Dünya'da kalmak
Denizin altında, bulutların üstünde :: 🧜 Deniz altı krallığında yaşamak / ☁️ Bulutların üstündeki şehirde yaşamak`},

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
Yanlış kişiye giden mesaj :: 💬 Sevgiline yazdığın mesajı yanlışlıkla annene atmak / 📤 Patronun hakkındaki mesajı yanlışlıkla patrona atmak
Boşa el sallamak, açık telefon :: 👋 Biri sana değil arkasındakine el sallarken karşılık vermek / 📞 Telefonu kapattım sanıp arkasından konuşmak
Dökülen yemek, karışan isim :: 🍝 İlk buluşmada üstüne yemek dökmek / 🗣️ İlk buluşmada karşındakinin adını yanlış söylemek
Sunumda titremek ya da donmak :: 🎤 Sunumda sesinin titremesi / 😶 Sunumda her şeyi unutup donup kalmak
Açık fermuar, dişte maydanoz :: 👖 Bütün gün fermuarının açık kalması / 🥬 Bütün gün dişinde maydanozla gülümsemek
Düğünde fotoğraf, internette video :: 📸 Düğününde eski utanç verici fotoğraflarının gösterilmesi / 📹 Eski bir videonun internette ünlü olması
Öğretmene “anne”, garsona “size de” :: 🙋 Öğretmene yanlışlıkla "Anne" demek / 🍽️ Garson "Afiyet olsun" deyince "Size de" demek
Reddedilen kart, unutulan cüzdan :: 💳 Kasada kartın üç kez reddedilmesi / 🧾 Restoranda hesabı öderken cüzdanı evde unuttuğunu fark etmek
Doğum günü şarkısı, hediye açılışı :: 🎂 Herkesin sana doğum günü şarkısı söylediği o an / 🎁 Herkesin önünde hediye açmak
Ters kapı, merdivende tökezleme :: 🚪 "Çekiniz" yazan kapıyı herkesin önünde itmek / 🪜 Merdivende herkesin önünde tökezlemek
Annen oyun sohbetinde ya da derste :: 🎮 Annenin oyun sohbetine "Yemek hazır" diye girmesi / 💻 Online derste annenin arkadan bağırması
Derste horlamak, uykuda sır vermek :: 😴 Derste kendi horlamanla uyanmak / 💤 Uykunda konuşup bütün odaya sır vermek
Açık kamera mı, açık mikrofon mu? :: 🤳 Görüntülü toplantıda kameranın açık olduğunu bilmemek / 🎙️ Mikrofonun açık olduğunu bilmemek
Duyulan şarkı, yayılan özel sohbet :: 🎧 Kulaklık takılı sanıp herkesin içinde yüksek sesle şarkı söylemek / 🔊 Özel konuşmanın hoparlörden herkese duyulması
Beğeni kazası, hikâye merakı :: 👍 Hoşlandığın kişinin 3 yıl önceki fotoğrafını yanlışlıkla beğenmek / 👀 Hikâyesine 10 kez bakarken yakalanmak
Kırılan bardak, koltuğa dökülen çay :: 🍵 Misafirlikte en güzel bardağı kırmak / 🛋️ Misafirlikte beyaz koltuğa çay dökmek
Eski öğretmen, yanlış sarılma anı :: 🧑‍🏫 Eski öğretmenine sokakta "Siz kimdiniz?" demek / 🤗 Tanımadığın birine sarılmak üzereyken fark etmek
Sessizlikte hapşırık ya da hışırtı :: 🤧 Sessiz sınav salonunda hapşırık krizine girmek / 🍫 Sessiz salonda bitmeyen bir paket hışırtısı
Müşteriyle çalışanın karıştığı an :: 🛍️ Mağazada çalışan sanıp bir müşteriye soru sormak / 🙋 Çalışan sanılıp bütün müşterilerin sana soru sorması
Grupta dedikodu, tümüne yanıt :: 💬 Dedikodusunu yaptığın kişinin de grupta olduğunu fark etmek / 📧 Yanlışlıkla "Tümünü yanıtla"ya basmak
Kaçan otobüs, kapanan asansör :: 🏃 Otobüse koşup yetişememek, herkes camdan izliyor / 🚪 Asansöre koşup kapının tam yüzüne kapanması
Pistte yalnız, karaokede sözsüz :: 🕺 Düğünde kendini kaptırıp pistte tek başına kalmak / 🎤 Karaokede şarkının ortasında sözleri unutmak
Ters cevap, yanlış okunan ad :: 🙃 "Nasılsın?" sorusuna "Sen de" diye cevap vermek / 🫡 Kalabalıkta adın yanlış okununca yine de ayağa kalkmak
Yanlış arama, açık kalan ekran :: 📱 Telefonun yanlış kişiye görüntülü arama yapması / 🖼️ Ekranını paylaşırken arka planda bir şeyin açık kalması`},

{id:"hayvan", name:"Hayvanlar Âlemi", em:"🦊", h:80, heads:["Hangisi olurdun?","Doğa çağırıyor","Hangisini seçerdin?"], q:`
Bir gün kartal ya da yunus olmak :: 🦅 Bir günlüğüne kartal olmak / 🐬 Bir günlüğüne yunus olmak
Aslan cesareti, baykuş bilgeliği :: 🦁 Aslan kadar cesur olmak / 🦉 Baykuş kadar bilge olmak
Filin gücü mü, çitanın hızı mı? :: 🐘 Fil kadar güçlü olmak / 🐆 Çita kadar hızlı olmak
Kelebek gibi dönüşüm, uzun ömür :: 🦋 Kelebek gibi baştan dönüşmek / 🐢 Kaplumbağa gibi 150 yıl yaşamak
Zürafa kadar uzun, fare kadar ufak :: 🦒 Zürafa boyunda olmak / 🐁 Fare boyunda olmak
Sekiz kol mu, renk değiştirmek mi? :: 🐙 Ahtapot gibi sekiz kolun olması / 🦎 Bukalemun gibi renk değiştirebilmek
Kurt sürüsünün başı, yalnız şahin :: 🐺 Kurt sürüsünün lideri olmak / 🦅 Tek başına süzülen bir şahin olmak
Karanlıkta yön, güçlü koku alma :: 🦇 Yarasa gibi karanlıkta yön bulmak / 👃 Köpek gibi koku almak
Balina şarkısı mı, kuş ötüşü mü? :: 🐳 Balinaların şarkısını anlamak / 🐦 Kuşların ötüşünü anlamak
Timsahlı nehir, yılanlı orman :: 🐊 Timsahlı bir nehri kanoyla geçmek / 🐍 Yılanlı bir ormanı yürüyerek geçmek
Otçul dinozor mu, mamut mu? :: 🦕 Otçul bir dinozoru evcilleştirmek / 🦣 Bir mamutu evcilleştirmek
Yaşlı köpek, sokakta yavru kedi :: 🐾 Barınaktan yaşlı bir köpek sahiplenmek / 🐱 Sokaktan yavru bir kedi sahiplenmek
Tilki kurnazlığı, su samuru neşesi :: 🦊 Tilki kadar kurnaz olmak / 🦦 Su samuru kadar oyuncu olmak
Kedini anlamak mı, anlaşılmak mı? :: 🐱 Kedinin söylediği her şeyi anlamak / 🐶 Köpeğinin senin söylediğin her şeyi anlaması
Ayı ya da köpek balığıyla 1 dakika :: 🦈 Köpek balığıyla 1 dakika aynı havuzda / 🐻 Ayıyla 1 dakika aynı odada
Sokak hayvanlarına yuva, türe hayat :: 🐾 Bütün sokak hayvanlarına yuva bulmak / 🌍 Nesli tükenmek üzere olan bir türü kurtarmak
Tekrarcı papağan, taklitçi maymun :: 🦜 Her duyduğunu tekrarlayan bir papağan / 🐒 Her yaptığını taklit eden bir maymun
Aslanı doğaya, köpeği yanına :: 🦁 Bir aslan yavrusunu büyütüp doğaya bırakmak / 🐕 Bir köpeği ömür boyu yanında tutmak
Karınca gücü, çekirge sıçrayışı :: 🐜 Karınca gibi kendi ağırlığının 50 katını taşımak / 🦗 Çekirge gibi boyunun 20 katı zıplamak
Yunus zekâsı mı, köpek sevgisi mi? :: 🐬 Yunus kadar akıllı bir evcil hayvan / 🐶 Sıradan ama sana tapan bir köpek
Kangal sahiplenmek, kurdun güveni :: 🐕 Bir Kangal'ın sahibi olmak / 🐺 Vahşi bir kurdun güvenini kazanmak
Bir gün evinde kedi ya da köpek :: 🐈 Bir günlüğüne kendi evinde kedi olmak / 🐕 Bir günlüğüne kendi evinde köpek olmak
Evde yılan mı, tarantula mı? :: 🐍 Evde yılan beslemek / 🕷️ Evde tarantula beslemek
Doğada kutup ayısı mı, kaplan mı? :: 🐻‍❄️ Kutup ayısını doğada görmek / 🐅 Kaplanı doğada görmek`},

{id:"nostalji", name:"Çocukluk ve Nostalji", em:"🪁", h:300, heads:["Çocukken hangisi?","Eski günler","Hangisini özledin?"], q:`
Uçurtma mı, bisiklet mi? :: 🪁 Uçurtma uçurmak / 🚲 Bisiklet sürmek
Saklambaç mı, yakalamaca mı? :: 🙈 Saklambaç / 🏃 Yakalamaca
Sabah çizgi filmi, akşam masalı :: 📺 Sabah çizgi filmleri / 🌙 Akşam masalları
Bakkal şekeri, dondurmacının sesi :: 🍭 Bakkaldan şeker almak / 🍦 Dondurmacının sesini duymak
Sokakta top mu, ip mi? :: ⚽ Sokakta top oynamak / 🪢 İp atlamak
Okulun ilk günü, karne günü :: 🎒 Okulun ilk günü / 📜 Karne günü
Eski oyuncak, görülmemiş fotoğraf :: 🧸 En sevdiğin oyuncağı geri bulmak / 📷 Hiç görmediğin çocukluk fotoğraflarını bulmak
Atari salonu mu, internet kafe mi? :: 🕹️ Atari salonu / 💿 İnternet kafe
Kaset dinlemek, radyodan kayıt :: 📼 Kasetten müzik dinlemek / 📻 Radyodan şarkı kaydetmek
Anneannede yaz mı, yaz kampı mı? :: 🏡 Yaz tatilini anneannende geçirmek / ⛺ Yaz kampına gitmek
Beslenme çantası, kantin sırası :: 🧃 Beslenme çantası / 🥪 Kantin sırası
Kokulu silgi mi, misket mi? :: ✏️ Kokulu silgi koleksiyonu / 🔮 Misket koleksiyonu
Su birikintisi mi, kar tatili mi? :: 🌧️ Yağmurda su birikintilerine basmak / ❄️ Kar tatili haberini almak
Ev telefonu mu, kapıya gelmek mi? :: 📞 Ev telefonuyla arkadaşını aramak / 🚪 Kapısını çalıp oyuna çağırmak
Çocukluk doğum günü, bayram sabahı :: 🎂 Çocukluk doğum günü partine dönmek / 🎆 Çocukluk bayram sabahına dönmek
Anne kurabiyesi, nine gözlemesi :: 🍪 Annenin kurabiyesi / 🥞 Büyükannenin gözlemesi
İlk oyun, ilk film: bir kez daha :: 🎮 Çocukken oynadığın ilk oyunu yeniden oynamak / 🎬 Çocukken izlediğin ilk filmi yeniden izlemek
Mum ışığı, yorgan altı feneri :: 🕯️ Elektrikler kesilince mum ışığında oturmak / 🔦 Yorgan altında fenerle kitap okumak
Arkadaşa mektup, hatıra defteri :: 💌 Arkadaşına mektup yazmak / 📒 Hatıra defteri doldurmak
Mahalle maçında kaptanlık, son gol :: 🧢 Mahalle maçında kaptan olmak / 🥅 Mahalle maçında son golü atmak
İlkokula dönüş, çocukluk mesleği :: 🧠 Bugünkü aklınla ilkokula dönmek / 🚀 Çocukluk hayalindeki mesleği yapmak
Çocukluk evi, çocukluk arkadaşları :: 🏠 Çocukluk evine bir günlüğüne dönmek / 👫 Çocukluk arkadaşlarınla bir gün yine çocuk olmak
Yılan oyunlu telefon, oyun CD’si :: 📟 Yılan oyunlu eski tuşlu telefon / 💿 Bilgisayardaki ilk oyun CD'n
Bayram harçlığı, yılbaşı çekilişi :: 🪙 Bayram harçlığı toplamak / 🎁 Yılbaşı çekilişinde hediye beklemek`}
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
    choices: ["🌙 4 saat uykuyla dinç kalkmak, ama her akşam 20.00’de yatmak", "🌤️ 10 saat uykuyla dinç kalkmak, ama ne zaman yatacağını seçebilmek"]
  }
};
