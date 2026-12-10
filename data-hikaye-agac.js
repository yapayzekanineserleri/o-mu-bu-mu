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
  },
  "uzay": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Uzay istasyonunda gece nöbetindesin. Oksijen alarmı çalıyor. Ana ekranda iki bölme aynı anda kırmızı; dış kameraysa birinin birkaç dakika önce donduğunu gösteriyor. Eski Dünya kayıtlarının tek kopyası alt arşiv bölmesinde. Mürettebatın bir sonraki kapsülü kısa bir süre sonra kalkabilir.",
        "opts": [
          {
            "label": "Dış yüzeyi tek başına gözlemle",
            "out": "Kapaktan çıkıp istasyonun gölgesine süzülüyorsun. Dünya aşağıda dönüyor; bir panelin dışarıdan hasarlı olduğunu görüyorsun ama arşivin içerideki durumunu bilmiyorsun.",
            "art": "uzay-1-a"
          },
          {
            "label": "Komutanı uyandırıp alarmı birlikte doğrula",
            "out": "Komutan donmuş kamera saatini fark ediyor. Hava kilidinin yanındaki dolabı açıyor; sen iki alarmın aslında farklı bölmelere ait olduğunu görüyorsun.",
            "art": "uzay-1-b"
          }
        ]
      },
      "a": {
        "text": "Dışarıdaki panelde iki renk işareti var: kameranın gördüğü kırmızı işaret eski; hemen altında ışığı sönen beyaz işaret yeni. Dış kameranın saatini tek başına düzeltemezsin. İstasyona dönmek ya da karanlıkta yanlış bölmenin yanından geçme pahasına dış rotayı kontrol etmek arasında kalıyorsun.",
        "opts": [
          {
            "label": "Panelde görülen yeni işareti kaydedip hava kilidine dön",
            "out": "İçeride işaretin havalandırma bölümüne değil, arşiv bitişiğindeki servis hattına ait olduğu görülüyor. Yanında yedek panel bulunuyor."
          },
          {
            "label": "Dış kameranın son gördüğü bölmeye git",
            "out": "Kameranın kırmızı işaretini canlı sanıp yolunu onunla seçiyorsun. Orada panel soğuk ama sabit; sızıntı yeni bölmede sürüyor."
          }
        ]
      },
      "b": {
        "text": "Komutan canlı basınç listesini öne getiriyor. Güney modülü düşüyor; kuzey modülündeki alarm bir önceki vardiyadan kalmış. Eğer test ekibini uyandırırsan güç desteği alırsın; onları kapsüle gönderirsen arşive ayıracağın vakit azalır.",
        "opts": [
          {
            "label": "Uyandırdığın ekiple güncel bölmeyi ve arşiv yolunu eşleştir",
            "out": "İkinci görevli, arşivin yan bölmede tamamen karanlık kaldığını doğruluyor. Komutanın desteğiyle güncel paneli buluyorsun."
          },
          {
            "label": "Dinlenme ekibini kapsüle gönder, canlı sensörü kendin izle",
            "out": "Ekip emniyetli kapsülde sayılıyor. Sen yalnız kalınca arşiv ve bağlantı ekranını aynı anda izlemek zorunda kalıyorsun."
          }
        ]
      },
      "aa": {
        "text": "Hava kilidinin içindesin. Yedek panelin etiketi biraz silik; canlı işaret elindeki görüntüyle uyumlu. Geçici parça daha hızlı, ama ekranda deneme süresinin kapsül saatine kadar dayanmayabileceği yazıyor.",
        "opts": [
          {
            "label": "Eşleşen yedek paneli kullanıp testin tamamlanmasını bekle",
            "out": "Yeni panel oturuyor. Test yeşile dönüyor; arşiv bölmesine erişim yavaş da olsa yeniden açılıyor.",
            "art": "uzay-2-a"
          },
          {
            "label": "Geçici parçayla alarmı şimdi sustur",
            "out": "Alarm duruyor, ama panelin kenarında geçici kayıt ışığı yanıyor. Arşiv kapağının açık kalacağı süre belirsiz.",
            "art": "uzay-2-b"
          }
        ]
      },
      "ab": {
        "text": "Gittiğin bölümün sönük göstergesi en son veri saatini gösteriyor. İstasyona dönersen yanlış bölgeyi belgelemiş olursun, ama dış rotaya harcadığın zaman arşiv fırsatından gitti. Yakındaki kamera yuvasından kendi gördüğün yeni ışık kayda girebilir.",
        "opts": [
          {
            "label": "Dışarıda kalıp yeni işaretin parladığı yeri raporla",
            "out": "Rapor merkezde eski kırmızı kaydı eliyor. Senin dışarıdan kullandığın yol kapanıyor; içerideki arşiv kolu komutanın ekibine açık."
          },
          {
            "label": "Eski kırmızı uyarıyı gerçek kaçak sanıp arşivi kuzeyden aramayı sürdür",
            "out": "Kuzey kapısındaki saat bir önceki vardiyada durmuş. Güneydeki kapsül sayacı ise geri saymaya devam ediyor."
          }
        ]
      },
      "ba": {
        "text": "Ekip güncel bölmeyi doğruladı. Yandaki arşiv kapağı yalnız normal güçte açılıyor. Tek bir yedek güç var: tamamlanan testin açık kalmasını sağlayabilir ya da arşivde son bir kayıt alma denemesi yapabilirsin.",
        "opts": [
          {
            "label": "Yedek gücü testte tutup tam doğrulama bekle",
            "out": "Test bitince ekip arşiv kapağını normal çalışmada açabiliyor. Bir görevli canlı bağlantıyı da yanında tutuyor."
          },
          {
            "label": "Yedek gücü arşive verip testi yarıda bırak",
            "out": "Arşiv bir an aydınlanıyor ama alarmın nedeni ikinci kez doğrulanamıyor. Komutan kapsüllerin kapanacağı saati hatırlatıyor."
          }
        ]
      },
      "bb": {
        "text": "Mürettebat kapsüllerde. Senin pencerenden eski güneş kanadının sallandığını görüyorsun. Yer kontrol numaralı iki mesaj bırakmış: son mesaj arşivden uzakta güvenli kanalı, eski mesaj arşiv kapısını gösteriyor.",
        "opts": [
          {
            "label": "Son zaman damgalı mesajdan kapsüle güvenli kanalı seç",
            "out": "Doğru kanal açılıyor. Arşiv ışığını kaybetsen de komutan senin sesini ve yerini duyuyor."
          },
          {
            "label": "Arşivi açık gösteren eski mesaja güven, arka bölmeye yönel",
            "out": "Arka bölmenin kapısı artık kilitli. Kapsül ekibi senin bulunduğun yeri eski konum olarak görüyor."
          }
        ]
      },
      "aaa": {
        "text": "Test tamam; arşiv açıldı. İçerideki kasetin üzerinde iki tarih var: eski suret daha yakın, asıl özgün kayıt arkadaki kutuda. İkisini de almaya zaman yok; ekran kutu işaretini doğrulamadan önce kapağın kapanacağını söylüyor.",
        "opts": [
          {
            "label": "Özgün kutunun tarihini ekiple doğrula, sonra onu al",
            "out": "Görevli ikinci tarihi sesli okuyunca kutuyu tanıyorsun. Kapsüle doğru yürürken arşiv kapısı arkandan kapanıyor."
          },
          {
            "label": "Yakındaki sureti alıp hızlıca kapsüle git",
            "out": "Kapsüle zamanında varıyorsun. Kutuyu açtığında rafta gördüğün tarihin özgün kayıttan yıllarca yeni olduğunu fark ediyorsun."
          }
        ]
      },
      "aab": {
        "text": "Geçici parça uyarıyı susturdu ama kapağın önündeki lamba sarıya döndü; komutan son güvenli hattın açık olduğunu söylüyor. Arşivin ekrandaki kopya göstergesi henüz tamamlanmamış.",
        "opts": [
          {
            "label": "Sarı ışıkta geri dön, kapsüle yetiş",
            "out": "Arşiv kapısı arkanda kapanıyor. Yük işaretinin yüzde yarıda kaldığını son kez görüyorsun."
          },
          {
            "label": "Yeşile döneceğini umup kopya tamamlanana kadar bekle",
            "out": "Geçici arşiv hattı sönüyor; kopya bulunduğu yüzdeye takılıyor, son kapsülün sesi uzaktan kesiliyor."
          }
        ]
      },
      "aba": {
        "text": "Rapordaki yeni ışık arşivde değil, dışarda hangi panelin yanlış okunmuş olduğunu gösteriyor. Komutanda ekip listesi var. Sen kapsüle gidince istasyonun kendi kayıt defteri dış yüzeyde kalacak.",
        "opts": [
          {
            "label": "Yanlış alarmı işaretlediğin görüntüyü komutana ilet",
            "out": "Görüntüyü ilettiğinde komutan doğru panelin yerini çıkarıyor ve arşiv kapısında bekleyen görevliyi asıl kasete yönlendiriyor."
          },
          {
            "label": "Görüntüyü saklayıp arka servis kapağında yeni kutu ara",
            "out": "Kapak yerinden kıpırdamıyor. Bir süre sonra dışarıdan ilk kapsülün ayrıldığını görüyorsun."
          }
        ]
      },
      "abb": {
        "text": "Kuzey göstergesi geçmiş saatten kalmış. Işıklar çekilirken açık tek geçidin yanında komutanın canlı uyarısı beliriyor. Arşiv işaretini taşıyan eski levha tam karşıda.",
        "opts": [
          {
            "label": "Eski levhayı bırakıp komutanın açık geçidine dön",
            "out": "Komutan seni bölüm sayımına ekliyor. Arşive çıkan kol arkandan kapanınca, elinde yalnız eski levhanın gördüğün tarihi kalıyor."
          },
          {
            "label": "Kuzey levhasının arkasındaki dolapta aramayı sürdür",
            "out": "İçindeki kutular boş raf kaydı taşıyor. Arşiv hiçbir zaman bu bölümde değilmiş; kapı da arkanda kapanıyor."
          }
        ]
      },
      "baa": {
        "text": "İkinci görevli asıl arşiv kasetini tuttuğunu söylüyor. Ekipte iki farklı güvenli çıkış var: komutanın açıkça doğruladığı kapsül ve daha kısa, yalnız eski planın işaret ettiği diğer kapak.",
        "opts": [
          {
            "label": "Doğrulanmış kapsüle ekiple git",
            "out": "Kaset ve ekip aynı anda çıkış çizgisini geçiyor. Son görevli seni kapıda sayıyor."
          },
          {
            "label": "Kısa yolu seçip kasetle diğer kapağa önce var",
            "out": "Plan eskiymiş: kapakta bakım levhası var ve açılamıyor. Geri dönüşte ekip ilk doğrulanmış kapsüle binmiş bulunuyor."
          }
        ]
      },
      "bab": {
        "text": "Testi kesince açık kalan arşiv bölmesindeki ekranda iki kopya var: dün eşlenen sağlam kayıt ve henüz yazılan bugünkü kayıt. Işık aralıklı geliyor, komutan seni çağırıyor.",
        "opts": [
          {
            "label": "Dünkü sağlam kopyayı al, komutanı takip et",
            "out": "Yüklü kutuyu alıyorsun. Kapsül kapısında dosyanın son gününü taşımadığın kesinleşiyor."
          },
          {
            "label": "Bugünkü kaydın yazılmasını bekle, sarı alarmı görmezden gel",
            "out": "Arşiv ekranının ilerleme çizgisi duruyor. Işık kesilince ne bugünkü dosyayı ne dünkü kopyayı alabiliyorsun."
          }
        ]
      },
      "bba": {
        "text": "Son kanal komutanla hâlâ açık. Cebindeki indeks kartı küçük ama arşivdeki asıl kaydın çevrimdışı doğrulama kodu var. Komutan doğru kapsülde biriyle eski arşiv sistemine hâlâ bağlı; önce yerini teyit ediyor.",
        "opts": [
          {
            "label": "İndeksin yerini bildir, açık kapsül hattına geç",
            "out": "Komutan karttaki kodu doğru arşivle eşliyor. Dosyanın son sağlam kopyasını kapsüle indirirken seni de açık girişte karşılıyor."
          },
          {
            "label": "Kapak açıkken eski arşiv indeksinin gösterdiği odaya koş",
            "out": "İndeks numarası arşivin içini tarif ediyor, açık yolunu değil. Karanlık odadan geri bakınca kapsülün kapısı kapanıyor."
          }
        ]
      },
      "bbb": {
        "text": "Yanlış kapakta kaldın. Eski panel seni arşive getirmedi; yanında takılı telsiz bir kez çalışırsa komutana yeni yerini bildirebilirsin. Arka duvarda seyrek yanıp sönen lambalardan başka bir işaret yok.",
        "opts": [
          {
            "label": "Telsizle gerçek bölmeni söyle ve orada bekle",
            "out": "Komutan son bağlantı açılana kadar yerini değiştirmemeni istiyor. Kısa süre sonra kapı açılmıyor ama başka haberleşme ekibi sana dönüyor."
          },
          {
            "label": "Eski panel işaretlerinin peşinden bir bölme daha git",
            "out": "Bir sonraki panel de eski saat gösteriyor. Telsizin bir kez yanıyor, ancak kimse seni açık konumda bulamıyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Asıl Kayıt",
        "place": "Doğu kapsülünün giriş rafı",
        "scene": "Kutuyu rafa sağlam oturtuyorsun. Üzerindeki ikinci tarihi masadaki vardiya notuyla karşılaştırıyorlar: doğru kayıt. Kapsül ayrılırken hem ekip hem arşiv seninle.",
        "verdict": "success",
        "art": "uzay-son-aaaa"
      },
      "aaab": {
        "title": "Yanlış Tarihli Kutu",
        "place": "Kapsülün kayıt rafı",
        "scene": "İkinci sayfa, özgün seferin tarihiyle uyuşmuyor. Mürettebat seninle güvende ama asıl kaset artık kapalı arşivde. Çabuk çıktın, benzersiz kaydı kurtaramadın.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Yarım Kopya",
        "place": "Kapsülün sayım kapısı",
        "scene": "Görevli senin adı işaretlerken arşivden yarım bir dosya geldiği görülüyor. Ekip güvende. Kutuyu yokladığında içinde o günün kayıtlarından başka hiçbir şey yok.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Sarı Işıkta Kaldın",
        "place": "Kapanan arşiv bölmesi",
        "scene": "Ekran siyaha düşüyor. Kapsülün beyaz izi pencereden çekilirken kopya tamamlanmamış; mürettebat kalktı, sen onların yanında değilsin.",
        "verdict": "failure",
        "art": "uzay-son-aabb"
      },
      "abaa": {
        "title": "Dışarıdan Gelen Doğru İz",
        "place": "Hava kilidi ile kapsül arasındaki koridor",
        "scene": "Dış görüntündeki beyaz ışık doğru odanın yanında kayda düşüyor. Komutanın oraya yönlendirdiği görevli özgün kaseti getirirken hep birlikte doğru hava kilidine dönüyorsunuz. Arşiv kurtuldu çünkü gördüğün yeni işareti saklamadın.",
        "verdict": "success"
      },
      "abab": {
        "title": "Penceredeki İlk Kalkış",
        "place": "Dış servis kapağı önü",
        "scene": "Geri çekilince kapsül istasyondan ayrılıyor. Donmuş kameranın yanındaki boş kutular hâlâ sabit; elindeki görüntüyü paylaşmadın ve ekibin seni doğru yerde aramadı.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Açık Geçit",
        "place": "Son kapsülün koridoru",
        "scene": "Komutan görünce adını listeye yazıyor. Kayıtta eski levhanın neden yanlış olduğu var, arşiv kutusu yok. Doğru geçide dönmek seni ekipten ayırmadı ama asıl görev eksik kaldı.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Boş Kuzey Rafı",
        "place": "Kuzey servis odası",
        "scene": "Dolabın içinde boş raflardan başka bir şey yok. Açılan alarmın asıl yerini gösteren tabela gözünün önünde, yanlış olduğu artık kesin. Kapsül geçidi kapanınca yardımına ses ulaşmıyor.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Ekip ve Kayıt Tam",
        "place": "Doğrulanmış kapsül",
        "scene": "Görevli herkesin adını ikinci kez okuyor. Son isimden sonra arşiv kaseti de masanın üstünde görünüyor; arkadaki ışıklar sönerken sığındığınız yerden hiçbir ses eksik değil.",
        "verdict": "success"
      },
      "baab": {
        "title": "Kısa Kapak",
        "place": "Bakım kapağının sahanlığı",
        "scene": "Bakım levhasının çevresinde ışık yanıyor ama kapak açılmıyor. Elindeki doğru kaseti bir yere bırakmak zorunda kalmadan tutuyorsun; onu kapsüle ulaştıracak yol ise artık yok.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Düne Kadar",
        "place": "Komutanın kapsül masası",
        "scene": "Kapsülde açılan dosya hiç bozuk değil. Tarih dünü gösteriyor. Bugünkü ölçümleri geride bıraktın; mürettebat ve çalışabilir arşivin bir kısmı emniyette.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Son Dosya Açılmadı",
        "place": "Kararan arşiv masası",
        "scene": "Ekran tamamen kararınca kayıt kutuları aşağıda belli belirsiz kalıyor. Kapsül pencerede küçük bir nokta. Yanlış anda beklediğin için iki kopyayı da ve dönüş vaktini kaybettin.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Adın Sayıldı",
        "place": "Mürettebat kapsülünün ikinci girişi",
        "scene": "Kapsül ekranında arşiv kopyasının doğrulaması tamamlanıyor. Ardından komutan adını çıkış listesine son satır olarak yazıyor. Kartı eski odada kullanmaya çalışmadığın için hem kayıt hem mürettebat kapsülde.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Odada Kaldın",
        "place": "Arşivin kapalı yaklaşma kolu",
        "scene": "İndekste doğru rafın adresi yazılı ama sana doğru geçit gösteremiyor. Kapsülün kapısında artık kimse yok. Arşive ulaşmadın, dönüş grubuna da yetişemedin.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Konumun Bulundu",
        "place": "Arka bölüm haberleşme bölmesi",
        "scene": "Telsiz ikinci kez açıldığında yeni ekip hangi duvarda kaldığını biliyor. Hemen kurtulmadın, fakat yerin kayıtta doğru. Son kapsüle yetişemeden ikinci bir bekleyişe girdin.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Ses Yok",
        "place": "Kararan arka servis kolu",
        "scene": "Telsizden yanıt gelmeyince duruyorsun. Gezdiğin panellerin saati aynı eski dakikada takılı. Yeni konumun mürettebat listesinde yok; seni bulacakları yerden ayrıldın.",
        "verdict": "failure"
      }
    }
  },
  "zaman": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Dedenin bodrumundaki tek düğmeye dokununca kendini 1920’lerin İstanbul’unda bir sokakta buluyorsun. Makinenin iki penceresinde “eve dönüş” ve “eşleşen iz” yazıyor. Dedenin kare damgalı kol saati cebinde. Karşında kalabalık bir kahve, yanında çatlak taşlarla döşeli bir tramvay durağı var.",
        "opts": [
          {
            "label": "Durakta kalıp etrafı sessizce gözlemle",
            "out": "Durak taşındaki kare işaretin, cebindeki saatin damgasına benzediğini fark ediyorsun. Rüzgâr yandan vurunca makinenin küçük parçası bir tezgâha sıçrıyor."
          },
          {
            "label": "Kahveye girip sokak hakkında soru sor",
            "out": "Kahveci sana sokağın adını ve hangi köşenin bugün kapanacağını söylüyor. Kapıdan çıkarken makinenin parçası avucundan kayıp yan tezgâha düşüyor."
          }
        ]
      },
      "a": {
        "text": "Satıcı parçayı bir kutuya koymuş. Kutunun içinden birbirine çok benzeyen iki metal parça görünüyor. Durağın kare işaretini iyice hatırlıyorsun, ama satıcı kayıp malın sana ait olduğuna henüz ikna değil.",
        "opts": [
          {
            "label": "Durağın işaretini söyleyip parçayı ayırt etmesini iste",
            "out": "Satıcı iki parçayı çeviriyor. Kare çentiği olanı sana uzatıyor; saatin cebinde kalıyor."
          },
          {
            "label": "Saatini takas et, aldığın parçayla hızlıca ilerle",
            "out": "Satıcı, üzerinde aynı kare çentik olan parçayı verip saatini tezgâha alıyor. Makinen çalışıyor ama “eşleşen iz” penceresi zayıflıyor."
          }
        ]
      },
      "b": {
        "text": "Kahvecinin tarif ettiği köşe kapanmadan parça geri gelmeli. Satıcı, tezgahtaki iki parçanın birini tramvay görevlisinin getirdiğini söylüyor. Kahveci sana sokağın yeni adını yazdığı ufak bir fiş vermişti.",
        "opts": [
          {
            "label": "Kahvecinin fişini gösterip parçanın kökenini sor",
            "out": "Satıcı fişteki sokağı tanıyor. Yerden aldığı kare çentikli parçayı diğer parçadan ayırıyor."
          },
          {
            "label": "Satıcının parlak görünen parçasını al, vakit kazan",
            "out": "Parça yuvaya oturuyor ama küçük kare pencere dalgalanıyor. Satıcının “öteki daha eski” dediğini geride bırakıyorsun."
          }
        ]
      },
      "aa": {
        "text": "Orijinal parça yerine geçti. Saatini tuttuğunda kare pencere sabitleniyor. Bir ibre direkt kendi bodrumunu, öbürü 2200’de aynı sokağın arşivini gösteriyor. Yön seçince diğerinden bugün geçemeyeceğini biliyorsun.",
        "opts": [
          {
            "label": "Saat eşleşmişken doğruca bodruma dön",
            "out": "Bodrumun merdivenini aynı yerde buluyorsun. Makinenin çantasında, geçmişten taşındığı belli bir durak ilanı kalmış."
          },
          {
            "label": "Önce 2200 arşivine git, sokağın kaydını araştır",
            "out": "Arşiv binasının camları yükseliyor. Saat sayesinde dönüş ibresi sabit, ama arşiv sensörü bir sonraki eşleşmenin kısa süreceğini söylüyor."
          }
        ]
      },
      "ab": {
        "text": "Saatini bıraktığın için kare pencerede evdeki damga yok. Makine şu anda sadece bu sokağın kare iziyle bir anlık dönebiliyor; 2200 göstergesi ise aynı damganın hiç değişmediğini varsayıyor.",
        "opts": [
          {
            "label": "Saati takas ettiğin yere dönüp geri istemeyi dene",
            "out": "Satıcı takası geri almıyor. Yine de saati sana bir kez tutturup son eşleşmeyi yapmana izin veriyor."
          },
          {
            "label": "Saat olmadan makinenin kayıtlı geleceğine git",
            "out": "2200 arşivine iniyorsun ama bodrum göstergesi artık soluk. Arşivde eski kare taşın yerine bir bina inşa edilmiş."
          }
        ]
      },
      "ba": {
        "text": "Parça özgün. Fişte yeni sokak adı yazıyor; durağın üzerindeki eski ad farklı. Makinenin adres penceresinde iki adın da “ev” için kullanılabildiği görünüyor, ama yalnız biri bugün henüz geçerli olacak.",
        "opts": [
          {
            "label": "Kahveciye yeni adın hangi köşeye ait olduğunu teyit ettir",
            "out": "Kahveci yeni adın yokuş başındaki köşe için olduğunu anlatıyor. Senin durduğun kareli taşın adı değişmemiş."
          },
          {
            "label": "Fişte yazan yeni adı doğru say ve makineye geç",
            "out": "Kare iz pencereye giriyor ama adresin yanında eski bir tarih beliriyor. Makine seni bildiğin yokuşa değil, aynı adı taşıyan başka köşeye götürmek üzere."
          }
        ]
      },
      "bb": {
        "text": "Parlak parçada çentik yuvarlak. Göstergede bir ibre seçtiğin yere gitmeye hazırken diğerinin neyle eşleştiği belli değil. Yandaki eski tezgâh daha kapanmadı; kahveci kapısında bir el sallanıyor.",
        "opts": [
          {
            "label": "Satıcıya dönüp iki parçayı yan yana koymasını iste",
            "out": "Parçaların izini yan yana görünce özgün kareyi tanıyorsun. Satıcı onu kabul ediyor, yerini değiştiriyorsun."
          },
          {
            "label": "Kahvecinin tarif ettiği meydana yanlış parçayla ilerle",
            "out": "Meydana çıkınca göstergedeki kare iz kayboluyor. Kapı numarası doğru, dönüş ibresi gelmiyor."
          }
        ]
      },
      "aaa": {
        "text": "Geçmişten gelen ilanda açılış tarihi çizilmiş: kararın verildiği yer, aynı günün belediye duyuru masası. Bunu günümüz arşivine dokunmadan verebilir ya da makineyi tekrar çalıştırabilirsin. Bir önceki dönüşün kare damgası hâlâ pencerenin içinde.",
        "opts": [
          {
            "label": "İlanı günümüzde kayda aldır, zamanı yeniden açma",
            "out": "Görevli kağıdı özgün belge olarak inceliyor, eski kararın neden değiştiğini kayıtla eşliyor."
          },
          {
            "label": "İlandaki kararı değiştirmek için düğmeye tekrar bas",
            "out": "Bodrum saati geri sayarken ilk kayıt pencerenin öbür tarafında kalıyor; ikinci açılışın izini ayrı not edemedin."
          }
        ]
      },
      "aab": {
        "text": "2200’deki arşivde aynı çizginin iki belgesi var: “ilk taslak” ve “onaylı kayıt”. Taslak daha gösterişli, fakat geri götürebileceğin tek şey bir kopya. Dönüşte saatinin kare izi gerekiyor.",
        "opts": [
          {
            "label": "Onaylı dosyayı kopyala, eşleşen saatle geri dön",
            "out": "Kopya eski hattın neden açılmadığını gösteren sayfayı içeriyor. Saati tuttuğunda bodrum kapısı yeniden açılıyor."
          },
          {
            "label": "Taslak çizimi alıp kalan zamanı bahçeleri görmeye harca",
            "out": "Bahçeler yukarıda kayarken dönüş göstergesi söner. Yalnızca taslağı aldığını, üzerinde “uygulanmadı” damgasını görünce anlıyorsun."
          }
        ]
      },
      "aba": {
        "text": "Saati bir kez tuttuğunda bodrum simgesi geliyor. Satıcı saati geri veremeyeceğini hatırlatıyor. Eşleşme penceresi açık; ikinci bir deneme hakkın görünmüyor.",
        "opts": [
          {
            "label": "Saati bırakmayı kabul edip bu eşleşmeyle eve dön",
            "out": "Bodrum yeniden şekilleniyor. Eski saat tezgâhta kaldı; buraya gelen son şey montunun cebindeki parça."
          },
          {
            "label": "Saati geri almak için bekle, açık eşleşmeyi ertele",
            "out": "Satıcı tezgâhı kapatıyor. Saat artık kapalı kutuda, makinenin kare penceresi boş."
          }
        ]
      },
      "abb": {
        "text": "Arşivde orijinal kare taşın sökülmeden önceki resmi var. Aynı damganın bugünkü yeri haritada işaretli, ancak o noktaya varmak için kapanan eve dönüş penceresini kullanamayacaksın.",
        "opts": [
          {
            "label": "İşaretin güncel yerini kaydedip arşiv görevlisinden yardım iste",
            "out": "Görevli sana arşivde kalabileceğin yeri gösteriyor. Bugünkü eve dönüş vaktini kaçırdın ama doğru işaretin gelecekteki yerini kayda aldın."
          },
          {
            "label": "Eski taşın yok olduğunu bile bile mevcut noktadan eve dönmeyi dene",
            "out": "Gösterge işareti doğrulayamıyor. Arşiv kapısı kapanıyor, bodrumun yeri ekranda hiç görünmüyor."
          }
        ]
      },
      "baa": {
        "text": "Kahveci taşın hâlâ eski durak olduğunu teyit etti. Durağın kapanma saati yakın. Cebindeki fiş yeni adı taşıyor; saatin ise doğru kare izi eşleştiriyor.",
        "opts": [
          {
            "label": "Doğru taşın yanında saatini eşleştirip eve dön",
            "out": "Saat ve kare taş aynı anı gösteriyor. Makinenin penceresinde yanlış sokağın adı bir kez kayıp siliniyor."
          },
          {
            "label": "Fişi günümüz için belgele, sonra kalan zamanda doğru taşa dön",
            "out": "Fişte olmayan eski adı kenara not ediyorsun. Kapı sana son anda açılıyor; asıl parçanın kopyası makinede kalıyor."
          }
        ]
      },
      "bab": {
        "text": "Yanlış ad seni benzer bir köşeye getirdi. İki köşeyi ayıran şey yerdeki yuvarlak taş; aradığın kare burada yok. Kahveciyi bulabileceğin eski sokak tabela değişmeden hemen arkada duruyor.",
        "opts": [
          {
            "label": "Kare taşı tekrar görmeden düğmeye basma, eski sokağa dön",
            "out": "Durağın kare taşına ulaşıp kendi adresini geri buluyorsun. Fakat saat, kopyalanacak yeni olay için yeterli vakit bırakmıyor."
          },
          {
            "label": "Yuvarlak taşı eski kare varsayarak şimdi dön",
            "out": "Makine seni o köşenin başka bir tarihine getiriyor. Elindeki fiş doğru sokak adını taşısa da yeniden eşleşen taş burada yok."
          }
        ]
      },
      "bba": {
        "text": "İki parçayı yan yana görüp doğru olanı aldın. Pencere şimdi eve dönüyor. Tezgâhın yanındaki birkaç saniyede parça kaybının izini tarihle kaydedebilir ya da hiçbir şey bırakmadan çıkabilirsin.",
        "opts": [
          {
            "label": "Tezgâhtaki özgün parçanın izini not et, eve dön",
            "out": "Tarih defterinde doğru parçayla yanlış parçanın şekli yan yana duruyor. Dönüşte cebinde saat, elinde de doğrulanmış kayıt var."
          },
          {
            "label": "Dönüş ibresi açıkken başka bir tarih dene",
            "out": "İbre öbür tarihe sıçrıyor ama hangi sokaktaki taşın o tarihte aynı yerde olduğunu bilmiyorsun. Gittiğin yerde eve işaret eden pencere açılmıyor."
          }
        ]
      },
      "bbb": {
        "text": "Meydandaki yuvarlak iz yanlış parçayı doğruluyor. Kahveciyi tekrar bulmak için kapanmadan önceki son sokak aralığı var; öbür yönde ise eski levhasıyla bir tramvay geçiyor.",
        "opts": [
          {
            "label": "Kahveciye dönüp yanlış parçayı göster",
            "out": "Kahveci hatayı tanıyor. Sokağı geri almak mümkün olsa da bugün makineyi doğru parçayla eşleştirecek zaman kalmadı."
          },
          {
            "label": "Makinenin hazır ışığını tramvaya binmek için kullan",
            "out": "Tramvayın camındaki ışık makinenin ışığıymış. Karşı kıyıda indiğinde önceki köşeyi de, eve dönme vaktini de kaybediyorsun."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Kararın Gerçek Kaydı",
        "place": "Günümüz belediye arşivi",
        "scene": "İnce ilanın çizilen tarihi, arşivdeki tek satırla aynı çıkıyor. Oraya ayak basıp kararı değiştirmeden gerçek nedeni ortaya koydun. Dönüş kaydı, saatin yanında masada duruyor.",
        "verdict": "success",
        "art": "zaman-son-aaaa"
      },
      "aaab": {
        "title": "İlanın Boş Tarafı",
        "place": "Değişmiş bodrum",
        "scene": "Merdiveni tekrar çıktığında dışarıdan tramvay sesi yok. İlanın üzerinde bıraktığın tarih de silik. Döndüğün yer tanıdık ama hangi kararı değiştirdiğini artık kanıtlayamıyorsun.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Onaylı Sayfa",
        "place": "Günümüz bodrum masası",
        "scene": "Saatin kare izi sabitleniyor ve masaya asıl onay belgesi düşüyor. 2200’de gördüğün şeyin tasarı değil, gerçek karar kaydı olduğu kendi zamanında da doğrulanabiliyor.",
        "verdict": "success"
      },
      "aabb": {
        "title": "Taslak Şehir",
        "place": "2200 arşivinin dış bahçesi",
        "scene": "Bahçenin alt kapısı kapanırken elindeki taslakta “uygulanmadı” yazısını okuyorsun. Onay belgesi içeride; ev penceresi sönük, şu an bulunduğun zaman 2200.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Saat Tezgâhta Kaldı",
        "place": "Günümüz bodrumu",
        "scene": "Bodrumun taş basamağına dizini dayayıp boş bileğine bakıyorsun. Eve döndün ama dedenden kalan saat eski tezgâhta. Dönüşü satın aldığın şey geri gelmedi.",
        "verdict": "cost"
      },
      "abab": {
        "title": "Eşleşme Kapandı",
        "place": "Kapanan sokak tezgâhı",
        "scene": "Satıcı kutuyu içeri taşıyor. Masanın üstünde yuvarlak bir saat lekesi var. Kare pencere boş; az önce kullanabileceğin dönüş anı o kutuyla birlikte kapandı.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Doğru Yeri Buldun, Dönüşü Değil",
        "place": "2200 arşiv masası",
        "scene": "Görevli kare taşın yeni yeri için sana bir kroki bırakıyor. Bilgin ilerledi ama bodrumdan gelen pencere çoktan kapanmış. Bugün evinde değil, bu arşivde kalıyorsun.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Taşın Olmadığı Yer",
        "place": "2200 kapalı arşiv çıkışı",
        "scene": "Olmayan işaret üzerinden dönüş komutu boş dönüyor. Güvenlik ışıkları yanıp kapı kilitleniyor. Burası da, geri dönmek istediğin eski taş da artık elinin altında değil.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Adı Değil Taşı İzledin",
        "place": "Günümüz bodrum merdiveni",
        "scene": "Saatin kare çerçevesiyle durağın taşı birleşince basamaklar yine evine çıkıyor. Kahvecinin doğru adlandırdığı köşe seni yanlış sokağın tarihinden ayırdı.",
        "verdict": "success"
      },
      "baab": {
        "title": "İki Sokak Adı",
        "place": "Günümüz bodrum penceresi",
        "scene": "Fişi masaya koyduğunda iki köşenin adını da ilk kez birlikte okuyabiliyorsun. Döndün ama parçanın kopyasını taşıyamadığın için bir sonraki seferi doğrulayacak kanıtın eksik.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Zamanında Dönüş, Eksik İz",
        "place": "Kendi zamanındaki durak",
        "scene": "Kare taş seni eve geri gönderiyor. Pencerede açılan kayıt kapanınca denemeyi yeniden kuramayacağını anlıyorsun. Yerinde durmak seni kurtardı; araştırma yarım kaldı.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Aynı Adın Öteki Köşesi",
        "place": "Bilinmeyen tarihteki tramvay köşesi",
        "scene": "Levha doğru görünüyor ama kaldırımın izleri yuvarlak. Makine ev penceresini yeniden açmıyor. Bir ad benzerliğini yerin kendisi sandığın için yanlış zamanda kaldın.",
        "verdict": "failure",
        "art": "zaman-son-babb"
      },
      "bbaa": {
        "title": "İki İz, Tek Doğru",
        "place": "Günümüz bodrum tezgâhı",
        "scene": "Kare ve yuvarlak parçanın çizimini saatinin yanına seriyorsun. Hem doğru parçayla geri döndün hem de bir sonraki kişinin aynı hatayı neden yapabileceğini gösteren kayıt sende.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Parça Doğru, Tarih Yanlış",
        "place": "Yabancı tarihin kapalı durağı",
        "scene": "Doğru parça hâlâ makinede, ama çevrende onu eve bağlayacak taş yok. Başka bir tarihi seçerken dönüş yolunu doğrulamadın; şimdi durakta tek başınasın.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Bir Gecelik Bekleyiş",
        "place": "Eski kahvenin arka masası",
        "scene": "Kahveci sana bir sandalye çekiyor. Yarın yeniden arayabileceğin bir satıcı var ama bugün eve dönemiyorsun. Yanlışı zamanında durdurdun; dönüş fırsatının süresi doldu.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Karşı Kıyıya Sürüklendin",
        "place": "İsimsiz tramvay son durağı",
        "scene": "Tramvayın camı kararınca göstergenin ışığı da kayboluyor. İndiğin yerin adını bilmiyorsun. Yanlış parça yüzünden açık kalan tek işaret de karşı kıyıda geride kalmış.",
        "verdict": "failure"
      }
    }
  },
  "korsan": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Limanda uyuyakaldığın sandık, bir korsan gemisine yüklenmiş. Açık denizdesin. Kaptan Sedef, sandığın başına toplanan tayfayı dağıtıyor. Gün doğmadan açık denizde yaşayacakları kötü havadan söz ediyor; güneş batana kadar sığınabilecekleri tek yer Akça Liman.",
        "opts": [
          {
            "label": "«Ben de tayfaya katılmaya geldim» de",
            "out": "Kaptan sana elini uzatmıyor; işe nereden başlayacağını sorup güverteyi gösteriyor. «Akça’da yoluna devam etmek istersen, buna ben karışmam. Ama limanda bir söz veriyorsan kimin duyduğunu bil.»"
          },
          {
            "label": "Yanlışlıkla gemiye bindiğini söyle, ilk limanda inmeyi iste",
            "out": "Kaptan Akça’da sözünü tutacağını söylüyor. «İskeleyi bulursak» diye eklerken yelkenlerden sert bir ses geliyor. Seni kamarotun yanına gönderiyor."
          }
        ]
      },
      "a": {
        "text": "İlk rüzgâr güverteyi boşaltıyor. Kapak altındaki raflardan bir fıçı yuvarlanmış; kâtip İlyas ıslak mühürleri okuyamıyor. Öte yanda ayağı burkulan genç tayfa Nergis kamaraya giderken ıslak yük defterini kaldırıyor.",
        "opts": [
          {
            "label": "İlyas’la sandıkların kaydını kontrol et",
            "out": "Yere düşen listenin yarısı ıslak. Okunabilen son satırda limanda teslim edilmeyi bekleyen iki un fıçısı var; rafta yalnız biri görünüyor."
          },
          {
            "label": "Nergis’le kamaraya geç, yük defterini kurulamasına yardım et",
            "out": "Nergis defteri düz yatırıyor. Eski bir teslimatın arasından Akça'da bir fırıncının imzası görünüyor. «Malı teslim ettiğimizde yolcuları da kayda alırlar» diyor."
          }
        ]
      },
      "b": {
        "text": "Mutfak dar ama kuru. Kamarot Mina, Akça'da gündüz yolcu kayığının fırtına dinerse kalkacağını söylüyor. Öğleye kadar yolcu adları karaya bildirilmeli. Yan taraftaki marangozun tezgâhında, sandığının üstünde unutulmuş ıslak bir mühür var.",
        "opts": [
          {
            "label": "Mina’dan kaptanın liman sözünü deftere yazmasını iste",
            "out": "Yolcu defterinin kenarına adını ve «ilk limanda inecek» notunu düşüyor. İmzan için boş yer bırakıyor. Notu yazarken kaptanın sözüne tanıklık ettiğini de ekliyor."
          },
          {
            "label": "Islak mührü marangozun önüne koy, neye ait olduğunu sor",
            "out": "Marangoz mühürde senin bindiğin limanın amblemini tanıyor. Astığı eski sefer çizelgesinde bu sabah Akça'dan dönecek bir kayık görüyorsun."
          }
        ]
      },
      "aa": {
        "text": "Fıçı eksik sanılırsa teslimat duracak; kaptan iskelede saatlerce kalamayacağını söylüyor. İlk yardım kamarasından ıslak un kokusu geliyor. İlyas ise rafta duran tek fıçının altına konmuş bir makbuz görüyor.",
        "opts": [
          {
            "label": "Kamaradaki un kokusunun nereden geldiğini araştır",
            "out": "Gövdesi yarılmış ikinci fıçıyı bir leğenin içinde buluyorsun. Unun bir kısmını ayırmışlar ama kalanını kimse bütün bir teslimat diye kabul etmez."
          },
          {
            "label": "Raftaki makbuzu İlyas’la karşılaştır",
            "out": "Makbuz ikinci fıçının bu gemiye değil, komşu tekneye ait olduğunu gösteriyor. Ancak belgenin kenarı silik; okunur nüshası yükü bekleyen fırıncıda olmalı."
          }
        ]
      },
      "ab": {
        "text": "Nergis fırıncıyı tanıdığını söylüyor. Kuruyan defterin arkasında iki farklı not var: birinde Akça’daki kuru depoya yardım için gönüllü istenmiş, diğerinde yarın kalkacak ada seferi yazıyor. Gönüllü gidersen Akça’daki ilk yolcu kayığına yetişemeyebilirsin.",
        "opts": [
          {
            "label": "Islak yükü karadaki kuru depoya sayılı götürmeyi teklif et",
            "out": "Kaptan, Akça’ya varınca teslimi fırıncıyla birlikte yapmanı kabul ediyor. Nergis yaralı ayağıyla gelemeyeceğini, ama seni bekleyen bir devir teslim görevlisi olduğunu söylüyor."
          },
          {
            "label": "Defteri kaptana geri verip ada seferinin ne zaman döneceğini sor",
            "out": "Sedef, açık denize dönüş rüzgârının değiştiğini ve dönüş günü söyleyemeyeceğini açıkça anlatıyor. Yine de deneme sürenin bitmesi için ayağını kaptan köşküne çağırıyor."
          }
        ]
      },
      "ba": {
        "text": "Mina notu uzatıyor. Karaya inince yolcu yazıcısı, mührü ve yolcuların imzalarını teslimat listesiyle bir arada karşılaştırırmış. Kaptanın dikkatini dağıtmadan imza almak için bekleyebilirsin; iskeleye varınca zaman daralacak.",
        "opts": [
          {
            "label": "Notu Sedef’e gösterip limandan önce onaylat",
            "out": "Kaptan imza atıyor ve «teslimat durursa önce yolcular iner» maddesini ayrıca yazıyor. Mina bir kopyasını yük listesinin altına koyuyor."
          },
          {
            "label": "Mina'nın tanık olduğu nüshayı yanında tut, kaptanı bekleme",
            "out": "Mina'dan notun aslını alıyorsun. Üstünde onun imzası var ama kaptanın onayı yok. Görevlinin bu farkı görmesi işinizi uzatabilir."
          }
        ]
      },
      "bb": {
        "text": "Marangozun çizelgesi Akça’ya dönüş gününü gösteriyor. Ancak üzerindeki kayık, bugün dönüş yapacağını doğrulamamış. Mührün üstündeki liman adı okunuyor. Marangoz, öğleden sonra karada gemi sahiplerinin toplandığı açık toplantıyı hatırlıyor.",
        "opts": [
          {
            "label": "Geri dönüş kayığını teyit etmek için liman görevlerinden birine yazıl",
            "out": "Görev sana yüklerin varış saatlerini kaydetme hakkı veriyor. Kayığın ismi listede, ama sütunda «boş yer belirsiz» yazıyor."
          },
          {
            "label": "Marangozdan limandaki açık toplantıya birlikte gitmesini iste",
            "out": "Marangoz yanında olmaya razı. Toplantının son saatini söylerken hava açık kalırsa karaya erken çıkabileceğinizi ekliyor."
          }
        ]
      },
      "aaa": {
        "text": "Yarılmış fıçının içindekiler çıkarılmış; temiz kalan küçük un torbası ayrı. Sedef, fırıncının gemiyi oyalamasını istemiyor. Akça’ya girmeden önce notu kimin taşıyacağını soruyor. Teslim askıya alınırsa yolcular için ayrılan köprüyü de açmayacaklarını söylüyorlar.",
        "opts": [
          {
            "label": "Fıçının yarıldığını ve kalan unu ayrı yazıp fırıncıya gönder",
            "out": "Fırıncı açık hesaba kızıyor, ama unun bir kısmının korunmuş olduğunu görünce teslimi reddetmiyor. Sedef kaydı senin tuttuğunu duyuyor."
          },
          {
            "label": "Eksik fıçının hesabını kıyıda sonra kapatmayı iste",
            "out": "Sedef listeyi olduğu gibi mühürlüyor. Fırıncının çırağı açık hesabı görünce gemiye yanaşmıyor; iskele görevlisi teslimi askıya alıyor."
          }
        ]
      },
      "aab": {
        "text": "Makbuzdaki iki belirsiz harfi okutsanız yanlış geminin yükünü beklediğiniz kesinleşebilir. Fırıncının elinde ikinci nüsha var ama dükkanı iskeleden uzak. Yolcu kayığı da hemen kalkmak üzere.",
        "opts": [
          {
            "label": "Fırıncının nüshası gelene kadar iskelede tanık olarak kal",
            "out": "Çırak fırından temiz nüshayla dönüyor. Yanlış fıçı resmen listeden siliniyor. Fakat eve dönmeyi düşündüğün yolcu kayığının son yolcuları güvertede."
          },
          {
            "label": "Makbuzu İlyas’a bırakıp yolcu kayığındaki yerini koru",
            "out": "İlyas sana makbuzu emanet alan olarak kaydediyor. Kıyıya indiğinde seyahatini durduracak bir kayıt kalmadığını görevli de görüyor."
          }
        ]
      },
      "aba": {
        "text": "Arkada bıraktığınız yağmurdan sonra depodaki zemine su yürümüş. Görevli teslimi saymadan alırsa ıslananla kuru kalanı ayırmak daha zor olacak. Yolcu kayığının ilk düdüğü duyuluyor.",
        "opts": [
          {
            "label": "Fırıncıyla çuvalları kuru raflara tek tek sayarak yerleştir",
            "out": "Fırıncı teslimdeki eksik ve sağlam yükü ayrı ayrı imzalıyor. Sen bitirdiğinde kayık bağlarını topluyor."
          },
          {
            "label": "Teslimi görevliye bırakıp yolcu kayığına yetiş",
            "out": "Görevliden yarım kalan bir teslim işareti alıyorsun. İskeleye koşarken sabah sana emanet edilen listenin henüz kapanmadığını biliyorsun."
          }
        ]
      },
      "abb": {
        "text": "Ada seferinde hazine haritası diye gösterilen çizim, taş bir ambarın yerini gösteriyor; kazı ya da paylaşım garantisi yok. Sedef bu yolculukta kendi isteğinle kalırsan Akça'da içinde yer açtığı dönüş kaydını silebileceğini söylüyor.",
        "opts": [
          {
            "label": "İskelede in, deneme yolculuğunu burada bitir",
            "out": "Sedef ismini Akça’da inenler arasına geçiriyor. Tayfaya katılacağını söylediğin ilk günün aksine, bugün karaya kendi adınla geçiyorsun."
          },
          {
            "label": "Dönüş günü belli olmadan ada seferine katıl",
            "out": "Kayığa ayrılan yerinden vazgeçiyorsun. Ertesi akşam haritadaki taş ambarın sadece çatısı duruyor; kapısındaki eski kâğıda göre içindekiler çoktan limana taşınmış."
          }
        ]
      },
      "baa": {
        "text": "Onaylı kopyan var. Akça’nın ana iskelesini dalgalar dövüyor; yandaki servis köprüsü açık ama mümkünse yalnızca yolculara ayrılacak. Mina mutfaktaki çantana dönersen bu geçişi kaçırabileceğini hatırlatıyor.",
        "opts": [
          {
            "label": "Onaylı kâğıdı gösterip çantanı beklemeden servis köprüsüne geç",
            "out": "Görevli kâğıdı yük listesindeki kopyayla karşılaştırıyor. Köprüde bir kişi için kalan yerden seni geçiriyor."
          },
          {
            "label": "Mutfağa dönüp çantanı al, ana iskeleyi bekle",
            "out": "Çantanı buluyorsun. Güverteye döndüğünde servis köprüsü boşaltılmış, ana iskeleye çıkış hâlâ durdurulmuş."
          }
        ]
      },
      "bab": {
        "text": "Mina’nın notunda kaptan imzası yok; görevli sözün teyidini istiyor. Sedef açıkta kayıkları sayıyor, Mina ise köprüye kadar çıkıp kendi önünde söylenenleri doğrulayabileceğini belirtiyor.",
        "opts": [
          {
            "label": "Mina’dan görevli önünde tanıklık etmesini iste",
            "out": "Mina hangi gün, hangi sandığın yanında konuştuklarını anlatıyor. Görevli notu tanıklık kaydıyla birleştirip inişine izin veriyor."
          },
          {
            "label": "Notu tek başına teslim et, onayın daha sonra gelmesini bekle",
            "out": "Görevli kaydı «beklemede» olarak işaretliyor. İlk yolcu sırası tamamlanırken hâlâ açıkta duran geminin iskelesinde kalıyorsun."
          }
        ]
      },
      "bba": {
        "text": "Varış defterinde kayığın sahibi yolcu yerini son anda doğruluyor. Bilet iki bakır; üstünde de tam iki bakır kaldı. Marangoz, ücretsiz yük kayığının ancak hava açık kalırsa gideceğini söylüyor.",
        "opts": [
          {
            "label": "Son iki bakırı ver, teyit edilen kayıkta yerini al",
            "out": "Görevli biletin kenarını kesip kalanını sana uzatıyor. Adını kalkış listesine yazdığını görüyorsun."
          },
          {
            "label": "Öğleden sonraki ücretsiz yük kayığını bekle",
            "out": "Ücretsiz kayığın adını öğrenip mola bankına geçiyorsun. Rüzgâr yeniden sertleşince sefer çizelgesinin yanına bir görevli geliyor."
          }
        ]
      },
      "bbb": {
        "text": "Marangoz seni toplantıya yetiştirdi. Eski limanın damgasını görünce görevliler, sandıkla yanlış gemiye bindiğini kayda geçirmeye hazır. Yan masada da gidiş kayığı için doğrulanmamış bir isim listesi tutuluyor.",
        "opts": [
          {
            "label": "İskelenin resmi kaydına kendi ifadenle yazıl",
            "out": "Görevli sandığın mührünü ve senin anlatımını kaydediyor. Yeni listeye «yanlış binen yolcu» olarak girince, sana akşam dönecek kayıktaki son yer ayrılıyor."
          },
          {
            "label": "Doğrulanmamış listeye adını yazıp küçük rıhtıma erkenden git",
            "out": "Listede kayığın adını görüyorsun ama kalkış sütunu boş. Küçük rıhtıma indiğinde sadece önceki günden kalma su izleri var."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Açık Hesap, Temiz Ad",
        "place": "Akça Liman, fırıncı iskelesi",
        "scene": "Fırıncı leğendeki unun kokusunu kontrol edip sağlam torbayı teslim alıyor. Eksik fıçı açıkça kayda geçtiği için kimsenin üstüne bırakılmıyor; Sedef kayıttan seni çıkarıp limanda inmene izin veriyor. Eve dönen ilk kayığın ipi ayağının dibinden çözülüyor.",
        "verdict": "success"
      },
      "aaab": {
        "title": "İskele Açılmadı",
        "place": "Akça Liman açıkları, gemi güvertesi",
        "scene": "Fırıncı boş teslim fişini geri gönderiyor. Askıya alınan geminin yolcu kayığına binilecek izinli köprüsü de açılmıyor. Akça’nın taş basamakları gözünün önünde kalıyor, fakat fıçı meselesini ertesi limana bırakmanın bedeli bugün karaya inememek.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Doğru Nüsha, Geç Kalan Kayık",
        "place": "Fırıncının iskelesi, kuru depo önü",
        "scene": "İkinci nüsha gelince İlyas’la tuttuğun hesap kapanıyor. Çırak, iskelede sana gece kalabileceğin boş odayı gösteriyor. Yanlış yük kaydını temizledin ve karaya çıktın; ama beklediğin kayık kalktı, bu gece evine dönmüyorsun.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Emaneti Bıraktığın Yer",
        "place": "Eve dönen yolcu kayığı",
        "scene": "İlyas makbuzu iki eliyle tutup sana son kez başıyla selam veriyor. Görevlinin kestiği kâğıdı avucunda hissederken kıyı geriye gidiyor. Yanlış fıçının hesabını teslim ettiğin için gemi seni tutmuyor; kendi yoluna çıkıyorsun.",
        "verdict": "success"
      },
      "abaa": {
        "title": "Raflar Kurudu, Kayık Kaçtı",
        "place": "Akça, yük ambarının kuru rafları",
        "scene": "Fırıncı son torbanın yerini boş rafa işaretliyor. Kapı açıldığında yolcu kayığının izi liman ağzını geçmiş. Kayıtlara sahip çıktığın için bütün yük doğru ayrıldı, ama bu gece depodaki üst odada kalman gerekecek.",
        "verdict": "cost"
      },
      "abab": {
        "title": "Yarım İmza",
        "place": "Akça, yolcu iskelesi bankı",
        "scene": "Kayığa yetişiyorsun; ardından teslim görevlisi yarım kalan kaydı getiriyor. Eksik yük tesliminde imzan durduğu için bu seferden indiriliyorsun ve yola çıkamıyorsun. Fırıncıyla sayım yeniden yapılana dek iskelede beklemen gerekiyor.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Fırtınadan Sonra Taş Zemin",
        "place": "Akça, ana iskele",
        "scene": "İlk kez taşın üstüne basınca güvertenin sallantısını hâlâ dizlerinde hissediyorsun. Sedef haritayı katlayıp sana el sallıyor. Seni buraya getiren gemi başka bir yolculuğa çıkarken Akça’daki kayıkla eve dönüyorsun.",
        "verdict": "success"
      },
      "abbb": {
        "title": "Harita Dönüş Bileti Değildi",
        "place": "Ada koyu, boş taş ambar",
        "scene": "Sedef yıkık kapıya dokunuyor. Ambarın yarı silinmiş kâğıdı birkaç yıl önce boşaltıldığını söylüyor; haritadan beklediğin hazine yok. Akça’daki dönüş yerinden vazgeçtin. Hava değişene kadar bu kıyıdan ayrılacak bir tekne de yok.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Tek Kişilik Yer",
        "place": "Akça, servis köprüsü çıkışı",
        "scene": "Servis köprüsünün son tahtasına basınca görevli ismini çizelgeden düşüyor. Çantan gemide kaldı ama günün açık kalan tek geçidinden sen çıktın. Mina, evrakın ikinci nüshasını tam bu ihtimal için karaya indirmiş.",
        "verdict": "cost"
      },
      "baab": {
        "title": "Köprü Kapandı",
        "place": "Akça Liman, bağlı gemi kamarası",
        "scene": "Çantan elinde güverteye çıktığında servis köprüsünün halatı çoktan toplanmış. Dalgalar ana iskelenin basamaklarını dövüyor. Onaylı sözünü kimse geri almıyor, ama o sözü kullanabileceğin son çıkışı çantanı almak için kaçırdın. Bu gece gemidesin.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Sözün İkinci Şahidi",
        "place": "Akça Liman, yolcu yazıcısının masası",
        "scene": "Mina'nın ifadesi yolcu notuna eklenince görevli seni kayda geçiriyor. Gemiye dönmeden, Akça’da inmek isteyenlerin sırasına katılıyorsun. Kaptanı beklemedin; ama sözün kimin yanında söylendiğini ispat ederek ilk limanda inmeyi başardın.",
        "verdict": "success"
      },
      "babb": {
        "title": "İmza Bekliyor",
        "place": "Akça, gemiye yakın yolcu platformu",
        "scene": "Görevli pencereyi kapatmadan önce kâğıdı geri itiyor: onay hâlâ gelmemiş. Platformdaki son yolcular köprüyü geçip dağılıyor. Mina’ya dönüp tanıklık istemediğin için söz kâğıtta kaldı, sen geceyi yeniden gemide geçireceksin.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "İki Bakıra Dönüş",
        "place": "Dönüş kayığının arka sırası",
        "scene": "Kayık taş duvarın gölgesinden çıkınca kendi limanının yönünü ilk kez tanıyorsun. Cebinde bakır kalmadı ama marangozun gösterdiği kaydın peşini bırakmayınca kalkışı doğrulanmış bir yer buldun. Bugün eve dönüyorsun.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Ücretsiz Sefer İptal",
        "place": "Akça, sefer panosunun altı",
        "scene": "Pano görevlisi son yük kayığının üstüne boş bir levha asıyor. Fırtına tekrar bastırdı; bugün başka sefer yok. Akça’da karadasın ama eve dönemiyorsun. Bu geceyi burada geçirmek için, bilette kullanmadığın iki bakırdan başka paran yok.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Kendi Adınla Dönüş",
        "place": "Akça, akşam dönüş kayığının önü",
        "scene": "Toplantıdaki görevliler mührü doğru limana ait sayınca kayıtlardaki «tayfa» işaretini silip adını yolcu hanesine yazıyorlar. Akşam kayığı seni limandan alırken sandığın gözden kayboluyor; bu kez yolculuğa içinde saklanmadan başlıyorsun.",
        "verdict": "success"
      },
      "bbbb": {
        "title": "Gelmemiş Kayık",
        "place": "Akça, küçük rıhtım",
        "scene": "Su izleri, boş babanın dibinde kuruyor. Yazdığın isim kimseye bildirilmemiş; küçük rıhtımda sefer bile açılmamış. Karada kaldın ama ismini resmi listeye geçirme fırsatını da kaçırdın. Sabah yeniden sıra bekleyeceksin.",
        "verdict": "cost"
      }
    }
  },
  "col": {
    "version": 1,
    "nodes": {
      "": {
        "text": "İpek Yolu'nda bir kervanın en genç üyesisin. Kum fırtınasından sonra rehber ortada yok. Su üç günlük; bildiğiniz vaha iki gün uzakta. Yükte satılacak kumaşlar ve vahadaki şifahaneye söz verilen mühürlü bir ilaç sandığı var. Yol defterine son kaydı rehber düşmüş: ayrılırsanız herkes Kızıl Taş Vahası’nda buluşacak.",
        "opts": [
          {
            "label": "Kum tepelerinden geçen kestirme yolu seç",
            "out": "Kestirme, ilk sabahta taşlı yolun yarısı kadar mesafe kazandırıyor. Ancak arka sıradaki iki deve kumda zorlanıyor; geride biri size yetişmeye çalışsa onu göremezsiniz."
          },
          {
            "label": "Uzun ama işaretleri bilinen taşlı yoldan git",
            "out": "Taş menzilleri birer birer geçiyorsunuz. Develer dağılmıyor ama vakit kazanamadınız. Her taşın yanından geçen başka kervanlar var; birileri rehberinizi görmüş olabilir."
          }
        ]
      },
      "a": {
        "text": "Kum tepelerinin sırtına çıktığınızda sağda su gibi parlayan bir çizgi, biraz yukarıda da rehberin omzundakine benzeyen mavi bir kumaş parçası var. Kestirme sola eğiliyor. Birini denemek diğerinden gözünü ayırmak demek.",
        "opts": [
          {
            "label": "Mavi kumaşın olduğu düzlüğe git, rehberden bir iz ara",
            "out": "İnce kumaş parçası bir taşın altına sıkıştırılmış. Rehberinizin düğümü gibi; taşın arkasında kumla dolmuş iki farklı iz görüyorsun."
          },
          {
            "label": "Parıltıyı bırak, sol yamaçtaki gölgeli düzlükte mola ver",
            "out": "Sıcak azalınca develer yeniden ayağa kalkıyor. İlaç sandığının mührü yerinde; en ağır kumaş denklerini taşıyan deve hâlâ geride kalıyor."
          }
        ]
      },
      "b": {
        "text": "Taş yolun yarısında kartallı iki menzil taşına varıyorsunuz. Sağdaki yol eski su durağına, dümdüz uzanan yol ise gün batınca kapılarını kapatan yol hanına çıkıyor. Su durağında bekleyen bir kafile, handa ise vahanın servis atları olabilir.",
        "opts": [
          {
            "label": "Kartallı taştan su durağına sap, diğer yolculardan haber al",
            "out": "Su durağında bir sürahi ve yolun son iki gündeki durumunu yazan taze bir kayıt buluyorsun. Duvarda rehberin adını andıran bir satır da var."
          },
          {
            "label": "Gün batmadan yol hanına yetiş, seçenekleri orada öğren",
            "out": "Han açık. Kapı görevlisi, vahanın servis atları ile son normal kervanın kalkışını ayrı ayrı deftere geçiriyor."
          }
        ]
      },
      "aa": {
        "text": "Taşın altındaki düğümü kesin tanıyorsun: rehberiniz mavi kuşağını hep böyle bağlardı. Bir iz esintinin kesildiği alçak sete, öbürü yansımayı gördüğünüz çukura doğru gidiyor. Set yakın; çukur daha uzak ve daha sıcak.",
        "opts": [
          {
            "label": "Alçak setin arkasına bak, önce yakın izi kontrol et",
            "out": "Rehber setin gölgesinde oturuyor. Ayağını incitmiş, tek başına yürüyemiyor. Vahanın görece yakın olduğunu söylüyor ama ilerlemeye onu da katman gerekecek."
          },
          {
            "label": "Çukurun ağzına kadar in, orada insan izi olup olmadığına bak",
            "out": "Parıltı su değil; kayaya vurmuş güneş. Yarı çökmüş bir kuyunun başında rehbere ait olmak zorunda olmayan bir ayak izi ve yan yatmış bir kovadan başka bir şey yok."
          }
        ]
      },
      "ab": {
        "text": "En ağır denkler iki deveyi yavaşlatıyor. Rehberin defterindeki Kızıl Taş Vahası hâlâ yarım günlük mesafede; ama akşamdan önce yola çıkılmazsa ilaç şifahaneye geç kalacak. Gölgede, defterde işaretli kuru bir taş depo var.",
        "opts": [
          {
            "label": "Ağır kumaş denklerini taş depoya bırak, ilaçla ilerle",
            "out": "İlaç ve kalan yük hafifleyince develer kalkıyor. Depo kilitleniyor; diğer denklerin peşinden ancak vahadan birinin gelmesi mümkün."
          },
          {
            "label": "Bütün yükü koru, herkes toparlanana kadar gölgede kal",
            "out": "Kumaşları bırakmıyorsunuz. Bir saat sonra develer toparlanıyor, ama vaha ile aranızdaki son açık düzlükte güneş batmaya başlıyor."
          }
        ]
      },
      "ba": {
        "text": "Kayıttaki isim gerçekten rehberinizin. «Mavi kuşaklı yolcu, bekçi evine gitti» notunu okuyorsun. Su durağında Kızıl Taş'a şimdi çıkan küçük bir taşıyıcı kervanı var. Sadece iki boş yük yerleri kalmış.",
        "opts": [
          {
            "label": "Taşıyıcıyla mühürlü ilaç için yer ayır",
            "out": "Sandığın mührünü teslim listesine yazıyorlar. Taşıyıcı senden bir kişinin de sandığın yanında gitmesini istiyor; diğerleri yavaş gelecek."
          },
          {
            "label": "Bekçi evine gidip kayıttaki rehberin durumunu öğren",
            "out": "Bekçi evinde rehberin ıslak yeleğini ve onun imzaladığı kısa notu buluyorsun. Yola çıkmış ama hareket edemeyen küçük bir araca eşlik etmek için biraz ileride durmuş."
          }
        ]
      },
      "bb": {
        "text": "Han görevlisi, iki servis atıyla ilacın ve bir yolcunun erkenden gidebileceğini söylüyor. Atların yanında ağır kumaş yüküne yer yok. Son düzenli kervan ise denkleri taşıyabilir, ama vaha kapısına sabah varır.",
        "opts": [
          {
            "label": "Servis atı seçeneğini kullan, ilacı yükten ayrı götür",
            "out": "Görevli mühürlü sandığı hafif yük diye yazıyor. Öteki denkler hanın avlusunda kalıyor; bunlar için ayrı teslim fişi gerek."
          },
          {
            "label": "Denkleri bırakma, düzenli kervanla sabah varmayı kabul et",
            "out": "Bütün mallar yerinde kalıyor. Vahanın pazar teslimi erken saatte başlıyor, ama şifahanenin görevli değişimi sizin muhtemel varışınızdan önce."
          }
        ]
      },
      "aaa": {
        "text": "Rehber, yaralı ayağıyla bekleyebileceğini söylüyor; fırtınada bıraktığı mavi işaret hâlâ taşın yanında. Tam bir devenin yükünü senden alırsanız rehber binebilir ama iki kumaş dengi geride kalacak. Başka deve beklemekse teslimi geciktirebilir.",
        "opts": [
          {
            "label": "Rehberi bekletme, ona yer açmak için iki dengi geri bırak",
            "out": "Rehber kervana katılıyor. Bıraktığınız denklerin yerini deftere işliyorsun. Vahanın bekçisine haber vermek için birlikte yola çıkıyorsunuz."
          },
          {
            "label": "Bütün denkleri al, rehber için vahadan araç istemeye git",
            "out": "Rehber teşekkür etmiyor; sizi beklerken güneşin döndüğü yeri işaret ediyor. Yükler tam ama taşıma sırası açılana kadar o sette yalnız kalacak."
          }
        ]
      },
      "aab": {
        "text": "Kuyunun başında suya ait bir ses yok. Hatırındaki menzil taşı yarım saat önce geride kaldı, rüzgâr izleri buradan bakınca çoktan yassılaştırmış. Kervan, önceki düzlükte sen dönene kadar bekliyor.",
        "opts": [
          {
            "label": "Kuyuya bel bağlama, gün batmadan bekleyen kervana dön",
            "out": "Hava kararmadan önce kervanın çıngırağını duyuyorsun. Kestirmede kazandığınız zamanın bir kısmı gitti, ama hâlâ birlikte hareket ediyorsunuz."
          },
          {
            "label": "Çukurun ötesindeki başka parıltıya kadar bakmak için devam et",
            "out": "İkinci parıltı da bir kaya yüzü çıkıyor. Geriye baktığında hava kızarmış, çıngırak sesi kesilmiş, beklediğin izler artık görünmez olmuş."
          }
        ]
      },
      "aba": {
        "text": "Depoyu kilitleyen bekçi, açık kalan kapı kapanmadan kapıya haber götürebileceğini söylüyor. Cebinizdeki para ya ücretli son posta aracına ya da bırakılan denkleri hemen taşıtacak hamallara yetecek; ikisine değil.",
        "opts": [
          {
            "label": "Posta aracına ödeme yap, ilaçla kapıya yetiş",
            "out": "Araç görevlisi yük mührünü görüp sandığa yer açıyor. Depodaki denkler hâlâ bekçide, ama ilaç vahanın kapısını akşam açıkken geçebilecek."
          },
          {
            "label": "Parayı denkleri kurtarmaya ayır, ilaçla develeri bekle",
            "out": "Hamallar depo tarafına yürüyor. Sen en yavaş deve toparlanana dek bekliyorsun; kapının kapanmasına ne kadar kaldığını şimdi duvarın gölgesine bakarak anlayabiliyorsun."
          }
        ]
      },
      "abb": {
        "text": "Karanlıkta iki ayrı kafile görünüyor. Tanınan Su Kervanı size su verebilir, fakat ağır yükü olanlarla ancak sabah hareket edecek. Daha küçük bir grup, boz taşlı koldan gece geçeceğini iddia ediyor; yol defterinde fırtına sonrası o geçidin kapandığı yazıyor.",
        "opts": [
          {
            "label": "Tanınan Su Kervanı’na katıl, gece geçişinden vazgeç",
            "out": "Develer su içip dinleniyor. İlaç sandığı size durduğu yerde emanet, vaha kapısına ancak sabah varacaksınız."
          },
          {
            "label": "İddiaya güven, kumaşları bırakmadan gece geçidine gir",
            "out": "Dar geçide vardığınızda kumun kapattığı yolda ilk grubun durduğunu görüyorsun. Geriye dönmek için artık karanlıkta çok uzun bir mesafe var."
          }
        ]
      },
      "baa": {
        "text": "Taşıyıcıların iki yerinden biri sandığa ayrıldı. Taşıyıcıların yazıcısı, rehberin için ikinci yeri ayırabileceğini söylüyor. Sandığın yanında sen gitmezsen taşıyıcının kendi yazıcısı teslim edecek ama imza senin adına olmayacak.",
        "opts": [
          {
            "label": "Sandığın yanında git, şifahanede teslimi bizzat kapat",
            "out": "Kapıya gelince görevli mühürdeki işareti listede buluyor. Su durağındakilere, rehbere ayrılan boş yeri henüz teklif etmediğini hatırlıyorsun."
          },
          {
            "label": "Teslimi yazıcıya bırak, kalan yeri rehberin dönüşüne ayır",
            "out": "Yazıcı teslimi kendi adına üstleniyor. Rehber daha sonra boş yere biniyor ama sen şifahanedeki teslim saatinin tutup tutmadığını kervan dönene kadar öğrenemeyeceksin."
          }
        ]
      },
      "bab": {
        "text": "Bekçinin tarifini izleyince rehberi dingili kırılmış aracın başında buluyorsun. Araçta iki başka yolcu var. Siz giderken rehberin isteği, vahaya varır varmaz burada kalanları haber vermeniz; onu hemen götürmeye çalışırsanız ilaç teslimi geç kalabilir.",
        "opts": [
          {
            "label": "İlacı şifahaneye ulaştır, kırık aracın yerini kapı görevine bildir",
            "out": "Rehber sana aracın işaretini söylüyor. Vahaya varınca görevliye hem işareti hem aracın bulunduğu son menzil taşını söylüyorsun."
          },
          {
            "label": "Kapıya gitmeyi ertele, kırık aracın yanındaki herkesi birlikte al",
            "out": "Kimseyi geride bırakmıyorsunuz. Zorlanan kervan kapıyı sabah görüyor; bu sırada ilacın teslim saati çoktan geçmiş oluyor."
          }
        ]
      },
      "bba": {
        "text": "Servis görevlisi iki farklı fiş çıkarıyor. Biri ilacın mührü için; ikincisini avludaki kumaşlara isimle bağlarsanız onları sonraki kervan alabilecek. Görevli, kayıt açılmadan bırakılan eşyaya hanın sahip çıkmadığını söylüyor. Atın hazır olması, fişe çok zamanınız olmadığı anlamına geliyor.",
        "opts": [
          {
            "label": "Kumaşların teslim fişini doldur, ilacı ayrı kaydettir",
            "out": "Kapı görevlisi bir nüshayı avluya asıyor, birini sana veriyor. Biraz geç çıkıyorsun ama han, kumaşları sabahki kervana ayırıyor."
          },
          {
            "label": "Fişi atla, hazır servisle hemen ayrıl",
            "out": "İlaçla birlikte gecikmeden çıkıyorsun. Avludaki denkler için hiçbir görevli sana makbuz vermiyor."
          }
        ]
      },
      "bbb": {
        "text": "Şafakta düzenli kervanın önünde iki sıra oluşuyor. Pazarın erken girişine gidersen kumaş alıcısını yakalarsın. Şifahane kapısıysa öte tarafta; dünkü teslim saatini kaçırdınız ama ertesi ekip sandığı kayda alabilir. İki sıra da gün yükselmeden kapanacak.",
        "opts": [
          {
            "label": "İlk sırada şifahaneye gir, geciken teslimi açıklığa kavuştur",
            "out": "Görevli seni geç diye kayda yazıyor ama ilaç sandığını mühürlü ve sağlam bulup alıyor. Pazar avlusuna döndüğünde anlaşmalı alıcı yerinde değil."
          },
          {
            "label": "Pazar sırasına gir, anlaşmalı alıcıyı kaçırma",
            "out": "Kumaşları alıcıya sayılı teslim ediyorsun. Avludan çıktığında şifahanenin yeni vardiyası da kapıyı kapatmış."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Rehber ve İlaç Birlikte Vardı",
        "place": "Kızıl Taş, şifahane avlusu",
        "scene": "Rehber bir devenin üstünden avlunun kapısını parmağıyla işaret ediyor. Sandığın mührü gün bitmeden açılıyor, ardından bırakılan iki dengi almak için depo bekçisine haber gönderiliyor. Yük şimdilik eksik, ama rehber yanında ve ilaç zamanında ulaştı.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Geç Giden Yardım",
        "place": "Alçak set, mavi kuşağın yanı",
        "scene": "Vahadan gönderdiğiniz araç, setin dönüşünü karanlıkta bulamıyor; sabah geri gidiyorsun. Mavi kuşak hâlâ yerinde ve rehber yanında hiç su kalmadığını söylüyor. Hayatta, ama bir geceyi daha yalnız geçirmek zorunda kaldı. Denklerin hepsi kapıdan girdi; buna karşılık rehberi zamanında getirme sözün boşa çıktı.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Vaktinden Verdin",
        "place": "Menzil taşı ardındaki vaha yolu",
        "scene": "Geri döndüğünde son deve boynunu kaldırıp çıngırağını yeniden duyuruyor. Kuyuda harcadığınız vakit yüzünden ilacı akşam değil sabah teslim edebiliyorsunuz. Birlikte geldiniz ve sandık sağlam; şifahanenin ilk teslim süresini kaçırdınız.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "İkinci Serap",
        "place": "Kumla dolmuş kuyu çukuru",
        "scene": "Güneş çekilince parlayan kayanın altı bütünüyle karanlık kalıyor. İlk çukura döndüğünde kervanın bıraktığı toz çoktan yere inmiş. Sen geride kaldın; seni bekleyenlerin bulunduğu düzlüğe bir türlü dönemedin. O gece ne rehbere ne de kendi kervanına ulaşıyorsun.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Postaya Yetişen Sandık",
        "place": "Vaha posta girişi, taş kapı",
        "scene": "Görevli küçük posta aracından mühürlü sandığı indirip teslim kütüğünü saat kapanmadan açıyor. Kumaş denkleri hâlâ geride ama şifahanenin beklediği yük elinde. İlk gün seçtiğin kestirme tek başına yetmemişti; parayı son geçişe ayırman buraya yetiştirdi.",
        "verdict": "success"
      },
      "abab": {
        "title": "Denkler Tamam, Teslim Kapalı",
        "place": "Kızıl Taş kapısının dışındaki bekleme avlusu",
        "scene": "Hamallar alacakaranlıkta son dengi getiriyor ve mal sahibine sayım yaptırıyor. Aynı sırada kapıcı demir sürgüyü kapatıyor. Kumaşlar güvende, fakat ilacı söz verdiğin gün teslim edemiyorsun. Şifahanenin kapalı penceresi gece boyunca karşında kalıyor.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Suyu Paylaşan Kervan",
        "place": "Su Kervanı’nın şafak konaklaması",
        "scene": "Konakladığınız düzlüğün kenarında ağır develer sonunda başlarını kaldırıyor. Şafakta bütün kervan ve sağlam sandık birlikte yola çıkıyor. Kapıya vardığınızda ilk teslim saati geçmiş olacak; gece yarısında geçidi denemekten vazgeçmenin bedeli bu gecikme.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Kapalı Geçitte Geride Kaldın",
        "place": "Fırtınanın örttüğü dar geçit",
        "scene": "Öndeki kafilenin çanları dönüp size doğru geliyor: gece geçişi olmadı. Geri dönüp açık yola varmak sabahı buluyor, iki deve artık ağır yükünü taşımıyor. Denklerden biri geçitte kalıyor ve ilaçla kapıya varma vaktini de kaçırıyorsunuz.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Kapı Defterindeki Son İmza",
        "place": "Vaha şifahanesinin kayıt odası",
        "scene": "Şifahanenin gölgeli girişinde görevliler sandığı teslim alıp kayda son imzayı attırıyorlar. Rehberin durduğu yeri kendilerine söyleyince bekçi evine birini göndereceklerini belirtiyorlar. Henüz rehber yanında değil, ama ana görevin tamamlandı ve arama gerçek bir adrese yöneldi.",
        "verdict": "success"
      },
      "baab": {
        "title": "Bir Boş Yerin Bedeli",
        "place": "Su durağı, dönüş kervanı",
        "scene": "Rehber boş yere bindiğinde ayağını kervanın tahta dayanağına uzatıyor; sen yanına yürüyerek katılıyorsun. Şifahaneye yetiştiğini yazıcıdan o gece değil, ertesi gün öğreniyorsun. Rehber döndü ve ilaç kabul edildi, fakat teslimi kendi adına kapatma ve alıcıya zamanında ulaşma fırsatını kaçırdın.",
        "verdict": "cost"
      },
      "baba": {
        "title": "İlaç ve Yardım Aynı Gün",
        "place": "Kızıl Taş, kapı görevlisinin avlusu",
        "scene": "Sandık vaktinde şifahaneye geçerken kapı görevlisi, kırık aracın işaretini elindeki kâğıda kopyalıyor. Akşam gönderilen yardım kafilesini avluda karşılıyorsun; rehber ve yolcular onunla birlikte geliyor. Önce adresi bildirme kararın, hem ilacı hem bekleyenleri buraya ulaştırdı.",
        "verdict": "success"
      },
      "babb": {
        "title": "Herkes Kapıda, Vakit Geç",
        "place": "Şifahane dış avlusu",
        "scene": "Dingili kırılan araçtan gelen iki yolcu, rehberle birlikte kapının yanında oturuyor. Kimse dışarıda kalmadı. Şifahanenin bugünkü teslim görevlisi gittikten sonra ulaştınız; ilaç sandığını sağlam tutmana rağmen sabah yapılacak yeni kaydı bekleyeceksin.",
        "verdict": "cost"
      },
      "bbaa": {
        "title": "İki Fiş, İki Teslim",
        "place": "Vaha, servis ahırı ve şifahane yolu",
        "scene": "Servis atının görevlisi ilaç fişini şifahaneye, kumaş fişini avludaki yazıcıya teslim ediyor. İlaç vaktinde açılıyor; ertesi gün iki denk de mührünü bozmadan geliyor. Hanın iki ayrı kaydını açmasaydın bu yükler birbirini bulamayacaktı.",
        "verdict": "success"
      },
      "bbab": {
        "title": "İlaç Geldi, Denkler Gelmedi",
        "place": "Vaha servis ahırının boş rafı",
        "scene": "Şifahanedeki sandık vaktinde açılıyor ama sabahki kervan geldiğinde rafın boş. Hanın avlusunda kayıt açılmadan bırakılan kumaşları kimse sana ayırmamış. İlaç yetişti; alıcının beklediği yükü kaybettin ve bedelini pazarda açıklaman gerekecek.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Mühür Sağlam, Pazar Kaçtı",
        "place": "Şifahanenin geç teslim masası",
        "scene": "Görevli sandığı mühürlü alıyor, ama tarih kutusunu kırmızı kalemle işaretliyor. Pazardaki alıcı çoktan ayrılmış ve bu saatten sonra kumaşlara yeni alıcı bulmanız gerekecek. İlaç teslim edildi; ilk anlaşma ve günün kazancı yok.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Pazar Kazandı, Söz Kaybedildi",
        "place": "Vaha pazarı, kapalı şifahane yolu",
        "scene": "Kumaş denkleri alıcının avlusunda eksiksiz duruyor. Elindeki yeni satış fişiyle şifahaneye varınca kapı sürgülü; görevli başka dağıtıma çıkmış. Mührü hâlâ kapalı sandığı kapının önünden geri alıyorsun. Kazanç geldi, ilacı zamanında ulaştırma işinde başarısız oldun.",
        "verdict": "failure"
      }
    }
  },
  "kutup": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Kutup araştırma üssünde tek başınasın. Ekip bir hafta sonra dönecek, jeneratör durdu. Ana bina bu geceye kadar ısı tutacak. Merkez, tek destek aracının rotası kesinleşmeden önce ne durumda olduğunu soruyor. Buradan sağ çıkmak kadar, haftalık araştırmayı ve ekibin dönüş yerini korumak da sana bağlı.",
        "opts": [
          {
            "label": "İç odada kalıp telsiz kayıtlarına bak",
            "out": "Üssün küçük acil odasına geçiyorsun. Yedek panelde bir bağlantı ve araştırma arşivinin durumu görünüyor."
          },
          {
            "label": "Kapalı geçitten gözlem ve bakım bölümüne git",
            "out": "Dışarı çıkmadan üssün öbür ucuna ulaşıyorsun. Buradan hem bakım ekranına hem de dönüş yoluna bakan pencereye erişebiliyorsun."
          }
        ]
      },
      "a": {
        "text": "Telsizde iki mesaj bekliyor. Merkez, üssün bir haftalık desteğe uygun olup olmadığını bilmek istiyor. Dönüş ekibi ise eski işaretlere göre yola çıkacak. Bağlantı kesilmeden iki mesajdan birinin ayrıntılarını konuşabilirsin.",
        "opts": [
          {
            "label": "Merkezin destek koşullarını öğren",
            "out": "Merkez, odaya verilecek yedek gücü planlamak için kapıdaki güncel kontrol saatiyle arşivin açık olup olmadığını istiyor."
          },
          {
            "label": "Dönüş ekibinin sesli kaydını dinle",
            "out": "Ekip her zamanki 'Kuzey-2' işaretini kullanacağını duyurmuş. Oysa bu ad, farklı tarihlerden iki güzergâh kaydında geçiyor."
          }
        ]
      },
      "b": {
        "text": "Bakım ekranında jeneratörün duruş anının bir kaydı var. Gözlem camından ise erzağın ve yol işaretlerinin olduğu avlu görünüyor. Neyi doğrulayabilirsen merkezin aracı o bilgiye göre hazırlanacak.",
        "opts": [
          {
            "label": "Duruş kaydının son satırlarını oku",
            "out": "Duruş öncesinde bir güvenlik uyarısı verilmiş. Aynı ekranda bugün yapılan son arşiv aktarımının saati de görünüyor."
          },
          {
            "label": "Dönüş işaretinin durumuna pencereden bak",
            "out": "İşaret yerinde değil, karın üstünde yatıyor. Biraz ötede bir kutup ayısı ve yavrusu erzak çadırını kurcalıyor; içeride kalıyorsun."
          }
        ]
      },
      "aa": {
        "text": "Kapı kontrol kartında bu sabahın ölçümü var, paneldeyse dün akşamdan kalan yeşil bir işaret. Arşiv güncel. İki bilgi de işine yarayabilir ama güncel oda durumunu kanıtlamadan merkez üssü bir haftalığına açık tutamaz.",
        "opts": [
          {
            "label": "Kapı kartının saatini panel kaydıyla karşılaştır",
            "out": "Yeşil işaretin dünden kaldığını doğruluyorsun. Bugünkü imzalı oda kaydı, arşiv kapısının sağlam ve koruma bölümünün kullanılabilir olduğunu söylüyor."
          },
          {
            "label": "Panelin yeşil işaretini temel al",
            "out": "Panel eski durumu gösteriyor. Merkez kayıtla ekranın saatini karşılaştırıyor; üssün bugün kullanılabildiğini bu görüntüden doğrulayamıyor."
          }
        ]
      },
      "ab": {
        "text": "Arşivde 'Kuzey-2' yazan eski bir rota ve aynı kodu kullanan yeni bir kontrol fişi var. Fiște bir camlı antre tarif ediliyor. Eski haritanın son noktası ise erzak çadırı. Ekibe tek bir düzeltme geçebileceksin.",
        "opts": [
          {
            "label": "Yeni fişteki camlı antreyi ekibe doğrulat",
            "out": "Ekip kaptanı son ayrılışta camlı antreye yeni işareti taktıklarını hatırlıyor. Sana haritadaki numarasıyla birlikte onay veriyor."
          },
          {
            "label": "Ekip zaten tanıyordur deyip eski rotayı sakla",
            "out": "Bu kararla ekibe yeni bilgi gitmiyor. Merkezin ekranında hâlâ eski 'Kuzey-2', yani erzak çadırı, dönüş noktası olarak duruyor."
          }
        ]
      },
      "ba": {
        "text": "Bakım kaydının bir satırında 'Güvenlik duruşu', bir satırında 'Yerel arşiv kopyası tamam' yazıyor. Birincisi ne tür yardım gerekeceğini, ikincisi neyin kaybolmayacağını anlatıyor. Raporu şimdi hazırlarsan hazır fotoğrafa güvenmek yerine asıl dosyaya da bakabilirsin.",
        "opts": [
          {
            "label": "Güvenlik duruşunun saatli kaydını aç",
            "out": "Saati okunur, tam duruş kaydını alıyorsun. Merkez böyle bir durumda üssü geçici güçle açık tutabilecek görevli ekibin hazır olduğunu belirtmiş."
          },
          {
            "label": "Yalnız arşivin kopyalandığına ilişkin satırı aç",
            "out": "Yerel kopyanın tamamlandığı kesin; onu merkeze gönderiyorsun. Ancak merkez neyin durduğunu görmeden bakım ekibini hazırlamak yerine tahliye seçeneğini planlıyor."
          }
        ]
      },
      "bb": {
        "text": "Ayılar çadırı devirdi. Pencerenin altındaki çizelgede başka bir karşılama noktası daha var, ama son saha işaretini göremiyorsun. Öte yandan pencere kaydını gönderirsen merkez hiç değilse eski noktanın artık kullanılmadığını bilebilir.",
        "opts": [
          {
            "label": "Son saha fotoğrafıyla yedek noktayı karşılaştır",
            "out": "Ekip dün ayrılırken arkadaki mavi girişin yanına '3' levhası koymuş. Levha senin pencere açısından görünmüyor; saha kaydında yeri açık."
          },
          {
            "label": "Devrilen çadırı ve kopan işareti belgele",
            "out": "Eski noktanın kullanılamayacağı görüntüde tartışmasız. Yedek girişin durumu ise bu açıdan belirlenemiyor."
          }
        ]
      },
      "aaa": {
        "text": "Merkez güncel oda kaydını kabul etti. Araç, üssü açık tutacak geçici güç düzenini veya daha hafif tahliye donanımını getirebilir. Arşiv bölümü sağlam; veriyi ve çalışma yerini koruyacak seçenek bu kez mümkün.",
        "opts": [
          {
            "label": "Güncel kayda dayanıp yerinde destek iste",
            "out": "Merkez üssün numarasını ve kabul edilen odayı tekrar okuyor. Araç, araştırma arşivini yerinde tutmak için hazırlanıyor."
          },
          {
            "label": "Arşiv kopyasını öne al, tahliye iste",
            "out": "Merkez dosyayı teslim alıyor. İstediğin gibi araca tahliye donanımı yükleniyor; açık üs için gerekli malzeme gelmeyecek."
          }
        ]
      },
      "aab": {
        "text": "Yeşil ışığın bugünle ilgili olmadığı ortaya çıktı. Araç rotası kapanmadan bir şey daha gönderebilirsin. Elinde dışarıdan okunabilir bir arşiv kopyası var; oda için doğrulama eksik kalacak.",
        "opts": [
          {
            "label": "Geçerli arşiv kopyasını gönder, üssü kapat",
            "out": "Merkez dosyanın açıldığını onaylıyor. Oda durumu doğrulanmadığı için yalnız güvenli tahliye planı yapılabiliyor."
          },
          {
            "label": "Gösterge kaydını yeniden değerlendirmelerini iste",
            "out": "İkinci görüntüde de aynı eski saat var. Merkez güvenli çıkışı planlıyor ama köşede bekleyen arşiv aktarımı tamamlanmıyor."
          }
        ]
      },
      "aba": {
        "text": "Ekip camlı antreyi doğruladı. Onlar için kesintisiz dönüş gerektiğini ve üssün güç kaybettiğini aynı kayıtta belirtirsen merkez aracı yeni girişe yönlendirip oraya destek bırakabilir. Ayrı kanallardaki taslakları ise birinin birleştirmesi gerekecek.",
        "opts": [
          {
            "label": "Onaylı giriş ve güç kaybını tek kayıtta geçir",
            "out": "Merkez camlı antreyi destek aracına ve dönüş ekibine birlikte teyit ediyor. Çalışma odasına alınmış arşiv de aynı yerde."
          },
          {
            "label": "Yeni girişi yalnız dönüş ekibine ilet",
            "out": "Ekip yanlış çadıra gitmeyecek. Fakat merkezin destek kaydında hâlâ eski giriş var; araç, çalışmayı sürdürmek yerine seni dış istasyona alacak."
          }
        ]
      },
      "abb": {
        "text": "Eski rotayı sakladığın için merkez, ekibe çadırın işaretini okuyor. Son bağlantıda uyarıp yeni noktayı doğrulatmadan dönüşü erteletebilir ya da elindeki eski kaydı geçerli sayabilirsin.",
        "opts": [
          {
            "label": "Numara karışıklığını bildir, dönüşü ertelet",
            "out": "Merkez dönüş ekibini başka istasyona yönlendiriyor. Üs adresi yanlış okunmayacak ama bu hafta buraya dönülmeyecek."
          },
          {
            "label": "Eski noktanın geçerli olduğunu bildir",
            "out": "Ekip, haberleşmede onayladığın noktaya doğru yola çıkıyor. Çadırın devrildiği ortaya çıkınca zamanında üssü açmaya yetişemiyorlar."
          }
        ]
      },
      "baa": {
        "text": "Merkez, saatli duruş kaydına göre bakım görevlisini araca ekleyebilir. Bunun için tespitini kesin sebep gibi sunmaman gerekiyor. Bakımcıya orijinal kaydı verirsen geçici düzeni o kuracak; yeni bir tahminle rota talep edersen kayıt yeniden incelenecek.",
        "opts": [
          {
            "label": "Orijinal duruş kaydını bakımcıya gönder",
            "out": "Görevli kayıt saatini teyit ediyor. Tahmin değil kontrol bilgisi gidince doğru destekle aynı araçta yola çıkıyor."
          },
          {
            "label": "Duruşu tahmin ettiğin tek parçaya bağla",
            "out": "Tahminin kayıtta yok. Merkez varsayılan parçayla yola çıkmak yerine üssü kapatıp yeni incelemeyi bekliyor."
          }
        ]
      },
      "bab": {
        "text": "Arşivin kopyasını merkez açabiliyor. Bakım kaydı sende değil ve ekran kapanmış. Çıkmadan önce ekibe araştırmayı başka yerde sürdürmesi için tek bir aktarım kaydı bırakabilir ya da dış sürücüyü orijinal cihazı bulana dek yanında tutabilirsin.",
        "opts": [
          {
            "label": "Kopyayı ortak dosya olarak ekibe bırak",
            "out": "Ekip araştırma kaydını açabiliyor. Üs bu hafta kullanılmayacak; eldeki veri başka istasyona taşınıyor."
          },
          {
            "label": "Erişim kararını arşiv sorumlusuna bırak",
            "out": "Yedek kopyanın açılabildiğini sen biliyorsun, ekip değil. Arşiv sorumlusu yetkiyi dönüşte verecek. Üs kapandığı için bu haftanın ölçümleri sonraki çalışmaya zamanında girmiyor."
          }
        ]
      },
      "bba": {
        "text": "Son saha fotoğrafındaki mavi girişin yedeği olduğu merkezdeki çizelgede de yazıyor. Dosyanın tarihini ve levha numarasını iletirsen araç oraya güç desteği bırakabilir. Yalnız 'mavi kapı' dersen üs planında aynı renkte iki kapı var.",
        "opts": [
          {
            "label": "Tarihli fotoğraf ve 3 numarayı birlikte ilet",
            "out": "Merkez yedek girişin yerini doğruluyor. Araç çalışır haldeki odaya giden geçidi kullanacak."
          },
          {
            "label": "Kapının rengini söyle, numarayı sonraya bırak",
            "out": "Merkez iki mavi kapıdan hangisinin erişilebilir olduğunu doğrulayamıyor. Araç seni alacak; ağır destek malzemesi taşınmayacak."
          }
        ]
      },
      "bbb": {
        "text": "Çadırın işe yaramadığı belli. Eski noktayı sistemden çıkarmak için görüntü yeterli, yeni bir rota açmak için yetmiyor. Merkez senden ya açık bir belirsizlik bildirimi ya da kesin bir yeni nokta bekliyor.",
        "opts": [
          {
            "label": "Eski noktayı iptal ettir, yenisini doğrulanmadı işaretle",
            "out": "Merkez devrik işareti rota dışına alıyor. Ekip başka üsse gidecek; karşılama düzeni bugün kurulamayacak."
          },
          {
            "label": "Eski işarete yakın yeri yeni nokta diye ver",
            "out": "Gönderdiğin yer, görüntüsünü aldığın kopuk işaretin hemen yanında. Merkez bu adresi güvenli bir girişle eşleştiremiyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Haftanın Işığı",
        "place": "Acil çalışma odası",
        "scene": "Güncel kapı kaydını doğruladığın için destek doğru odaya ulaştı. Bir hafta sonra ekip döndüğünde araştırma arşivi açık ve ilk ölçüm yeniden işleniyor.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Arşiv Geldi, Üs Bekliyor",
        "place": "Nakil aracının yük bölümü",
        "scene": "Arşivin kopyası güvende. Ama çalışma yerini koruyacak destek yerine tahliye istedin; ekibin dönüş haftasında üste ölçüm yapılamayacak.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Verinin Dönüşü",
        "place": "Bölge istasyonu",
        "scene": "Odayı doğrulayamadığın için üssü açık tutamadın. Son anda aktardığın kopya ise açıldı. Araştırma, toplandığı yerde değil, buradaki masada sürecek.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Dünün Yeşili",
        "place": "Tahliye aracı",
        "scene": "Dünden kalan ışığı yeniden gönderdin, arşivi göndermedin. Sen güvenli yere alındın ama üs kapandı; bu haftanın kopyasız ölçümleri teslim edilemedi.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Camlı Antrede Buluşma",
        "place": "Camlı antre",
        "scene": "Güncel girişle güç kaybını aynı çağrıya yazman işe yaradı. Aracın desteği arşivi yerinde tuttu; ekip bir hafta sonra eski çadıra uğramadan sana ulaştı.",
        "verdict": "success"
      },
      "abab": {
        "title": "Birbirinden Habersiz",
        "place": "Bölge istasyonu bekleme odası",
        "scene": "Ekip doğru kapıyı biliyordu ama destek aracı o bilgiye sahip değildi. Dönüş adresini kurtardın; araştırma üssünü açık tutamadın.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Ertelenen Dönüş",
        "place": "Merkez istasyonu konukevi",
        "scene": "İki aynı kodun yarattığı karışıklığı geç de olsa bildirdin. Ekip yanlış yerde beklemedi, ama görev bu hafta tamamlanmadı ve üssün çalışması durdu.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Numarası Kalan Çadır",
        "place": "Eski erzak alanı",
        "scene": "Ekip senin onayladığın adrese vardı; ortada karla örtülmüş bir çadırdan başka işaret yoktu. Güvenli yere geri döndüler, üs bu hafta yeniden açılmadı.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Tahmin Değil Kayıt",
        "place": "Bakım bölümünün penceresi",
        "scene": "Yalnız doğruladığın duruşu bildirdiğin için merkez doğru görevliyi araca ekledi. Geçici destek arşivi ve yaşam odasını bir hafta boyunca açık tuttu.",
        "verdict": "success"
      },
      "baab": {
        "title": "Gelmeden Elenen Parça",
        "place": "Bakım bölümünün çıkışı",
        "scene": "Duruş kaydını almıştın; yerine arıza tahmini gönderdin. Merkez yanlış malzemeyle yola çıkmadı, fakat destek fırsatı kapandı ve üs boşaltıldı.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Başka Masada Aynı Veriler",
        "place": "Bölge istasyonunun veri odası",
        "scene": "Arşiv aktarımı sağlamdı; ekibin ona zamanında ulaştı. Bakım kaydı eksik kaldığı için üs kapalı ve sıradaki örnekler bu takvimde alınamayacak.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Erişilemeyen Kopya",
        "place": "Bölge merkezi çalışma odası",
        "scene": "Kopya vardı ama ekip için açılmamıştı. Asıl sürücü kapalı üste kalınca haftalık veri teslimi atlandı. Sonraki inceleme için baştan izin gerekecek.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Mavi Giriş 3",
        "place": "Yedek mavi giriş",
        "scene": "Gördüğün renk tek başına yetmezdi. Tarihli saha kaydı ve levha numarası aracı doğru geçide götürdü; ekip geldiğinde hem oda hem arşiv ayaktaydı.",
        "verdict": "success"
      },
      "bbab": {
        "title": "İki Mavi Kapı",
        "place": "Üs nakil noktası",
        "scene": "Yedek girişi bulmuştun fakat numarayı iletmedin. Araç seni güvenle aldı; hangi geçide malzeme bırakacağını bilmediğinden üssün işi durdu.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Kapanan Karşılama Noktası",
        "place": "Merkezin rota masası",
        "scene": "Devrilmiş işareti listeden düşürttün, bu da ekibin boş yere çadıra gitmesini önledi. Bununla birlikte üssü açacak yeni bir nokta doğrulayamadın.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Adres Yazılamadı",
        "place": "Gözlem bölümü",
        "scene": "Görüntü yalnız eski adresin kapandığını gösteriyordu. Onu yeni adres diye sununca destek ekibinin gideceği bir yer kalmadı; üs boşaltıldı ve görev kesildi.",
        "verdict": "failure"
      }
    }
  },
  "buyu": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Bacadan düşen bir mektup seni büyü okuluna çağırdı. Bugün ilk günün. Giriş salonunda dört kapı var. Davetiyende şöyle yazıyor: Akşam zilinden önce kendi elinle küçük bir büyü gösterirsen ilk ders rozetin verilecek. Ama şu an tek bildiğin büyü, bacadaki mektubun nasıl kaybolduğu.",
        "opts": [
          {
            "label": "Yolu üst sınıftan bir öğrenciye sor",
            "out": "Mina seni uçuş avlusuna götürüyor. «Yolunu sallanan tabeladan değil, mektubundaki ders işaretinden bul» diyor."
          },
          {
            "label": "Işıklı kapıyı açıp sınıfı ara",
            "out": "Kendini iksir deposunda buluyorsun. Öğretmen Suna seni öğrencilerin girebildiği hazırlık odasına alıyor. «Bu kapı ışığı arızalı, ders avluda» diyor."
          }
        ]
      },
      "a": {
        "text": "Avluda kendi kendine dönen süpürgeler var. Mektuptaki çan çizimi Mina'nın rozetinde de var. Eğitmenin süpürgesine aynı işaret asılı. Gösteri için tek hazırlık saatin kaldı. Alçak çalışmanın aletini kullanabilir ya da öğretmenin öteki öğrenciler için açtığı havadaki prova yoluna yazılabilirsin.",
        "opts": [
          {
            "label": "Çan işaretli süpürgeyle alçak prova yap",
            "out": "Dengeyi bulunca süpürge alçakta sessizce duruyor. Eğitmen sana çan işaretli yumuşak bir keçe veriyor: «Bir şeyi uçurmayı değil, sakinleştirmeyi başardın.»"
          },
          {
            "label": "Havadaki prova yoluna yazıl",
            "out": "Süpürge ikinci bayrakta dönüyor. Eğitmen seni yumuşak mindere indiriyor; bu tur rozetin sayılmıyor. Yere inerken mutfak çatısında mavi bir şerit görüyorsun."
          }
        ]
      },
      "b": {
        "text": "Hazırlık odasının iki çıkışı var. Suna, depo kapısını kullanmana izin vermiyor ama anahtar masasındaki gereçleri tanıtabilir. Diğer kapı avluya kısa yoldan çıkıyor; orada dersin sonuna yetişip birinin denemesini izleyebilirsin.",
        "opts": [
          {
            "label": "Suna'dan masadaki gereçleri tanıtmasını iste",
            "out": "Suna, gümüş sessizlik kaşığını ve dersin bittiğini bildiren küçük örnek zili masaya koyuyor. Birinin sesi kestiğini, ötekinin uzağa taşıdığını gösteriyor."
          },
          {
            "label": "Avluya çık ve son uçuşu izle",
            "out": "Mina son çemberde hızlanmıyor; duvarda asılı mavi şeride bakınca süpürgesi sakinleşiyor. Eğitmen, şeridi ilk kez o sabah oraya astıklarını anlatıyor."
          }
        ]
      },
      "aa": {
        "text": "Kütüphaneye girdiğinde yasak bölümün kapısı aralık. Bir kitap kendi kendine üç kez sayfa çeviriyor. Keçendeki çan da tam üç çizgili. Kütüphanecinin masası açık; kapı aralığından görünen kitabı tek başına okuyabilirsin ama içerideki sesin neyi çağırdığını henüz bilmiyorsun.",
        "opts": [
          {
            "label": "Çan işaretini kütüphaneciye göster",
            "out": "Kütüphaneci kapıyı kapatıyor, izinli raftan ince bir kitap açıyor. Üç çizginin canlıları ürkütmeyen 'sessiz dinleme' çalışmasını gösterdiğini öğreniyorsun."
          },
          {
            "label": "Kapı aralığından fısıltıyı ezberle",
            "out": "İçerideki kitap bir kelime fısıldıyor. Kütüphaneci, duyduğunun sadece ilk dize olduğunu ve kitabın kendi kendine kapanacağını söylüyor."
          }
        ]
      },
      "ab": {
        "text": "Mavi şerit şimdi mutfak çatısındaki yuvarlak pencerenin altında duruyor. Mina hava çalışmasındaki şeridi sorabileceğin bir nöbetçi biliyor. Uçuş defterinde ise provayı yarıda kestiren süpürgeyi başka bir modelle değiştirme hakkın var.",
        "opts": [
          {
            "label": "Mavi şeridi mutfak nöbetçisine sor",
            "out": "Nöbetçi şeridin ejder yumurtası bulunduğunda yakın kapıya asıldığını söylüyor. Mutfak sakinse yavru kabuktan daha rahat çıkıyormuş. Nöbetçi, kapıdaki hafif perdeyi havada tutmayı ona gösterebileceğini söylüyor."
          },
          {
            "label": "Yeni bir süpürge iste, avluda yeniden çalış",
            "out": "Yeni süpürge seni taşıyor fakat ilk gün deneme listesi kapanmış. Avlu kapısında çatırdayan yumurtayla ilgili bir duyuru asılıyor."
          }
        ]
      },
      "ba": {
        "text": "Hazırlık odasından çıkarken mutfaktan ses geliyor. Suna, 'sessizlik kaşığını' yanında götürmene izin veriyor; masasındaki örnek zil ise salon sesinin neye benzediğini duymak için. Birini seçip çalışmadan doğrudan yemek katına inmen gerek.",
        "opts": [
          {
            "label": "Sessizlik kaşığını ödünç al",
            "out": "Suna kaşığın üstündeki tek çizgiyi gösteriyor. Bu işareti taşıyan gereçler yalnız istemediğin yankıyı söndürüyor, birini çağırmaya yaramıyor."
          },
          {
            "label": "Örnek zili dinle, kaşığı masada bırak",
            "out": "Örnek zili çaldığında üst kattaki koridor da çınlıyor. Suna bunun yankı yaptığını söylüyor. Çıkarken o sesi okulun asıl akşam ziliyle karıştırmamaya dikkat ediyorsun."
          }
        ]
      },
      "bb": {
        "text": "Avludaki mavi şeridin bir ucu, kütüphane panosuna iliştirilmiş küçük bakım kartında çizilmiş. Yemek ziline az var. Mina, kartı okuyup şeridin uçuşta neden işe yaradığını öğrenmeni ya da ona çemberi bir daha göstermesini istiyor.",
        "opts": [
          {
            "label": "Mavi şeridin bakım kartını oku",
            "out": "Kartta şeridin güvenli geçidi işaretlediği yazıyor. Arkasında, kapıyı belli eden küçük bir ışık büyüsü için ders çizimi var. Bugünkü şerit mutfağın yan girişinde."
          },
          {
            "label": "Mina'dan çemberi yeniden göstermesini iste",
            "out": "Mina çemberi dönüyor, fakat sen yerdeyken şerit değiştiriliyor. Hava provasındaki işareti ezberledin, akşam hangi kapıyı gösterdiğini bilmiyorsun."
          }
        ]
      },
      "aaa": {
        "text": "Akşam yemeğinde mutfaktaki ejder yumurtasının çatladığını duyuyorsun. Öğretmenler yavrunun bakımından sorumlu. Senin izinli dinleme büyün kabuktan gelen cılız tıkırtıyı kalabalığın sesinden ayırabilir. Keçedeki işareti kullanırsan bunu ilk ders çalışman olarak da görebilirler.",
        "opts": [
          {
            "label": "Profesörün yanında dinleme büyünü göster",
            "out": "Mutfak sessizleşmiyor; ama kabuğun içindeki üç hafif vuruş ayrı ayrı duyuluyor. Profesör yavrunun çıkışa hazır olduğunu anlıyor."
          },
          {
            "label": "Ödünç kitabı sakla, sınavı avluda tek başına dene",
            "out": "Kitap izinli ama bu çalışmayı bir öğretmenin görmesi gerekiyor. Profesörler mutfaktayken avlu boş kalıyor."
          }
        ]
      },
      "aab": {
        "text": "Hatırladığın tek kelime, kitap kapağındaki uyarıya göre başlama dizesi. Bitişi olmadan kâğıttaki çizgileri sürekli döndürüyor. Mutfaktan çatırdama duyulunca herkes kalkıyor. Ya eksik çalışmanı bırakıp öğretmene seslenirsin ya da hatırladığın kelimeyi gösteri için denersin.",
        "opts": [
          {
            "label": "Eksik olduğunu söyle, mutfak için öğretmeni çağır",
            "out": "Profesör hemen mutfağa gidiyor. Kütüphaneci seni ertesi sabah dizeyi tamamlaman için çağırıyor."
          },
          {
            "label": "Yarım dizeyi gösteri kâğıdına söyle",
            "out": "Kâğıttaki çizgiler dönüyor ama tekrar yerlerine gelmiyor. Kütüphaneci gösterini durduruyor; değerlendirme süresi doluyor."
          }
        ]
      },
      "aba": {
        "text": "Nöbetçi doğru mavi şeridi gösteriyor. Ana kapının önündeki meraklılar kalabalık; profesörün sessiz yan kapının açıldığını bilmesi gerekiyor. Profesör yan kapıya gelirse nöbetçinin az önce gösterdiği perde büyüsünü izleyebilecek.",
        "opts": [
          {
            "label": "Profesörü şeritli kapıya götür, perde büyüsünü göster",
            "out": "Nöbetçi sana izinli boş perdede deneme yaptırıyor. Perdeyi havada sabit tutunca ana salondan sızan ışık kesiliyor; profesör yan girişe ulaşıyor."
          },
          {
            "label": "Mavi şeridi pencereye taşı, herkes oraya baksın",
            "out": "Kalabalık pencerede toplanıyor. Nöbetçi şeritsiz kalan geçidi kapatıyor; profesör mutfağa dolaşarak gidiyor."
          }
        ]
      },
      "abb": {
        "text": "Avluda ikinci kez çalıştın ama öğretmenin imza bölümü kapalı. Mutfaktaki yumurta için bir pencere önü boşaltılacak. Uçuşunu sergileyecek yer aramak yerine avludakilere haber vererek işe yarayabilirsin.",
        "opts": [
          {
            "label": "Avludakileri pencere önünden uzaklaştır",
            "out": "Kalabalık dağılınca profesörler mutfakta daha rahat çalışıyor. Bu yardımı görüyorlar ama gösteri listesi tekrar açılmıyor."
          },
          {
            "label": "Gösteri olsun diye pencere önünde uç",
            "out": "Nöbetçi gösteriyi durduruyor. Burasının yumurta çalışması için boş bırakıldığını söylüyor; avludaki geç imzan da kabul edilmiyor."
          }
        ]
      },
      "baa": {
        "text": "Yumurta çatlamaya başlıyor. Salonun tabak çınlaması mutfağa kadar geliyor. Sessizlik kaşığını kullanmak için profesörün önünde önce kuru bir tabakta deneme yapmana izin var. Kaşığı bir çağrı işareti diye kullanırsan ilk dersi bununla tamamlayamazsın.",
        "opts": [
          {
            "label": "Boş tabakta yankıyı söndürüp öğretmene göster",
            "out": "Tabak çınlıyor, yankısı bir anda yok oluyor. Profesör kaşığı mutfak kapısında kullanmana izin veriyor; yavrunun sesi duyulabiliyor."
          },
          {
            "label": "Kaşıkla profesörleri çağırmayı dene",
            "out": "Kaşık çağrı sesi çıkarmıyor. Ses duymayan profesörler mutfağa nöbetçinin notuyla ulaşıyor; senin çalışman henüz başlamamış sayılıyor."
          }
        ]
      },
      "bab": {
        "text": "Örnek zili dinlerken öğrendiğin yankı, şimdi salondan mutfağa taşıyor. Yumurta çatladığında profesörün söylediği ilk şey «Kapıyı gürültüden uzak tutun.» Elinde sessizlik gereci yok ama doğru kişiye haber verebilirsin.",
        "opts": [
          {
            "label": "Nöbetçiye yankının hangi kapıdan geldiğini söyle",
            "out": "Nöbetçi kapıyı kapatırken profesör içeri giriyor. Senin sayende yankı kesiliyor; ilk ders büyüsünü göstermek için ise bir araç seçmemiştin."
          },
          {
            "label": "Örnek zilin sesini taklit edip yardım çağır",
            "out": "Yemektekiler sesi akşam zili sanıp kapıya geliyor. Nöbetçi kapıyı kapatmak ve kalabalığı geri çevirmekle uğraşıyor."
          }
        ]
      },
      "bba": {
        "text": "Kartta tarif edilen geçit gerçekten mutfağın yanına çıkıyor. Profesörün yanında küçük bir ışık büyüsü yaparsan izinli kapı eşiği görünür kalacak. Gürültüyü kesen bir işaret sanıp şeridi başka kapıda kullanırsan bu geçidin neden kapandığını kimse anlamayabilir.",
        "opts": [
          {
            "label": "Şeridi yerinde bırak, izinli eşiği ışıkla göster",
            "out": "Eşiği aydınlatınca profesör ve nöbetçi yan kapıyı karıştırmıyor. Suna, ışığı tek yerde tutabildiğini ilk ders defterine yazıyor."
          },
          {
            "label": "Şeridi salona taşı, gürültüyü durdurmasını bekle",
            "out": "Şerit sesi kesmiyor. Nöbetçi onu geri takıyor; bu sırada yan kapı kapalı kalıyor ve gösterin değerlendirilmiyor."
          }
        ]
      },
      "bbb": {
        "text": "Gösteri için alıştırdığın işaret avluya ait. Akşam mutfak kapısındaki şeridi tanımıyorsun. Mina kalabalığı boş salona almayı teklif ediyor. Onunla yardım edebilirsin, ya da ezberindeki avlu dönüşünü yemek salonunda sergileyebilirsin.",
        "opts": [
          {
            "label": "Mina'yla kalabalığa bekleme yeri göster",
            "out": "Ana kapıdaki yığılma bitiyor. Profesörler ancak yumurta çalışması bittiğinde dışarı çıkabilecek; akşam değerlendirmesi kapanıyor."
          },
          {
            "label": "Avlu dönüşünü yemek salonunda göster",
            "out": "Eğitmen yemek salonunda uçuş olmadığını hatırlatıyor. Çalışmanı alana uygun olmadığı için durduruyor; mutfağa da yardım edemiyorsun."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Üç Hafif Vuruş",
        "place": "Mutfak girişindeki çalışma masası",
        "scene": "Keçedeki işareti tanıyıp dizenin tamamını izinli kitaptan öğrendin. Profesör, yavrunun ilk sesini senin büyünle işitti ve ilk ders rozetine bir çan işledi.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Seyircisiz Prova",
        "place": "Boş uçuş avlusu",
        "scene": "Dizeyi doğru öğrendin ve yalnızken de çalıştı. Ama ilk günün gösteri kaydında seni izleyen bir öğretmen yok. Kitabı geri götürürken rozetini başka güne bıraktığını biliyorsun.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Öğretmene Ulaştırılan Haber",
        "place": "Mutfak koridoru",
        "scene": "Yarım büyüyü kullanmadın ve profesör mutfağa zamanında ulaştı. İlk günün faydalı geçti; bunu yapan büyü değil, vaktinde verdiğin haberdi. Rozet henüz yok.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Bitişi Olmayan Dize",
        "place": "Kütüphane masası",
        "scene": "Kaynağını sormadan ezberlediğin söz, başladığı yerde dönüp durdu. Kütüphaneci kâğıdı sakinleştirdi, sen geçerli bir gösteri sunamadın.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Mavi Kapıda İlk Rozet",
        "place": "Mutfak yan girişi",
        "scene": "Uçuş turun sayılmadı, ama gördüğün şeridin ne işe yaradığını doğru kişiye sordun. Profesör izinli perde büyünü gördü ve senin gösterdiğin kapıdan yavruya ulaştı.",
        "verdict": "success"
      },
      "abab": {
        "title": "Yeri Değişen İşaret",
        "place": "Yuvarlak pencerenin önü",
        "scene": "Şeridin anlamını biliyordun ama onu kalabalığı çağırmak için yerinden aldın. Yan giriş kapandı. Profesörün yanında prova şansını kaybettin.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Pencere Önü Açık",
        "place": "Mutfak avlusu",
        "scene": "Uçuşun değerlendirmeye yetişmedi. Yine de pencereyi boşaltınca nöbetçi çalışma alanını kapatmak zorunda kalmadı. Öğretmen yardımı gördü; rozet sonraki derste.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Yanlış Gösteri Yeri",
        "place": "Mutfak penceresinin altı",
        "scene": "Eksik uçuş kaydını bir mutfak gösterisiyle telafi edemedin. Nöbetçi seni avluya geri gönderdi; orada değerlendirme çoktan bitmişti.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Sönen Yankı",
        "place": "Mutfak eşiği",
        "scene": "Yanlış kapı seni geciktirdi, fakat Suna'nın gösterdiği iki gereci ayırmayı öğrendin. Profesör tabak denemeni onayladı; yavrunun sesi ilk kez temiz duyuldu.",
        "verdict": "success"
      },
      "baab": {
        "title": "Çalmayan Çağrı",
        "place": "Hazırlık odasına çıkan koridor",
        "scene": "Yankıyı kesen kaşığı zil yerine kullandın. Birini çağırmadığı gibi onaylı denemeyi de yapmadın. Mutfağa dönen nöbetçiden ilk turun kapandığını öğrendin.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Yankının Yan Kapısı",
        "place": "Yemek salonu koridoru",
        "scene": "Suna'nın örneğini hatırladın ve yankının hangi kapıdan geldiğini gösterdin. Profesör içeri rahatça girdi; ilk ders büyüsü yerine yararlı bir gözlem yazdırdın.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Erken Çalan Akşam Zili",
        "place": "Yemek salonu kapısı",
        "scene": "Yardım diye çıkardığın ses öğrencileri mutfağa çağırmış oldu. Senin açtığın yığılmayı nöbetçi dağıttı; bu akşam bir daha gösteriye alınmadın.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Eşikteki Küçük Işık",
        "place": "Mutfak yan kapısının eşiği",
        "scene": "Uçuş çalışmasındaki şeridin anlamını karttan doğruladın. Yerini bozmadan ışığını eşikte tuttun. Suna ilk gün rozetine büyünün tam adını yazdı: Kapı Işığı.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Bir İşaretten Fazlasını Beklemek",
        "place": "Yemek salonu ile mutfak arası",
        "scene": "Yön gösteren şeridi, bildiğin hâlde ses kesen bir gereç yerine kullandın. Hiçbir şey değişmedi; nöbetçi şeridi geri taktı ve sen gösteri vaktini kaçırdın.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Gösterinin Yerine Bir İyilik",
        "place": "Boş yan salon",
        "scene": "Avluda bir tur daha izlemek sana mutfak işaretini öğretmedi. Mina'yla öğrencileri başka yere aldın; bu sırada rozet masası kapandı ama mutfak önü temiz kaldı.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Çembersiz Salon",
        "place": "Yemek salonunun arka ucu",
        "scene": "Avluda öğrendiğin dönüşü yanlış yerde denedin. Eğitmen odayı boşalttı. İlk günün sonunda ne mutfakta işe yarayan bir şey yaptın ne de bir büyüyü onaylattın.",
        "verdict": "failure"
      }
    }
  },
  "ejderha": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Köyünüzün sürülerini bir ejderha kaçırıyor. Muhtar gönüllü arıyor, bir sen el kaldırdın. Ak ve kara sürüyü gün batmadan göle inen kayalık yoldan çıkarman gerek. Akşam yağmurunda vadi geçidi kapanacak. Ejderha bir şeyleri mağaranın ağzına taşıyor; neyi koruduğunu köyden görmek mümkün değil.",
        "opts": [
          {
            "label": "Çobanların bildiği eski otlak yolunu seç",
            "out": "Sürülerden birinin çobanı Ela seninle geliyor. Bir sürünün boynunda gümüş çanlar, ötekinin başında boynuzlu bir öncü olduğunu söylüyor."
          },
          {
            "label": "Yukarıdaki seyir kayalığından dağı gözle",
            "out": "Oradan mağara ağzını, kuru taş yolu ve eski su çarkını görebiliyorsun. Ejderha koyunları içeri iterken kanadının birini bir kez bile kaldırmıyor."
          }
        ]
      },
      "a": {
        "text": "Otlak yolunda değirmenci Emine ve eski çoban kulübesi var. Emine ejderhanın yavruyken de bu yamaçta yaşadığını söylüyor. Ela ise kulübede sürüleri çağırabildiği iki farklı çan ve sürü çizelgesi tuttuğunu hatırlıyor.",
        "opts": [
          {
            "label": "Kulübede sürülerin çağrılarını öğren",
            "out": "Ela gümüş çanlı sürünün uzun sese, kara sürünün kısa sese döndüğünü gösteriyor. Defterin arasından öncü koyunun boynuz çizimli işareti çıkıyor."
          },
          {
            "label": "Emine'den ejderhanın geçmişini dinle",
            "out": "Emine mağaranın bir zamanlar ejderhanın yuvası olduğunu anlatıyor. Çöküşten önce hayvanın Diken Pınarı'na bir kanadını sürterek indiğini görmüş."
          }
        ]
      },
      "b": {
        "text": "Seyir yerinden ejderhanın yanında kara koyunları görüyorsun. Aklar görünmüyor. Aşağıda eski su çarkı dönmeye başlamış. Üst yolun taşlarına çıkıp mağaranın öteki ağzını görebilir ya da köyün su gözcüsünden çarkın neden döndüğünü öğrenebilirsin.",
        "opts": [
          {
            "label": "Üst işaret taşından mağaranın öteki ağzına bak",
            "out": "Güvenli seyir taşından mağaranın arka ağzını görüyorsun. Ak sürü sıkışmış bir çitin gerisinde, kara sürü ejderhanın yanında."
          },
          {
            "label": "Su gözcüsüne değirmen çarkını sor",
            "out": "Gözcü çarkın dönüşünün üst vadiden su geldiğini gösterdiğini söylüyor. Su yolu mağaranın önüne iniyor; iki sürü için daha yüksek bir dönüş yolu gerek."
          }
        ]
      },
      "aa": {
        "text": "Mağara önündeki ak sürü daha yakın; onu hemen açık yola almak cazip. Ama kara sürünün öncüsü ejderhanın gölgesinde. Ela ikisini ayıran kaya dönemeçlerini gösteriyor. İlk çağrıdan sonra hareket eden sürü ötekinin yolunu kapatabilir.",
        "opts": [
          {
            "label": "Kara sürünün öncüsünü ilk çağır",
            "out": "Öncü kısa çağrıyı duyunca kaya gölgesinden çıkıyor. Arada açılan boşluktan ak sürünün çanları da duyuluyor."
          },
          {
            "label": "Önce yakındaki ak sürüyü çağır",
            "out": "Ak sürü hemen yanınıza geliyor ama dar dönemeci dolduruyor. Kara sürünün öncüsü, gelen kalabalığa bakıp içeri çekiliyor."
          }
        ]
      },
      "ab": {
        "text": "Diken Pınarı kıyısında iri bir diken ve kanadın süründüğü yerde kesik kesik çizgiler görüyorsun. Köyün hayvan bakıcısı Işıl alttaki patikada çağrını bekliyor. Ejderha koyunlara saldırmıyor; gölgesinde onlarla birlikte geri çekiliyor.",
        "opts": [
          {
            "label": "Dikeni ve kanat izini bakıcıya göster",
            "out": "Işıl, kanadın yaralı olduğunu ve ejderhanın yere yakın kalmayı seçtiğini anlıyor. Ejderha alıştığı pınarın sesini duyunca başını kaldırıyor."
          },
          {
            "label": "Kanadı unut, bütün koyunları mağaradan çağır",
            "out": "Koyunların bir bölümü kıpırdıyor fakat ejderha ses yükselince mağara ağzına daha da sokuluyor. Mağara geçidi şimdi öncekinden dar."
          }
        ]
      },
      "ba": {
        "text": "Arka ağzın önündeki çit eski sürü yolunu kapatıyor. İki bölmesi var: taş avlu ve çayıra açılan geniş kapı. Çitin renkleri çobanların eski işaretleriyle aynı; yeşil dışarıyı, çizgili tahta ayrı sayımı gösteriyor. Ela'ya haber ulaştırabilecek bir gözcü yanında.",
        "opts": [
          {
            "label": "İki bölmenin anlamını gözcüye ilet, Ela'yı çağır",
            "out": "Ela çizgili bölmede akları ayırabileceğinizi ve yeşil çıkışta kara öncüyü tanıyacağını söylüyor. Birlikte sürüleri doğru sırada sayabilirsiniz."
          },
          {
            "label": "İlk görünen açık bölmeyi tek çıkış say",
            "out": "Yakından bakınca çizgili bölmenin çayıra açılmadığını görüyorsun. Aklar taş avluya kadar gelip duruyor. Dış kapı hâlâ yeşil, fakat iki sürü de hareketlendi."
          }
        ]
      },
      "bb": {
        "text": "Su gözcüsünün çizdiği üst dönüş yolunda iki nokta var: eskiden sürülerin toplandığı çınarlık ve yıkılmış eski köprü. Çınarlığa varmak için mağaranın arka çıkışını bulman gerek. Köprü haritada daha kısa görünüyor.",
        "opts": [
          {
            "label": "Çınarlık yolunu gözcüyle doğrula",
            "out": "Çınarlığa bağlanan taş sahanlık mağaranın arkasına ulaşıyor. Oradan bakınca koyunların iki ayrı gölgede toplandığını görüyorsun."
          },
          {
            "label": "Haritadaki kısa köprü yolunu seç",
            "out": "Köprü başındaki levhada yolun aylar önce kapandığı yazıyor. Mağaraya göre yanlış taraftasın; akşamdan önce yalnız alt yolun başına dönebilirsin."
          }
        ]
      },
      "aaa": {
        "text": "Kara öncü yolun dış cebine geldi. Ela ak çanların da yakın olduğunu söylüyor; ikisini aynı anda yürütürsen dar yerde yine birbirlerine karışacaklar. Mağaranın önündeki ejderha şimdi açıkta, ama yol gölgesi hâlâ sakin.",
        "opts": [
          {
            "label": "Ela iki sürüyü ayrı ayrı sayana kadar bekle",
            "out": "Kara sürü dış cebe geçince aklar kendi çağrısına dönüyor. Ela gümüş çanları sayıyor ve iki sürünün de eksiksiz olduğunu söylüyor."
          },
          {
            "label": "Öncüyü görünce ikisini tek sürü gibi köye yürüt",
            "out": "Kara öncü düzgün yürüyor. Akların bir kısmı gümüş çanlarıyla farklı yöne dağılıyor; sayımın sonunda iki hayvanın geride kaldığı belli oluyor."
          }
        ]
      },
      "aab": {
        "text": "Ak sürü güvende ama kaya dönemeçlerinin arkasındaki kara öncü artık çağrıya cevap vermiyor. Bakıcı Işıl'a haber ulaşırsa sabaha gözcü bırakılabilir. Dönemece yeniden sürü çağrısı yaparsan çobanların ayırdığı aklar da sese dönecek.",
        "opts": [
          {
            "label": "Akları indir, kara sürü için gözcü bırak",
            "out": "Ela ak sürüyü sayıyor. Kayalığın başında kalan gözcü kara sürünün yerini not ediyor, ama bu akşam onlara ulaşamayacaksınız."
          },
          {
            "label": "Aynı yerde iki sürüyü tekrar çağır",
            "out": "Dar yol yeniden doluyor. Aklar geriye, kendi çanlarının duyulduğu yöne dönüyor; kara öncü hâlâ görünmüyor."
          }
        ]
      },
      "aba": {
        "text": "Işıl ejderhanın yolunu kapatmadan pınar tarafını boş bıraktırıyor. Hayvan oraya bakınca mağara ağzında bir geçit açılıyor. Sen, Işıl'ın işini bırakıp yalnız koyunları eve götürmekle köyden iki bakıcı daha çağırıp bu geçidi açık tutmak arasında seçim yapmalısın.",
        "opts": [
          {
            "label": "Gözcüyle iki bakıcı çağır, sürü yolunu açık tut",
            "out": "Işıl ve bakıcılar hayvanı korkutmadan pınarın yanında bekliyor. Ejderha suya yönelince iki sürü de çıkıyor; Ela aşağıda onları ayrı ayrı karşılıyor."
          },
          {
            "label": "Sürüler köye varana dek pınar geçidini kapattır",
            "out": "Koyunlar ejderhayla karşılaşmadan alt yola ulaşıyor. Bu sırada ejderha pınara varamıyor ve yeniden karanlık oyuğa çekiliyor; yaralı kanadıyla ne yapacağınız yarına kalıyor."
          }
        ]
      },
      "abb": {
        "text": "Yüksek çağrı ejderhayı mağara ağzında tuttu. Aradan yalnız birkaç ak koyun çıkmış; kara sürü içeride. Geri çekilip yakın hayvanları alabilirsin. Aynı çağrıda ısrar edersen çıkmış olanlar da korkup dönebilir.",
        "opts": [
          {
            "label": "Çıkabilenleri Ela'ya ver, mağara ağzını boş bırak",
            "out": "Çoban yakındaki koyunları alıyor. Ejderha, ses kesilse de geçit açılmadan önce yeniden içeri sokuluyor."
          },
          {
            "label": "Mağara ağzında daha yüksek sesle çağır",
            "out": "İlk çıkan koyunlar da içeri dönüyor. Işıl akşama kalan süreyi görünce hepinizin kayalığı terk etmesini istiyor."
          }
        ]
      },
      "baa": {
        "text": "Ela iki kapının ne işe yaradığını biliyor ve kara öncüyü tanıyor. O sırada yeşil kapıdan bir ak koyun çayıra atlıyor. Gözcü ve Ela ile renkleri kullanıp sayımı bitirmek, kaçan ilk koyunun peşinden gitmekten daha uzun sürecek.",
        "opts": [
          {
            "label": "Bir koyuna değil, iki bölmenin akışına odaklan",
            "out": "Ela kara öncüyü tanıyor ve akları çizgili avluda sayıyor. Gözcü yeşil çıkışı açık tutuyor; her hayvan kayda geçiyor."
          },
          {
            "label": "İlk koyunun peşinden çayıra in",
            "out": "Kaçan koyunu yakındaki ağıla alıyorsun. Fakat sen aşağıdayken iki grup sayılmadan karışıyor; biri yeniden arka geçide dönüyor."
          }
        ]
      },
      "bab": {
        "text": "Yanlış bölmeyi çıkış sandığın için ak sürü taş avluda bekliyor. Yeşil kapı açık ama kara sürü mağara tarafındaki dar geçide yaslanmış. Akları önce avluda sabit tutmak dönüp yeniden çağırmaktan daha azını kurtaracak, ama kapanışa yetişebilir.",
        "opts": [
          {
            "label": "Taş avludaki ak sürüyü yeşil kapıdan çıkar",
            "out": "Gözcü yeşil kapıda seni bekliyor. Ak sürü çıkıyor; kara sürü belirlenmeden mağara geçidini bir kez daha açma vaktin yok."
          },
          {
            "label": "Akları geri döndür, iki sürüyü yeniden topla",
            "out": "Avlu boşalıyor, sürüler mağara gölgesinde birbirine karışıyor. Artık güvenle sayabileceğiniz bir grup yok."
          }
        ]
      },
      "bba": {
        "text": "Çınarlık yolunun açık olduğunu doğruladın. Buradan mağaranın arka gölgesinde iki sürü ve ejderhanın rahatça çekilebildiği geniş bir çıkış görünüyor. Gözcü iki tarafta da yerleşebilir; tek başına başlarsan yalnız en yakın sürüyü izleyebilirsin.",
        "opts": [
          {
            "label": "Çınarlık yolunu iki gözcü ve Ela'yla aç",
            "out": "İlk gözcü ak sürünün ulaştığını bildiriyor, ikincisi kara öncüyü görüyor. Ela çınarlıkta iki sürüyü ayrı ağıla alıyor."
          },
          {
            "label": "En yakın kara sürüyü beklemeden yola çıkar",
            "out": "Kara sürü seni takip ediyor. Diğer çıkışa gözcü koymadığın için aklar kayalıkta kalıyor ve yağmurdan önce geri dönemiyorsun."
          }
        ]
      },
      "bbb": {
        "text": "Kısa yol sanılan köprü kapalı. Hava dönüyor; mağaraya bugün yetişmek mümkün değil. Gözcüye su çizelgesini ve köprünün kapandığını iletirsen sabah araması buradan başlamayacak. Eski haritayı savunursan ekip dönüşe yanlış noktadan başlayabilir.",
        "opts": [
          {
            "label": "Kapalı köprüyü kaydettir, üst yolu sabaha bırak",
            "out": "Gözcü köprü yoluna ekibin girmesini önlüyor. Yeni bir başlangıç noktanız var, ama iki sürü de o gece mağarada kalacak."
          },
          {
            "label": "Köprü yolunu plana yazdırıp başka geçit ara",
            "out": "Gözcü haritaya bakıp seni geri çağırıyor. Köprünün ucunda ikinci geçit yok; hem dönüş hem haber verme vakti kapanıyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "İki Çağrı, İki Sürü",
        "place": "Otlak yolunun taş dönemeçleri",
        "scene": "Önce kara öncüyü çağırman dar yolu açtı. Ela akları da ayrı saydı. İki sürü köye eksiksiz dönerken bakıcılar pınarda ejderhayı izliyor.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Eksik İki Çan",
        "place": "Köy ağılı",
        "scene": "İlk çağrın işe yaradı ama son sayımı atladın. Ağılda iki gümüş çan eksik; gözcü yeri biliyor, yağmur başlamadan onlara dönmeyi başaramadın.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Gümüş Çanların Dönüşü",
        "place": "Aşağı otlak",
        "scene": "Yakındakileri önce çıkarmak kara öncünün yolunu kapattı. Ak sürü köyde, kara sürünün yeri belirlendi. Gözcüyle sabah tekrar yola çıkacaksınız.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Dönemeçte Kaybolan Sürü",
        "place": "Mağaranın alt yolu",
        "scene": "Bir çağrıyla gelen aklar, ikincisinde geri döndü. Kara sürüyü hiç çıkaramadın. İki sürü de yağmurdan önce kurtarılamadı.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Pınarın Başında Ateş Yok",
        "place": "Diken Pınarı",
        "scene": "Kanat izini fark etmesen herkes ejderhanın saldırmasını bekleyecekti. Bakıcılar pınar yolunu sakin tuttu, iki sürü köye döndü. Ertesi gün Işıl ejderhayı su başında görüyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "Kurtulan Sürüler, Kapanan Pınar",
        "place": "Pınar kapısı",
        "scene": "İki sürüyü geri getirdin, ama yaralı hayvanın çekileceği yolu kapattırdın. Muhtar artık her gün bir gözcü bırakmak zorunda; karşılaşma sona ermedi.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Yalnız Yakındakiler",
        "place": "Alt ağıl",
        "scene": "Ela, mağaradan çıkan birkaç koyunu aldı. Yaralı ejderhaya uygun bir geçit açmadan seslendiğin için sürünün büyük kısmı mağarada kaldı.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Çağrıya Dönen Yankı",
        "place": "Mağara ağzı",
        "scene": "Dikeni değil çağrıyı önemsedin, sonra sesi yükselttin. Çıkmış koyunlar da geri kaçtı. Bu sefer köy yoluna tek koyun indiremedin.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Yeşil Kapıdan Dönüş",
        "place": "Çayıra açılan yeşil kapı",
        "scene": "Kayalıktan gördüğün iki bölme ve Ela'nın öncü bilgisi birlikte işe yaradı. Çizgili avlu sayımı bitirdi, yeşil kapı iki sürüyü de çayıra çıkardı.",
        "verdict": "success"
      },
      "baab": {
        "title": "Bir Koyun Erken Geldi",
        "place": "Çayır ağılının önü",
        "scene": "İlk kaçan koyun güvende. Ama bölmelerdeki sayımı bırakınca iki sürü birbirine karıştı. Hangi koyunların mağaraya döndüğünü ancak sabah anlayacaksın.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Çizgili Avludan Tek Sürü",
        "place": "Arka taş avlu",
        "scene": "Çıkış olmayan avlu bu defa bekleme yeri oldu: akları tutup yeşil kapıdan geçirdin. İlk kapı tercihin yüzünden kara sürüyü çıkaracak süre kalmadı.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Boşalan Avlu",
        "place": "Mağaranın arka ağzı",
        "scene": "Çıkış sandığın bölmeden akları geri çağırınca eldeki tek düzen de dağıldı. Yanındaki gözcü iki sürünün de mağarada kaldığını köye bildiriyor.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Çınarlığın İki Ağılı",
        "place": "Üst çınarlık",
        "scene": "Aşağıdaki suya aldanmadan gözcüyle yüksek yolu doğruladın. İki taraftaki haberler sürülerin tamamını saydırdı. Köyde kapılar akşam yağmurundan önce kapanıyor.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Bir Sürü Yağmurdan Önce",
        "place": "Çınarlığın alt ağılı",
        "scene": "Yüksek yolu buldun, fakat yalnız yakın sürüyü yola çıkardın. Kara sürü köye döndü; gözcüsüz kalan öteki çıkıştan aklar gelmedi.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Köprü Listeden Çıktı",
        "place": "Su gözcüsünün kulübesi",
        "scene": "Kısa yol işe yaramadı; en azından sabah aramasının aynı hatayla başlamasını önledin. O gece köydeki iki ağıl da boş kaldı.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Köprüye Kadar",
        "place": "Yıkık köprü başı",
        "scene": "Uyarı levhası ve gözcünün sözüne rağmen eski haritaya güvendin. İkinci geçit de yoktu. Sürüleri bulma süresi sen yanlış kıyıdayken doldu.",
        "verdict": "failure"
      }
    }
  },
  "dedektif": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Müzeden ünlü bir tablo çalındı. Dedektif olarak ilk davan bu. Bu akşam Mavi Vapur'un yüzüncü yıl sergisi açılacak. Limanda iki sandık inceleme için kısa süre bekletiliyor. Asıl tabloyu taşıyanı doğrulayamazsan ikisinin de depolar arası sevki sürecek ve sergi tablosuz açılacak.",
        "opts": [
          {
            "label": "Müzede tabloyu ayırt eden izleri araştır",
            "out": "Koruma görevlisi boş duvarın önünde seni bekliyor. Sana tablonun eski bakım fotoğraflarını ve galerinin hareket kaydını açabiliyor."
          },
          {
            "label": "Son taşıma işlemini görenlere ulaş",
            "out": "Müzenin gece bekçisi seni avluda karşılıyor. Ayrılmadan önce biri müze içinde, diğeri liman tarafında olmak üzere iki kişiyle konuşabileceğini söylüyor."
          }
        ]
      },
      "a": {
        "text": "Koruma görevlisi tablonun aslına ait iki izden söz ediyor: çerçeveye değil tuvale işlenmiş bir onarım ve bu sabahki dosyada görünmesi gereken sergi etiketi. Aynı çerçeveden birkaç tane var ve ön yüzün sergi kopyaları yapıldı. Limandaki inceleme bitmeden bir kaynağı derinlemesine tarayabilirsin.",
        "opts": [
          {
            "label": "Tablonun imzalı bakım fotoğraflarını aç",
            "out": "Arşivde yüzü görünen bir tanıtım kopyası ve tuvalin arkasını da gösteren mühürlü bir bakım dosyası var."
          },
          {
            "label": "Galerideki son hareket kayıtlarını sıraya koy",
            "out": "Bir kayıt sabah bakımına, biri yıllar önceki ödünç sergiye ait. İkisinde de 'Mavi Vapur' yazıyor ama tarihler ve etiket renkleri aynı değil."
          }
        ]
      },
      "b": {
        "text": "Bekçi, asıl tablonun arka avludan geçtiğini düşündüğünü ama yalnız tekerlekli bir taşıma örtüsü gördüğünü söylüyor. Müzedeki çerçeve görevlisi zamanını doğrulayabilir. Liman sorumlusu ise iki sandıktan hangisinin hangi alana kaydedildiğini biliyor.",
        "opts": [
          {
            "label": "Bekçiyi çerçeve görevlisinden ayrı dinle",
            "out": "Çerçeve görevlisi akşamın değil, sabahın ilk taşımasını görmüş. Saati, kahve molasından değil çalan sergi provasından hatırlıyor."
          },
          {
            "label": "Limana gidip iki sandığın gelişini sor",
            "out": "Liman sorumlusu bir sandığı herkesin tanıdığı sergi afişiyle, ötekini yalnızca mavi bir koruma kartıyla teslim aldığını anlatıyor."
          }
        ]
      },
      "aa": {
        "text": "Büyük tanıtım fotoğrafı tablonun yüzünü bütünüyle gösteriyor. Küçük bakım görüntüsü ise tuvalin sağ alt arka köşesini gösteriyor. Limandaki sanayi lambasının altında ikisi de işe yarayabilir; hangisini uzmana götüreceğini sen seçeceksin.",
        "opts": [
          {
            "label": "Mühürlü bakım görüntüsündeki arka köşeyi incele",
            "out": "Koruma görevlisi sağ altta yelken biçiminde eski bir onarım gösteriyor. Bugüne kadarki iki sergi kopyasında da bu iz yok."
          },
          {
            "label": "Büyük tanıtım fotoğrafındaki rengi ve imzayı not et",
            "out": "Kamuya açık baskıda mavi tonuyla imza net. Koruma görevlisi sergi kopyasını yaparken bu fotoğrafın da kullanıldığını hatırlatıyor."
          }
        ]
      },
      "ab": {
        "text": "Bugünkü sergi kaydında 'mavi, 6' yazıyor; eski ödünç serginin kartında aynı renk ve numara var. Kapının saatli raporunda bugünkü etikete ait ikinci bir satır olabilir. Ödünç sergi dosyasında ise adı tanıdık gelen koleksiyoncu var.",
        "opts": [
          {
            "label": "Bugünkü ikinci hareket satırını bul",
            "out": "Erken bakım satırında 'mavi koruma kartı, sergi deposu 6' açıkça yazıyor. Aynı saatin galeri koruma görevlisi tarafından imzalandığı görülüyor."
          },
          {
            "label": "Tanıdık koleksiyoncunun eski ödünç kaydını izle",
            "out": "Eski kartta koleksiyoncunun adı yer alıyor. Dosyanın üzerindeki yıl, bu akşamki sergiden beş yıl önceye ait; yeni taşımaya ilişkin imza yok."
          }
        ]
      },
      "ba": {
        "text": "Çerçeve görevlisi, ilk örtünün prova çanı çalarken arka avludan çıktığını söylüyor. Bekçi sandığı akşam teslim etmiş olabilir diye düşünüyor. Prova takvimine bakmak iki ifadeyi ayıracak; ikisini tek bir ifade diye yazmak sana zaman kazandıracak.",
        "opts": [
          {
            "label": "Prova takvimiyle iki tanığın saatini ayrı ayrı doğrula",
            "out": "Sabah provası 09.20. Bekçi akşam gördüğü afişli paketi, çerçeve görevlisi ilk örtülü sevki tarif ediyor. Liman listesinden sabah müzeden çıkan ilk örtülü gönderiye bakabilirsin."
          },
          {
            "label": "Aynı taşımayı gördüklerini varsay, tek saat yaz",
            "out": "Forma akşam teslimini geçiriyorsun. Liman listesi buna uygun sadece afişli sandığı gösteriyor; ilk örtülü sevk raporunda görünmüyor."
          }
        ]
      },
      "bb": {
        "text": "Liman görevlisi iki sandığı yan yana açtırmaya yetkili, ama yalnız onların kayıtlarını bilen müze uzmanı asıl tabloyu tanımlayabilir. Bir sandıktan haber fotoğrafları çekilmiş; ötekinin koruma kartı arşiv fişini gösterecek. Uzman iki fotoğraf arasından notunu okumak için bağlanıyor.",
        "opts": [
          {
            "label": "Afişsiz sandığın koruma kartını uzmana göster",
            "out": "Uzman karttaki küçük '6'yı bugünkü sergi fişiyle eşliyor. Afişli sandığın kenarındaki kart ise geçen haftaki tanıtım kopyasına ait."
          },
          {
            "label": "Afişli sandığı gösteren haber görüntüsünü izle",
            "out": "Görüntüdeki tablo Mavi Vapur'a çok benziyor ve ön sırada duruyor. Uzmana ait koruma numarası fotoğrafın hiçbir karesinde yok."
          }
        ]
      },
      "aaa": {
        "text": "Uzman arka köşedeki yelken izini doğrulayabileceğini söylüyor. İlk sandıktaki resmin ön yüzü fotoğrafa bire bir benziyor. Liman görevlisi onu hemen müzeye yollayabilir. Uzman ise her iki sandığın arka köşesini karşılaştırmak istiyor; birkaç dakikaya daha ihtiyacı var.",
        "opts": [
          {
            "label": "Liman görevlisinden süre iste, arka köşeleri karşılaştır",
            "out": "İlkinde onarım izi yok. İkinci tuvalde yelken biçimi ve eski doku izi fotoğraftakilerle örtüşüyor. Uzman özgün tuvali doğruluyor."
          },
          {
            "label": "İlk sandığın yüzü uyuştuğu için onu teslim al",
            "out": "İmza ve resim örtüşüyor ama uzman bu eşleşmenin kopya için de geçerli olduğunu kayda geçiriyor. İkinci sandığın arka köşesine bakılmadan bekleme süresi doluyor."
          }
        ]
      },
      "aab": {
        "text": "Afişli sandıktaki tuval tanıtım fotoğrafına uyuyor. Fakat aynı fotoğraftan üretilmiş bir sergi kopyası var. Limanda kalan birkaç dakikada sahte eşleşmeyi müzeye bildirebilir veya resmi aslı diye sergi hazırlığına gönderebilirsin.",
        "opts": [
          {
            "label": "Görüntüyle aslı belirleyemediğini bildir",
            "out": "Müze yöneticisi aslına ulaşılmış gibi duyuru yapmıyor. Bulduğun tuval tanıtım kopyası diye ayrılıyor; özgün eser doğrulanamadı."
          },
          {
            "label": "Öndeki imzaya dayanıp vakayı kapanmış say",
            "out": "Koruma görevlisi getirilen tablonun tanıtım kopyası olduğunu belirliyor. 'Eser bulundu' notun geri çekilirken ikinci sandık yola çıkmış oluyor."
          }
        ]
      },
      "aba": {
        "text": "Bugünkü mavi kart ile 6 numaralı sergi deposu aynı imzalı kayıtta. Liman sorumlusu doğru sandığın çıkışını durdurabilir, ama tarih üst kısmı görünmeyen bir kopya eski kayda da uyuyor. Orijinal satırın bütününü göndermek için koruma görevlisi hâlâ yanında.",
        "opts": [
          {
            "label": "Tarihi ve imzası görünen kayıtla inceleme iste",
            "out": "Görevli bugünkü kartı sandığın iç teslim kaydıyla eşliyor. Uzman tuvali kontrol edince müze asıl eseri teslim alabiliyor."
          },
          {
            "label": "Yalnız depo numarasını bildir, müzede bekle",
            "out": "Liman sorumlusu 6 sayısını hem eski hem yeni kayıt listesinde görüyor. Gönderdiğin numara hangi sandığı ayıracağını göstermiyor."
          }
        ]
      },
      "abb": {
        "text": "Eski koleksiyoncu kaydı bir ödünç sözleşmesi. Bugünkü mal kabulüne dair tek satır yok. Bu yanlış bağlantıyı dosyadan çıkarabilirsin ya da kişinin önceki ilgisini şimdiki olaya yeterli sayabilirsin. Sergi için çıkışın durdurulacağı süre kapanmak üzere.",
        "opts": [
          {
            "label": "Eski sözleşmeyi ayır, bugünkü kanıtı eksik diye yaz",
            "out": "Koleksiyoncu hakkında elde olmayan bir suçlama kayda geçmiyor. Eski müze ilişkisini de doğru tarihle dosyada tutuyorsun."
          },
          {
            "label": "Koleksiyoncu adına dayanıp o sandığın durmasını iste",
            "out": "Görevli güncel sevk kayıtlarında bu kişinin adına rastlamıyor. Yanlış gönderi incelenirken tablonun olabileceği diğer sandık yük listesine giriyor."
          }
        ]
      },
      "baa": {
        "text": "Prova takvimi sayesinde elinde sabahki taşıma ve akşamki tanıtım paketi için ayrı saatler var. Sabah müzeden çıkan sandığın teslim alanı 6 numaralı geçici sergi deposu. Tanığın sözüne tek başına dayanmak yerine, saati arşiv uzmanının fişiyle birleştirirsen tablo aynı gün taşınabilir.",
        "opts": [
          {
            "label": "Sabah saatini ve uzman fişini birlikte doğrulat",
            "out": "Liman görevlisi müzedeki 09.20 çıkışına gönderme yapan fişi, uzman da 6 numaralı özgün eser kartını açıyor. İki bilgi de afişsiz sandığın kaydında birleşiyor."
          },
          {
            "label": "Yalnız bekçinin akşam ifadesiyle sandık seç",
            "out": "Görevli akşamki afişli sandığı açıyor. İçinden tanıtım kopyası çıkıyor; sabah kaydının karşılaştırması başlamadan sevk süresi bitiyor."
          }
        ]
      },
      "bab": {
        "text": "Akşam sandığı açıldı: tanıtım kopyası. Çerçeve görevlisinin ayrı bir sabahı tarif ettiğini dosyana yazmadığın için hangi sabah girişinden söz ettiğini artık anında doğrulayamıyorsun. Ya eksik tutanağı kabul edip yeniden görüşme isteyeceksin ya da kopyayı delil yerine koyacaksın.",
        "opts": [
          {
            "label": "İki olayın karıştığını kabul et, yeni görüşme aç",
            "out": "Sergi zamanında kurtulmadı ama yanlış akşam kaydı düzeltiliyor. Sabahki taşıma hâlâ araştırılabilir."
          },
          {
            "label": "Afişli kopyayı yeterli delil diye dosyala",
            "out": "Müze kayıtları bunun zaten tanıtım için ayrılmış kopya olduğunu gösteriyor. Sabah taşımasına dair hiçbir kayıt bırakmadığın için sıcak iz kapanıyor."
          }
        ]
      },
      "bba": {
        "text": "Afişsiz sandığın numarası, bugün aslı için düzenlenen fişe uyuyor. Uzman bunu açılış için olduğu gibi değil, koruma kontrolünden geçirerek teslim alabilir. Liman sorumlusu sevki henüz durdurabiliyor. Kutuyu müzeye geri mi götürürsün, yoksa inceleme bitmeden dışarıdaki kişilere mi gösterirsin?",
        "opts": [
          {
            "label": "Uzmanın teslimiyle sandığı müzeye döndür",
            "out": "Uzman eserin arkasındaki bakım izini onaylıyor. Liman görevlisi resmi teslim kaydını tamamlıyor; asıl tablo sergiye geri dönüyor."
          },
          {
            "label": "Önce basına aç, uzman incelemesini sonraya bırak",
            "out": "Eserin doğru tablo olduğu anlaşılınca güvenceye alınıyor. Fakat inceleme alanı dağıldığı için teslim kaydı yeniden hazırlanacak; tablo açılışa yetişmiyor."
          }
        ]
      },
      "bbb": {
        "text": "Haber görüntüsü yalnız ön yüzü gösteriyordu. Afişli sandıkta bulunanın sergi kopyası olduğu teyit edildi. Numara ve tarih karşılaştırmasını atladığın için diğer sandığı bugün durduracak dayanak yok. Elindeki görüntüyü yanlış bilginin düzeltilmesinde kullanabilirsin.",
        "opts": [
          {
            "label": "Kopya haberini düzelt, ikinci sandığı aramaya açık bırak",
            "out": "Haber görüntüsünün kökeni dosyada netleşiyor. Sergi bu akşam asıl tablo olmadan açılacak, ama aramayı 'bulundu' diye kapatmıyorsun."
          },
          {
            "label": "Haber görüntüsünden asıl tablonun bulunduğunu duyur",
            "out": "Müzenin uzmanı görüntüdekinin kopya olduğunu söylüyor. Asıl tablo doğrulanamadan zaman bitti; yanlış haber de geri çekiliyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Tuvalin Arka Köşesi",
        "place": "Liman inceleme masası",
        "scene": "Aynı görüntüyü taşıyan iki tuvali, yalnız aslında bulunan yelken biçimli onarım ayırdı. Mavi Vapur müzeye döndü; artık sergiye özgün eserin geldiği kayıtlı.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Görüntüsü Tam, Eser Eksik",
        "place": "Liman teslim çizgisi",
        "scene": "Bakım dosyasını bulmuştun ama ilk sandığın ön yüzüne razı oldun. Kopya açıldı, diğer sandıktaki tuval görülmeden çıktı. Vaka bu akşam çözülmedi.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Zamanında Düzeltilen Etiket",
        "place": "Müze hazırlık odası",
        "scene": "Ön yüzü kanıt saymayarak tanıtım kopyasının özgün eser diye asılmasını önledin. Arka köşeye dair kanıtın olmadığı için serginin duvarı boş kaldı.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Benzer İmza",
        "place": "Sergi salonunun arka odası",
        "scene": "Tanıtım fotoğrafındaki imza doğruydu; bu, elindeki tuvalin asıl olduğunu göstermiyordu. Vaka kapandı sandığında tablonun bulunabileceği ikinci sandık çoktan çıkmıştı.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Bugünkü Mavi Kart",
        "place": "Altı numaralı sergi deposu",
        "scene": "Eski etiketle yenisinin rengi aynıydı. İmzalı satırın tarihini de ekleyince görevli doğru sandığı ayırdı ve Mavi Vapur'un tuvali sergiye yetişti.",
        "verdict": "success"
      },
      "abab": {
        "title": "Numarası Olan, Tarihi Olmayan",
        "place": "Müze nöbet masası",
        "scene": "Bugünkü fiş sende kaldı, limana yalnız 6 sayısı ulaştı. İki kayıt aynı numarayı taşıyordu. Böylece elindeki iyi kanıt, çıkışı durdurmaya yetişmedi.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Beş Yıl Önceki Ödünç",
        "place": "Müze arşivi",
        "scene": "Ödünç kaydının eski olduğunu ayırdın ve birini dayanak olmadan suçlamadın. Dosyan daha doğru, fakat tablonun bugünkü adresi hâlâ bilinmiyor.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Yanlış İsmin İzinde",
        "place": "Liman çıkışı",
        "scene": "Eski sözleşme bugünkü sevki açıklamadı. Görevli yanlış sandığı kontrol etti; aranan tuval bu bekleme sırasında bulunamadı.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Saat Dokuzu Yirmi Geçe",
        "place": "Geçici sergi deposu",
        "scene": "İki tanığı birleştirmek yerine saatlerini ayırdın. Prova çanı ve uzman fişi aynı sandığa çıktı. Mavi Vapur açılış için müzeye geri verildi.",
        "verdict": "success"
      },
      "baab": {
        "title": "Sabahı Bırakıp Akşama Bakmak",
        "place": "Liman kabul noktası",
        "scene": "Sabah taşımasını ortaya çıkarmıştın. Son seçimde akşam ifadesine döndüğün için yalnız tanıtım kopyası açıldı. Asıl eser açılışa yetişmedi.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Ayrılan İki İfade",
        "place": "Bekçi odası",
        "scene": "Sabah ve akşamı başta birleştirmen inceleme süresini tüketti. Kendi tutanağını düzeltince sabah tanığı yeniden dinlenebilecek; tablo bugün dönmedi.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Kayda Girmeyen Sabah",
        "place": "Müzenin danışma masası",
        "scene": "Kopyanın müze listesinde olduğu ortaya çıktı. Ona ağırlık verirken özgün taşımayı görmüş olabilecek tanığın saatini not etmedin. İlk davan açık kaldı.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Afişsiz Sandık",
        "place": "Müzenin mal kabulü",
        "scene": "Afişin gösterdiğine değil, küçük koruma kartına baktın. Doğru sandığı uzman ve görevli birlikte teslim etti. Mavi Vapur salonda örtüsünün kaldırılmasını bekliyor.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Tablo Güvende, Açılış Ertelendi",
        "place": "Müzenin koruma odası",
        "scene": "Doğru eseri buldun, ama teslimden önce basına göstermek incelemeyi yarıda kesti. Tablo güvende; asıl eser için açılış ertesi güne bırakıldı.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Geri Çekilen Başlık",
        "place": "Sergi girişindeki danışma",
        "scene": "Görüntüdekinin kopya olduğunu duyurdun ve aramayı açık bıraktın. Yanlış haber düzeldi ama doğru sandığı bugünden teslim almanı sağlayacak fiş yok.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Kopyanın Açılışı",
        "place": "Basın masasının önü",
        "scene": "Haber fotoğrafını koruma kaydının yerine koydun. Uzman kopyayı tanıdı; müze duyuruyu geri çekti. Ziyaretçiler geldiğinde özgün tablo bulunamamıştı.",
        "verdict": "failure"
      }
    }
  }
};
