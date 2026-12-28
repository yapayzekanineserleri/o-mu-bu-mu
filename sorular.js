// Her satır bir boyut. İkinci soru aynı tercihi farklı bir durumda yoklar.
const GRUP = {
yemek:`
Doyuruculuk|Öğle arasında ne kadar yemek istersin?|Birkaç lokma|Küçük bir tabak|Normal porsiyon|Tek öğünde uzun süre tok tutacak kadar|Piknik sepetinde senin payın hangisi?|Çerezlik|Ara öğün|Standart kumanya|Dolu dolu bir yemek kabı
Yağ hissi|Damakta nasıl bir his kalsın?|Ferah ve hafif|Hafifçe yağlanmış|Yağı belirgin|Bol yağlı|Aynı malzemeyle hangi pişirme yöntemini seçersin?|Buharda|Az yağla fırında|Yağda sote|Derin yağda kızartma
Kıvam|Tabağın dibinde ne kalsın?|Kırıntı|Biraz nem|Kaşıkla alınan sos|Bol sulu bir karışım|Yolda yemek için ne alırsın?|Ele alınan kuru bir atıştırmalık|Çatalla dağılmayan bir dilim|Soslu bir porsiyon|Kâsede sıcak bir yemek
Çeşni|Baharatı nerede bırakalım?|Malzemenin kendi tadında|Bir tutamda|Birkaç baharatla|Baskın bir harmanda|Masaya bir çeşni ekleyeceksin. Hangisi?|Hiçbiri|Az kekik|Kimyon ve karabiber|Yoğun bir biber karışımı
El emeği|Pazar günü yemek için ne kadar hazırlık keyif verir?|Doğrayıp bitirmek|Tek tencere hazırlamak|İç harcı ayrı yapmak|Her parçayı elle şekillendirmek|Bir atölyede hangi işi üstlenirsin?|Malzemeyi yıkamak|Karışımı çevirmek|Hamuru açmak|İnce ince sarıp kapatmak
Et ağırlığı|Tabakta etin payı ne olsun?|Olmasın|Tat verecek kadar|Diğer malzemelerle eşit|Ana malzeme olsun|Bir dürümün içini nasıl doldurursun?|Yalnız sebzeyle|Sebzeye biraz kıyma eklerim|Yarı yarıya|Bol etle`,
tatli:`
Yoğunluk|Yemeğin üstüne ne kadar yoğun bir tatlı istersin?|Hafif meyveli|Sütlü ve hafif|Tok bir dilim|İki lokmada doyuran|Kahveye ne eşlik etsin?|Meyve püresi|Bir kaşık krema|Küçük bir kek|Yağlı bir hamur işi
Tatlılık|Şeker tadı nasıl olsun?|Belirsiz|Hafif|Belirgin|Çok yoğun|Bir kâse yoğurda ne eklersin?|Hiçbir şey|Biraz meyve|Bir kaşık bal|Bol reçel
Doku|Çatalını batırınca ne olsun?|Kayarak geçsin|Yumuşakça ayrılsın|Dişe gelsin|Çıtır çıtır kırılsın|Tatlıya bir kat ekleyeceksin. Hangisi?|Pürüzsüz krema|Yumuşak kek|Ufalanmış kurabiye|Kıtır yufka
Servis|İlk lokma hangi sıcaklıkta olsun?|Buzdolabından çıkmış|Oda sıcaklığında|Ilık|Sıcacık|Yeni pişen tatlıyı ne zaman yersin?|Ertesi gün soğuk|Tamamen soğuyunca|Biraz dinlenince|Fırından çıkar çıkmaz
İşçilik|Tatlı yaparken hangi aşama hoşuna gider?|Sadece karıştırmak|Kıvamı tutturmak|Parçalara biçim vermek|Kat kat ince işçilik|Bir yarışmada hangi görev sana göre?|Hazır tabanı süslemek|Muhallebiyi pişirmek|Eşit parçalar kesmek|İncecik hamur açmak
Yemiş|Ne kadar fındık veya fıstık istersin?|Hiç|Üstünde bir tutam|Arasında bir kat|Her lokmada bolca|Cevizli bir tarifte cevizi nasıl kullanırsın?|Çıkarırım|Süslerim|Harca karıştırırım|Harcın çoğunu ceviz yaparım`,
icecek:`
Keskinlik|İlk yudum nasıl gelsin?|Yumuşacık|Hafif aromalı|Belirgin aromalı|Keskin|İçeceğin tadı ne kadar kalsın?|Hemen silinsin|Kısa bir iz bıraksın|Bir süre hissedilsin|Uzun süre damağımda kalsın
Tatlılık|İçecekte ne kadar tatlılık ararsın?|Hiç|Hafif|Belirgin|Şerbet gibi|Buzlu çayı nasıl hazırlarsın?|Şekersiz|Bir dilim meyveyle|Ballı|Bol şuruplu
Gövde|Bardakta hangi kıvamı seversin?|Su gibi akıcı|Hafif gövdeli|Kremamsı|Kaşığı kaplayacak kadar koyu|Bir meyveyi içeceğe nasıl katarsın?|Suyunu süzerim|Biraz posa bırakırım|Sütle çekerim|Püre yaparım
Sıcaklık|İçeceğin nasıl servis edilsin?|Soğuk|Oda sıcaklığında|Ilık|Sıcak|Bardağı eline aldığında ne istersin?|Elimi serinletsin|Isısını hissetmeyeyim|Avucumu ılıtsın|İçimi ısıtsın
Hazırlık|Bir içecek için ne kadar beklersin?|Kapağı açacak kadar|Birkaç dakika|Demlenene kadar|Uzun hazırlığa değer|Evde ikram için hangisini yaparsın?|Şişeden dökerim|Karıştırırım|Kaynatıp süzerim|Önceden hazırlayıp dinlendiririm
İçim|Sohbette nasıl içersin?|Tek seferde|Birkaç yudumda|Arada bir yudum|Ağır ağır tadına bakarak|Yanına ne kadar zaman ayırırsın?|Ayakta içerim|Kısa mola|Bir sohbet boyunca|Başlı başına bir ritüel`,
muzik:`
Enerji|Konser çıkışında nasıl hissetmek istersin?|Dingin|Hafiflemiş|Canlanmış|Yerimde duramaz hâlde|Şarkının zirvesi nasıl gelsin?|Fısıltıyla|Ses yavaşça yükselsin|Güçlü bir nakaratla|Bütün salon ayağa kalksın
Ritim|Ritmi nasıl takip edersin?|Serbest akışı dinlerim|Başımı sallarım|Ayağımla tempo tutarım|Dans ederim|Davul kayıtta nerede olsun?|Olmasın|Geride|Melodiyle eşit|En önde
Sözden bağımsızlık|Seni ilk ne yakalar?|Sözler|Vokal rengi|Çalgılar|Sözsüz akış|Şarkıdan geriye ne kalsa yeter?|Şiiri|Söylenen nakaratı|Ana melodisi|Enstrüman solosu
Elektronik ses|Hangi kayıt ortamı daha çekici?|Akustik oda|Amfili sahne|Efektli stüdyo|Dijital ses masası|Bir ezgiyi nasıl yenilersin?|Çıplak sesle|Elektrogitarla|Efektler ekleyerek|Elektronik altyapıyla
Duygu|Bugün müzikten ne bekliyorsun?|Neşe|Sıcaklık|Özlem|Derin bir hüzün|Bir film finaline hangi duyguyu koyarsın?|Kutlama|Umut|Tatlı bir burukluk|Yürek sızısı
Yorum özgürlüğü|Canlı yorum nasıl olsun?|Kayda sadık|Ufak süslemelerle|Yeni düzenlemeyle|Tam doğaçlama|İkinci kez dinlediğinde ne değişsin?|Hiçbir şey|Birkaç geçiş|Çalgıların rolleri|Parçanın bütün akışı`,
tatil:`
Su manzarası|Sabah pencereyi açınca ne görsen mutlu olursun?|Taş sokaklar|Dere veya vadi|Göl|Deniz|Bir fotoğraf için hangi noktada durursun?|Kale surlarında|Akarsu köprüsünde|Göl iskelesinde|Deniz fenerinde
Hava|Tatil çantana ilk ne girer?|Kar botu|Yağmurluk|İnce hırka|Yazlık şort|Dışarıda hangi hava seni mutlu eder?|Kar yağışı|Serin rüzgâr|Ilık bahar|Sıcak güneş
Yükselti|İdeal rotanın zemini nasıl?|Düz|Hafif yokuşlu|Tepelik|Dağlık|En çok hangi yürüyüşü seversin?|Düz cadde|Kısa yamaç|Seyir tepesi|Zirve patikası
Hareketlilik|Akşam konakladığın yer nasıl olsun?|İnziva köşesi|Sessiz pansiyon çevresi|Canlı çarşı|Gece boyu hareketli merkez|Bir meydanda hangi ortamı ararsın?|Kimse olmasın|Birkaç masa|Kalabalık kafeler|Festival kalabalığı
Etkinlik|Günü nasıl geçirirsin?|Dinlenirim|Kısa bir tur atarım|Birkaç yer gezerim|Tüm günü keşfe ayırırım|Tatil dönüşü hangi anı kalsın?|Uzun bir uyku|Keyifli bir mola|Yeni bir uğraş|Zorlu bir rota
Tarih|Bir rehberle ne kadar zaman geçirirsin?|Hiç|Bir yapıyı görene kadar|Yarım gün|Gün boyu|Gezinin tarihî kısmını nasıl planlarsın?|Doğaya zaman ayırırım|Bir simge yapı eklerim|Eski mahalleleri gezerim|Ören yerleri için giderim`
};
const ROLLER = {
osmanli:['Yeni bir liman kurulacak. Hangi görevi alırsın?','Bir sefer için hazırlık yapıyorsun. Nasıl çalışırsın?','Bir köprünün yerini seçerken ne yaparsın?','Haritada bilinmeyen bir geçit var. İlk adımın ne?','Kervanın yola çıkmasına bir ay var. Nasıl hazırlanırsın?','Yıllar sonra senden ne kalsın?'],
efsane:['Köyün suyu kesilmiş. Nasıl devreye girersin?','Kayıp bir sandığı aramaya kimlerle çıkarsın?','Bir devin sırrını nasıl öğrenirsin?','Karanlık ormandan bir ses geldi. Ne yaparsın?','Kırk kapılı saraya nasıl girersin?','Masal bittiğinde ne hatırlansın?'],
yesilcam:['Mahallenin sineması kapanıyor. Ne yaparsın?','Filmin düğün sahnesini nasıl hazırlarsın?','Kayıp bir mektubun peşindesin. Nereden başlarsın?','Son vapur kalkmak üzere. Kahramanın nasıl davranır?','Sürpriz bir kavuşma sahnesi çekeceksin. Nasıl ilerlersin?','Jenerik akarken seyirci neyi hatırlasın?'],
mahalle:['Boş arsanın parka dönüşmesi için ne yaparsın?','Sokak iftarını kimlerle hazırlarsın?','Kayıp kediyi aramaya nasıl başlarsın?','Şenliğe bir saat kala yağmur başladı. Ne yaparsın?','Mahalle turnuvasını nasıl hazırlarsın?','Bir yıl sonra mahallede hangi izin kalsın?']
};
for(const [id,q] of Object.entries(ROLLER)){
 GRUP[id]=`
Sorumluluk|${q[0]}|Fikrimi söylerim|Bir işi üstlenirim|Ekibi toparlarım|Kararları yönetirim|Ekip kararsız kaldığında rolün ne olur?|Dinleyici|Danışman|Arabulucu|Son kararı veren
İş birliği|${q[1]}|Tek başıma|Bir dostumla|Küçük bir ekiple|Herkesi katarak|Zor bir görevde nasıl destek alırsın?|Kendim çözerim|Bir uzmana sorarım|Görevleri bölerim|Geniş bir ortaklık kurarım
Sahada çalışma|${q[2]}|Eski anlatılara bakarım|Bilenlere sorarım|Uzaktan gözlemlerim|Yerinde incelerim|Bir yöntemi öğrenirken sana ne yeter?|Yazılı tarif|Sözlü açıklama|Birinin göstermesi|Bizzat denemek
Risk alma|${q[3]}|Güvenli bir yol ararım|Yardım beklerim|Küçük bir deneme yaparım|Hemen harekete geçerim|Belirsiz bir fırsata ne zaman evet dersin?|Güvence alınca|Bir örnek görünce|İlk olumlu işarette|Denerken öğrenirim
Planlama|${q[4]}|Doğaçlama ilerlerim|Ana hedefi seçerim|Aşamaları sıralarım|Yedek plan da yaparım|Bir yolculukta neyi önceden belirlersin?|Hiçbir şeyi|Varış noktasını|Molaları|Saat saat tüm rotayı
Kalıcılık|${q[5]}|O anki neşe|Unutulmaz bir gün|Süren bir gelenek|Kuşaklara kalan bir eser|Boş zamanını hangi işe ayırırsın?|Anlık bir sürprize|Bir günlük etkinliğe|Her ay süren buluşmaya|Yıllarca kullanılacak bir işe`;
}
const SEHIR_SORU = [
['İl nüfusu','Yeni bir ilde yaşayacaksın. İlçeler dâhil hangi nüfus sana daha yakın?', [90000,150000,220000,300000,400000,550000,750000,1000000,1400000,2000000,3000000,5500000,16000000],' kişi'],
['Kış sıcaklığı','Ocak ayında gece ve gündüz birlikte düşünüldüğünde hangi ortalama sana uygun?',[-10,-6,-4,-2,-1,0,1,2,3,4,5,6,8,10],' °C'],
['Yaz sıcağı','Temmuzda öğleden sonra dışarıdasın. Gündüz en yüksek sıcaklıkları genellikle kaç derece olsun?',[24,26,27,28,29,30,31,32,33,34,35,36,38,40],' °C'],
['Yaz yağışı','Temmuz planlarını yaparken ayda kaç yağışlı gün olsun istersin?',[0,1,2,3,4,5,6,7,8,10,14],' gün'],
['Kış yağışı','Ocakta yağmur veya kar görülen günlerin sayısı sana göre kaç olmalı?',[6,8,9,10,11,12,13,14,15,16,18],' gün'],
['İlkbahar','Nisanda balkon sezonunu düşün. Aylık ortalama sıcaklık tercihin ne?',[5,7,8,9,10,11,12,13,14,15,16,17],' °C'],
['Sonbahar','Ekim ayında seni nasıl bir sonbahar karşılasın?',[7,9,10,11,12,13,14,15,16,17,18,19,20,22],' °C'],
['Deniz','Yaşadığın ilin bir ilçesinde bile olsa deniz kıyısı bulunmasını ister misin?',[0,1],'']
];
// Üçüncü turda her eksen için tek bir somut karar.
const TUR = {
yemek:`Akşam yemeğine dört saat var. Hangisini söylersin?|Bir salata|Küçük çorba|Sandviç|Tam menü
Pilavı nasıl bitirelim?|Yağsız kalsın|Birkaç damla zeytinyağıyla|Bir kaşık tereyağıyla|Üstüne bol kızgın yağla
Ekmeğini neye banarsın?|Banmam|Tabakta kalan öz suya|Koyu bir sosa|Çorbanın içine
Patatesi nasıl tatlandıralım?|Sade|Az tuzlu|Kekikli ve sarımsaklı|Acılı baharat karışımıyla
Misafir için hangi işi seçersin?|Yeşillikleri ayıklamak|Sebzeleri doğramak|Biberleri doldurmak|Minik hamurları tek tek kapatmak
Bir pizzanın üstüne ne koyarsın?|Mantar ve biber|Birkaç sucuk dilimi|Karışık sebze ve et|Kavurma ve sucuk`,
tatli:`Bir dilim pastanın tabanı ne olsun?|Meyve|Hafif sünger kek|Islak kek|Yoğun çikolata
Ekşi vişneyi tatlıya nasıl eklersin?|Olduğu gibi|Biraz şekerle ovarım|Komposto yaparım|Reçel olarak
Dondurmanın üzerine ne koyarsın?|Sos|Kek parçaları|Fındık kırığı|Kıtır krokan
Elmalı tatlıyı neyle eşleştirirsin?|Buz gibi dondurmayla|Oda sıcaklığında kremayla|Ilık vanilyalı sosla|Sıcak karamel sosuyla
Bayramda mutfakta hangi işi seçersin?|İkram tabaklarını dizerim|Şerbeti kaynatırım|Hamuru kalıpla keserim|Her parçaya desen veririm
Kurabiyende badem nasıl olsun?|Hiç olmasın|Üstünde bir tane|Hamurun içinde parçalı|Un yerine öğütülmüş badem`,
icecek:`Limon kabuğunu ne kadar demlersin?|Kullanmam|Hemen çıkarırım|Kokusu çıkana kadar|Tadı baskın olana kadar
Meyve suyu için ne seçersin?|Ekşi elma|Portakal|Olgun şeftali|Tatlı üzüm
Bir içeceği nasıl süzersin?|İnce filtreyle|Süzgeçle|Sadece iri parçaları alırım|Posayı tamamen bırakırım
Kahvaltı masasına hangisi gelsin?|Buzlu bardak|Sürahide su|Ilık süt|Dumanı tüten fincan
Yazlık bir ikram için hangi işe girersin?|Hazır içecek alırım|Limon sıkarım|Meyveleri kaynatırım|Bir gece dinlendiririm
Tren kalkmadan önce içeceğinle ne yaparsın?|Hemen bitiririm|Peronda içerim|Yolculuğa saklarım|Manzaralı bölüme kadar beklerim`,
muzik:`Sahne ışıkları müziğe nasıl uysun?|Sabit kalsın|Yavaşça değişsin|Tempoyla değişsin|Patlamalı bir gösteri olsun
Bir toplulukta hangi sesi izlersin?|Serbest bir soloyu|Uzun akorları|Bas yürüyüşünü|Vurmalıları
Konser bileti seçiyorsun. Kimi dinlersin?|Söz yazarı|Solist|Çalgı topluluğu|Solo enstrüman virtüözü
Duyduğun sese hangi dokunuşu eklersin?|Hiçbir işlem|Hafif yankı|Katmanlı efekt|Sentezleyici
Eski bir fotoğrafa hangi parçayı koyarsın?|Neşeli|İç ısıtan|Nostaljik|Kederli
Sahne provasında son bölüm nasıl belirlensin?|Nota nota|Ufak boşluklar bırakarak|Sadece akorlarla|O anda`,
tatil:`Bir saat boş vaktin var. Hangi geziyi seçersin?|Çarşı turu|Dere boyu yürüyüşü|Gölde kano|Koy turu
Geceyi nerede geçirmek istersin?|Karlı bir dağ evinde|Sisli yaylada|Ilık bir bahçede|Sıcak bir sahil terasında
Konaklama yerinin yolu nasıl olsun?|Dümdüz|Hafif eğimli|Virajlı tepe yolu|Dağ geçidi
Akşam yemeğini nerede yersin?|Issız bir terasta|Aile lokantasında|İşlek bir sokakta|Canlı müzikli meydanda
Erken kalkmak için hangisi yeterli sebep?|Tatilde alarm kurmam|Kahvaltı|Rehberli tur|Gün doğumu yürüyüşü
Hatıra olarak ne alırsın?|Doğa fotoğrafı|Kartpostal|Yöresel el işi|Arkeoloji kitabı`
};
const SAHNE={
osmanli:['Bir tersanede','Yeni bir atlas için','Bir kulenin yerini seçerken','Fırtınada','Kış gelmeden','Bir vakıf için'],
efsane:['Kayıp hazine aranırken','Dağı aşmak için','Kapıdaki bilmeceyi çözmek için','Dev uyanınca','Kırk günlük yolculukta','Köye dönünce'],
yesilcam:['Sette yönetmen gecikince','Bir mahalle sahnesinde','Kaybolan yüzüğü bulmak için','Son sahne değişince','Çekim başlamadan','Son karede'],
mahalle:['Apartman toplantısında','Bir kermes için','Su kesilince','Maçta kaleci sakatlanınca','Pazar alışverişinde','Sokak şenliğinde']
};
for(const [id,s] of Object.entries(SAHNE)) TUR[id]=`${s[0]} nasıl bir rol alırsın?|Seyrederim|Bir görev seçerim|İş bölümü yaparım|Yönetimi devralırım
${s[1]} kaç kişiyle çalışmak istersin?|Yalnız|Bir kişiyle|Üç dört kişiyle|Geniş bir grupla
${s[2]} ilk bilgi kaynağın hangisi?|Kayıtlar|Tanıklar|Çevredeki izler|Kendi incelemem
${s[3]} yeni bir fikir geldi. Ne yaparsın?|Bildiğim yolda kalırım|Onay ararım|Önce küçük ölçekte denerim|Hemen uygularım
${s[4]} zamanını nasıl ayarlarsın?|Akışına bırakırım|Bir bitiş saati seçerim|İşleri sıraya dizerim|Gecikme payı da koyarım
${s[5]} nasıl bir iz bırakmak istersin?|Bir gülümseme|Güzel bir anı|Tekrarlanan bir buluşma|Kalıcı bir eser`;

// İlk turda soyut özellikler yerine her dünyanın kendi kararlarını kullan.
const KARAR={
osmanli:[
'Rıhtım için yer öneririm|İskele çizimini yaparım|Ustalarla iş bölümü yaparım|Limanın bütün işlerini yönetirim',
'Kendi defterimden ilerlerim|Bir kılavuzla çalışırım|Keşif ekibi kurarım|Tüm birliklerin görüşlerini toplarım',
'Eski haritaları karşılaştırırım|Kayıkçılara sorarım|Akışı kıyıdan gözlerim|Yatağı yerinde ölçerim',
'Bilinen yolda kalırım|Önce haber beklerim|Girişe kadar keşfe çıkarım|Geçidi aşmayı denerim',
'Hazırlığı yolda yaparım|Varış noktasını belirlerim|Konakları sıraya dizerim|Yedek güzergâh ve erzak planlarım',
'Bir meclisteki neşe|Dilden dile dolaşan bir yolculuk|Ustadan çırağa geçen bir hüner|Yüzyıllar sonra okunan bir eser'],
efsane:[
'Kuyunun yerini tarif ederim|Su taşırım|Köylüleri nöbete bölerim|Yeni su yolunun sorumluluğunu alırım',
'Yalnız yola çıkarım|Sırrımı tek bir dosta açarım|Üç yol arkadaşı seçerim|Bütün köyü aramaya çağırırım',
'Eski bir masalı okurum|Mağaradan dönenlere sorarım|Uzaktan iz sürerim|Mağarayı incelerim',
'Geldiğim patikadan dönerim|Gün ışığını beklerim|Meşaleyle birkaç adım atarım|Sesin peşinden giderim',
'İlk kapıyı açarım|En büyük kapıyı ararım|İşaretleri sıraya dizerim|Kapıları ve dönüş yolunu haritalarım',
'Kahramanın son şakası|Birlikte kutlanan zafer|Her bahar tekrarlanan şölen|Taşa kazınmış bir destan'],
yesilcam:[
'İmza veririm|Afişleri asarım|Esnafı toplarım|Salonun işletmesini üstlenirim',
'Tek başıma hazırlarım|Bir arkadaşımla kurarım|Oyuncularla görev paylaşırım|Bütün mahalleyi sahneye katarım',
'Eski adres defterini okurum|Postacıya sorarım|Sokağa gelenleri izlerim|Teslimat yolunu yürürüm',
'Sabahki vapuru seçer|Gişeden haber bekler|İskeleye kadar koşup bakar|Kestirmeden hemen yola çıkar',
'Oyunculara bırakırım|Buluşma yerini seçerim|Sahneyi prova ederim|İkinci bir final de hazırlarım',
'Bir bakışta kopan kahkaha|Filmin son sahnesi|Her yıl birlikte izlenen bir film|Gelecek kuşaklara kalan bir hikâye'],
mahalle:[
'Bir öneri bırakırım|Fidan dikerim|Gönüllüleri toplarım|Park projesini yönetirim',
'Kendi yemeğimi getiririm|Yan komşumla pişiririm|Birkaç evle menüyü paylaşırım|Sokağın tamamıyla sofra kurarım',
'Son görüldüğü adresi okurum|Esnafa sorarım|Pencereden bahçeyi izlerim|Sokakları tek tek dolaşırım',
'Şenliği ertelerim|Yağmurun dinmesini beklerim|Üstü kapalı küçük bir alan denerim|Meydanı çadırlarla hemen düzenlerim',
'Takımlar gelince başlarız|Bitiş saatini belirlerim|Fikstürü önceden çıkarırım|Yedek saha ve hakem ayarlarım',
'Bir komşunun gülümsemesi|Unutulmayan bir sokak şenliği|Her ay yapılan takas pazarı|Çocukların kullanacağı bir kütüphane']
};
for(const [id,secimler] of Object.entries(KARAR)){
 GRUP[id]=GRUP[id].trim().split('\n').map((line,i)=>{
  const fields=line.split('|');
  fields.splice(2,4,...secimler[i].split('|'));
  return fields.join('|');
 }).join('\n');
}
