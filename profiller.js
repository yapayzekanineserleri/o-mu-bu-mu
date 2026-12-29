// Her basamak soru grubundaki bir eksende 0–3 arası editoryal konumdur.
const PROFIL = {
yemek:`
Mantı 313232
Adana Kebap 330313
Lahmacun 221313
Mercimek Çorbası 102000
İskender 333233
Yaprak Sarma 211130
Keşkek 323032
Menemen 112111
İçli köfte 330333
Karnıyarık 323222
İmam bayıldı 213120
Kuru fasulye 223121
Nohut yemeği 223122
Hünkârbeğendi 333132
Bursa pideli köfte 333223
Etli ekmek 221213
Biber dolması 213222
Çiğ köfte 120331
Kısır 110220
Mercimek köftesi 110120
Su böreği 331031
Gözleme 211111
Çılbır 113101
Tarhana çorbası 102211
Ezogelin çorbası 112210
Yayla çorbası 103010
İşkembe çorbası 213232
Beyran 223333
Tantuni 220212
Kokoreç 230313
Balık ekmek 210112
Hamsi tava 220122
Hamsili pilav 321232
Kuymak 332011
Kumpir 332121
Patatesli börek 221121
Çiğ börek 230222
Kayseri yağlaması 333332
Orman kebabı 323123
Testi kebabı 323233
Cağ kebabı 330233
Kuzu tandır 330133
Alinazik 333133
Tas kebabı 323213
İzmir köfte 323212
Akçaabat köftesi 320123
Tekirdağ köftesi 320223
İnegöl köfte 320013
Piyaz 110110
Zeytinyağlı enginar 113020
Barbunya pilaki 213110
Mücver 120121
Çoban salatası 000100
Cacık 003100
Bulgur pilavı 211110
Pirinç pilavı 211010
Firik pilavı 221221
Tavuklu pilav 311012
Perde pilavı 331232
Analı kızlı 323332`,
tatli:`
Baklava 333033
Künefe 333331
Sütlaç 100100
Lokma 232320
Aşure 212132
Trileçe 221111
Güllaç 110031
Kazandibi 110110
Şekerpare 231120
Revani 221120
Tulumba 233210
Halka tatlısı 233310
Kemalpaşa 231210
Ekmek kadayıfı 330131
Tel kadayıf 332233
Burma kadayıf 333233
Şöbiyet 333133
Katmer 323333
Sütlü Nuriye 322033
Soğuk baklava 332033
Un helvası 221210
İrmik helvası 222321
Tahin helvası 331102
Pişmaniye 221130
Cezerye 212103
Pestil 112100
Cevizli sucuk 222133
Ayva tatlısı 220121
Kabak tatlısı 221123
İncir uyutması 100011
Tavukgöğsü 110030
Muhallebi 100010
Keşkül 110012
Supangle 210020
Maraş dondurması 211020
Zerde 010120
Höşmerim 211211
Hayrabolu tatlısı 331221
Acıbadem kurabiyesi 222123
Sakızlı muhallebi 100020`,
icecek:`
Demli Çay 300303
Türk Kahvesi 301333
Ayran 001011
Şalgam 300021
Salep 123333
Boza 223132
Ev limonatası 120021
Reyhan şerbeti 220032
Dibek kahvesi 202332
Menengiç kahvesi 102332
Mırra 300332
Ihlamur 000322
Ada çayı 200312
Kuşburnu çayı 100322
Elma çayı 120312
Nane limon 100312
Koruk suyu 200031
Vişne suyu 220021
Nar suyu 210021
Şıra 130032
Demirhindi şerbeti 230032
Köpüklü Susurluk ayranı 002021
Kefir 102011
Sade soda 000001
Ballı süt 022310`,
osmanli:`
Fatih Sultan Mehmet 332323 İstanbul kuşatmasının hazırlıkları
Kanuni Sultan Süleyman 330233 Kanun düzenlemeleri
Hürrem Sultan 230132 Haseki Külliyesi için kurduğu vakıf
Mimar Sinan 323033 Selimiye’nin kubbe tasarımı
Barbaros Hayreddin Paşa 333320 Preveze’de donanma komutası
Evliya Çelebi 103313 Seyahatnâme’deki şehir gözlemleri
Pîrî Reis 213323 Kitâb-ı Bahriyye’deki kıyı haritaları
Kâtip Çelebi 010033 Keşfü’z-zunûn’daki eser kataloğu
Matrakçı Nasuh 113233 Sefer güzergâhlarını resmetmesi
Şeyh Galip 000013 Hüsn ü Aşk’taki şiir dili
Itri 021023 Bestelediği musikî eserleri
Dede Efendi 022023 Mevlevî ayinleri ve şarkıları
Levni 013133 Surnâme’deki şenlik minyatürleri
Sedefkâr Mehmed Ağa 223033 Sultanahmet Camii’nin mimarisi
Nakkaş Osman 123133 Şehnâme minyatürlerindeki atölye çalışması
İbrahim Müteferrika 222233 Matbaada bastığı kitaplar
Takiyüddin 223133 İstanbul Rasathanesi’ndeki gözlemleri
Ali Kuşçu 111033 Astronomi ve matematik dersleri
Akşemseddin 121112 Öğrenci yetiştirmesi ve hekimliği
Sabuncuoğlu Şerefeddin 113123 Resimli cerrahi kitabı
Bezmialem Valide Sultan 230133 Vakıf Gureba Hastanesi
Mihrimah Sultan 230033 Üsküdar ve Edirnekapı’daki külliyeler
Sokullu Mehmed Paşa 331233 Sadrazam olarak yürüttüğü devlet işleri
Turgut Reis 233320 Akdeniz seferleri
Seydi Ali Reis 213313 Deniz yolculuğunu anlattığı Mir’âtü’l-memâlik
Nedim 001113 İstanbul hayatını anlattığı şiirler
Bâkî 010013 Divan şiirindeki dil işçiliği
Fuzûlî 000113 Leylâ vü Mecnûn’daki anlatımı
Şinasi 122213 Gazete ve tiyatro çalışmaları
Osman Hamdi Bey 323233 Müze yönetimi ve arkeolojik kazıları`,
efsane:`
Nasreddin Hoca 112030
Keloğlan 103331
Köroğlu 333320
Dede Korkut 230013
Karagöz 113300
Hacivat 220021
Masal anlatıcısı 120003
İmece ustası 233032
Deli Dumrul 303300
Bamsı Beyrek 323321
Tepegöz’e karşı Basat 313330
Banu Çiçek 213321
Boğaç Han 313320
Kan Turalı 323320
Ferhat 103133
Şirin 120123
Âşık Kerem 103313
Aslı 110113
Şahmeran 010033
Lokman Hekim 113033
Hızır 133210
Kırk gün yol giden gezgin 103312
Bilmece soran derviş 100031
Destan söyleyen ozan 121213
Yol gösteren ak sakallı 110032`,
yesilcam:`
Saf ama iyi kalpli Anadolu çocuğu 123200
Mahallenin delikanlısı 233310
Kalbi temiz zengin kız 120112
Fedakâr anne 133032
Başrolün komik arkadaşı 133300
Herkesin sevdiği kötü adam 312330
İdealist öğretmen 231033
Gezgin sinemacı 223313
Köyden gelen öğrenci 103221
Şarkıcı olma hayali kuran genç 203303
Konağın sırdaşı 030031
İnatçı fabrika sahibi 330030
Yanlış anlaşılan damat 123310
Mektupları taşıyan postacı 133121
Kasabanın doktoru 133033
Sahneye dönen eski yıldız 212213
Okulun muzip öğrencisi 123301
Aileleri barıştıran komşu 230022
Kayıp kardeşi arayan yolcu 113333
Sessiz bahçıvan 003032
Mahallenin futbol kaptanı 333210
Sinemanın makinisti 013033
Sokak müzisyeni 113303
Gazetenin cesur muhabiri 213333
Konağın disiplinli kâhyası 232030`,
mahalle:`
Bakkal Amca 233021
Meraklı Komşu Teyze 131210
Muhtar 330033
Çaycı 133110
Mahallenin Delikanlısı 233310
Sokakta Top Oynayan Çocuk 133300
Mahalle bahçıvanı 013033
Tamir ustası 113032
Apartman yöneticisi 330032
Sahaf 010033
Sokak sanatçısı 113303
Turnuva düzenleyicisi 333230
Pazarın pazarlık ustası 233220
Sabah yürüyüşçüsü 003020
Kütüphane gönüllüsü 020033
Hayvan dostu 123132
Mahalle fotoğrafçısı 103233
Kapı önü sohbetçisi 030100
Bisikletli kurye 113320
Etkinlik sunucusu 332210
Kayıp eşya dedektifi 113231
Çocuklara ders veren komşu 121032
Semt tarihçisi 010133
Sürpriz kutlama ustası 233231
Mahalle aşçısı 123023`,
muzik:`
Arabesk 111030
Türk Pop 231212
Türkü 110010
Anadolu Rock 222121
Türkçe Rap 231303
Türk Sanat Müziği 010030
Caz 122003
Türkçe elektronik müzik 333303
Fasıl 230020
Uzun hava 000030
Bozlak 100030
Karadeniz horonu 333010
Zeybek 123020
Roman havası 332010
Halay 331010
Taksim 003033
Türkçe alternatif rock 212132
Akustik pop 110021
Enstrümantal bağlama 113012
Senfonik müzik 123032`,
tatil:`
Bodrum 330301
Kapadokya 103233
Uzungöl 012120
Alaçatı 330312
Kaş 320231
Safranbolu 100133
Bozcaada 320112
Erzurum 003231
Amasra 310122
Cunda 320113
Ayvalık 320213
Fethiye 331231
Ölüdeniz 331230
Faralya 311030
Kabak Koyu 311020
Datça 320021
Palamutbükü 320010
Marmaris 331311
Akyaka 321121
Dalyan 221132
Göcek 331101
İçmeler 331211
Kalkan 330111
Patara 330132
Çıralı 331032
Olympos 331232
Adrasan 331020
Kemer 331321
Side 330213
Alanya 330323
Kuşadası 330322
Şirince 121113
Selçuk 120133
Foça 320122
Çeşme 330311
Urla 320111
Seferihisar 320012
Gökçeada 310132
Assos 320033
Abant 212010
Yedigöller 212030
Sapanca 211110
Maşukiye 111120
Ayder 013130
Pokut Yaylası 003030
Şavşat 012031
Borçka Karagöl 212020
Palandöken 003230
Uludağ 003330
Erciyes 003130
Sarıkamış 003131
Kars 000133
Van Gölü 210132
Salda Gölü 220020
Eğirdir 210121
Pamukkale 120132
Mardin 130133
Göbeklitepe 030133
Nemrut Dağı 013033
Hattuşa 010033`
};
