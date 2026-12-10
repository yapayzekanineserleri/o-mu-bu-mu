/* Dört karar ve her rota için ayrı final sahnesi. */
const STORY_TREES = {
  "orman": {
    "nodes": {
      "": {
        "text": "Gruptan koptuğunda hava kararıyor. Lider, “Köprü kapanmadan doğu yolunda buluşuyoruz; yer değiştirirsen haber ver,” demişti. Telefonun çekmiyor, kafa lambasının pili az. Yukarıda vadiyi gören bir tepe; aşağıda şimdiden bulanık akan bir dere var.",
        "opts": [
          {
            "label": "Tepeye çık, nerede olduğunu anlamaya çalış",
            "out": "Zirvede ince bir duman ve karşı yamaçta kesik kesik oynayan bir ışık görüyorsun. İnişte gevşek taşlar yüzünden dolanman gerekiyor; günün son aydınlığına yetişemedin.",
            "art": "orman-1-a"
          },
          {
            "label": "Dereyi izle, vadiye in",
            "out": "İniş kısa sürüyor ama kıyıdaki su, taşların üstüne çıkmaya başlamış. Tepeden görülebilecek ışıklara artık kapalı bir yerde yürüyorsun.",
            "art": "orman-1-b"
          }
        ]
      },
      "a": {
        "text": "Tepe inişi yüzünden köprüye bu gece varamayacağını biliyorsun. Dumanın bir sobadan mı, ıslak daldan mı geldiği belli değil. Devrik çamın yanında rüzgâr var; alçak mağara ağzı daha korunaklı ama içeriden taş sesi geliyor.",
        "opts": [
          {
            "label": "Devrik çamın altında rüzgârdan korun",
            "out": "Dalları gövdeye dayıyorsun. Üstün kurumuyor ama çantanı yere bırakabiliyorsun. Karşıdaki ışık bu sırada iki kez kesiliyor.",
            "art": "orman-2-a"
          },
          {
            "label": "Fenerle mağaranın ağzına bak, içeri girme",
            "out": "Kuru girişe kadar gidiyorsun. Hırıltı duyulunca geri duruyorsun; çıkışın önündeki kaya sahanlığı hâlâ boş.",
            "art": "orman-2-b"
          }
        ]
      },
      "b": {
        "text": "Dere şişiyor. Kıyıda yeni su izi, eski taş değirmenin kapısından daha yukarıda. Üst yamaçta beyaz parkur işaretleri var ama bir kısmı fırtınada dönmüş.",
        "opts": [
          {
            "label": "Yosunlu duvarı izleyip eski değirmene git",
            "out": "Değirmen kapalı; pencerede kuru battaniye ve eşikte paslı bir çan var."
          },
          {
            "label": "Kıyıyı bırakıp beyaz parkur işaretlerine tırman",
            "out": "Derenin gürültüsü uzaklaşıyor. Rüzgâr sert; yüksek sırtın iki tarafında aynı beyaz işaretlerin parçaları kalmış."
          }
        ]
      },
      "aa": {
        "text": "Sığınağın yanındaki eski ateş yerinde yalnızca kül var, alev yok. Karşı yamaçtaki ışık hareket ediyor ama sis aşağı iniyor. Buradan ayrılırsan ışığın seni arkada aramasından; kalırsan geçip gitmesinden korkuyorsun.",
        "opts": [
          {
            "label": "Sığınağı bırakıp hareketli ışığa doğru ilerle",
            "out": "Sis yükselmeye başlayana kadar ışığı izleyebiliyorsun. Sonra fenerin bir an durup sığınağın bulunduğu tarafa döndüğünü görüyorsun.",
            "art": "orman-3-a"
          },
          {
            "label": "Küçük bir ateş yakıp sığınağın yanında sabahla",
            "out": "Eski ateş yerindeki küçük alev tam gecenin ortasında görünüyor. Fakat karşı yamaçtaki ışık geri gelmiyor; hava aydınlanırken közün de bitiyor.",
            "art": "orman-3-b"
          }
        ]
      },
      "ab": {
        "text": "Mağaradan yeni taşlar düşüyor. Girişe güvenemezsin. Dışarıdaki sahanlıkta yerin sabit kalır; aşağıdaki kırmızı ormancılık direğine yürürsen numaran olur, ama sahanlıktan görülemezsin.",
        "opts": [
          {
            "label": "Kaya sahanlığına çekil; tepeyi gözden ayırma",
            "out": "Mağara geride kalıyor. Tepede metal bir şey taşıyan birinin ayak seslerini duyuyorsun."
          },
          {
            "label": "Kırmızı direğe inip yerini işaretle",
            "out": "Kayan çakıllar yüzünden çantan bir dala yırtılıyor. Direkteki 27 rakamını yine de okuyabiliyorsun."
          }
        ]
      },
      "ba": {
        "text": "Kapının eşiği kuru ama dere kıvrımında yeni dal parçaları birikiyor. Duvarın dibindeki su oluğu sağlam görünüyor. Çan burada kalırsan karşı yamaçtan duyulabilir.",
        "opts": [
          {
            "label": "Çanın olduğu yüksek eşiğe çık",
            "out": "Yukarıdaki saçak geniş. Karşı yamacın üstünde koyun çanlarını duyabiliyorsun."
          },
          {
            "label": "Dereyi izleyen eski su oluğuna gir",
            "out": "Oluk seni değirmenin görüşünden çıkarıyor. Bir rampanın dibine ve korkuluklu, daha yüksek bir bende ulaşıyorsun."
          }
        ]
      },
      "bb": {
        "text": "Sırtın tepesinde kısa süre sinyal var. Sol koldaki reflektörlerin üçü aynı yöne bakıyor; sağda sac çatısı kalkmış bir baraka ve eski pafta görünüyor.",
        "opts": [
          {
            "label": "Birbiriyle aynı yöne bakan reflektörleri izle",
            "out": "Açıklığa çıkınca telefon bir çizgi çekiyor. Aşağıda gözetleme yapısının camları kararmış."
          },
          {
            "label": "Barakaya sığınıp duvardaki parkur paftasına bak",
            "out": "Paftada köyün odun yolu silik. Ziyaretçi defterinin son satırı bu sabaha ait; kapının önünde araç izi var."
          }
        ]
      },
      "aaa": {
        "text": "Kafa lamban son kez titriyor. Yakındaki hareketli ışık aralıklı görünüyor. Aşağıdaki oku okuyabiliyorsun: “Çeşme, çıkmaz.” Su bulabilirsin ama feneri kaybedersen buradan geri dönmen zor.",
        "opts": [
          {
            "label": "Yerini değiştirmeden lambanı kaldır ve ses ver",
            "out": "Lamban sönmeden sana doğru dönen bir fener görüyorsun. Bu kez yanıt olarak adını seslenen birini duyuyorsun."
          },
          {
            "label": "Işığı bırak, çeşmeye inip su bul",
            "out": "Çeşmenin başına vardığında son arama ışığı tepede kayboluyor. Fenerin sönüyor; çeşme yolunun burada bittiğini şimdi görüyorsun."
          }
        ]
      },
      "aab": {
        "text": "Sabah olduğunda köprü kapanmış. Böğürtlenlerin yanında arılı bir ağaç oyuğu var. Açıklığın öbür ucunda ezilmiş otlar, eskiden kullanılan otlak kapısına uzanıyor. Çantayı kuru tutabildin ama yorgunluktan hızlı yürüyemiyorsun.",
        "opts": [
          {
            "label": "Kovana yaklaşmadan meyve topla, sonra sırta çık",
            "out": "Çalıdan bir avuç böğürtlen alıyorsun. Sırta vardığında grubu götüren aracı çoktan öbür yolda görüyorsun.",
            "art": "orman-4-a"
          },
          {
            "label": "Arıları görünce geri çekil, yaşlı otlak kapısını dene",
            "out": "Arıların çevresinden dolaşınca ıslak otlar bitiyor; paslı kapıda devrilmiş çitin açıklığını buluyorsun.",
            "art": "orman-4-b"
          }
        ]
      },
      "aba": {
        "text": "Üstündeki adımlar yakın ama seni gördüklerinden emin değilsin. Gri taş patikanın sonunda ormancı kulübesi var; bacadan taze değil, kesik duman çıkıyor.",
        "opts": [
          {
            "label": "Ayak seslerine yerinden yanıt ver",
            "out": "Ayak sesleri duruyor. Yukarıdan biri seni duyduğunu söylüyor; bulunduğun kayanın yerini tarif edebiliyorsun."
          },
          {
            "label": "Gri patikadan kulübeye git",
            "out": "Kulübeyi buluyorsun, kapısı kilitli. İçeride hareket yok; bacadaki duman eski ateşin kalıntısı."
          }
        ]
      },
      "abb": {
        "text": "27 numaralı direğin önünden biri açık araç yoluna, biri alçaktaki pompa yapısına gidiyor. Motor sesi açıktan geliyor. Pompa yönündeki patikada son taşların üstüne su çıkmış.",
        "opts": [
          {
            "label": "27 numarayı aklında tutup motor sesine git",
            "out": "Yol ekibi seni açıklıkta görüyor. Direk numarasını duyunca hangi geçitte kaldığını anlıyorlar."
          },
          {
            "label": "Alçaktaki pompa kapısına ulaşmaya çalış",
            "out": "Yapıya varıyorsun ama boş ve kilitli. Su, geldiğin taş basamakların altından geçmeye başlamış."
          }
        ]
      },
      "baa": {
        "text": "Koyun çanları uzaklaşıyor. Kıyı taşları kayboldukça değirmenin tek kuru tarafı bu saçak. Çanı şimdi çalarsan duyulabilirsin; beklemek daha az güç istiyor ama sürü yamacı dönmek üzere.",
        "opts": [
          {
            "label": "Değirmenin çanını çal ve eşikten ayrılma",
            "out": "Ses karşı yamaçta yankılanıyor. Sürü dönmeden çoban duruyor ve seni saçakta görüyor."
          },
          {
            "label": "Çanı çalmadan saçakta yağmurun dinmesini bekle",
            "out": "Yağmur azalırken koyunlar yamacı dönüyor. Dere eski köprüye dayanıyor; geçilecek yer artık görünmüyor."
          }
        ]
      },
      "bab": {
        "text": "Rampada koyu bir akıntı izi, yüksek sahanlıkta bentten gelen bir fener var. Rampaya girersen asfalta kısa yoldan yaklaşabilirsin; su tekrar yükselirse geri dönüşün yok.",
        "opts": [
          {
            "label": "Kısa rampadan asfalta ulaşmaya çalış",
            "out": "Rampa başında su botlarını geçiyor. Asfaltı görüyorsun ama aranda korkuluğu bile örten akış var."
          },
          {
            "label": "Yüksek bent sahanlığında kal ve fenere seslen",
            "out": "Feneri taşıyan görevli seni görüyor. Karşıya geçirmeyeceğini, yol açılana kadar yüksek kulübede beklemeniz gerektiğini söylüyor."
          }
        ]
      },
      "bba": {
        "text": "Açıklıkta telefonun son pil uyarısını veriyor. Tek mesaj gönderme şansın olabilir. Geniş yolun ucundaki gözetleme kulübesinde ışık yok; nöbet çizelgesi camda okunmuyor.",
        "opts": [
          {
            "label": "Açıklıkta kalıp konumu gönder",
            "out": "Telefon bir kez titriyor. İletinin teslim edildiği işareti geliyor; hemen ardından ekran kapanıyor."
          },
          {
            "label": "Mesajı bırak, gözetleme kulübesine git",
            "out": "Camlı kulübeye varıyorsun; kapıda “kış nöbeti kapalı” yazıyor. Yüksekte taşıdığın sinyal burada yok."
          }
        ]
      },
      "bbb": {
        "text": "Sabah odun yolunun ilk kısmı görünüyor ama son bölümü paftada yırtılmış. Barakanın önündeki taze lastik izinin yanında bugünün tarihini taşıyan bir denetim satırı var.",
        "opts": [
          {
            "label": "Paftadan odun yolunu izleyip köye yürümeyi dene",
            "out": "Yolun çayıra çıktığı yerde taş duvarı buluyorsun. Son kısmı yürünebilir ama grup çoktan ayrılmış."
          },
          {
            "label": "Deftere yerini yazıp taze araç izinin yanında kal",
            "out": "Kapağı nemden şişmiş defteri açık bırakıyorsun. Bir araç sesi yaklaşırken yolu değiştirmiyorsun."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Son Işığa Karşılık",
        "place": "Sisli yamaç, çeşme ayrımı",
        "scene": "Arama görevlisi seni aynı noktada bulup gruba telsizle haber veriyor. Birkaç dakika önce lambayı kaldırmasaydın sığınağı boş bulup ters yamaca gideceklerini söylüyor. Geceyi gruptan ayrı geçirmen gerekmiyor.",
        "verdict": "success",
        "art": "orman-son-aaaa"
      },
      "aaab": {
        "title": "Çeşmede Kaldın",
        "place": "Kör çeşme yolu",
        "scene": "Taş çeşme akıyor ama ötesinde geçit yok. Sırtın arkasındaki ışıklar birer birer sönüyor. Yerini bildiremedin ve gece geçidini kaçırdın; arama ekibi seni burada bulmuş değil.",
        "verdict": "failure",
        "art": "orman-son-aaab"
      },
      "aaba": {
        "title": "Buluşmayı Kaçırdın",
        "place": "Böğürtlenli sırt, parkur taşı",
        "scene": "Sırta ulaştığında aracın arka lambaları taş duvarın öte yanında kalıyor. İlk yürüyüşçüler seni köye indiriyor ama grubuna ancak ertesi gün katılıyorsun. Geceyi ve dönüş aracını geride bıraktın.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Açık Kapı Yok",
        "place": "Eski otlak kapısının ardı",
        "scene": "Kapıdan geçtiğinde aşağıdaki traktör izi çamurla kesiliyor. Geri dönmek için kalan gücünü harcamak istemiyorsun. Taş duvarın yanında oturuyorsun; yol sandığın şey sana bir çıkış vermedi.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Sesini Duydular",
        "place": "Mağara üstü sahanlık",
        "scene": "İki görevli geldiğinde biri önce kayaya, sonra az önce bıraktığın mağara ağzına bakıyor. Karanlıkta hareket etmemiş olmanı duyulabilir yapan şey, vadinin gürültüsünden yukarıda kalmandı.",
        "verdict": "success"
      },
      "abab": {
        "title": "Kilitli Kulübe",
        "place": "Ormancı kulübesinin sundurması",
        "scene": "Kulübe seni yağmurdan kesiyor ama içeride kimse yok. Kayanın üstündeki ayak sesleri artık uzakta. Sabah kapı açılırsa ulaşabileceğin bir yerdesin; bu gece çıkış sağlayamadın.",
        "verdict": "cost"
      },
      "abba": {
        "title": "27 Numaralı İşaret",
        "place": "Yol bakım açıklığı",
        "scene": "Görevli 27’yi elindeki planla eşleştirip gruba doğru noktayı bildiriyor. Yırtık çantan kuru kabinde, sen de yanındasın. Grup henüz dönüş aracına binmeden haberini alıyor.",
        "verdict": "success"
      },
      "abbb": {
        "title": "Pompa Kapısı Açılmadı",
        "place": "Su deposunun üst betonu",
        "scene": "Motor sandığın ses bir pompanınmış; kapıyı kimse açmıyor. Sabahı görebiliyorsun ama yol yukarıda ve aradaki basamakları su örtüyor. Direği bırakma kararın çıkışı kapattı.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Çan Zamanında Çaldı",
        "place": "Eski taş değirmen eşiği",
        "scene": "Çoban yolun karşı tarafında durup telsiz açıyor. Bakım aracı geldiğinde saçaktasın; kuru kalabildin çünkü yukarı çıktın, bulunabildin çünkü sürü gitmeden ses verdin.",
        "verdict": "success"
      },
      "baab": {
        "title": "Sürü Kayboldu",
        "place": "Değirmenin tek kuru saçağı",
        "scene": "Yağmurun bitmesini bekledin, ama su çekilmedi. Yamacın öbür tarafına dönen çoban seni fark etmedi. Çan hâlâ elinin yanında; geçit ve yardım fırsatı değil.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Asfaltın Öte Yanı",
        "place": "Su basan servis rampasının üst ucu",
        "scene": "Bir dal, az önce adım attığın taşı yerinden söküyor. Asfalta bakarak geri çekiliyorsun. Sığınağa ulaşmadın, sahanlıktaki görevliden de gözden çıktın; geçit artık kapanmış.",
        "verdict": "failure"
      },
      "babb": {
        "title": "Bentte Zorunlu Gece",
        "place": "Bent kontrol kulübesi",
        "scene": "Nöbetçi seni kulübeye çıkarıp kapıyı kapatıyor. Evdekilere sağ olduğunu bildiriyor ama sabaha kadar kimsenin yola çıkamayacağını belirtiyor. Yardım aldın; dönüşü yapamadın.",
        "verdict": "cost"
      },
      "bbaa": {
        "title": "Son Mesaj Gitti",
        "place": "Reflektörlü sırt açıklığı",
        "scene": "Yer değiştirmediğin için ekip tam işaretlediğin noktaya geliyor. Telefonu çalıştırmana gerek kalmıyor. Sırtın altındaki ışıkları ilk kez başkalarının araması olarak değil, sana ulaşan yol olarak görüyorsun.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Kapalı Nöbet",
        "place": "Yangın gözetleme noktası",
        "scene": "Kulübenin camından içeriyi görüyorsun; sandalye boş, termos bile yok. Sinyal çizgisi yüksek açıklıkta kaldı. Sadece üstü kapalı bir basamak buldun ve kimse yerini bilmiyor.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Grup Çoktan Gitmiş",
        "place": "Köyün üstündeki taş duvar",
        "scene": "Köye kendi yolunla varıyorsun. Kahveci dönüş aracının az önce gittiğini söylüyor. Ormandan çıktın ama çantanla son kilometreyi tek başına yürüdün ve buluşmayı kaçırdın.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Defterdeki Aynı Yer",
        "place": "Parkur barakasının önü",
        "scene": "Denetim aracı durduğunda görevli bugün yazdığı satırın altında seninkini görüyor. Bıraktığın yerle bulunduğun yer aynı. Seni arayan gruba numarayı verip dönüşünüzü tek seferde ayarlıyor.",
        "verdict": "success"
      }
    },
    "version": 2
  },
  "ada": {
    "nodes": {
      "": {
        "text": "Teknen battı. Gözünü açtığında beyaz bir kumsaldasın. Kayalıkların yanında sağlam kalmış küçük bir sandık var; içinden bir şişe su, ip ve çakmak çıkıyor. Açık deniz sessiz. Adanın iç tarafında sık bir ağaçlık var.",
        "opts": [
          {
            "label": "Önce kumsala dev bir SOS işareti yap",
            "out": "Koyu renkli taşlarla yazdığın işaret beyaz kumda, uzaktan bile okunuyor.",
            "art": "ada-1-a"
          },
          {
            "label": "Ormanın içine gir, adada su ara",
            "out": "Palmiye yapraklarının arasından bir tatlı su gölcüğü görüyorsun. Çevresinde hindistan cevizi ağaçları var.",
            "art": "ada-1-b"
          }
        ]
      },
      "a": {
        "text": "Son taşı yerleştirirken kayaların kıyıya attığı eski bir sandal görüyorsun. Gövdesi çatlak. Sığda işe yarayıp yaramadığını deneyebilirsin ama açık denize dayanacağına güvenmiyorsun. Yağmur bulutları yaklaşırken ufukta bir gemi beliriyor.",
        "opts": [
          {
            "label": "Hasarlı sandalı onar, sığda yüzüp yüzmediğini dene",
            "out": "Sandal, kıyıdan birkaç metre ötede bile su alıyor. Açığa çıkmadan geri çekip kayaya bağlıyorsun. Geminin bulunduğu yönü aklında tutuyorsun.",
            "art": "ada-2-a"
          },
          {
            "label": "Sandalın tahtalarını ayır, kıyıya bir barınak kur",
            "out": "İlk gece sağanakta kuru kalıyorsun. Fakat tekne artık yok; kıyıdan görünür olmaktan başka çıkışın kalmadı.",
            "art": "ada-2-b"
          }
        ]
      },
      "b": {
        "text": "Gölcüğün bir kenarından ince bir akıntı çıkıyor. Sık yaprakların altından denize doğru gidiyor. Diğer tarafta iki kayanın arasından tepeye çıkan, çevreyi görebileceğin dik bir geçit var.",
        "opts": [
          {
            "label": "Gölcüğün çıkışındaki suyu kıyıya kadar izle",
            "out": "Akıntı seni karanlık köklerin arasından esintili bir açıklığa taşıyor. Buradan denizin kokusu geliyor."
          },
          {
            "label": "Kayaların arasındaki geçitten tepeye çık",
            "out": "Tepenin rüzgârı yaprakların sesini susturuyor. Adanın öte yüzündeki koyu ilk kez buradan görüyorsun."
          }
        ]
      },
      "aa": {
        "text": "Ertesi gün aynı gemi koyun hizasına geliyor. Onarım sığda su almıştı; sandalı tekrar kullanmayacaksın. Rüzgâr, kayalığın üstündeki dumanı karaya doğru yatıracak kadar sert. Yerde bulduğun metal kapağa ise güneş vuruyor.",
        "opts": [
          {
            "label": "Kıyıda bir duman işareti ver",
            "out": "Duman yükseliyor ama rüzgâr onu gemiye değil, kayalığın arkasına taşıyor. Az sonra bir motor sesi duyuyorsun.",
            "art": "ada-3-a"
          },
          {
            "label": "Metal kapağa düşen güneşi gemiye yansıt",
            "out": "Kısa parıltılardan sonra gemi yavaşlıyor. Birileri seni fark etmiş olabilir; beklerken geminin yanından küçük bir tekne ayrılıyor.",
            "art": "ada-3-b"
          }
        ]
      },
      "ab": {
        "text": "Yağmur dinince taş SOS’un son harfine su değdiğini görüyorsun. Barınağın kuru ama sandık hâlâ kıyının altında, suya daha yakın. Ufukta görünmeyen bir motorun sesi geliyor. İşarete ve sandığa birden yetişecek vaktin yok.",
        "opts": [
          {
            "label": "Dalgaya yakın SOS taşlarını kuru kuma taşı",
            "out": "İşaretin son harfini su yutmadan kaldırıyorsun. Motor yaklaşırken sandığın çevresinde dalgalar yükseliyor."
          },
          {
            "label": "Sandığı düşük kıyıdan barınağın yanına çek",
            "out": "Sandığı su almadan kurtarıyorsun ama son harfin taşları bu sırada dağılıyor. Gece kapağındaki küçük maymunun gölgesini görüyorsun."
          }
        ]
      },
      "ba": {
        "text": "Akıntı denize ulaşmadan önce ikiye ayrılıyor. Soldaki sık ağaçların arasında meyveler ve taş bir su oluğu görüyorsun. Sağda akıntı, koyun ağzındaki taş yığınına dökülüyor. Koya inersen güneş batana dek gölcüğe geri dönmen güç.",
        "opts": [
          {
            "label": "Meyveli açıklığa ve taş oluğa yönel",
            "out": "Yere düşmüş sağlam meyvelerin ötesinde, suyun elle yerleştirilmiş taşlardan geçtiğini fark ediyorsun."
          },
          {
            "label": "Akıntıyı bırakmadan taş setin koruduğu koya in",
            "out": "Setin ardında dalgalar sakinliyor. Koyun doğusunda iki ahşap kazık, batı çıkıntısında sarı bir yüzdürücü var."
          }
        ]
      },
      "bb": {
        "text": "Tepeden bakınca dar koyun kenarında eski bir çekek ile onun biraz ötesinde alçak bir yapı görüyorsun. Tepenin geri dönüşü zahmetli. Zirveye yakın kaya sahanlığıysa ufka açık ama rüzgârı adanın her yerinden fazla alıyor.",
        "opts": [
          {
            "label": "Ahşap direklerin ve çekeğin bulunduğu koya in",
            "out": "Çekeğin dibindeki ipin ucu yeni kesilmiş gibi. Yapının çatı kenarından ince bir duman çıkıyor."
          },
          {
            "label": "Rüzgârlı sahanlıktan açık denizi gözle",
            "out": "Suyun tamamını görüyorsun ama uzun süre ıslak ve açıkta kalıyorsun. Karanlıkta aynı aralıkla tekrarlanan üç beyaz parıltı yakalıyorsun."
          }
        ]
      },
      "aaa": {
        "text": "Duman rüzgârla kayalığın iç tarafına sürükleniyor. Motorun sesi önce güçleniyor, sonra kısılıyor. Bağladığın sandalı suya çekmeden, geniş kumsalın ucuna yürümek mümkün. Orada tekneyle kıyı arasında suyu bölen büyük taşlar yok.",
        "opts": [
          {
            "label": "Dumanın yanında kal, geldiği yönden seni görmelerini bekle",
            "out": "Motorun sesi bir süre kesiliyor. Dumanın denizle arana giren çıkıntıyı aşmadığını şimdi görüyorsun."
          },
          {
            "label": "Geniş kumsala yürü, kıyıdan tekneye işaret et",
            "out": "Kayalığın gölgesinden çıkınca motor görünür oluyor. Kumsaldan kaldırdığın iki kolu bu kez güvertedeki biri görüyor."
          }
        ]
      },
      "aab": {
        "text": "Gemiden ayrılan tekne giderek yakınlaşıyor. Kaya çıkıntısının altında suya gömülü sivri taşlar, açık kumsalda ise sabah yaptığın SOS var. Kapak bulunduğun yeri gösterebilir, ama burada yanaşacak yer yok.",
        "opts": [
          {
            "label": "Geldiğin kaya ucunda kal, kapağı yeniden kaldır",
            "out": "Teknedekiler seni görüyor. Ancak pruva ilk dalgayla taşlara doğru dönünce tekne hızla geri çekiliyor."
          },
          {
            "label": "Açık kumsaldaki SOS’a dön, sığdan gelmelerini bekle",
            "out": "Kayayı dolaşıp ilk işaretin yanında duruyorsun. Tekne gövdeden kıyıya vuracak dalgaya girmeden kumsalın ucuna ilerliyor."
          }
        ]
      },
      "aba": {
        "text": "Yukarılara taşıdığın SOS bütünüyle görünüyor. Motor bir kez daha duyuldu; geçen teknenin koy ağzına varmasına az kaldı. Kuru kumun bir yanına parlak bir şamandıra vurmuş. Öte yanda yağmurdan sonra su sesi gelen bir oluk var ve şişen neredeyse boş.",
        "opts": [
          {
            "label": "Parlak şamandırayı SOS’un yanına çek, kumsalda kal",
            "out": "Motor kaya çıkıntısını geçerken turuncu renk ilk göze çarpan şey. Şamandıradan başını kaldıran biri işaretin tamamını görüyor."
          },
          {
            "label": "Suyu bulmak için oluğu takip et, işareti sahilde bırak",
            "out": "Oluk sesini izleyince kayaların arasında yağmur suyunun toplandığı bir oyuk buluyorsun. Kıyıya dönmek sandığından uzun sürüyor."
          }
        ]
      },
      "abb": {
        "text": "Maymun çakmağı kapıp ağaçlığa kaçıyor. Karanlıkta siyah köklerle ıslak taşları seçmek zor. Barınağın yanında üstünde yarım şişe su ve ipin olduğu açık sandık duruyor. Kayadan yansıyan ay ışığı sadece kıyıda güçlü.",
        "opts": [
          {
            "label": "Maymunu izle, çakmağı nereye götürdüğünü gör",
            "out": "Maymunun peşinden karanlık açıklığa giriyorsun. Çakmak bir dalın altına düşüyor; hemen ötesinde yol gölgede kalıyor.",
            "art": "ada-4-a"
          },
          {
            "label": "Sandığı kapat, kalan suyu ve ipi barınağa al",
            "out": "Gece ormana girmiyorsun. Suyu ve ipi yanına alıyorsun ama çakmak maymunla birlikte gözden kayboluyor.",
            "art": "ada-4-b"
          }
        ]
      },
      "baa": {
        "text": "Taş oluk kıyıdaki kurutma çardağına kadar uzanıyor. Çardağın gölgesi iyi, ama ağlar kurumuş ve halatların üzerinde kum birikmiş. Diğer yanda kuma basılmış yeni palet izlerinin üstünü, daha dalga örtmemiş.",
        "opts": [
          {
            "label": "Oluğu izleyip gölgeli kurutma çardağında kal",
            "out": "Çardak öğle güneşini kesiyor. İçeride yer değiştirmemiş bir tabure ile paslanmış ağ kancaları dışında kimseye ait yeni iz yok."
          },
          {
            "label": "Taze palet izlerini izleyip açık kumsala çık",
            "out": "İzler katlanmış bir araştırma brandasına ve sabah taşınmış iki hafif taşıma kutusuna varıyor. Yakınlardan konuşma duyuluyor."
          }
        ]
      },
      "bab": {
        "text": "Kazıklarda yeni bir ağın lifleri kalmış. Koyun kayalık ağzında ise kopmuş sarı yüzdürücü var. Aynı renkten birkaç yüzdürücü daha, açıkta sığlığın başladığı yeri belirtiyor. Rüzgâr çıkıntıda kuvvetli; koyun içi nispeten sessiz.",
        "opts": [
          {
            "label": "Ağın yanındaki ahşap kazıklarda bekle",
            "out": "Su çekilince bir kayık kazıklara doğru geliyor. İçindeki kişi sarkmış ağ ipini eline alırken seni ayakta görüyor."
          },
          {
            "label": "Kopan yüzdürücüyü karaya al, çıkıntıda görünür tut",
            "out": "Sarı yüzdürücüyü kaldırınca sert rüzgâr elinden çekiyor. Açıkta geçen bir tekne sığlığın dışına yöneliyor."
          }
        ]
      },
      "bba": {
        "text": "Çekeğin sular altında kalan yanı kırılmış. Bir tekne gelirse bunu kıyıdan zor fark eder. Koyun öte ucundaki kulübenin bacasından aralıklarla duman yükseliyor. Çekeğin yanında ise suya düşüp karaya vurmuş metal bir fener var.",
        "opts": [
          {
            "label": "Çekekteki feneri kaldırıp yaklaşan teknelere işaret et",
            "out": "Koyun ağzındaki biri sana karşılık veriyor ama tekne kırık çekekten önce durup uzağında kalıyor."
          },
          {
            "label": "Duman çıkan balıkçı kulübesine yürüyüp kapıyı çal",
            "out": "Yaklaştığında dumanın bacadan çıktığını doğruluyorsun. Kapının arkasından biri sesleniyor."
          }
        ]
      },
      "bbb": {
        "text": "Parıltı hiç şaşmadan aynı aralıkla tekrarlanıyor. İstasyonda bir görevli olabileceğini düşünüyorsun ama ne insan, ne de pencere ışığı gördün. Sahanlıkta kalırsan sabah ufuk açık; alçak kayaya inersen rüzgâr azalır, geri çıkmak güçleşir.",
        "opts": [
          {
            "label": "Geceyi sahanlıkta geçir, sabah geçen teknelere işaret et",
            "out": "Islak gömleğin rüzgârda hiç kurumuyor. İlk ışıkta bir tekne beliriyor, ama kıyıya yaklaşmaksızın açıkta yol alıyor."
          },
          {
            "label": "Sabah kıyıya in, parıltının kaynağına yürü",
            "out": "Parıltının geldiği yerde, kayalığın denize açık ucunda küçük beyaz bir fener yapısı beliriyor. Kapısı dışarıdan kilitli."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "İşaretin Boşa Gitti",
        "place": "Dumanın sürüklendiği kayalık kıyı",
        "scene": "Motor bir anlığına koyun ağzında beliriyor. Ardından duman arkandaki yamaca yayılırken tekne başını açık denize çeviriyor. Rüzgâr geçene kadar beklediğinde artık ufukta kimse yok. O günkü kurtulma fırsatını kaçırdın.",
        "verdict": "failure",
        "art": "ada-son-aaaa"
      },
      "aaab": {
        "title": "Kıyıdan Biniş",
        "place": "Geniş kumsalın sığ ucu",
        "scene": "Kumsalın sığ ucuna kıvrılan tekne geri dönüp seni bu kez doğrudan görüyor. Gemicinin eli sana uzandığında kayalık çıkıntının gölgesi uzakta kalmış. Dumanı görmemişler; kumsala çıkman sayesinde tekneye biniyorsun.",
        "verdict": "success",
        "art": "ada-son-aaab"
      },
      "aaba": {
        "title": "Gördüler, Alamadılar",
        "place": "Yanaşılamayan kaya ucu",
        "scene": "Teknedeki biri yeleğini kaldırıp seni gördüğünü gösteriyor. Sonra teknenin hemen önünde bir dalga sivri taşların üstünde kırılıyor. Tekne açığa çekiliyor. Artık yerini bilen var, ama güneş batana kadar geri gelen yok. Bu geceyi hâlâ adada geçireceksin.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Taşların Başında Kurtuluş",
        "place": "Kumsaldaki taş SOS",
        "scene": "Kürekçiler önce yamaçtaki parıltıyı, sonra açık kumsaldaki harfleri takip ediyor. Tekne, taşların önünde kumun yumuşadığı yerde duruyor. Ayağın zeminden kesildiğinde, gemiye geri döndüklerini duyuyorsun. Bu kez sen de teknedesin.",
        "verdict": "success"
      },
      "abaa": {
        "title": "Turuncu İşaret",
        "place": "Yukarılara taşınmış SOS",
        "scene": "Balıkçının başı turuncu şamandıranın hizasında dönüyor. İpler denize atılmadan önce koyu renkli taşları gösteriyorsun. Tekne seni alıyor; kıyıya vuran yağmur damlaları, burada kurduğun barınağın önünde kalıyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "Suyu Buldun, Tekneyi Kaçırdın",
        "place": "Yağmur oluğunun üstündeki kaya oyuğu",
        "scene": "Yağmurun doldurduğu kaya oyuğunun önünde durduğunda dalgaların arasından motoru artık duymuyorsun. Geri dönünce SOS hâlâ sağlam ama kumsal boş. Suyun nerede toplandığını öğrendin; karşılığında o günün tek görünen teknesini kaçırdın.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Karanlıkta Kaybolan Çıkış",
        "place": "Meyveli vadinin karanlık girişi",
        "scene": "Çakmağı parmaklarının arasına aldığın anda çamurlu zeminde ayağın kayıyor. Bileğini acıtmadan basamıyorsun ve geldiğin iki patikayı artık ayırt edemiyorsun. Suyun ve ipin kıyıda kaldı. Geceyi barınağa dönemeden, karanlık vadinin girişinde geçiriyorsun.",
        "verdict": "failure"
      },
      "abbb": {
        "title": "Kuru Barınak, Boş Ufuk",
        "place": "Tahta kıyı barınağı ve kapalı sandık",
        "scene": "Sabah gözünü açtığında sandık hâlâ ayakucunda ve yağmur içeri girmemiş. Açık kuma çıkınca dağılan harflerin yanından bir teknenin geçtiğini görüyorsun; uzakta dönüp bakmıyor. Eşyaların sende, ama kurtulmadın. Yeni bir işaret yapman gerekecek.",
        "verdict": "cost"
      },
      "baaa": {
        "title": "Gölge Var, Kimse Yok",
        "place": "Terk edilmiş kurutma çardağı",
        "scene": "Sıcaklık düşünce gölgede nihayet dinlenebiliyorsun. Kuru ağ biraz kıpırdıyor, ardından rüzgâr yeniden kesiliyor. Akşam boyunca kıyıya kimse gelmiyor. Çardağın altında geceyi geçirebileceksin. Fakat kimsenin buraya tekrar ne zaman uğrayacağını bilmiyorsun.",
        "verdict": "cost"
      },
      "baab": {
        "title": "Son Kalkışa Yetiştin",
        "place": "Araştırma ekibinin kumsalı",
        "scene": "Konuşan iki araştırmacı brandayı botlarına yüklemek üzere. Palet izleri seni sandığa değil, tam kalkışa yetiştiriyor. İçlerinden biri senin için ağırlık merkezine bir yer açıyor. Bot hareket ederken az önce geçtiğin izleri ilk dalga kapatıyor.",
        "verdict": "success"
      },
      "baba": {
        "title": "Ağın Başında Bir Kayık",
        "place": "Korunaklı koyun ağ kazıkları",
        "scene": "Balıkçı ağını çekmeye geldiğinde seni kazıkların yanında buluyor. Önce küreği yan yatırıp kayığı sabitliyor, sonra yanındaki oturağı gösteriyor. Kayık korunaklı koydan çıkarken tepeye tırmanmana gerek kalmadan adadan ayrılıyorsun.",
        "verdict": "success"
      },
      "babb": {
        "title": "Yanlış Okunan Şamandıra",
        "place": "Koy ağzındaki rüzgârlı çıkıntı",
        "scene": "Tekne sarı yüzdürücüyü diğer sığlık işaretleriyle aynı hizada görüp açığa kırıyor. Çıkıntıda sesini motorun üstüne çıkaramıyorsun. Geri döndüğünde içerideki kayık da gitmiş. İki tekneyi gördün; ikisi de seni kurtarmadan geçti.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Çekek Dayanmadı",
        "place": "Kırık ahşap çekek",
        "scene": "Tekne fenerini görünce duruyor. Suda sallanan kırık kirişleri fark edince daha içeri girmiyor. Uzaktan kıyıyı işaret edip koyun ağzında demirliyorlar. Yalnız olmadığını biliyorsun, fakat dalga azalıncaya kadar adadan çıkamıyorsun.",
        "verdict": "cost"
      },
      "bbab": {
        "title": "Kulübenin Telsizi",
        "place": "Koydaki balıkçı kulübesi",
        "scene": "Kapıyı dumanı tüten küçük ocağın sahibi açıyor. Güneş batarken masadaki telsize yerini bildiriyor; korunaklı kıyıya gelen tekneye kadar seni burada tutuyor. Akşam dönüşünde kulübenin penceresindeki son ışık ufukta kalıyor.",
        "verdict": "success"
      },
      "bbba": {
        "title": "Tekne Açığa Kırdı",
        "place": "Rüzgârlı kaya sahanlığı",
        "scene": "Kollarını kaldırdığında tekneden hiçbir karşılık gelmiyor. Kayanın gölgesinden çıkıp bir daha el sallıyorsun. Tekne yolundan sapmıyor. Son güneş vurduğunda teknenin izi silinmiş ve suyun tükenmiş. Bu yükseklikte kalman o günkü kurtulma fırsatını geri getirmedi.",
        "verdict": "failure"
      },
      "bbbb": {
        "title": "Fenerde Nöbetçi Yok",
        "place": "Kilitli otomatik burun feneri",
        "scene": "Kapının yanında küçük bir güneş paneli ve motorun kısık sesinden başka hayat belirtisi yok. Gece seni umutlandıran ışık otomatikmiş. Öğle sıcağında geri döneceğin taş boğazı yukarıda görüyor, kapıya son kez vuruyorsun. Açan yok; fener seni kurtarmadı.",
        "verdict": "failure"
      }
    },
    "version": 2
  },
  "hazine": {
    "version": 2,
    "nodes": {
      "": {
        "text": "Dedenden kalan haritada eski deniz fenerinin yanında kırmızı bir çarpı var. Ailenin yıllardır aradığı seyir defteri burada olabilir. Liman görevlisi uyarıyor: Bugünkü yük devri bitince eski kasalar depoya kalkacak. Numarasını ya da işaretini kanıtlarsan doğru kasayı şimdi açtırabilirsin.",
        "opts": [
          {
            "label": "Fenerin kırık penceresinden haritayı karşılaştır",
            "out": "İçeri girmeden duvardaki liman çizimini görüyorsun. Dedendeki çarpı, taş kemerin yanında. Küçük yazılar camın ardından okunmuyor."
          },
          {
            "label": "Bekçinin kulübesine git, yardım iste",
            "out": "Bekçi dedenin el yazısını tanıyor. «Bu çarpı bir adres değil, oradan görünen işaret önemli.» Sana eski bir teslim fişinin yerini tarif ediyor.",
            "art": "hazine-1-b"
          }
        ]
      },
      "a": {
        "text": "Fenerden hem taş kemer hem kıyıdaki çentikli basamaklar görünüyor. Liman görevlisi gün bitmeden yalnız bir tarafa bakabileceğini söylüyor. Balıkçı son seferine çıkmak üzere. Onunla gidersen kıyı gözlemine yetişemezsin.",
        "opts": [
          {
            "label": "Balıkçıyla taş kemere yaklaş",
            "out": "Tekneden kemeri yandan görüyorsun. Suyun hemen üstünde metal bir levha, yanında da depoya gidecek kasalardan biri var.",
            "art": "hazine-2-a"
          },
          {
            "label": "Kıyıdan çentikli taşları incele",
            "out": "Görevlinin işaret ettiği kuru kıyıdan yürüyorsun. Alttaki taşlar açığa çıkmış; birinde yıpranmış kare bir oyuk var."
          }
        ]
      },
      "b": {
        "text": "Bekçi, aynı işareti bir keresinde defter tesliminde gördüğünü ama numarayı hatırlamadığını söylüyor. Fişlerin tutulduğu oda kapanmak üzere. Diğer tarafta dedenin kartpostalıyla aynı açıdan görülebilen yük iskelesi var. İkisine de yetişemezsin.",
        "opts": [
          {
            "label": "Son teslim fişlerini arşivde incele",
            "out": "Görevli sana iki dosya çıkarıyor. Birinin kapağında yük listesi, öbüründe 'İade Edilenler' yazıyor."
          },
          {
            "label": "Kartpostalla yük iskelesini karşılaştır",
            "out": "Kartpostalın arkasında dedenin el yazısıyla «İki halka üst üste» yazıyor. İskeleye bakan teras henüz açık."
          }
        ]
      },
      "aa": {
        "text": "Balıkçı dönüş için hazırlanıyor. Taş kemerin levhasını ve kasanın üstünü aynı seferde yakından incelemek için vaktin yok. Haritanda çarpının hemen altında küçücük, içi boş bir halka var.",
        "opts": [
          {
            "label": "Kemerin metal levhasını görüntüle",
            "out": "Levhanın altında haritandaki boş halka var. Fotoğrafta 'D-17' okunuyor. Balıkçı kasanın o levhanın altındaki yuvadan çıkarıldığını söylüyor.",
            "art": "hazine-3-a"
          },
          {
            "label": "Kasanın üzerindeki halkayı incele",
            "out": "Kasanın üstünde parlak mavi bir halka var. Balıkçı rengin bu yaz yenilendiğini hatırlıyor, ama işaretin de değişip değişmediğini bilmiyor."
          }
        ]
      },
      "ab": {
        "text": "Kare oyuğun yanında çift çizgi fark ediyorsun. Biraz ötede, yeni boyanmış kırmızı bir yansıma taşları olduğundan canlı gösteriyor. Su çizgisi yükseliyor; kuru kıyıdan yalnızca bir ayrıntıyı kaydedebilirsin.",
        "opts": [
          {
            "label": "Taş çentiklerini haritayla karşılaştır",
            "out": "Kare oyuk ve çift çizgi dedenin çizimindeki sıra ile örtüşüyor. Taşın kıyıya bakan yüzünde de soluk bir '17' var."
          },
          {
            "label": "Karşı duvardaki kırmızı izi takip et",
            "out": "Parlak leke, iskeledeki kırmızı dubanın yansıması çıkıyor. Dönüp baktığında çentiklerin en alttakileri suyun altında."
          }
        ]
      },
      "ba": {
        "text": "İki dosyada da 17 numarası geçiyor. Yük listesi bugünkü kasalara, iade kâğıdı ise eski fener kayıtlarına ait. Dedenden kalan haritanın köşesinde silik bir 'D' görüyorsun. Kapanıştan önce yalnız bir kaydın onaylı kopyasını alabilirsin.",
        "opts": [
          {
            "label": "İade dosyasındaki D harfini araştır",
            "out": "D-17 satırında 'Seyir defteri, deri kapak, M. Yaman' yazıyor. Kopyada arşivin kaşesi ve teslim yeri de var."
          },
          {
            "label": "Bugünkü yük listesindeki 17'yi doğrula",
            "out": "Güncel listedeki 17 numara 'Donanım' diye kayıtlı. Yanında kırmızı bir çarpı var, ama görevli bunun bugünkü mavi etiketlerle ilgili olduğunu söylüyor."
          }
        ]
      },
      "bb": {
        "text": "Terastan, kartpostaldaki iki halkanın üst üste geldiği yeri arıyorsun. Orada eski yük iskelesi ve daha yeni bir kömür deposu var. Bekçinin haber verdiği görevli az sonra dışarı çıkacak; biriyle birlikte bakmak için son fırsatın.",
        "opts": [
          {
            "label": "Halkaların hizasında eski iskeleyi işaretle",
            "out": "Kartpostaldaki direkler üst üste gelince dar bir boşaltma yeri beliriyor. Direğin dibinde 'D-17' levhasıyla iki halka hâlâ duruyor."
          },
          {
            "label": "Çarpıya benzeyen depo işaretine bak",
            "out": "Kömür deposunun kapısındaki çarpı haritadakine benziyor. Görevli, ilk bakışta tarihini seçemediğin işaretin altına ışık tutuyor."
          }
        ]
      },
      "aaa": {
        "text": "Liman görevlisi kasaları çıkışta sıraya dizmiş. Biri D-17, öteki yalnızca 17. D-17'nin henüz açılabilmesi için kemer yuvasını gösteren kayıt gerekiyor. Net fotoğrafın var; ama fotoğrafı çabuk göndermek için hazırladığın kırpılmış kopyada levhanın kenarı yok.",
        "opts": [
          {
            "label": "Levha ve kemerin göründüğü orijinali ver",
            "out": "Görevli fotoğraftaki yuvayı giriş kaydıyla karşılaştırıyor. D-17'yi sıradan ayırıyor."
          },
          {
            "label": "Temiz görünen kırpılmış fotoğrafı ver",
            "out": "Görevli 17'yi seçiyor ama görüntüden hangi levhanın üzerindeki sayı olduğunu belirleyemiyor. Asıl dosyayı açana kadar sıra kapanıyor."
          }
        ]
      },
      "aab": {
        "text": "Liman defterinde mavi halka üç farklı kasanın yanında çizilmiş. Haritandaki boş halka eski teslim işaretini, boyalı halka ise ortak bir işareti anlatıyor olabilir. Görevli yalnızca neyi gerçekten gördüğüne ilişkin kayıt alabileceğini söylüyor.",
        "opts": [
          {
            "label": "Mavi halkanın geçmiş kaydını iste",
            "out": "Kayıtta mavi halkanın yeni balıkçı takımı işareti olduğu ortaya çıkıyor. Görevli dedenin haritası için ayrı bir araştırma kaydı açıyor."
          },
          {
            "label": "Mavi halkalı kasanın doğru kasa olduğunu öne sür",
            "out": "Görevli, senin işaret ettiğin kasanın yeni takım iadesiyle eşleştiğini gösteriyor. Dayanağın kalmayınca diğer kasaları sıradan indiremez."
          }
        ]
      },
      "aba": {
        "text": "Taştan okuduğun 17, teslim listesinde iki kere geçiyor. Görevli taşın fotoğrafında sayının yanında kare oyuk ve çift çizgiyi de görüyor. Eski işaretlerin karşılığı, masasındaki yıpranmış iskele çizelgesinde olabilir.",
        "opts": [
          {
            "label": "Sayıyla birlikte taşın iki işaretini göster",
            "out": "Görevli kareyi ve çift çizgiyi eski listeye göre okuyor: 'D'. Fotoğraftaki 17 ile birleşince doğru kayıt ortaya çıkıyor."
          },
          {
            "label": "Sadece taşta okuduğun 17'yi kayda geçir",
            "out": "Görevli tek başına bu sayının eski defteri ayırmaya yetmediğini söylüyor. Verdiğin sayı güncel yükte de kullanılıyor."
          }
        ]
      },
      "abb": {
        "text": "Duba rüzgârla döndüğünde parlak izin taşla birlikte hareket etmediği açık. Bir daha su çekilene kadar taşlar görünmeyecek. Görevlinin elinde çıkış için imza bekleyen liste ve sonraki araştırmalar için boş bir kayıt formu var.",
        "opts": [
          {
            "label": "Yanlış izi bildir, kuru kıyının yerini kayda aldır",
            "out": "Görevli taşların yerini sonraki incelemeye işliyor; su çekilmeden yeni bir kayıt alınamayacak."
          },
          {
            "label": "Yansımanın düştüğü yeri kasa adresi diye ver",
            "out": "Görevli fener planını önüne koyuyor. İşaret ettiğin yer yeni iskeleye ait; eski kasalarla bir bağı yok."
          }
        ]
      },
      "baa": {
        "text": "Kaşeli D-17 kaydındaki 'M. Yaman' tam da dedenin adı. Görevli karşılaştırma yaparsa kasa bugün açılacak. Ayrıca defterin eski sahibiyle bağı kurulmadan önce kutuyu olduğu gibi korumak üzere ertesi gün depoda inceletmek mümkün.",
        "opts": [
          {
            "label": "Kaşeli kopyayla bugün kasa tespiti yaptır",
            "out": "Görevli fişin numarasını kasa mührüyle karşılaştırıyor. Mühür ve deri kapakta aynı harfler var."
          },
          {
            "label": "Açtırmadan sonraki incelemeye ayır",
            "out": "Görevli teslim fişine dayanarak doğru kasayı etiketliyor, açmadan korumalı bölmeye aldırıyor."
          }
        ]
      },
      "bab": {
        "text": "Yeni listedeki kırmızı çarpı 'yük bekliyor' anlamında kullanılıyor. Elindeki sayfanın tarihi bu sabah. İade dosyasını kapalı dolaba kaldırdılar; sadece güncel listenin kopyasını alabiliyorsun.",
        "opts": [
          {
            "label": "Belirsizliği belirt, numaraların karıştığını kayda al",
            "out": "Görevli, eski 'D' ile yeni yük numaralarının bir sonraki taramada ayrı tutulması için dosyaya not koyuyor."
          },
          {
            "label": "Listedeki 17'nin açılmasında ısrar et",
            "out": "Görevli 17'nin donanım kasası olduğunu giriş kaydıyla bir kez daha gösteriyor. Eski kasalar, senin başvurun sonuçlanmadan çıkıyor."
          }
        ]
      },
      "bba": {
        "text": "Terasın altındaki levha ve kartpostaldaki çift halka birbirini tamamlıyor. Liman görevlinin kaydında D-17 var, ama kaydın hangi boşaltma yerinden geldiğini birinin doğrulaması lazım. Görevli henüz seninle ve levhayı kendi gözüyle görebilir.",
        "opts": [
          {
            "label": "Kartpostalı görevliyle aynı açıdan karşılaştır",
            "out": "Görevli iki halkanın birleştiği yeri görüyor. Levhanın ve kasa kayıt fişinin numarası aynı."
          },
          {
            "label": "Kartpostalı aileye götür, incelemeyi ertele",
            "out": "Görevli levhayı gezi kaydına yazıyor. Sen kartpostalın aslını yanında tutuyorsun; karşılaştırma dosyası tamamlanmıyor."
          }
        ]
      },
      "bbb": {
        "text": "Depo kapısındaki çarpının yanında bir yapım yılı beliriyor. Yıl, dedenin haritasından çok daha yeni. Görevli kapıdan bir fotoğraf alıp yanlış izi dosyadan çıkarabilir, ama doğru iskeleyi araştırmak için teras kapanmış.",
        "opts": [
          {
            "label": "Tarihi kaydet ve depoyu olasılıklar arasından çıkar",
            "out": "Fotoğrafa tarih de giriyor. Bugün doğru kasayı bulamadın ama kömür deposunun haritayla ilgisi olmadığı kesinleşti."
          },
          {
            "label": "Çarpıya güvenip depo kontrolü iste",
            "out": "Kayıtlarda kömür deposuna eski kasalardan hiçbiri getirilmemiş. Bu başvuru da defterin nerede olduğunu göstermiyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Kemerin Altındaki Defter",
        "place": "Liman teslim masası",
        "scene": "Kemerle levhayı birlikte gösteren fotoğraf, D-17'nin izini doğruladı. Görevli kasayı açıyor. Defterden dedenle ilk seferine çıkan tayfanın bir fotoğrafı düşüyor.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Kare Dışında Kalan Kemer",
        "place": "Liman çıkışı",
        "scene": "Paylaştığın kırpılmış görüntüde yuva yoktu. Görevli doğru kasayı ayıramadı; D-17'yi taşıyan araç gidiyor. Telefonunda iyi bir fotoğraf var, elinde defter yok.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Mavi Halkanın Gerçek Sahibi",
        "place": "Kayıt kulübesi",
        "scene": "Yanlış kasayı açtırmadın. Mavi halka balıkçılara ait diye dosyaya geçti; fakat doğru levhayı görüntülemediğin için bugünkü yükten defter ayrılamadı.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Boyası Yeni, Adresi Yanlış",
        "place": "Yük iskelesi",
        "scene": "İşaret ettiğin kasa yeni ağların kaydında. Balıkçı seferinde eski levhayı değil boyayı takip ettiğin için bu başvurudan bir iz kalmıyor.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Taşın İkinci İşareti",
        "place": "Liman teslim masası",
        "scene": "Yalnız numarayı değil, taşın oyuğunu da getirdin. Görevli D-17'yi çıkıştan çekip açıyor. Dedenden kalan haritayı artık kendi defterinin arasına koyabilirsin.",
        "verdict": "success"
      },
      "abab": {
        "title": "Tek Başına 17",
        "place": "İskele kapısı",
        "scene": "Sayıyı doğru okudun, ama onu eski listeye bağlayan iki işareti başvuruda kullanmadın. Görevli doğru kasayı seçemedi. Çıkış kapısı kapanıyor.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Sonraki Gelgit İçin Bir Yer",
        "place": "Fener kıyısı",
        "scene": "En alttaki çentiklerin nerede görüleceğini kayda aldırdın. Kıyıda yeni inceleme yapılabilir; kasalar ise bu yüzden durdurulmadı. Defter bugün bulunamadı.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Suda Bir Çarpı",
        "place": "Yeni iskele",
        "scene": "Haritaya değil dubanın yansımasına uyan bir yer verdin. Görevli işaret ettiğin yeni iskelede deftere ilişkin kayıt bulamıyor. Kıyıda ikinci bir bakış için çok geç.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Kaşeli Kayıt",
        "place": "Liman teslim masası",
        "scene": "İade fişinin kaşesi, kasa mührü ve dedenin adı örtüştü. D-17'den çıkan defterin ilk sayfasında, yıllardır ailede söylenen sefer tarihi yazıyor.",
        "verdict": "success"
      },
      "baab": {
        "title": "Açılmayı Bekleyen Defter",
        "place": "Koruma deposu",
        "scene": "Doğru kasanın kaybolmasını önledin. Mühür bozulmasın diye kapağı açtırmadın; defterin içeriğini görmek ve aileye göstermek için incelemeyi bekleyeceksin.",
        "verdict": "cost"
      },
      "baba": {
        "title": "İki Ayrı Numara",
        "place": "Fener arşivi",
        "scene": "Yeni yükle eski kayıtların aynı sayıyı kullandığını dosyaya geçirdin. Sonraki aramada aynı kasa yeniden elenebilecek. İade dosyasını seçmediğin için bugün deftere ulaşamadın.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Sabahın Çarpısı",
        "place": "Liman çıkışı",
        "scene": "Bu sabah çizilen yük işaretini dedenin işareti sandın. İade fişi olmadan görevli yalnız güncel 17'yi gösterebiliyor. Kalan kasalar defter bulunmadan gidiyor.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Üst Üste Gelen Halkalar",
        "place": "Eski boşaltma yeri",
        "scene": "Kartpostal boşaltma yerini, levha numarayı doğruladı. Görevli kasayı açtığında deri kapak görünüyor. Defter, senin bulduğun iskele adıyla kayda geçiyor.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Kartpostalı Eve Götürmek",
        "place": "Teras çıkışı",
        "scene": "Levhanın yerini buldun ama iskeleyi kartpostalla doğrulamayı başka güne bıraktın. Elinde bir konum kaydı var; D-17'yi bugün geri getiremiyorsun.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Bir İhtimal Daha Eksik",
        "place": "Kömür deposu",
        "scene": "Kapının tarihiyle sahte benzerliği eledin. Bu bilgi aramayı daraltıyor, ama kartpostalın tarif ettiği açıyı bırakınca eski boşaltma yerini zamanında kayda geçiremedin.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Yanlış Kapı",
        "place": "Kömür deposu",
        "scene": "Kırmızı çarpı dedenin zamanından değildi. Kapının arkasında fenerden gelen hiçbir şey yok. Yük devri kapanırken elinde teslim edilecek bir iz kalmıyor.",
        "verdict": "failure"
      }
    }
  },
  "kosk": {
    "version": 2,
    "nodes": {
      "": {
        "text": "Tepedeki köşkte gece üç nota duyulduğu söyleniyor. Arkadaşların bu sesin kaynağını kanıtlayabileceğine inanmıyor. Bakım görevlisi sana giriş ve salon için izin verdi. Saat on ikide ses bir kez daha çalacak; ardından elektrik kesilecek ve köşk onarıma kapanacak.",
        "opts": [
          {
            "label": "Notaların geldiği salona gir",
            "out": "Kara kedi bir tuşa basıyor ama duyduğun üç notayı tekrarlamıyor. Sonra piyanodan inip kadife perdenin arkasındaki kapıya yöneliyor.",
            "art": "kosk-1-a"
          },
          {
            "label": "Önce giriş duvarındaki ilanları oku",
            "out": "Fotoğrafların asılı olduğu duvarda eski bir konser afişi ve bugünkü bakım çizelgesi de var. Afişte duyduğun üç notanın ilk ikisini tanıyorsun."
          }
        ]
      },
      "a": {
        "text": "Piyanonun üstünde Sevda imzalı bir program duruyor. Kedi, arka bölmeye giden açık kapının önünde bekliyor. Salonun iki ucundan da aynı ses geliyormuş gibi; on ikiye kadar birinin izini sürebilirsin.",
        "opts": [
          {
            "label": "Kedinin beklediği açık bölmeye bak",
            "out": "Kedi piyanonun arkasına değil, havalandırma ızgarasının yanındaki minderine gidiyor. Izgaradan uzakta bir çıtırtı geliyor."
          },
          {
            "label": "Piyanonun üstündeki programı incele",
            "out": "Programın kapağında üç nota var; içeride 'Sevda Saygın, Sesli Arşiv'. Kenarda küçük harflerle 'Dinleme odası, kayıt 03' yazıyor."
          }
        ]
      },
      "b": {
        "text": "Bakım görevlisi bir üst katın şimdiden kapalı olduğunu söylüyor. Çizelgede gece yarısından önce tamamlanacak son bir 'salon kontrolü' yazıyor. Afişin altındaki sergi kartları ise köşkte çalınan kayıtların nerede saklandığını gösterebilir.",
        "opts": [
          {
            "label": "Görevliye son kontrolün ne olduğunu sor",
            "out": "Görevli kontrol listesini açıyor. Son satırda 'Salondan yayılan test sesi, saat 00.00' yazıyor; aygıtın adı yok."
          },
          {
            "label": "Afişin altındaki sergi kartlarını incele",
            "out": "Eski kartta salondaki seslerin prova arşivinden geldiği yazıyor. Yeni kartta 'sesli köşk gezisi' için hazırlanmış, numaralı bir kayıt listesi var."
          }
        ]
      },
      "aa": {
        "text": "Kedi bir kez daha ızgaraya dönüyor. Duvarın yanında üzerinde 'Sergi' yazan küçük hoparlör de var. Sesin nereden daha net geldiğini anlayabilmek için son çalmada bu iki yerden birinde beklemen gerekecek.",
        "opts": [
          {
            "label": "Izgaranın yanında kal, sesi oradan kaydet",
            "out": "Izgaranın içinden düzenli uğultu geliyor. Kedi minderine oturuyor. Uğultunun arasında başka bir ses seçmek zor."
          },
          {
            "label": "Sergi hoparlörünün yanından salonu izle",
            "out": "Hoparlörün üstünde 'Gezi sesleri' etiketi ve görevlinin kontrol edebildiği küçük bir ışık var. Işık henüz sönük."
          }
        ]
      },
      "ab": {
        "text": "Programla görevliye gittiğinde dinleme odası için tek bir son kontrol hakkı veriyor. Biri eski kayıt dolabı, diğeri konserden otantik eşyaların durduğu vitrin. Programın kenarındaki '03' bir numarayı gösteriyor.",
        "opts": [
          {
            "label": "Önce dinleme odasının kayıt dolabına bak",
            "out": "Görevli odayı anahtarla açıyor. Dolaptaki 03 numaralı bandın kartında Sevda'nın adı ve başta çalan üç nota var."
          },
          {
            "label": "Eski eşyalar vitrinindeki kanıtı ara",
            "out": "Vitrinde Sevda'nın notaları ve piyanonun eski fotoğrafı var. Eşyaların üzerinde gece çalan sesle ilgili bir kayıt işareti yok."
          }
        ]
      },
      "ba": {
        "text": "Görevli test başlarken merkezdeki ekranda hangi salondan ses çıktığını gösterebilir. Orada birlikte beklemek ya da sesin en çok duyulduğu yerde kendi kaydını almak mümkün. İkisini aynı anda yapamayacaksın.",
        "opts": [
          {
            "label": "Görevliyle kontrol ekranının yanında bekle",
            "out": "Ekran 'Salon, kayıt 03' satırını gösterecek. Görevli aynı kayıt numarasının kitapçıkta da bulunabileceğini söylüyor."
          },
          {
            "label": "Salona dön ve sesin geldiği yeri kaydet",
            "out": "Piyanoyu ve pencereye yakın perdeyi aynı kareye alabiliyorsun. Sergi hoparlörü arka bölmenin duvarında, kadrajının dışında."
          }
        ]
      },
      "bb": {
        "text": "Eski kartta 'Prova 03, açılış notasına bakınız'; yeni kartta 'Gezi açılışı, son kontrol' yazıyor. Aynı sesin iki ayrı listede bulunmasını bekleme: biri asıl kaydı, öbürü salondaki oynatmayı anlatabilir. Yalnız bir kartı görevliye gösterecek zamanın var.",
        "opts": [
          {
            "label": "Prova kartını göster, özgün kaydı sor",
            "out": "Görevli arşivdeki 03 numaralı örneği açıyor. Başındaki üç notanın yanında, dördüncü bir nota yerine kısa bir sandalye sesi var."
          },
          {
            "label": "Yeni gezi kartını göster, hangi bölümde çaldığını sor",
            "out": "Görevli kartın son hoparlör denemesine ait olduğunu söylüyor. Dosya numarası kartta yok; salondaki cihazı ise birkaç dakika sonra kayıtla doğrulatabilirsin."
          }
        ]
      },
      "aaa": {
        "text": "Son üç nota çalıyor. Izgaradan rüzgâr sesi geliyor, kedi yerinden kalkmıyor. Telefonunda notalar rüzgârın altında çok zayıf. Bir daha çalmayacak. Beklediğin yer sana şimdi yalnızca neyin kaynak olmadığını gösterebilir.",
        "opts": [
          {
            "label": "Izgaranın kaynak olmadığını kayda geçir",
            "out": "Görevli telefon kaydıyla birlikte gözlemini not ediyor. Kedi minderinde, ızgara uğultusu üç notadan sonra da sürüyor."
          },
          {
            "label": "Zayıf kaydı yeterli kanıt diye gönder",
            "out": "Arkadaşın sesi sonuna kadar dinliyor. Telefonun görüntüsünde yalnız kedi, kayıtta ise çoğunlukla rüzgâr var."
          }
        ]
      },
      "aab": {
        "text": "Notalar başlar başlamaz hoparlörün ışığı yanıyor. Görevli bu akşam hangi çıkışı denediğini saatli kayda geçirebilir. Arkadaşların ise senin de herhangi bir cihazdan sesi açmış olabileceğini söylemişti.",
        "opts": [
          {
            "label": "Hoparlörü kesintisiz kaydet, görevlinin kaydıyla eşleştir",
            "out": "Tek çekimde ışıkla ilk nota çakışıyor. Görevli 'Sergi hoparlörü, 00.00, Sevda Saygın / Prova 03' satırını açıyor."
          },
          {
            "label": "Yalnız notaları kaydet, yönünü sonradan anlat",
            "out": "Telefonunda üç nota net duyuluyor ama çekimde hoparlör ışığı yok. Görevli salonun kapısını kilitlemeye hazırlanıyor."
          }
        ]
      },
      "aba": {
        "text": "Dolapta 03 numaralı arşiv bandı, aynı kaydın dinletildiğini gösteren kutu ve salon için yazılmış aktarım listesi var. Elektrik kesilmeden telefonuna ya iki kaydın eşleşmesini ya da programın daha iyi bir fotoğrafını alabilirsin.",
        "opts": [
          {
            "label": "Bant kartını ve salon aktarımını karşılaştır",
            "out": "Sevda Saygın'ın 03 numaralı kaydı ile salon dosyası aynı. Salonun o andaki üç notası, bandın başındaki üç notayla örtüşüyor."
          },
          {
            "label": "Programın aslını yakından görüntüle",
            "out": "Programda notalar ve Sevda'nın imzası net. Sen çekimi bitirirken görevli salon aktarımını gösteren ekranı kapatıyor."
          }
        ]
      },
      "abb": {
        "text": "Vitrinde eski programın imzasını gördün ama bu geceki sesle bağı kurulmadı. Açık salon kapısından üç nota duyuluyor. Vitrin artık kapanıyor; odada hoparlörün yanında değilsin.",
        "opts": [
          {
            "label": "Duyduğun sesi not et, vitrini kaynak diye yazma",
            "out": "Eski programın gerçek olduğunu belgeledin. Gece sesinin onun kaydı olup olmadığı vitrindeki kanıtlardan anlaşılmıyor."
          },
          {
            "label": "Vitrin fotoğrafıyla piyanonun çaldığını ilan et",
            "out": "Arkadaşın camın arkasındaki fotoğrafı görünce «Piyanonun şimdi çaldığını nereden biliyorsun?» diye soruyor. Elinde bu geceye ait bağlantı yok."
          }
        ]
      },
      "baa": {
        "text": "Kontrol ekranında saat tam on ikide salon satırı yanıyor. Ekrana '03' geliyor. Görevlinin az önce açtığı kitapçıkta bu rakamın karşılığı var; ekranda ise ne çaldığı yazmıyor.",
        "opts": [
          {
            "label": "Aynı numarayı ekranda ve kitapçıkta belgele",
            "out": "Görevli kitapçığı 'Sevda Saygın, açılış provası' yazan yerde tutuyor. Ekran saatiyle duvarın ardından gelen notalar uyuşuyor."
          },
          {
            "label": "Ekranı sonraya bırak, sesi piyanonun yanında ara",
            "out": "Piyanoya varana kadar üç nota bitiyor. Geri döndüğünde ekran kapanmış; kitapçık tek başına hangi sesin çaldığını gösteremiyor."
          }
        ]
      },
      "bab": {
        "text": "Notalar videoda duyuluyor, piyano tuşları yerinden oynamıyor. Ama arkanda kalan hoparlörü görmedin ve görevlinin testi hangi çıkışa verdiğini kaydetmedin. Bu kayıt bir olasılığı eleyebilir, kesin kaynak gösteremez.",
        "opts": [
          {
            "label": "Videoyla piyanonun çalmadığını göster",
            "out": "Piyano ve ses aynı çekimde. Arkadaşların eşyaların kendi kendine çalmadığına ikna oluyor; kaynağı hâlâ soruyorlar."
          },
          {
            "label": "Perde kıpırdadığı için sesin rüzgâr olduğunu söyle",
            "out": "Perde önce de kıpırdıyordu. Videodaki notalarsa aynı anda başlayıp kesiliyor. Arkadaşların iddianı kabul etmiyor."
          }
        ]
      },
      "bba": {
        "text": "Arşivde dinlediğin özgün kaydı tanıyorsun. Salondan üç nota geliyor ve hemen ardından aynı kısa sandalye sesi duyuluyor. Telefonunda arşiv örneği açık ama salonu henüz kaydetmedin.",
        "opts": [
          {
            "label": "Salondan gelen sesi arşiv örneğiyle karşılaştır",
            "out": "İki kayıtta da üçüncü notadan sonra aynı küçük tık duyuluyor. Görevli de 03 numarasının salon çıkışına gittiğini doğruluyor."
          },
          {
            "label": "Özgün kaydı dinlet, köşkteki sesi kaydetmeden çık",
            "out": "Arkadaşların eski bandı duyuyor. Bandı bulduğuna inanıyorlar ama o gece köşkten aynı sesin geldiğini yalnız sen duydun."
          }
        ]
      },
      "bbb": {
        "text": "Gezi kartı salonun hoparlörünün sınandığını gösteriyor ama oynatılan dosyanın adı yok. Duyduğun üç nota bittikten sonra görevli ekranı kapatıyor. Açık kalan son kayıt, çıkışın hangi cihaza gittiğini gösteriyor. Kartın yalnızca testin nerede yapıldığını kanıtlıyor.",
        "opts": [
          {
            "label": "Hoparlörü ve gezi kartını kanıt olarak teslim et",
            "out": "Görevli kartı güncel kontrol kaydıyla eşliyor. Böylece kaynağın salon hoparlörü olduğu anlaşılıyor; hangi kaydın çaldığı yazmıyor."
          },
          {
            "label": "Kartta olmayan kayıt adını tahmin edip öyle sun",
            "out": "Dosyaya yazdığın ad kartta geçmiyor. Arkadaşların hangi kaydı duyduğunu sorunca tahminini destekleyecek bir örnek veremiyorsun."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Rüzgârı Eleme",
        "place": "Havalandırma bölmesi",
        "scene": "Kedi bir yere çağırmıyormuş; minderine gidiyormuş. Izgaranın sesi ayrı bir uğultu olarak kayda geçti. Testin kaynağını bulamadın, ama bir yanlış izi eledin.",
        "verdict": "cost"
      },
      "aaab": {
        "title": "Kedinin Yakın Planı",
        "place": "Salonun arka bölmesi",
        "scene": "Kedinin peşinde beklediğin taraf, son notaları duymak için yanlıştı. Arkadaşların kaydı tekrar dinliyor; bir miyav ve rüzgârdan başka tanınan bir ses yok.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Işık Yandığında",
        "place": "Salonun arka duvarı",
        "scene": "Köşkte çalan şeyin sergi hoparlöründeki Sevda Saygın kaydı olduğunu iki ayrı kanıtla gösterdin. Piyano bütün gece susmuş.",
        "verdict": "success"
      },
      "aabb": {
        "title": "Ses Var, Kaynak Yok",
        "place": "Salon kapısı",
        "scene": "Bu defa üç nota çok net. Yine de ışığı ve saati çekmediğin için sesin gerçekten o hoparlörden geldiğini kanıtlayamıyorsun. Köşk kapanıyor.",
        "verdict": "cost"
      },
      "abaa": {
        "title": "Sevda'nın Açılış Provası",
        "place": "Dinleme odası",
        "scene": "Programdaki ipucu seni doğru banda götürdü. Salondan gelen üç notayı arşivdeki özgün kayıtla eşleştirdin. Arkadaşlarına bu sefer bir söylenti değil, iki kayıt gönderiyorsun.",
        "verdict": "success"
      },
      "abab": {
        "title": "İmza Var, Bağlantı Yok",
        "place": "Dinleme odası çıkışı",
        "scene": "Sevda'nın üç notayı yazdığını gösterdin. Bandı bulduğun hâlde salon oynatmasıyla karşılaştırmayı atladın; o geceki sesin bu kayıttan geldiği kanıtlanmadı.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Vitrinde Kalan Soru",
        "place": "Konser vitrini",
        "scene": "Programı belgeledin, güncel sesle ilgisini de abartmadın. Bir sonraki ziyaret için sağlam bir ipucun var; bu geceki iddiayı kazanmış değilsin.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Eski Bir Fotoğraf",
        "place": "Köşk girişi",
        "scene": "Vitrindeki eski fotoğraf bu geceye kanıt olmadı. Prova kaydı yerine eşyaların peşine düştüğün için sesin kaynağını doğrulayamadın. Arkadaşların iddiayı kazanıyor.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Saat On İkinin Kaydı",
        "place": "Kontrol masası",
        "scene": "Bakım saatini öğrenmen seni doğru ekrana getirdi. Test kaydı, kitapçık ve ses aynı parçayı doğruladı. Köşkteki üç notanın nasıl ve neden çaldığını açıklayabiliyorsun.",
        "verdict": "success"
      },
      "baab": {
        "title": "Piyano Başına Geç Kalmak",
        "place": "Salon eşiği",
        "scene": "Sesin hangi çıkıştan geldiğini gösteren ekranı bıraktın. Salona vardığında tuşlar çoktan karanlıkta. Kitapçık elinde ama o geceyi belgeleyen hiçbir şey yok.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Kıpırdamayan Tuşlar",
        "place": "Piyano başı",
        "scene": "Aynı anda hem sesi hem piyanoyu kaydettin; piyano ihtimali elendi. Kontrolü izlemek yerine salona döndüğün için sesin çalındığı cihazı gösteremiyorsun.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Perdeye Suç Atmak",
        "place": "Salon penceresi",
        "scene": "Perdenin sallanışı sesin kaynağını göstermedi. Çekiminde hoparlör, rüzgâr savında dayanak yok. Bakım bitiyor ve sen iddiayı kaybediyorsun.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Dördüncü Ses",
        "place": "Köşk arşivi",
        "scene": "Üç nota birbirine benzeyebilirdi. Eski provadaki sandalye sesi salonda da duyulunca eşleşme kesinleşti. Çalanın numaralı arşiv kaydı olduğunu kanıtladın.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Kasetteki Yarım Kanıt",
        "place": "Köşk merdiveni",
        "scene": "Özgün provayı buldun, ama salonda duyduğun sesi kaydetmeden ayrıldın. Arkadaşların notaların tarihini kabul ediyor; köşkte o gece hangi kaydın çaldığına dair kanıtın eksik.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Sergi Hoparlörü",
        "place": "Salon çıkışı",
        "scene": "Bu gece sesin hangi cihazdan geldiği belgelendi. Özgün prova kartını bırakıp yalnız gezi kartıyla ilerlediğin için oynatılan kaydın adı ve sahibi bulunamadı.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Dosya Adı Tahmini",
        "place": "Girişteki ilan panosu",
        "scene": "Yazdığın ad hiçbir kartta yok. Güncel testin izini sürmek yerine boşluğu tahminle doldurdun. Köşk kapanırken doğrulanmış bir açıklama teslim edemedin.",
        "verdict": "failure"
      }
    }
  },
  "kasaba": {
    "nodes": {
      "": {
        "text": "Yağmur altında kasabaya döndüğünde sokaklar boş. Açık kalan bir hoparlörden “Okul, son servis gün ağarırken” cümlesi yarım yamalak ulaşıyor. Kardeşinin telefonu kapalı. Evde pilli radyo, markette erzak ve yukarıdan sokağı gören bir pencere var. Önce hangisine bakarsın?",
        "opts": [
          {
            "label": "Eve girip radyodan duyuruyu yakala",
            "out": "Perdeleri çekiyorsun. Dolap boş ama radyoda “Okulun üst girişi, en geç gün doğumu” diyen bir ses duyuluyor.",
            "art": "kasaba-1-a"
          },
          {
            "label": "Markette su ve erzak bul, pencereye doğru ilerle",
            "out": "Çantana iki konserve ve su koyuyorsun. Marketin ıslak notunda “Arka avlu açık” yazıyor, ama kaç kişi kaldığı belli değil.",
            "art": "kasaba-1-b"
          }
        ]
      },
      "a": {
        "text": "Duyuru kesildi. Üst girişe arka bahçelerden kestirme var; karanlıkta okulun hangi duvarına çıkacağını bilmiyorsun. Beklersen göreceksin, ama son servis sabah hareket edecek.",
        "opts": [
          {
            "label": "Karanlıkta arka bahçelerden geç",
            "out": "Okula zamanında yaklaşabiliyorsun. Bir köpek çitin gerisinde aynı noktaya durmadan havlıyor.",
            "art": "kasaba-2-a"
          },
          {
            "label": "Gün ışığını bekle, ana sokağa çık",
            "out": "Şafakta dışarı çıkınca çamurdaki mavi boyayı ve geride bırakılmış çantaları seçiyorsun. Okulun oradaki motor sesi yeni kesilmiş.",
            "art": "kasaba-2-b"
          }
        ]
      },
      "b": {
        "text": "Pencerenin önünden geçen gölgelerin omuzlarında yansıtıcı şeritler var, yüzleri görünmüyor. Arka avludaki dağıtım notu hâlâ geçerliyse telsiz bulabilirsin; üst kattaki kişi ise okulun son servis saatini bizzat görmüş olabilir.",
        "opts": [
          {
            "label": "Arka avluya çıkıp bir görevli ara",
            "out": "Katlanır masalar boş, telsiz ıslak. Üst kattaki komşunun penceresinde bir mum yanıyor."
          },
          {
            "label": "Üst kattaki el işaretinin sahibine ulaş",
            "out": "Market sahibinin kızı seni merdiven başında karşılıyor. Ön yol su altında, arka servis çıkışı açık."
          }
        ]
      },
      "aa": {
        "text": "Çitin gerisindeki köpek, su basan alçak koridoru değil, üstteki okul duvarını kolluyor. Yalnız gidersen çabuk olursun; onu almak, duvarın öbür yanındaki açıklığın yerini gösterebilir.",
        "opts": [
          {
            "label": "Köpeği kapının arkasında bırak, dar geçitten yürü",
            "out": "Okul duvarına daha erken varıyorsun ama üst girişin kapı mı, merdiven mi olduğunu burada göremiyorsun.",
            "art": "kasaba-3-a"
          },
          {
            "label": "Çiti açıp köpeği yanına al",
            "out": "Köpek açılan çitten geçip yan kapıya doğru koşuyor. Onu sakinleştirene kadar zaman kaybediyorsun ama yeni bir giriş buldun.",
            "art": "kasaba-3-b"
          }
        ]
      },
      "ab": {
        "text": "Ana sokakta mavi okları ve ıslak okul çantalarını fark ettin. Ana servis saatini kaçırmış olabilirsin. Çantalardan birinin üzerinde spor salonu kartı, duvarda ise daha eski bir belediye duyurusu duruyor.",
        "opts": [
          {
            "label": "Okları takip edip belediye panosunu incele",
            "out": "Pano okul dolduğunda salonun açılacağını söylüyor, fakat duyuru yağmurdan kabarmış; tarihi zor seçiyorsun."
          },
          {
            "label": "Çantadaki kartı takip edip yan girişe bak",
            "out": "Islak çantada salona geçiş kartı ve kırmızı ipli bir eldiven var. Okul zili artık hiç çalmıyor."
          }
        ]
      },
      "ba": {
        "text": "Avludaki tek bidon dolu. Komşu su istiyor; telsiz ise çalışırsa yardım hattını bulabilirsin. Üst balkondaki komşunun gözlüklü yüzü bir görünüp bir kayboluyor.",
        "opts": [
          {
            "label": "Bidonu yukarı çıkar, telefona erişimi var mı sor",
            "out": "Komşunun iki torunu da okuldaymış. Ev telefonunun fişi çıkmış ama duvarda okulun aradığı numara duruyor."
          },
          {
            "label": "Islak telsizi yerinde bırak; servis listesini bul",
            "out": "Cihazı açmadan ilerliyorsun. Masanın altında bir teslim çizelgesi ve eski bir dağıtım levhası var."
          }
        ]
      },
      "bb": {
        "text": "Market sahibinin kızı arka merdivenin sağlam olduğunu söylüyor. Üst pencere sokaktaki insanları görmeni sağlar ama sabah servisini yakalamak için buradan aşağı inmen gerekiyor.",
        "opts": [
          {
            "label": "Onunla arka servis çıkışından okula yürü",
            "out": "Kız taşlık üst sokaktan seni mutfak kapısına götürüyor. İkinci servis hazırlık yapıyor; çantanda hâlâ erzak var."
          },
          {
            "label": "Pencereden sokaktaki gölgelerin kim olduğunu anlamaya çalış",
            "out": "Yansıtıcı battaniyelere sarılmış iki insan görüyorsun. Üçüncü gölge bir direğe takılı boş bir yağmurluk; tehlike sandığın şey yağmur ve elektrik kesintisi."
          }
        ]
      },
      "aaa": {
        "text": "Duvarın solundaki eski dış merdivenin en altı yamulmuş. Sağdaki sağlam yolu göremiyorsun. Yukarıda servis kapağının ışığı yanıyor; içeri girmek için acele etmen gerektiğini biliyorsun.",
        "opts": [
          {
            "label": "Eğilmiş merdiveni dene, servis kapağına çık",
            "out": "Yüksek basamağa ayağını koyduğunda ilk bağlantı dönüyor. Güvenle geri çekilebiliyorsun ama merdiven artık kullanılamıyor."
          },
          {
            "label": "Aşağıdan seslenip güvenli girişin yerini sor",
            "out": "İçerdeki biri kapağı açıyor. Duvarın çevresini dolanan sağlam merdiveni gösterip üst kapıyı birkaç dakika açık tutabileceğini söylüyor.",
            "art": "kasaba-4-b"
          }
        ]
      },
      "aab": {
        "text": "Köpek, yan pencerede ıslak bir örtünün altına sıkışmış. Yan kapının zili çalışıyor ama alçak kapı eşiği hızla doluyor. Kardeşinin bindiği servis hâlâ okulun arkasında görünüyor.",
        "opts": [
          {
            "label": "Örtüyü alıp köpeği pencerede kuru yere çıkar",
            "out": "Gönüllü pencereden su kabı uzatıyor, köpek kuru eşiğe geçiyor. Tam o sırada servisin kapısı kapanıyor."
          },
          {
            "label": "Yan kapının zilini çal, köpeği görevliye göster",
            "out": "Görevli kırmızı tasma halkasından kendi köpeğini tanıyor. İç kapıyı açıp ikinizi üst koridora çıkarıyor."
          }
        ]
      },
      "aba": {
        "text": "Panonun dibinde bir görevli mavi okları kapatıyor. Duyurudaki okul ışığı hâlâ yanıyor. Kart olmadan içeri girebilir misin, yoksa panodakine güvenip salona mı dönmelisin?",
        "opts": [
          {
            "label": "Panonun tarihi ve üst girişin durumunu görevliye sor",
            "out": "Dünkü ilanı okuduğunu öğreniyorsun. Son servis gitmiş; görevli seni kardeşinin nakledildiği salonun yeni listesine yönlendiriyor."
          },
          {
            "label": "Yanan okul ışığına güvenip oraya git",
            "out": "Işığa ulaşınca boş girişten yalnız bir temizlik lambasının yandığını görüyorsun. Duyuru için beklediğin süre boyunca pano görevlisi de ayrılmış."
          }
        ]
      },
      "abb": {
        "text": "Yan girişte küçük bir çocuk kırmızı ipli öbür eldiveni sıkıyor. İç koridora geçiş kartını kimin düşürdüğü belli değil. Kardeşini aramak ve bulunan eşyayı doğru teslim etmek için çok az zaman kaldı.",
        "opts": [
          {
            "label": "Çocuğa eldivenini gösterip kiminle geldiğini sor",
            "out": "Çocuk, kardeşini çantaların tutulduğu üst katta az önce gördüğünü söylüyor. Kartın da oradaki yedek kapıya ait."
          },
          {
            "label": "Bulunanları kilitli kayıp eşya masasının üstüne koy",
            "out": "Kartı ve eldiveni bırakıyorsun. Masanın görevlisi ayrılmış; kartın hangi kapıyı açtığını kimse sana söylemiyor."
          }
        ]
      },
      "baa": {
        "text": "Komşunun telefonunda iki okul numarası var: önceki güne ait müdürlük ve bu gece yazılmış servis masası. Elektrik yeniden kesilmeden ancak bir defa arayabileceğinizi söylüyor.",
        "opts": [
          {
            "label": "Bu gece yazılmış servis masasını ara",
            "out": "Telefondaki görevli kardeşinin adını listede buluyor. Komşunun torunları da aynı salondaymış; bağlantı bir an daha açık kalıyor."
          },
          {
            "label": "Numarayı bırakıp kartı alarak okula kadar git",
            "out": "Komşunun kartıyla okul kapısına geliyorsun. Servis masası artık kapanmış, liste başka tesise götürülmüş."
          }
        ]
      },
      "bab": {
        "text": "Teslim çizelgesinde silikonla örtülmüş bir telefon numarası ve okul kapısından açılan bir toplanma alanı yazıyor. Avluya su girmesi an meselesi; elindeki tek kuru kayıt bu.",
        "opts": [
          {
            "label": "Levhanın yönünü değiştirip çizelgeyi yüksek masaya kaldır",
            "out": "Gelen gönüllüler doğru kapıya girebiliyor ama kardeşinin bulunduğu servisin kaydı burada yok."
          },
          {
            "label": "Kuru çizelgeyi alıp numarayı okulun paneline götür",
            "out": "Üst kapıda görevli numarayı doğruluyor, seni önceki servise değil, ikinci salondaki listeye yönlendiriyor."
          }
        ]
      },
      "bba": {
        "text": "Servis bir dakika sonra çıkacak. Kardeşinin adı panodaki kuru kağıtların arasında. Mutfakta ise marketten gelen yiyeceği teslim eden tek kişi sensin.",
        "opts": [
          {
            "label": "Konserveleri mutfağa teslim et, sonra listeye yetiş",
            "out": "Konserveler kuru rafa alınıyor. Listeye döndüğünde servis çıkmış; mutfaktaki görevli kardeşinin hangi tesise gittiğini söylüyor."
          },
          {
            "label": "Önce kuru listeye bakıp kardeşinin yerini sor",
            "out": "Görevli seni ikinci aracın yanına gönderiyor. Kız da telefonunu şarj edeceği kapıyı buluyor."
          }
        ]
      },
      "bbb": {
        "text": "İki kişi bir su birikintisinin kıyısında bekliyor. Pencerenin yanındaki notta, aşağıdaki kaldırımın uzak ucunun kapandığı yazıyor. İçeri çağırabilirsin ya da onlara okul yönünü işaret edebilirsin.",
        "opts": [
          {
            "label": "Bodrumu değil üst merdiveni kullanmaları için seslen",
            "out": "İkisi de marketin üst katına ulaşıyor. Son servis yok, ama biri kardeşinin güvenli salona geçtiğini az önce gördüğünü söylüyor."
          },
          {
            "label": "Eski okul yönünü pencereden işaret et",
            "out": "İkisi dediğin yöne dönüp kapalı kaldırıma kadar gidiyor. Dönmeye başladıklarında servis için kalan zaman da bitiyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Merdiven Boşa Çıktı",
        "place": "Okulun kapalı servis duvarı",
        "scene": "Eski merdivenin ucunun duvara vuruşu, motorun çalışmasıyla aynı anda duyuluyor. Servis hareket ederken sen zemindesin. İçeri giremedin; kardeşinin serviste olup olmadığını bile öğrenemedin.",
        "verdict": "failure"
      },
      "aaab": {
        "title": "Soluk Işığa Yetiştin",
        "place": "Okulun üst giriş sahanlığı",
        "scene": "Görevli kapıyı tutarken son basamakları çıkıyorsun. Elindeki listeyi çevirip kardeşinin adını gösteriyor; servisin ön koltuğundan sana el sallayan kişi o. Aceleyle merdivene güvenmek yerine doğru girişi sorman aradaki farkı yaptı.",
        "verdict": "success"
      },
      "aaba": {
        "title": "Köpek Kaldı, Servis Gitti",
        "place": "Okulun yan penceresi",
        "scene": "Köpek kuru örtünün üzerine kıvrılıyor. Onu dışarıda bırakmadın. Fakat servis artık görünmüyor; gönüllü kardeşinin gideceği yeri de bilmiyor. Bu gece onu bulmak için ikinci bir duyuru bekleyeceksin.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Tanıdık Tasmanın Kapısı",
        "place": "Okulun üst koridoru",
        "scene": "Görevli köpeğin adını söyleyince hayvan hemen duruyor. Seni arka sahanlığa çıkarıyor; kardeşin servise binmek için sıranın en sonunda. İki dakika önce bu tarafta bir giriş olduğunu bile bilmiyordun.",
        "verdict": "success"
      },
      "abaa": {
        "title": "Doğru Liste, Geç Saat",
        "place": "Eski spor salonunun duyuru masası",
        "scene": "Kardeşinin adı ikinci varış listesinde çıkıyor. Telefonla iyi olduğunu öğreniyorsun ama servis onu daha yüksek bir tesise götürmüş. Şimdilik yalnızca sesini duyabiliyorsun.",
        "verdict": "cost"
      },
      "abab": {
        "title": "Işık Var, Kimse Yok",
        "place": "Tahliye edilmiş okul girişi",
        "scene": "Camın önünde ıslak ayak izleri kesiliyor. İçeride otomatik bir lamba var, haber verecek kimse yok. Pano başında sorabileceğin son kişiyi de kaçırdın.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Eldivenin Gösterdiği Kat",
        "place": "Okulun üst bekleme odası",
        "scene": "Çocuk eldivenini takıp üst sahanlığa koşuyor; sen de onu izliyorsun. Sırtı dönük olarak battaniye katlayan kişi kardeşin. Çantada bulduğun şey seni buraya bir levhadan daha iyi yönlendirdi.",
        "verdict": "success"
      },
      "abbb": {
        "title": "Kilitli Masada Kaldı",
        "place": "Okulun yan giriş holü",
        "scene": "Çocuk eldivenin konduğu masayı görünce duruyor. Ne o eşyasına erişebiliyor ne sen kartın açacağı yere. Bekleme odası kapanırken parmaklarının arasında kalan tek şey ıslak çanta ipi.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Aynı Listede",
        "place": "Komşunun üst katı",
        "scene": "Görevlinin kardeşinin ve iki çocuğun adını art arda söylediğini duyuyorsun. Elektrik kesilmeden buluşma yerini kâğıda yazdın. Komşunun eline telefonu verirken ilk kez ikinizin de gideceği yer belli.",
        "verdict": "success"
      },
      "baab": {
        "title": "Listesiz Kapı",
        "place": "Okulun eski kayıt eşiği",
        "scene": "Pencere ardında listelerin konduğu yer boş. Kartı kapının altından uzatabileceğin kimse kalmamış. Geri dönüp komşuya verebileceğin bir cevap yok.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Başkasına Yardım Ettin",
        "place": "Marketin arka avlusu",
        "scene": "Son gelen gönüllü, ayağı suya değmeden yeni okun olduğu kapıdan geçiyor. Yardım noktasının çalışmasını sağladın ama kardeşinin haberini hâlâ alamadın. Şimdi okulun açılması için beklemek zorundasın.",
        "verdict": "cost"
      },
      "babb": {
        "title": "İkinci Salon",
        "place": "Okulun güncel duyuru panosu",
        "scene": "Çizelgedeki sevkiyat numarası ikinci salonunkine uyuyor. Görevli kardeşinin orada kaldığını görüyor; seni kapıdan oraya yürüyenlerle eşleştiriyor. Islak telsize zaman kaybetmediğin için gruba yetişiyorsun.",
        "verdict": "success"
      },
      "bbaa": {
        "title": "Erzak Kaldı, Zaman Gitti",
        "place": "Okul mutfağının çıkışı",
        "scene": "Rafa koyduğun konserveler sonraki grup için kalıyor. Son servis kapıdan çıkınca kardeşinin gittiği yeri öğreniyorsun ama ona bugün yetişemiyorsun. Yaptığın yardımın bir bedeli oldu.",
        "verdict": "cost"
      },
      "bbab": {
        "title": "Arka Yoldan Buluşma",
        "place": "Okulun ikinci servis kapısı",
        "scene": "Panodaki isim seni doğru araca götürüyor. Kardeşin pencereden seni görünce ayağa kalkıyor; görevli kapıyı son kez açıyor. Marketin arka çıkışını seçmen, suyun kestiği ön caddeden daha değerliymiş.",
        "verdict": "success"
      },
      "bbba": {
        "title": "Işığın Yanındaki Haber",
        "place": "Marketin üst merdiven sahanlığı",
        "scene": "İki insan battaniyelerini kuruması için sandalyeye bırakıyor. Verdikleri haber kardeşinin güvende olduğunu söylüyor, ama onun yanına bugün gidemiyorsun. Sokak gölgeleri artık korkutucu değil; suların ayırdığı insanlarmış.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Yanlış Yöne Gösterdin",
        "place": "Marketin üst penceresi",
        "scene": "İki şerit kapanan kaldırımın başından geri dönüyor. Direkte asılı yağmurluk hâlâ sallanıyor. Kardeşini bulamadın ve gösterdiğin yol da başkalarına zaman kaybettirdi.",
        "verdict": "failure"
      }
    },
    "version": 2
  }
};
