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
        "text": "Satıcının kutusunda birbirine çok benzeyen iki parça var. Cebinden saatini çıkarıp damgaya bakarken makinenin “eve dönüş” penceresi bir an aydınlanıyor. Satıcı saati fark ediyor: Parçayı hemen vermeyi teklif ediyor, ama karşılığında saatini istiyor.",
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
    "version": 2,
    "maxDecisions": 6,
    "previousVersion": 1,
    "intro": "İlk dosyan: Mavi Vapur, iki sandık, bir açılış.",
    "nodes": {
      "": {
        "text": "Müzeden ünlü bir tablo kayboldu. Bu akşam Mavi Vapur'un yüzüncü yıl sergisi açılacak. Limanda iki sandık inceleme için kısa süre bekletiliyor. Asıl tabloyu taşıyanı doğrulayamazsan ikisinin de depolar arası sevki sürecek ve sergi tablosuz açılacak.",
        "opts": [
          {
            "label": "Müzede tabloyu ayırt eden izleri araştır",
            "out": "Koruma görevlisi boş duvarın önünde seni bekliyor. Sana tablonun eski bakım fotoğraflarını ve galerinin hareket kaydını açabiliyor.",
            "art": "dedektif-1-a"
          },
          {
            "label": "Son taşıma işlemini görenlere ulaş",
            "out": "Müzenin gece bekçisi seni avluda karşılıyor. Ayrılmadan önce biri müze içinde, diğeri liman tarafında olmak üzere iki kişiyle konuşabileceğini söylüyor.",
            "art": "dedektif-1-b"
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
            "out": "İlkinde onarım izi yok. İkinci tuvalde yelken biçimi ve eski doku izi fotoğraftakilerle örtüşüyor. Uzman özgün tuvali doğruluyor.",
            "art": "dedektif-son-aaaa"
          },
          {
            "label": "İlk sandığın yüzü uyuştuğu için onu teslim al",
            "out": "İlk sandık müzeye gidiyor; uzman ön yüzün sergi kopyasıyla da örtüştüğünü kayda geçiriyor. İkinci sandığa bakılmadan limandaki bekleme süresi doluyor."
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
            "out": "Salona “eser bulundu” notu ulaşıyor. Koruma görevlisi getirilen resimde özgün tuvalin izini bulamayınca sana kopyayı gösteriyor; ikinci sandık bu arada yola çıkmış."
          }
        ]
      },
      "aba": {
        "text": "Bugünkü mavi kart ile 6 numaralı sergi deposu aynı imzalı kayıtta. Liman sorumlusu doğru sandığın çıkışını durdurabilir, ama tarih üst kısmı görünmeyen bir kopya eski kayda da uyuyor. Orijinal satırın bütününü göndermek için koruma görevlisi hâlâ yanında.",
        "opts": [
          {
            "label": "Tarihi ve imzası görünen kayıtla inceleme iste",
            "out": "Görevli bugünkü kartı sandığın iç teslim kaydıyla eşliyor. Uzman tuvali doğruluyor ve sandığı teslim için ayırıyor."
          },
          {
            "label": "Yalnız depo numarasını bildir, müzede bekle",
            "out": "Liman sorumlusu 6 sayısını hem eski hem yeni kayıt listesinde görüyor. Tam fiş gelmeden iki kaydı ayıramıyor; sandık sevk listesinde kalıyor."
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
            "out": "Görevli güncel sevk kaydında bu kişinin adına rastlamıyor. Yanlış gönderi incelenirken aradığın tuvalin olabileceği diğer sandık yük listesine giriyor."
          }
        ]
      },
      "baa": {
        "text": "Prova takvimi sayesinde elinde sabahki taşıma ve akşamki tanıtım paketi için ayrı saatler var. Sabah müzeden çıkan sandığın teslim alanı 6 numaralı geçici sergi deposu. Tanığın sözüne tek başına dayanmak yerine, saati arşiv uzmanının fişiyle birleştirirsen tablo aynı gün taşınabilir.",
        "opts": [
          {
            "label": "Sabah saatini ve uzman fişini birlikte doğrulat",
            "out": "Liman görevlisi müzedeki 09.20 çıkışına gönderme yapan fişi, uzman da 6 numaralı özgün eser kartını açıyor. İki bilgi de afişsiz sandığın kaydında birleşiyor; uzman eseri doğruluyor."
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
            "out": "Açılışa yetişecek inceleme süresi tüketildi; yine de yanlış akşam kaydını düzelttiriyor, sabah tanığını yeniden dinlemek istiyorsun."
          },
          {
            "label": "Afişli kopyayı yeterli delil diye dosyala",
            "out": "Müze listesinde tablonun tanıtım kopyası olduğu görülüyor. Dosyaya düşülen notla sandığın içindekini doğrulayan kayıt çelişiyor."
          }
        ]
      },
      "bba": {
        "text": "Afişsiz sandığın numarası, bugün aslı için düzenlenen fişe uyuyor. Uzman bunu açılış için olduğu gibi değil, koruma kontrolünden geçirerek teslim alabilir. Liman sorumlusu sevki henüz durdurabiliyor. Kutuyu müzeye geri mi götürürsün, yoksa inceleme bitmeden dışarıdaki kişilere mi gösterirsin?",
        "opts": [
          {
            "label": "Uzmanın teslimiyle sandığı müzeye döndür",
            "out": "Uzman eserin arkasındaki bakım izini onaylıyor. Liman görevlisi resmî teslim kaydını tamamlıyor; asıl tablo müzeye ulaşıyor."
          },
          {
            "label": "Önce basına aç, uzman incelemesini sonraya bırak",
            "out": "Basına gösterilen tuval güvene alınıyor, ancak kalabalık dağıldığında inceleme bitmemiş, teslim formu henüz imzalanmamış."
          }
        ]
      },
      "bbb": {
        "text": "Haber görüntüsü yalnız ön yüzü gösteriyordu. Afişli sandıkta bulunanın sergi kopyası olduğu teyit edildi. Numara ve tarih karşılaştırmasını atladığın için diğer sandığı bugün durduracak dayanak yok. Elindeki görüntüyü yanlış bilginin düzeltilmesinde kullanabilirsin.",
        "opts": [
          {
            "label": "Kopya haberini düzelt, ikinci sandığı aramaya açık bırak",
            "out": "Haber görüntüsünün kökeni dosyada netleşiyor. Bu akşam özgün eser doğrulanamadı, ama aramayı “bulundu” diye kapatmıyorsun."
          },
          {
            "label": "Haber görüntüsünden asıl tablonun bulunduğunu duyur",
            "out": "Uzman görüntüdekinin kopya olduğunu söylüyor. İlk duyuru çoktan yayımlandı; basın için hazırlanan baskı hâlâ masada."
          }
        ]
      },
      "aaaa": {
        "text": "Asıl tuval önünüzde. Biriken nem kenarlardan birini gevşetmiş; uzman, taşıma koşullarını görmeden eserin asılamayacağını söylüyor. Bir yandan da ilk sandığın kartıyla bu sandığın iç fişi uyuşmuyor. Biri şimdi, öbürü müzeye dönünce incelenebilir.",
        "opts": [
          {
            "label": "Tuvalin durumu için uzmanın yanında kal",
            "out": "Uzman, nemin eski mi yeni mi olduğunu ayırmak için çıkışta çekilmiş durum fotoğrafını ister."
          },
          {
            "label": "İki fişin nerede ayrıldığını teslim listesinde bul",
            "out": "Liman listesindeki yanlış başlıkla müzenin ayrı koruma kaydı yan yana gelince hangi evrakın fiili teslimi gösterdiği açığa çıkar."
          }
        ]
      },
      "aaab": {
        "text": "İlk sandığı alan araç müzeye geldi. Açılınca içinden tanıtım kopyası çıktı. Afişsiz ikinci sandık limandan ayrılmış, ama o gece depoya girecek. Elinde hâlâ yelken biçimli onarımı gösteren fotoğraf var. Depo çalışanları bir dosyayı bu gece incelemeye ayırabilecek.",
        "opts": [
          {
            "label": "Bakım fotoğrafını depodaki uzmana yolla",
            "out": "Depo uzmanı fotoğrafı sabahki kabul kontrolü için dosyaya ekler; sandık şimdilik yerinde kalır."
          },
          {
            "label": "Sergi salonunun elindeki kopyayı tekrar açtır",
            "out": "Salon görevlisi yeniden bakınca yelken biçimli onarımın kopyada olmadığını teyit eder. Depoya bildirim gitmez."
          }
        ]
      },
      "aaba": {
        "text": "Kopyanın ayrılmasıyla açılışta duvar boş kaldı. Kapıda bekleyenler ne gördüklerini bilmiyor; salonda ise serginin tarihini anlatan notlar hazır. Müze yöneticisi kısa bir karmaşa pahasına bilginin kesin olduğu kadarını vermene izin veriyor.",
        "opts": [
          {
            "label": "Kopyayı tarih notlarıyla birlikte açıkça etiketle",
            "out": "Kopyanın önüne “tanıtım baskısı” etiketi konur; Mavi Vapur'un aslına ait yer boş kalır."
          },
          {
            "label": "Bu gece kopyayı indirt, ertesi günün arama dosyasını hazırla",
            "out": "Sergi salonunda kopya da vitrine girmez. Vardiya değişmeden görselin neden özgünlük kanıtı olmadığını iç dosyaya eklersin."
          }
        ]
      },
      "aabb": {
        "text": "“Eser bulundu” diye salonu hazırlayanlar müze yöneticisinden kesin bilgi istiyor. Koruma uzmanı tanıtım kopyasını elinde tutuyor; özgün tuval için yeni kanıtın yok. En azından yanlış kararın nereden çıktığını kayda geçirebilirsin.",
        "opts": [
          {
            "label": "Yanlış duyuruyu geri çek ve kullanılan fotoğrafı göster",
            "out": "Yönetici imzayı gösteren görüntüyü dosyaya alır, duyurunun düzeltilmesini ister."
          },
          {
            "label": "Yanılgının kaynağını belirtmeden dosyayı yönetime bırak",
            "out": "Uzman kopyayı salondan çıkarır; ilk kararın dayanağı teslim notlarında yer almaz."
          }
        ]
      },
      "abaa": {
        "text": "Tarihli fiş doğru sandığı ayırdı. Kabul sırasında koruma görevlisi taşıma izine bakmak istiyor, açılış sorumlusu ise davetlilere kesin saat verme baskısı altında. Eser artık kayıp değil; mesele doğrulanan eserin doğru durumda teslimi.",
        "opts": [
          {
            "label": "Geliş ve çıkış durum raporlarını uzmanla karşılaştır",
            "out": "İki durumda da aynı eski iz görülür; taşıma gecesi oluşmuş yeni bir hasar saptanmaz. Yine de raporun ziyaretçiye nasıl yansıtılacağına karar vermek gerekir."
          },
          {
            "label": "Açılış saati açıklanmadan önce teslim kaydını tamamlat",
            "out": "Kesinlik sağlanana kadar program ertelenir; asıl tablo koruma odasında kalır."
          }
        ]
      },
      "abab": {
        "text": "Tek başına “6” sayısı yanlış kayıtta da geçiyor. Bekleme süresi doldu, ama bugün kullanılan mavi kartın tam fişi hâlâ elinde. Bir yandan benzer numaralı eski kaydın hangi dosyadan geldiğini açıklaman isteniyor.",
        "opts": [
          {
            "label": "Belgenin bütününü depoya gönder, uzman kontrolü talep et",
            "out": "Tam makbuz ertesi sabahın ilk kabulüne yetişir ve iki “6” kaydı ayrılır."
          },
          {
            "label": "Eski dosyanın listesinden ikinci bir numara iste",
            "out": "Arşiv eski ödünç defterini getirir, ancak bu belgenin yeni sevkle hiçbir bağı çıkmaz."
          }
        ]
      },
      "abba": {
        "text": "Eski koleksiyoncunun dosyayla ilgisi olmadığı net. Arşiv kapanırken bugüne ait tek imzalı kaydın hangi masa tarafından tutulduğunu araştırabilir ya da teslim saatini bilen çerçeve görevlisinin ifadesini dosyaya alabilirsin. İkisi aynı şeyi çözecek gibi görünmüyor.",
        "opts": [
          {
            "label": "Bugünkü bakım kaydının sorumlusuna ulaş",
            "out": "Görevli kopya ve asıl için ayrı kabul belgesi tutulduğunu doğrular, fakat kapalı arşivden tam belgeyi sabah çıkarabilecektir."
          },
          {
            "label": "Çerçeve görevlisine ilk çıkış saatini tek başına sordur",
            "out": "Çerçeve görevlisi sabah provasını hatırlar ama sandığın içini görmediğini özellikle not ettirir."
          }
        ]
      },
      "abbb": {
        "text": "Yanlış sandığın açıldığı kayıtlı. Görevli eski koleksiyoncu adını güncel kayda yazmadan önce tutanağı sana uzatıyor. Kayıt kesinleşmeden hatanı düzeltebilir ya da durdurma isteğinin dayanağını değiştirmeden bırakabilirsin.",
        "opts": [
          {
            "label": "Durdurma isteğini geri al, eski belgenin tarihini işaretle",
            "out": "Görevli yanlış bağlantıyı ayırır. Liman kaydı bugünkü iki sandık için de yeniden taranmak üzere açık tutulur."
          },
          {
            "label": "Eski adı dosyanın ana bağlantısı olarak bırak",
            "out": "Güncel satırda o isim bulunamadığı için görevli araştırma isteğini kanıtsız olarak kapatır."
          }
        ]
      },
      "baaa": {
        "text": "Saat ve koruma fişi aynı sandığı gösteriyor. Uzman, tuvali teslim almadan önce tanıkların adlarına gerek olmadığını, yalnız saat ve kayıt eşleşmesinin açıklanabileceğini söylüyor. Fakat sergi koordinatörü daha ikna edici olsun diye özellikle gece bekçisinin adını açılış notuna koymak istiyor.",
        "opts": [
          {
            "label": "Açılış notuna yalnız doğrulanan saatleri ve eser kaydını geçir",
            "out": "Müze, kişisel isim kullanmadan düzeltilen sevk sırasını açıklamaya hazır hale gelir."
          },
          {
            "label": "Bekçinin anlatımını ayrı bir ses kaydı olarak belgeye eklemek için bekle",
            "out": "Bekçi ifadesinin olduğu gibi korunmasını ister. Açılışa yetişecek sergileme süresi bu arada tamamlanır."
          }
        ]
      },
      "baab": {
        "text": "Akşamki sandıktan kopya çıktı. Sabah saatini not etmiştin fakat limana teyit için göndermedin. Tek bir gecikmiş görüşme yapabiliyorsun: prova başlangıcını kayda geçiren kişi ya da afişli paketi taşıyan görevli.",
        "opts": [
          {
            "label": "Sabah provasının giriş kaydını iste",
            "out": "Sergi koordinatörü sabahı gösteren saat kaydını doğrular, depodaki uzman ertesi gün bu saate uyan sandığı ayırır."
          },
          {
            "label": "Afişli paketin akşam teslimini yeniden doğrulat",
            "out": "Akşam teslimi evrakı tutarlıdır, fakat aynı tanıtım kopyasını anlatır."
          }
        ]
      },
      "baba": {
        "text": "Eksik tutanağı kabul ettin. Vardiya değişirken tanığın sabah gördüğünü kendi kelimeleriyle anlatmasına izin verebilirsin. Alternatif olarak, kişiye tekrar ulaşmadan prova takvimi ve kapı çıkış kaydını birlikte isteyebilirsin.",
        "opts": [
          {
            "label": "Sabah tanığını yeniden dinle, önceki ifadeyi de sakla",
            "out": "Tanık ilk örtüyü gördüğünü, sandığı bekçinin gördüğünü söyler. İki ifade artık ayrı. Depo vardiyası kapanmadan yalnız bir bilgiyi teslim fişindeki satırla eşleştirebilecek."
          },
          {
            "label": "Takvimle kapı kayıtlarının aynı saati gösterip göstermediğine bak",
            "out": "Kayıtlar sabah taşımasına dönüş sağlayacak zamanı gösterir, ancak hangi sandık içeriğini taşıdığını açıklamaz."
          }
        ]
      },
      "babb": {
        "text": "Kopyayı delil diye yazdığın tutanakta sabah taşımasına yer yok. Danışmadaki görevli, dosyayı bırakmadan önce bu yanlışı görünür şekilde düzeltebileceğini söylüyor. İlk kaydı yok saymak, gece vardiyasının senin bıraktığın yanlışa devam etmesi demek.",
        "opts": [
          {
            "label": "Kopyanın neden kanıt olmadığını bir ek tutanakta açıkla",
            "out": "İki belge aynı dosyada kalır; vardiya ilk yorumun nereden geldiğini ve niçin geçersiz olduğunu görebilir."
          },
          {
            "label": "Yanlış çıkış kaydını düzeltmeden vardiyayı devret",
            "out": "Sonraki ekip dosyada özgün esere ilişkin bir kayıt açılmadığını fark etmek için akşam paketini baştan inceler."
          }
        ]
      },
      "bbaa": {
        "text": "Uzman özgün tuvali doğruladı; teslimi resmen tamamladınız. Açılışa kalan sürede tabloyu yerine asacak ekip hazır. Sergi küratörü, açıklamada bu taşınmanın “hırsızlık” mı yoksa kayıt karışıklığı mı olduğuna dair kesinlik olmadığına dikkat çekiyor.",
        "opts": [
          {
            "label": "Bulunan tabloyu sergile, olayın nedenini açık soru olarak bırak",
            "out": "Koruma onayı verilen tablo asılır; sergi notunda yalnız nerede ve nasıl doğrulandığı yazılıdır."
          },
          {
            "label": "Olay kaydının bağımsız incelemesi tamamlanana dek tanıtımı durdur",
            "out": "Sergi notları ve özgün tablo koruma altında tutulur; müze bu akşam özel açılış yapmaz."
          }
        ]
      },
      "bbab": {
        "text": "Basına erken gösterim inceleme akışını dağıttı. Uzman özgün tuvali güvene aldı fakat fotoğraflar dolaşımda, bir kısmı tanıtım kopyasına ait. Akşam açıklamasında görüntülerin nereden geldiğini ayırabilir ya da açıklamayı hazır rapora kadar erteleyebilirsin.",
        "opts": [
          {
            "label": "Basınla konuşanların çekim yerlerini saatleriyle ayır",
            "out": "Bir fotoğrafın eski tanıtımdan, diğerinin limandaki yeni inceleme alanından olduğu belirlenir. Çelişen başlıklardan biri için ek belge gerekir."
          },
          {
            "label": "Kesin durum açıklaması hazır olana kadar açıklamayı ertele",
            "out": "Müze yalnız eserin uzman gözetiminde olduğunu ve açılışın ertelendiğini duyurur."
          }
        ]
      },
      "bbba": {
        "text": "Kopya haberini düzelttin. Gönderilen haber görselinin yer ve saati özgün tabloyu kanıtlamıyor, ama kopyanın hangi sevkten çıktığını doğrulayabilir. Gece vardiyasına bir dosya bırakacaksın.",
        "opts": [
          {
            "label": "Kopyanın sevkini dışlayacak saatli kaydı bırak",
            "out": "Nöbet ekibi kopya sandığını bir daha incelemek zorunda kalmaz; yeni depoya açık bir arama notu iletilir."
          },
          {
            "label": "Haber görselini yalnız tanıtım arşivine kaldır",
            "out": "Yanlış haber silinir ama kopyanın sevk bilgisi arama dosyasına gitmez."
          }
        ]
      },
      "bbbb": {
        "text": "Yanlış “bulundu” haberi yayılmış, uzman kopyayı belirlemiş. Basın masasındaki hazır baskının önünde bir kararın kaldı: yanlışı canlı yayına yetişen net bir cümleyle düzeltmek ya da etkinliği doğru eser bulunmuş gibi sürdürmeye çalışmak.",
        "opts": [
          {
            "label": "Yayında tanıtım baskısı olduğunu açıkça söyle",
            "out": "Düzeltme duyulur; kopya kaldırılır ve aramanın sürdüğü belirtilir."
          },
          {
            "label": "Baskının özgün olduğunda ısrar et",
            "out": "Müze müdürü sonradan yayını keser ve önceden hazırlanan duyuruyu geri çeker."
          }
        ]
      },
      "aaaaa": {
        "text": "Çıkıştaki fotoğrafta nem izi yok. Uzman şimdilik tabloyu dikleştirmiyor ve asılı halde taşımanın güvenli olmayacağını söylüyor. Eser güvende; şimdi açık kalacak salona ziyaretçilere ne göstermeyi kabul edeceğin önemli.",
        "opts": [
          {
            "label": "Açılışı açıkla, tabloyu korumaya aldır ve boş yeri koru",
            "out": "Uzman eseri koşulları denetlenebilen odaya teslim alır; boş duvarın yanında kısa açıklama asılır."
          },
          {
            "label": "Küratörle yalnız arşiv fotoğraflarından oluşan açılışı planla",
            "out": "Tabloya dokunulmaz; küratör sergiyi koruma sürecini anlatan, fotoğrafla özgün eseri açıkça ayıran geçici bir gösterime dönüştürür."
          }
        ]
      },
      "abaaa": {
        "text": "Eserin sergilenmesine engel yok. Ama hatalı sevk fişinin ilk kopyasında, şimdi açılışı koordine eden kişinin adı var. İmza, bir belgeyi teslim aldığını gösteriyor; hatayı yaptığını değil.",
        "opts": [
          {
            "label": "Özgün eseri açılışa yetiştir, hatalı sevkin yorumunu ertele",
            "out": "İmzalı asıl belge ile hatalı fotokopi ayrı saklanır; açıklamada yalnız doğrulanan teslim sırası yer alır."
          },
          {
            "label": "Teslim imzasını sorumlu ilan etmek için kullan",
            "out": "Tablo salona ulaşır, fakat görevli kendi adının açıklamada geçmesini duyunca itiraz eder; açıklama çekilir."
          }
        ]
      },
      "babaa": {
        "text": "Depo görevlisi iki sabah paketini hatırlıyor: biri 09.20 çıkışlı, diğeri öğlen hazırlanan. Tanığın prova çanını duyması tutanağında, fakat öğle paketiyle aynı nakliye firmasının adı geçiyor.",
        "opts": [
          {
            "label": "Tanığın prova çanını eşleştiren saat kaydını gönder",
            "out": "Depo uzmanı sabah paketini ayırır. Uzman açınca özgün tuvalin onarımını görür."
          },
          {
            "label": "Yalnız iki paketteki ortak şirket adını dosyaya geçir",
            "out": "İsim iki pakette de olduğu için depo görevlisi hangisini ayıracağını belirleyemez."
          }
        ]
      },
      "bbaba": {
        "text": "Dolaşımdaki yanlış fotoğraf açıkça tanıtım kopyasına ait. Liman çekimi ise doğru eserin uzman yanında bulunduğunu gösteriyor; görüntü teslim belgesinin yerini tutmuyor. Basın bir fotoğrafın yanında kesin durum cümlesi istiyor.",
        "opts": [
          {
            "label": "Düzeltmeye uzman teyidini ve incelemenin sürdüğünü yaz",
            "out": "Basın yanlış görüntüyü değiştirir. Açıklama, eserin güvende olduğunu ama açılışa hazır olmadığını doğru biçimde ayırır."
          },
          {
            "label": "Liman fotoğrafını teslimin bittiği izlenimiyle yayınlat",
            "out": "Uzman fotoğrafın yalnız inceleme anını gösterdiğini canlı açıklamada düzeltir; açılış tekrar ertelenir."
          }
        ]
      }
    },
    "endings": {
      "aaaaaa": {
        "title": "Kurtarılan Tuval, Ertelenen Sergi",
        "place": "Liman koruma odası",
        "scene": "Eserin aslı bulundu ve yeni hasara uğramadan teslim edildi. Ziyaretçiler bu akşam boş yeri gördü. Sergiye değil, tuvale öncelik verdin.",
        "verdict": "cost"
      },
      "aaaaab": {
        "title": "Önce Hikâyesi",
        "place": "Müzenin küçük sergi salonu",
        "scene": "Ziyaretçiler Mavi Vapur'un kendisini değil, bakım fotoğrafını ve iki sandığın ayrıldığı kaydı gördü. Tuval güvene alındı; açılış, planlanan sergi olmadan da bir anlama kavuştu.",
        "verdict": "success"
      },
      "aaaab": {
        "title": "Yerine Dönen İsim",
        "place": "Müze teslim masası",
        "scene": "Açılış salonunda tablonun yeri boş kaldı. Alt kattaysa Mavi Vapur doğru adı ve saatiyle teslim alındı. Kaydın nerede saptığını gösterdin; tuvalin durum raporu tamamlanmadan sergilenmeyecek.",
        "verdict": "cost"
      },
      "aaaba": {
        "title": "Geceye Kalan Tuval",
        "place": "Bölge deposunun kabul odası",
        "scene": "Ertesi sabah sandık açıldığında aynı onarım çizgisi çıkar. Eseri buldun, ama yanlış ilk teslim yüzünden açılış gecesi kaybedildi.",
        "verdict": "cost"
      },
      "aaabb": {
        "title": "Bir Sandığa İki Kez Bakmak",
        "place": "Müze hazırlık odası",
        "scene": "Aynı kopyayı ikinci kez elemiş oldun. Bu sırada ikinci sandık bölge kabulünde kayıt sırasına girdi; özgün eserin yeri dosyada hâlâ doğrulanmadı.",
        "verdict": "failure"
      },
      "aabaa": {
        "title": "Boş Duvarın Rehberi",
        "place": "Serginin giriş salonu",
        "scene": "İlk ziyaretçi neden iki ayrı etiket olduğunu sorunca rehber asıl tablonun henüz bulunmadığını anlatır. Sergi açıldı; dosya kapanmadı.",
        "verdict": "cost"
      },
      "aabab": {
        "title": "Sabah Ekibine Bir Not",
        "place": "Koruma arşivi",
        "scene": "Yeni ekip, açık bıraktığın not sayesinde aramaya doğru soruyla başlar: “Tuvalin arkası nerede doğrulandı?” Açılış iptal edildi, ama yanlış eser ilan edilmedi.",
        "verdict": "cost"
      },
      "aabba": {
        "title": "Açık Düzeltme",
        "place": "Müze duyuru panosu",
        "scene": "Kapıdaki eski duyurunun yerine özgün eserin henüz bulunmadığı yazıldı. Kopya sergilenmedi; güveni onarmak için ilk adımı attın, fakat davayı çözemedin.",
        "verdict": "cost"
      },
      "aabbb": {
        "title": "İmzasız Açıklama",
        "place": "Müze yönetim odası",
        "scene": "Ertesi vardiya hangi görüntünün yanlış eşleşmeye yol açtığını yeniden araştırmak zorunda kaldı. Kayıp tuval bulunmadı ve arama gereksiz yere aynı fotoğrafa döndü.",
        "verdict": "failure"
      },
      "abaaaa": {
        "title": "Mavi Fiş, Açık Dosya",
        "place": "Müze sergi salonu",
        "scene": "Mavi Vapur açılışa yetişti. Tablonun niçin yanlış sandıkla ilişkilendiğini başka bir incelemeye bıraktın. Bir imza, sahibinin söylemediği bir şeyi anlatmakta kullanılmadı.",
        "verdict": "success"
      },
      "abaaab": {
        "title": "Eser Döndü, İtham Kaldı",
        "place": "Müze toplantı odası",
        "scene": "Asıl tablo duvara asıldı ama açılışın son konuşması iptal edildi. Teslim imzasını kanıtlayamayacağı bir suçlamaya çevirdin; müze yanlış açıklamayı düzeltmek zorunda kaldı.",
        "verdict": "cost"
      },
      "abaab": {
        "title": "Saati Değişen Açılış",
        "place": "Müze koruma odası",
        "scene": "Fişle bulduğun eser güvenli biçimde müzeye döndü. Konuklar bu akşam yalnız vitrindeki hazırlık notlarını gördü; tablonun sergilenmesi rapor sonrasına kaldı.",
        "verdict": "cost"
      },
      "ababa": {
        "title": "Gecikmiş Tam Fiş",
        "place": "Bölge deposu",
        "scene": "Depo uzmanı imzalı satırı izleyip eseri ikinci sandıkta doğruladı. Tablo döndü, fakat tek sayıya güvendiğin ilk dakika yüzünden açılış onsuz yapıldı.",
        "verdict": "cost"
      },
      "ababb": {
        "title": "Dosya Geçmişe Takıldı",
        "place": "Eski ödünç arşivi",
        "scene": "Bir başka eski numara öğrenmek bugünkü sandığı ayırmadı. Vardiya değiştiğinde yeni depoda hangi eserin aranacağı hâlâ belirsizdi.",
        "verdict": "failure"
      },
      "abbaa": {
        "title": "Arama Emrindeki Yeni Satır",
        "place": "Müze arşivi",
        "scene": "Soru artık eski bir koleksiyoncunun nerede olduğu değil, bugünkü iki belgenin nasıl ayrıldığı. Kimse yanlış yere suçlanmadı; eser ilk gecede bulunmadı.",
        "verdict": "cost"
      },
      "abbab": {
        "title": "Tanığın Bildiği Kadar",
        "place": "Müzenin taş avlusu",
        "scene": "İlk doğru zaman bilgisi dosyada kaldı. O bilgi hareketi açıklıyor, eserin kimliğini değil. Sabah ekibi artık bir tanıkla, ama henüz bir tablo olmadan başlayacak.",
        "verdict": "cost"
      },
      "abbba": {
        "title": "Tutanakta Bir Çizgi",
        "place": "Liman nöbet masası",
        "scene": "Eski koleksiyoncuya ilişkin yanlış yorum kalıcı kayda girmedi. Açılışa tablo yetişmedi; sabah araması yeni yük kaydından başlatıldı.",
        "verdict": "cost"
      },
      "abbbb": {
        "title": "Yanlış Adres",
        "place": "Liman sevk odası",
        "scene": "Beş yıl önceki ödünç listesine bakılırken doğru sandık başka bir depoya ulaştı. Güncel kanıt toplanmadı; ne eser bulundu ne dosyadaki isim olayı açıkladı.",
        "verdict": "failure"
      },
      "baaaa": {
        "title": "09.20, Son Nokta",
        "place": "Sergi salonu",
        "scene": "Kapılar açılırken özgün tuval duvarda, altındaki kısa notta ise yanlış sandığın hangi kayıt farkıyla elendiği yazılıdır. İki tanık da söylemediği bir sözle anılmadı.",
        "verdict": "success"
      },
      "baaab": {
        "title": "Ertesi Akşama Kalan Alkış",
        "place": "Sergi salonunun hazırlık kapısı",
        "scene": "İki ifadenin doğru kapsamı korundu ve asıl tablo müzede kaldı. Açılışta tablo yerine teslim tutanağının bir kopyası gösterildi; eser ertesi gün asıldı.",
        "verdict": "cost"
      },
      "baaba": {
        "title": "Dünkü Doğru Saat",
        "place": "Bölge deposunun inceleme masası",
        "scene": "Doğru saati kayda geçirmekte geciktin. Sabah bulunan onarım izi özgün eseri geri getirdi, ama açılış gecesinin boş duvarı değiştirilmedi.",
        "verdict": "cost"
      },
      "baabb": {
        "title": "Akşamın Doğru Cevabı",
        "place": "Liman kabul noktası",
        "scene": "Yanlış soruya kusursuz bir cevap aldın. Akşamki paket tanıtım içindi. Sabah gönderisini ayıracak kayıt istenmedi; tuval bulunmadan liman kapandı.",
        "verdict": "failure"
      },
      "babaaa": {
        "title": "Sabahın İkinci Şansı",
        "place": "Bölge deposunun koruma tezgâhı",
        "scene": "Tablo ertesi gün mühürlü kabulde bulundu. Açılış gecesine yetişmedi ve ilk hatan kayıtta kaldı; onu örtmek yerine tanıkları ayırmak eseri geri getirdi.",
        "verdict": "cost"
      },
      "babaab": {
        "title": "İki Kutuda Aynı Ad",
        "place": "Bölge deposu giriş fihristi",
        "scene": "Sabahı ve akşamı ayırdın ama son belgede doğru paketi ayıran saati kullanmadın. Arama yeni günde de açık, özgün tuval hâlâ doğrulanmadı.",
        "verdict": "failure"
      },
      "babab": {
        "title": "Sabaha Bırakılan Çapraz Kontrol",
        "place": "Sergi sahnesinin kulisi",
        "scene": "İki bağımsız belge aynı çıkışa işaret etti. Bir sabah randevusu ayarlandı, ama hangi sandığın ayrılacağına dair kesin talimat çıkmadı. Açılış iptal edildi.",
        "verdict": "cost"
      },
      "babba": {
        "title": "Düzeltilen Yanılgı",
        "place": "Müze danışması",
        "scene": "Kurtardığın şey tablo değil, aramanın güvenilirliği oldu. Sabahki sevk hâlâ bulunamadı ama ilk tutanak artık kopyayı özgün eser diye göstermiyor.",
        "verdict": "cost"
      },
      "babbb": {
        "title": "Aynı Yanlışı İki Ekip",
        "place": "Sergi hazırlık odası",
        "scene": "Ertesi sabah ilk soru yine tanıtım kopyasının kimliği oldu. Bu sırada kullanılabilecek sabah tanığına ulaşılamadı; dava sonraki vardiyaya eksik geçti.",
        "verdict": "failure"
      },
      "bbaaa": {
        "title": "Afişsiz Sandığın Ardından",
        "place": "Müzenin Mavi Vapur salonu",
        "scene": "Örtü kalktığında ziyaretçiler asıl Mavi Vapur'u gördü. Eseri buldun. Kayboluşun nedeni, suçlu uydurulmadan ayrı incelemeye bırakıldı.",
        "verdict": "success"
      },
      "bbaab": {
        "title": "Kapalı Salon, Açık Dosya",
        "place": "Müze mal kabulü",
        "scene": "Doğru sandığı bulup özgün eseri teslim aldın. Ancak müze kamuya açıklamayı doğrulanmış olay kaydına bağladığı için konuklar tabloyu o gece göremedi.",
        "verdict": "cost"
      },
      "bbabaa": {
        "title": "İki Fotoğrafın Gerçeği",
        "place": "Müzenin basın odası",
        "scene": "Ziyaretçiler tanıtım kopyasıyla bulunan tuvali karıştırmadı. Eser güvende, açılış ertesi güne kaldı. İkinci açıklama ilk acele kararın zararını büyütmedi.",
        "verdict": "cost"
      },
      "bbabab": {
        "title": "Teslim Olmadan Çekilen Kare",
        "place": "Sergi salonunun kapısı",
        "scene": "Eser kaybolmadı ama kamuya iki kez yanlış kesinlik verildi. Müze kapıları açmadan üçüncü bir düzeltme yayımladı; inceleme gecenin sonuna kaldı.",
        "verdict": "failure"
      },
      "bbabb": {
        "title": "Örtüsü Kalkan Tek Şey",
        "place": "Müzenin koruma odası",
        "scene": "Tablo bulundu ama henüz halka gösterilmedi. Vitrine yanlış bir fotoğraf girmedi; bu akşam salona gelenler yalnız erteleme duyurusunu gördü.",
        "verdict": "cost"
      },
      "bbbaa": {
        "title": "İkinci Sandığa Açık Bir İz",
        "place": "Sergi danışması",
        "scene": "Özgün tablo açılışa yetişmedi. Sabah ekipleri aynı kopyanın peşine düşmeden ikinci sevki arayacak; bunun nedeni, bıraktığın saatli kaydın neyi kanıtladığının açık olması.",
        "verdict": "cost"
      },
      "bbbab": {
        "title": "Sessizce Silinen Bir Görsel",
        "place": "Haber panosunun önü",
        "scene": "Kamuya dönük yanlış içerik düzeltildi; depoya arama emri ulaşmadı. Gece vardiyası eski görüntüyü dosyada görmeyince aynı kopyayı yeniden sorguladı.",
        "verdict": "failure"
      },
      "bbbba": {
        "title": "Mikrofon Önünde Düzeltme",
        "place": "Sergi girişindeki basın alanı",
        "scene": "İlk haberi geri aldın. Bu, eseri zamanında bulmaya yetmedi; ancak ziyaretçiler kopyayla özgün tablo arasında yanıltılmadan ayrıldı.",
        "verdict": "cost"
      },
      "bbbbb": {
        "title": "Kopyanın Açılışı",
        "place": "Basın masasının önü",
        "scene": "Basın masasında yalnız tanıtım baskısı kaldı, duvardaki yer boştu. Asıl tablo bu akşam bulunmadı ve yanlış haberi müze düzeltmek zorunda kaldı.",
        "verdict": "failure",
        "art": "dedektif-son-bbbb"
      }
    }
  },
  "kedi": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Müzeyyen Hanım’ın bembeyaz kedisi Pamuk kayıp. Fotoğrafta onu diğer beyaz kedilerden ayıran iki şey var: sağ kulağındaki küçük çentik ve içine ev numarası işlenmiş mavi tasma. Balıkçı iskelede beyaz bir kuyruk gördüğünü söylüyor. Simitçi çay bahçesinden tanıdık bir miyav duymuş. Vapur şimdi kalkacak; çarşı kepenklerini kapatmadan bir saatten az kaldı.",
        "opts": [
          {
            "label": "Vapura bin, beyaz kediyi yakından gör",
            "out": "Kapı arkanızdan kapanıyor. Beyaz kedi güvertenin öbür ucundaki bankın altına giriyor.",
            "art": "kedi-1-a"
          },
          {
            "label": "Karada kal, çay bahçesindeki sesi izle",
            "out": "Bahçeye girerken çatıda mavi bir şey parlıyor. Yerde, dükkânlara canlı balık taşıyan son kamyonet duruyor.",
            "art": "kedi-1-b"
          }
        ]
      },
      "a": {
        "text": "Güvertedeki beyaz kedinin kulağına bakabileceğin tek yer bankın oturduğun taraftaki boşluğu. Bir yolcu da telefonunda az önce iskelede çektiği bir kareyi sana göstermek istiyor. Karşıya varınca vapur hemen geri kalkmayacak; karadaki birine neye bakacağını şimdi söyleyebilirsin.",
        "opts": [
          {
            "label": "Kulağını gör, sonra kesin bilgiyle haber ver",
            "out": "Kedinin iki kulağı da sağlam; Pamuk değil. İskeleye dönmek yerine orada araştıran komşulara bilgi verebilirsin."
          },
          {
            "label": "Yolcunun iskele fotoğrafını incele",
            "out": "Fotoğrafın önünde vapura giren beyaz kedi, arka planda ise mavi tasmalı ikinci kedi görünüyor. Arkadaki kediye ait yer işaretini seçmek gerek."
          }
        ]
      },
      "b": {
        "text": "Çatıdaki kedi sesini duyunca başını çeviriyor. Sağ kulağındaki çentik görünüyor. Kapalı bahçenin içindeki merdiven restorasyon yüzünden kullanılmıyor. Bahçe sahibi arka avluyu açabilir; aşağıdaki açık kasanın şoförü de kalkmak üzere.",
        "opts": [
          {
            "label": "Bahçe sahibine arka avluyu açtır",
            "out": "Arka avludan Pamuk’un sana baktığını görüyorsun. O sırada kapıdaki boş kasalar kaldırılmaya başlıyor."
          },
          {
            "label": "Şoföre kediyi gösterip beklemesini iste",
            "out": "Şoför kasayı boşaltmayı durduruyor. Pamuk, çatının kenarından kasaya iniyor ve örtünün altına saklanıyor."
          }
        ]
      },
      "aa": {
        "text": "Simitçi telefonda. Önünde bahçenin açık kamerası var ama görüntü bulanık. Vapurda gördüğün beyaz kedinin kaderine değil, Pamuk’un tasmasına ve kulağına bakması için ne söyleyeceksin? Pamuk’un sahibi evdeki örtüyü getirebilir; ona da tek mesajlık vaktin var.",
        "opts": [
          {
            "label": "Simitçiye sağ kulak ve mavi tasma tarifini ver",
            "out": "Simitçi çay bahçesinin arka basamağında doğru kediyi seçiyor. Ona yaklaşmadan bahçe sahibine haber veriyor."
          },
          {
            "label": "Müzeyyen Hanım’ı yanlış alarmdan haberdar et, örtüyü iskeleye iste",
            "out": "Müzeyyen Hanım örtüyle vapur çıkışına gidiyor. Bahçenin kamera görüntüsünü kimse kontrol etmiyor."
          }
        ]
      },
      "ab": {
        "text": "Fotoğrafta mavi tasmanın arkasında ters çevrilmiş iki yeşil sandalye ve bir kırmızı servis lambası var. Müzeyyen Hanım sandalye yığınını çay bahçesinden tanıyor. Balıkçı ise aynı renk lambanın karşı iskelede de olduğunu söylüyor. Fotoğrafı ona yollarsan sabit parçaları karşılaştırabilir.",
        "opts": [
          {
            "label": "Kareyi Müzeyyen Hanım’a yolla, iki işareti de doğrulat",
            "out": "Bahçe sahibi sandalyeleri kendi arka avlusunda doğruluyor. Fotoğraftaki saatle son kamyonetin kalkışı arasında birkaç dakika var."
          },
          {
            "label": "Kırmızı lambayı esas al, karşı iskeleyi kontrol et",
            "out": "Karşı iskelede aynı lamba var ama sandalyeler metal; fotoğraftaki yer burası değil. Geri dönüş seferi akşam aralığına giriyor."
          }
        ]
      },
      "ba": {
        "text": "Bahçe sahibi avlunun içinde kalmana izin veriyor. Pamuk senin sesine tepki veriyor ama kasalar yere her indiğinde geri çekiliyor. Kapıdan geçen şoför kasalarını balık haline götürecek; Müzeyyen Hanım beş dakika uzakta.",
        "opts": [
          {
            "label": "Avluyu sessiz tutup Müzeyyen Hanım’ın gelmesini bekle",
            "out": "Son boş kasa dışarı alınıyor. Sessizlik olunca Pamuk aşağıdaki minderin yanına iniyor."
          },
          {
            "label": "Pamuk gözden kaybolmadan ona doğru seslen",
            "out": "Kedi ilk sesi duyunca eğiliyor, ikinci sesle kasaların arkasına atlıyor. Şoför açık kasada bir hareket gördüğünü söylüyor."
          }
        ]
      },
      "bb": {
        "text": "Pamuk örtünün altında; şoför buna emin. Fare korkusu yüzünden kediyi orada gece boyu tutamaz. Arka avluyu açık tutmak çok kolay, ama kepenk gürültüsünde Pamuk kasadan kendi çıkmayabilir. Veteriner kliniği son kabulü almak üzere.",
        "opts": [
          {
            "label": "Şoförden avlunun dibinde motoru kapatıp beklemesini iste",
            "out": "Kamyonet sessizce duruyor. Bahçe sahibi avlunun kapısını açık tutuyor; Pamuk örtünün altından dışarı bakıyor."
          },
          {
            "label": "Şoförle kliniğe geçip taşıma kutusu iste",
            "out": "Klinik görevlisi son müşterisini uğurlarken içeriye boş bir kutu alıyor. Pamuk kasada duruyor ama sahibinin bilgisi olmadan teslim edilmeyecek."
          }
        ]
      },
      "aaa": {
        "text": "Komşun kediyi gördü ama elinde tanıdık bir şey yok. Kedi avlunun içine sığınmış. Sessiz girişin bahçe tarafında olduğunu öğrendin; vapur kapısındaki kalabalık ikinci yolu dolduruyor.",
        "opts": [
          {
            "label": "Müzeyyen Hanım’ı sessiz avlu girişine yönlendir",
            "out": "Örtüyü yere serince Pamuk kendi adımlarıyla aşağı geliyor."
          },
          {
            "label": "Simitçiye Pamuk’u iskeleye getirmesini söyle",
            "out": "Kalabalık dağılmadan Pamuk yerinden ayrılmıyor. Simitçi avluyu kapatıp gece boyunca orada kalmasına izin istiyor."
          }
        ]
      },
      "aab": {
        "text": "Sahibi vapur çıkışında bekliyor. Bahçe kapanıyor ama anahtarı olan kişi balıkçıya komşu. Vapur görevlisi de bulduğun beyaz kedi için bir sahip duyurusu açabilir; iki arama karışabilir.",
        "opts": [
          {
            "label": "Örtüyü bahçeye götürmesini ve anahtarı istemesini söyle",
            "out": "Bahçe açılıyor; içeride Pamuk’un tasmadaki numarası okunuyor ama kendisi yüksek bir köşede kalıyor."
          },
          {
            "label": "İskele anonsu yaptır, beyaz kedi görüldüğünü belirt",
            "out": "Birisi vapur kedisinin fotoğrafını yeni görülme diye paylaşıyor. Mahalle yanlış görüntünün peşinden dağılıyor."
          }
        ]
      },
      "aba": {
        "text": "Bahçe sahibi fotoğrafın saatinde kasaların yüklenmediğini söylüyor. Şoför ise son kasanın üzerinden mavinin parladığını gördüğünü hatırlıyor; o kasayı hâlâ çarşının arka kapısında tutuyor. Avlu tekrar kapatılmak üzere.",
        "opts": [
          {
            "label": "Şoförden arka kapıdaki tek kasayı birlikte kontrol etmesini iste",
            "out": "Kasanın içinde mavi tasma kıvrılıyor. Müzeyyen Hanım’ı kamerayla aradığında Pamuk sesine dönüyor."
          },
          {
            "label": "Sadece fotoğraftaki avluyu yeniden arat",
            "out": "Sandalyelerin altında boş mama kabı var; kedi yok. Şoför kasayı kontrol etmeden kalkıyor."
          }
        ]
      },
      "abb": {
        "text": "Geri dönemiyorsun. Karşı iskele görevlisi, bahçenin eski kapanış fotoğrafını paylaşan mahalle hesabını biliyor. Bir taksi seni iskeleye götürebilir ama arka avlu o zamana dek kilitli olacak.",
        "opts": [
          {
            "label": "Yerini ve fotoğrafın tam karesini mahalle grubuna bırak",
            "out": "Arka avluda çekilen güncel bir kare geliyor. Bahçe sahibi Pamuk’u gece için içeride tutuyor; sen hâlâ karşıdasın."
          },
          {
            "label": "Kırmızı lambanın çevresinde aramayı sürdür",
            "out": "Lamba sönüyor. Çektiğin karede yalnızca boş iskele ve metal sandalyeler kalıyor."
          }
        ]
      },
      "baa": {
        "text": "Pamuk minderin dibinde, sahibi dış kapıda. Bahçe sahibi kepengi yavaşça indirebilir ama avlu kapısında çalışanların giriş çıkışı sürüyor. Eve açılan yan geçit sessiz, ana cadde kısa ama kalabalık.",
        "opts": [
          {
            "label": "Müzeyyen Hanım’la sessiz yan geçitten eve dön",
            "out": "Pamuk örtüsüyle beraber eve kadar geliyor."
          },
          {
            "label": "Kalabalığa bulduğunuzu duyurup ana caddeye çık",
            "out": "Kepenk sesiyle Pamuk bahçenin içindeki kuru depoya kaçıyor. Sahibi nerede olduğunu biliyor ama bu gece bahçe sahibinin odasında kalması gerekiyor."
          }
        ]
      },
      "bab": {
        "text": "Şoför arka aynadan beyaz bir sırt gördüğünü söylüyor. Pamuk’un tasması hiç görünmemiş. Bahçeden başka bir işçi, kedinin boş kasa yığınının arkasına indiğini söylüyor; elde iki ayrı beyaz kedi olasılığı var.",
        "opts": [
          {
            "label": "Şoför beklerken son görülen kasa yığınını sessizce doğrula",
            "out": "Yığında mavi tasma ve kıvrık kulak görünüyor. Kamyonetteki beyaz şey bir çuvalmış."
          },
          {
            "label": "Kamyonetteki beyaz sırtı kesin delil sayıp hale git",
            "out": "Hale vardığında şoför beyaz çuvalı indiriyor. Bahçe kapatılmış, Pamuk’un nerede kaldığı bilinmiyor."
          }
        ]
      },
      "bba": {
        "text": "Pamuk arka kapıya bakıyor fakat aşağıda iki farklı ses var: iç avluda Müzeyyen Hanım, sokakta kamyonet bekleyen çırak. Bahçe sahibi kepengi indirince çırak çıkacak; avlu kapısı şimdiden açık.",
        "opts": [
          {
            "label": "Sahibinden avluya geçip kendi sesiyle çağırmasını iste",
            "out": "Pamuk iki kez dinliyor, sonra sesi tanıyıp açılan avluya iniyor."
          },
          {
            "label": "Çırağın seslenmesiyle kediyi doğrudan sokağa çek",
            "out": "Kedi uzağa kaçıyor. Köşedeki ikinci beyaz kedi Pamuk’un izini karıştırıyor; şoför avludan ayrılıyor."
          }
        ]
      },
      "bbb": {
        "text": "Görevli tasmadaki ev numarasını okuyor. Müzeyyen Hanım telefonda doğruluyor ama yarım saatten önce gelemeyecek. İstersen Pamuk klinikte bu gece kalabilir. Evin tanıdık kapısına varmak daha kısa sürer; orada seni karşılayacak kimse yok ve otopark kapısı açık.",
        "opts": [
          {
            "label": "Klinikte kayıt açtır, sahibine sabah teslimi ayarla",
            "out": "Pamuk su kabının yanında sakinleşiyor. Müzeyyen Hanım nöbetçi görevlinin verdiği fotoğrafı alıyor."
          },
          {
            "label": "Pamuk’u tanıdığı ev kapısına götür, sahibini orada bekle",
            "out": "Otopark demiri kapanınca Pamuk kutunun ağzından fırlıyor. Kapalı klinikten artık yeni kutu alamıyorsun."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Örtünün Ucunda",
        "place": "Müzeyyen Hanım’ın giriş holü",
        "scene": "Pamuk örtünün bir ucunu patisiyle evin içine çekiyor. Müzeyyen Hanım kapıyı kapatmadan çentikli kulağını bir kez daha görüyor. Arama sona erdi.",
        "verdict": "success",
        "art": "kedi-son-aaaa"
      },
      "aaab": {
        "title": "Bahçede Bir Gece",
        "place": "Kepengi inmiş çay bahçesi",
        "scene": "Bahçe sahibi camın gerisinde suyu bırakıyor. Pamuk güvende; sen vapurdan döndüğünde Müzeyyen Hanım kedisini ancak camın ardından görebiliyor.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Numara Doğru, Minder Boş",
        "place": "Çay bahçesinin arka saçağı",
        "scene": "Müzeyyen Hanım tasmadaki eski numarayı okuyor; örtü yerde açık kalıyor. Pamuk bu gece sığınakta duruyor, eve gelmiyor.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "İkinci Beyaz Kuyruk",
        "place": "Vapur çıkış turnikeleri",
        "scene": "Tekrarlanan fotoğraf bir anda üç telefona düşüyor. Hiçbirinde mavi tasma yok. İskele tarandı; Pamuk’un gerçek izi bulunamadı.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Kasadaki Mavi Çizgi",
        "place": "Çarşının arka yükleme kapısı",
        "scene": "Müzeyyen Hanım cebine sığan küçük tarakla Pamuk’un başını okşuyor. Kepenk inmeden şoföre el sallayıp Pamuk’la evin yolunu tutuyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "Fotoğrafta Kalan Yer",
        "place": "Boş sandalye yığını",
        "scene": "Karedeki iki yeşil sandalye olduğu yerde, saat artık farklı. Arka kapıdan kamyonetin son lambası uzaklaşıyor. Pamuk kayıp kalıyor.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Karşıdan Gelen Haber",
        "place": "Karşı iskeledeki kapalı gişe",
        "scene": "Telefonundaki yeni fotoğrafta mavi tasma, avludaki su kabının yanında. Pamuk güvende ama arama saatinde eve getiremedin; sen de karşı kıyıda kaldın.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "İki Lambadan Yanlış Olanı",
        "place": "Karşı iskele servis kapısı",
        "scene": "Kırmızı ışık sönüyor, metal sandalyelerdeki yansıma da kayboluyor. Aradığın yerde Pamuk’a ait hiçbir iz yok; son geri dönüşü de kaçırdın.",
        "verdict": "failure",
        "art": "kedi-son-abbb"
      },
      "baaa": {
        "title": "Sessiz Geçit",
        "place": "Apartmanın yan girişindeki paspas",
        "scene": "Pamuk örtüden çıkıp kendi paspasının üstüne basıyor. Son kepenk sesi uzakta kalıyor. Tasmayı çıkarmadan önce Müzeyyen Hanım kedisini içeri alıyor.",
        "verdict": "success"
      },
      "baab": {
        "title": "Kutlama Erken Geldi",
        "place": "Çay bahçesinin kuru deposu",
        "scene": "Sokaktaki alkışlar dinerken deponun altından iki göz bakıyor. Pamuk artık kayıp değil ama gürültüyü sen getirdiğin için bu gece eve dönmüyor.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Çuval ve Tasma",
        "place": "Boş kasaların yanındaki avlu",
        "scene": "Şoför beyaz çuvalı gösterirken Müzeyyen Hanım yerdeki mavi tasmayı tutuyor. Çentikli kulak örtünün içinden çıkınca ikisi de gülüyor.",
        "verdict": "success"
      },
      "babb": {
        "title": "Hale Kadar Yanlış İz",
        "place": "Balık hali yükleme rampası",
        "scene": "Kasadan inen tek beyaz şey kıvrılmış bir çuval. Bahçe sahibini aradığında kepenk inmiş; Pamuk’tan haber yok.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Eve Gelen Ses",
        "place": "Açık arka avlu",
        "scene": "Kamyonet susuyor. Pamuk Müzeyyen Hanım’ın dizlerinin orada durup o tanıdık örtüyü kokluyor. Sabahı beklemeye gerek kalmadan eve gidiyorlar.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Sokağa Karıştı",
        "place": "Çarşının köşe taşları",
        "scene": "İki beyaz kedi aynı köşeden ayrılıyor, tasmayı artık seçemiyorsun. Sen sesin peşinden gelirken şoför avluyu boş bırakmış. Pamuk kayıp.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Sabaha Kadar Güvende",
        "place": "Kliniğin gece odası",
        "scene": "Görevli kayıt fişini pencereye asıyor. Pamuk su içtikten sonra kurulanmış battaniyeye kıvrılıyor. Sahibi onu ancak sabah alabilecek.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Eve Bir Kapı Kala",
        "place": "Apartman otoparkı",
        "scene": "Müzeyyen Hanım sokağa ulaştığında kutu boş. Bu sefer doğru kediyi buldun, ama sahibine ulaşmadan izini yeniden kaybettin.",
        "verdict": "failure"
      }
    }
  },
  "kazi": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Bir arkeoloji kazısında gönüllüsün. Küreğin boş bir odaya açılan taşa çarptı. Taşın ardında bir merdiven görünüyor; ekip şefi şehirde. Akşam yağmurundan önce uzmanlar yeri korumaya alacak. Burası kayıp Üç Kapı kentinden bir parça olabilir, ama bunu söylenti değil, yerinde görülmüş bir iz kanıtlayacak.",
        "opts": [
          {
            "label": "Açıklığı işaretle, yüzeydeki kazı kayıtlarına bak",
            "out": "Odaya girmeden işareti koyuyorsun. Nöbetçi Meryem eski kazı defterini getiriyor; üzerindeki yarım güneş tanıdık geliyor."
          },
          {
            "label": "Nöbetçiyle izinli çevre yolundan öteki yüzü incele",
            "out": "Yukarıdaki güvenli işaretlere kadar yürüyorsunuz. İkinci taş ağzın ilerisinde kuru hava, aşağıdaki oyuktan da su sesi geliyor."
          }
        ]
      },
      "a": {
        "text": "Meryem'e göre alan eskiden pazar, daha eskiden sarnıç ağzı olarak biliniyor. Eski defterde yarım güneşin iki çizimi var. Biri ölçümlü kazı krokisi, diğeri bir köylünün hatırladığı duvar resmi. Şef dönene kadar bunlardan birini yerinde karşılaştırabilirsin.",
        "opts": [
          {
            "label": "Ölçümlü kazı krokisini taş ağzıyla karşılaştır",
            "out": "Krokide yarım güneşin yanında üç çentik var. Açıklığın üstünde de üç çizgi seçiliyor ama güneşin hangi yana döndüğü henüz belli değil."
          },
          {
            "label": "Duvar resmini anlatan eski tanığın ailesini bul",
            "out": "Tanığın kızı Nergis resmin batıya bakmadığını hatırlıyor. «Akşam güneşi duvara vurmazdı, onu sarnıcın yanında görmüştüm» diyor."
          }
        ]
      },
      "b": {
        "text": "Çevre yolundan iki açıklık görünüyor: sarnıca bakan eski taş ağız ve serin hava gelen arka sahanlık. Nöbetçi şeridin dışına çıkmadan birine daha yakından bakabileceğini söylüyor. Öteki yönden kazı fotoğrafçısı dönüyor.",
        "opts": [
          {
            "label": "Nöbetçiyle sarnıç ağzını dışarıdan incele",
            "out": "Suyun üstünde taş bir kemer görünüyor. Yanındaki duvarda iki işaretin yarısı var; biri güneşe, biri ters dönmüş bir kayığa benziyor."
          },
          {
            "label": "Arka sahanlığı kazı fotoğrafçısıyla karşılaştır",
            "out": "Fotoğrafçı dün aynı sahanlığı çekmiş. Bugün hafif çisenin ardından çizgili harcın yanında küçük, koyu bir taş daha beliriyor."
          }
        ]
      },
      "aa": {
        "text": "Krokide üç çizginin yanında doğu oku var; taşın üstündeki çizgiler aynı ama toprağın altında kalan bölüm görünmüyor. Akşam koruyucu örtü gelmeden fotoğrafçı yalnız bir kayıt alabilecek: açıklığın çevresiyle beraber geniş kare ya da çentiklerin ayrıntısı.",
        "opts": [
          {
            "label": "Üç çentiği ve açıklığın yönünü aynı karede göster",
            "out": "Fotoğrafçı arka kaya ile üst taşın ilişkisini taşıyan geniş kareyi alıyor. Krokiyi o manzaraya çevirince güneş ve üç çizgi aynı yerde birleşiyor."
          },
          {
            "label": "Çentikleri okunur bir yakın planla belgele",
            "out": "Üç çizgi net görünüyor. Ama taşın hangi yöne baktığını ve hangi açıklığa ait olduğunu gösteren referanslar kareye girmiyor."
          }
        ]
      },
      "ab": {
        "text": "Nergis pazaryeri duvarının akşam aydınlandığını, sarnıç yanındaki duvarınsa hep gölgede kaldığını söylüyor. Masada bir harita, çitte ise iki duvarı aynı anda görebileceğiniz izinli bir seyir yeri var. Akşam gölgesi düşmeye başladı.",
        "opts": [
          {
            "label": "Nergis'le iki duvarı yerinden görüp sözünü doğrula",
            "out": "Nergis çitin gerisinden gölgede kalan sarnıç duvarına işaret ediyor. Duvarın hemen üstündeki aynı güneş motifi, incelediğiniz açıklığa kadar uzanıyor."
          },
          {
            "label": "Tanığın 'pazar' adını eski haritada ara",
            "out": "Haritada 'pazar duvarı' yazan yer dedikodudaki fotoğrafa uyuyor. Güneş bu akşam tam oraya vuruyor; Nergis'in asıl tarif ettiği duvar bu değil."
          }
        ]
      },
      "ba": {
        "text": "Oyuğun dışından kayanın iki yüzü görülüyor. Kemerdeki yarım güneş ve kayık aynı katmanda olabilir, fakat aşağıdaki suda aynı görüntü bir kez daha beliriyor. Kazı defterine göre Üç Kapı'da iki işaret taşta yan yana durur.",
        "opts": [
          {
            "label": "İki işaretin aynı taş yüzünde olduğunu doğrula",
            "out": "Nöbetçiyle açı değiştirince yansıma kayboluyor, iki işaret kemerde kalıyor. Aralarındaki küçük ayırıcı çizgi de görünür oluyor."
          },
          {
            "label": "Suda daha net görünen şekli asıl işaret diye kaydet",
            "out": "Suda ikisi kusursuz görünürken taşta biri ters kaldı. Nöbetçi bunun rüzgârla yer değiştirdiğini söyleyince görselin dayanağı zayıflıyor."
          }
        ]
      },
      "bb": {
        "text": "Fotoğrafçının dünkü karesinde ilginç olan taş değil, çizgili harcın onun çevresinde de görünmesi. Küçük koyu taşın çevresinden oyukta bir maden parıltısı seçiliyor. Daha geniş çekim katmanı gösterebilir, yakın çekim ise parlak ayrıntıyı.",
        "opts": [
          {
            "label": "Dünkü kareyle bugünkü taşın çevresini karşılaştır",
            "out": "Aynı harç çizgileri dünkü karede de var. Fotoğrafçı, sahanlıktaki katmanın bulduğun açıklığın duvarında da sürdüğünü gösteriyor."
          },
          {
            "label": "Parıltıyı fotoğraflat, çevreyi sonraya bırak",
            "out": "Parıltı kayda giriyor ama küçücük karede taban ve duvar yok. Nesnenin sahanlığa mı, oyuk içindeki daha yeni bir dolguya mı ait olduğu belli değil."
          }
        ]
      },
      "aaa": {
        "text": "Geniş kare açıklığı krokinin doğu işaretiyle doğruladı. Bir yandan yağmur örtüsü geliyor, diğer yandan çitin gerisinde yabancı sesler duyuluyor. Şefe yer bilgisini yalnız yetkili dosyadan gönderirsen nöbetçi ikisini birlikte yönetebilir. Köy grubundaki herkese gönderince daha çabuk ulaşabilir ama kayıt henüz resmî değil.",
        "opts": [
          {
            "label": "Yönü gösteren kareyi yalnız şefe ve nöbetçiye ver",
            "out": "Nöbetçi doğru bölümün korunmasını istiyor. Şef değişik açılardan yeni ölçüm için bulguyu alan planına işliyor."
          },
          {
            "label": "Daha hızlı duyulsun diye fotoğrafı köy grubuna gönder",
            "out": "Şef kayda ulaşıyor ama aynı fotoğraf başka gruplara da gidiyor. Koruyucular alanı incelemek yerine meraklıları uzak tutmak zorunda kalıyor."
          }
        ]
      },
      "aab": {
        "text": "Çentik fotoğrafın iyi. Ancak şef, aynı üç çizginin yüzeydeki başka taşlarda da görüldüğünü söylüyor. Örtü kurulmadan eksik yönü bildirebilir, konumu açıkça belirsiz bıraktırabilirsin. Yakın planı tek başına kesin diye yollamak daha kolay.",
        "opts": [
          {
            "label": "Çentiklerin kaydını ver, konumunu doğrulanmadı yaz",
            "out": "Şef fotoğrafı araştırma notlarına alıyor. Alan korunacak, fakat yön karşılaştırması daha sonraya kalacak."
          },
          {
            "label": "Yakın planı kentin kesin işareti diye sun",
            "out": "Şef yönü sorunca fotoğraftan gösteremiyorsun. Fotoğraftaki taş hangi duvara ait anlaşılmadan örtü kapanıyor."
          }
        ]
      },
      "aba": {
        "text": "Nergis sarnıç duvarını işaret ettiğinde Meryem açıklığın onunla aynı hizada olduğunu görüyor. Akşam yağmurunun gölgeyi silmesine az kaldı. Haritada nereye baktığınızı ve kimin neyi hatırladığını ayrı ayrı yazabilirsin; kısaca anlatırsan haber hızlı yayılır ama iki eski duvar yine karışabilir.",
        "opts": [
          {
            "label": "Tanıklığı ve gölgede kalan duvarı ayrı kaydet",
            "out": "Şef Nergis'in sözünü tek kanıt saymıyor; duvar, motif ve açıklığın aynı sırada olduğunu yerinde doğruluyor."
          },
          {
            "label": "Yer adı olarak yalnız 'eski pazar'ı haber ver",
            "out": "Kısa haber hızlı ulaşıyor. Ekip pazar duvarını örtüyor; Nergis'in işaret ettiği sarnıç bölümü için plan yeniden açılmak zorunda."
          }
        ]
      },
      "abb": {
        "text": "Akşam güneşi eski pazar duvarını aydınlatıyor. Nergis'in tarifinde ise duvar gölgede kalıyordu. Haritanın pazar duvarını kesin olarak ayırdığını not edebilir veya eski adı yeni açıklığa yakıştırabilirsin. Doğru duvara yeniden yürümeye zaman kalmadı.",
        "opts": [
          {
            "label": "Pazar duvarını ele ve tanığın sözünü ayrı tut",
            "out": "Şef iki yerin artık birbirine karıştırılmaması için kaydı düzeltiyor. Sarnıç duvarına ait görseli sonra tamamlayacaksınız."
          },
          {
            "label": "Pazar duvarını yeni şehrin girişi diye işaretle",
            "out": "Güneş yanlış duvarda. Uzman, söylediğin yerle tanığın tarifinin birbirini tutmadığını görünce bu işareti kullanamıyor."
          }
        ]
      },
      "baa": {
        "text": "İki işaretin ve ayırıcı çizginin gerçek olduğunu gördün. Kemerin sarnıca açıldığını gösteren dış çekim de var. Nöbetçi bu aşamada yalnız işaretleri saklamakla, tüm dış bağlamı şefe vermenin farklı sonuçları olacağını söylüyor.",
        "opts": [
          {
            "label": "İşaretleri, kemeri ve su çizgisini birlikte kaydet",
            "out": "Şef resmin tümünü görünce bunun kent planındaki sarnıç ağzı olduğunu yerinde kontrol ediyor."
          },
          {
            "label": "İşaretlerin adını ver, ayrıntılı kaydı ertesi güne bırak",
            "out": "Nöbetçi kemeri koruma listesine geçiriyor. Fotoğrafın bağlamı dosyaya gitmeyince tam yer ve tür kaydı yağmurdan sonraya kalıyor."
          }
        ]
      },
      "bab": {
        "text": "Suyun yüzündeki şekiller rüzgârla ayrılıyor. Bu, elindeki görüntünün taş kaydı olmadığını gösteriyor. Bildirimi geri çekersen nöbetçi emin olduğunuz kemeri kapatabilir. Yansımayı çizime geçirirsen ekip görmediği bir işaretin peşine düşecek.",
        "opts": [
          {
            "label": "Fotoğrafı yansıma olarak ayır, kemeri korumaya aldır",
            "out": "Yanlış işareti kanıt saydırmadın. Kemer korunuyor ama Üç Kapı'nın plandaki sarnıcıyla bağlantısı henüz kurulmadı."
          },
          {
            "label": "Yansımanın iki şeklini özgün taş çizimi diye ver",
            "out": "Şef çizimdeki yönü gerçek duvarda bulamıyor. Çalışma alanının açık kaldığı süre yanlış bir işareti aramakla geçiyor."
          }
        ]
      },
      "bba": {
        "text": "Dünkü ve bugünkü kareleri üst üste koyunca aynı harç sıraya giriyor. Uzman bunun tek bir duvarın devamı olduğunu onaylayabilir. Parıltı hâlâ dikkat çekiyor fakat ne olduğu bilinmiyor. İkisine de yetişmeyecek; kayıtta hangisinin öncelikli olduğunu söylemelisin.",
        "opts": [
          {
            "label": "Sahanlık ve açıklığın aynı duvarı paylaştığını göster",
            "out": "Şef iki kareyi ölçüm yerinde karşılaştırıyor. Sahanlığın, kent planındaki doğu girişinin devamı olduğu anlaşılıyor."
          },
          {
            "label": "Önce parıltının ne olduğunu ilan et",
            "out": "Uzman gösterilen yerin yakın planında kesin bir nesne seçemiyor. Duvar ilişkisini incelemek için seçilen süreyi parıltı görüntüsü alıyor."
          }
        ]
      },
      "bbb": {
        "text": "Parlayan ayrıntı için birisi 'altın maske' diyor. Ne fotoğrafçı ne nöbetçi şekli seçebildi. Bu söylenti doğru olmasa da insanları çite çekiyor. Kayıt bir görüntü olarak saklanabilir, ama ondan çıkarmadığın bir sonucu yayınlaman kimseye yardım etmeyecek.",
        "opts": [
          {
            "label": "Parıltıyı belirsiz kaydet, söylentiyi durdur",
            "out": "Nöbetçi görüntünün tek başına nesne göstermediğini açıklıyor. Alan kalabalıklaşmadan korunuyor; oda için yeterli bağlam yok."
          },
          {
            "label": "Altın maske bulunduğunu kesinmiş gibi duyur",
            "out": "Meraklılar kazı çitine geliyor, ekip çalışmayı askıya alıyor. Fotoğraf incelendiğinde yalnız ışık yansıması olduğu ortaya çıkıyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Güneşe Bakan Üç Çizgi",
        "place": "Doğu taş ağzı",
        "scene": "Çentikleri çevresinden koparmadın. Şef yönü, motifi ve açıklığı aynı yerde doğruladı; Üç Kapı'nın girişi kazı planına işlenip korundu.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Herkese Giden Kare",
        "place": "Kazı çitinin önü",
        "scene": "Yerini doğru belirledin ama fotoğrafı erkenden yaydın. Kalabalık yüzünden uzman incelemesi yarına kaldı; giriş korundu, doğrulama aynı gün tamamlanmadı.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Yönü Eksik Kayıt",
        "place": "Kazı defteri masası",
        "scene": "Üç çentik belgelendi ve taş korundu. Yakın çekim konumu göstermediği için Üç Kapı bağlantısı rapora kesin bilgi olarak giremedi.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Nereye Ait Üç Çizgi?",
        "place": "Koruyucu örtünün kenarı",
        "scene": "Aynı çizgiler üç taşta vardı. Konumu kayda almadan birini kesin işaret saydın. Uzman doğru taşı ve kenti ilişkilendiremeden alan kapandı.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Akşam Gölgesindeki Duvar",
        "place": "Sarnıç duvarının üstü",
        "scene": "Nergis'in hatırladığı gölgeyi yerinde sınadın. Duvarın üzerindeki güneş açıklığa kadar izlenebildi. Kayıp kentin parçası olduğu doğrulanan bölüm koruma planına alındı.",
        "verdict": "success"
      },
      "abab": {
        "title": "Sözü Duyulan, Yeri Karışan Duvar",
        "place": "Eski pazar duvarı",
        "scene": "Nergis doğru duvarı tarif etti, ama sen iletirken ikisinin eski adını birleştirdin. Tanıklığı kaybetmedin; ekip doğru bölümü ancak sonraki incelemede ele alacak.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Eski Pazar Yerinde Kaldı",
        "place": "Pazar sırtı",
        "scene": "Işık, haritadaki pazar duvarının yanlış aday olduğunu gösterdi. Bir yanlış iz kalmadı; sarnıç tarafındaki asıl bağ bugün kayda giremedi.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Gölge Tutmadı",
        "place": "Pazar duvarının önü",
        "scene": "Tanığın anlattığı gölgeyle uyuşmayan yeri kesin diye işaretledin. Uzman işareti geçersiz saydı; yağmur gelmeden yeni bir kayıt hazırlayamadınız.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Sarnıcın İki İşareti",
        "place": "Sarnıç kemerinin karşısı",
        "scene": "Yansımaya değil, taş yüzüne baktın. Güneşle kayığın kemerdeki yerini gösterince şef kent planındaki sarnıcı doğruladı. Oda ve su yolu birlikte korumaya alındı.",
        "verdict": "success"
      },
      "baab": {
        "title": "Kemerin Geçici Kalkanı",
        "place": "Sarnıç gözetleme yeri",
        "scene": "Gerçek işaretleri buldun ve kemer örtüldü. Ama işaretlerin kemerdeki konumunu gösteren kayıt gitmeyince sarnıcın kimliği bugün kesinleşmedi.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Taş Yüzündeki Şüphe",
        "place": "Sarnıç kıyısındaki güvenli seyir noktası",
        "scene": "Yansımayı zamanında ayırdın. Ekip kemeri korudu; yağmurdan önce motifleri yeniden belgelemeye yetişemedi. Şehrin adı henüz rapora girmedi.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Suyla Dönen İşaret",
        "place": "Kazı çizim panosu",
        "scene": "Taş yerine suyu çizince iki şekil yerde arandı ve bulunamadı. Örtü kurulduğunda hem işaretin kaynağını hem girişin doğru yerini doğrulama fırsatı bitmişti.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Dünden Kalan Çizgi",
        "place": "Arka sahanlık",
        "scene": "Dünkü ve bugünkü harç çizgilerini karşılaştırınca çıkışın ayrı bir oda değil aynı girişin devamı olduğu görüldü. Şef kayıp kentin doğu girişini tek planla korumaya aldı.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Parlak Yerin Peşinde",
        "place": "Arka sahanlığın açıklığı",
        "scene": "Duvar ilişkisini fark ettin ama en parlak ayrıntıyı kesin bulgu diye öne sürdün. Ona ayrılan süre dolarken girişin bağlantısını doğrulayacak inceleme yapılamadı.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Maske Diye Yazılmadı",
        "place": "Nöbetçi kulübesi",
        "scene": "Ne gördüğünüzü abartmadın ve çit boş kaldı. Alan güvende, ama bağlamı çeken ikinci fotoğraf olmadığı için odanın kimliği bekleyecek.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Yağmurdan Önce Son Haber",
        "place": "Kazı giriş çiti",
        "scene": "Altın maskeyi hiç kimse doğrulamamıştı. Kalabalık gelince fotoğrafçı çalışmayı bıraktı; koruma örtüsünden önce odayı belgeleyemediniz.",
        "verdict": "failure"
      }
    }
  },
  "robot": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Gece vardiyasında robot fabrikasında stajyersin. Bir robot kendi kendine çalışmaya başladı. Sana dönüp «Benim görevim ne?» diyor. İzleme ekranında 'Tanımsız davranış' uyarısı var. Sabah vardiyası başlamadan müdür, robotun davranışının kayda değer bir deneme mi yoksa denetimsiz bir hata mı olduğuna karar verecek. Fabrika hattına dokunmadan ne olduğunu göstermek için gece boyunca tek bir gözetimli prova hakkın var.",
        "opts": [
          {
            "label": "Robotun ne yapmak istediğini sor",
            "out": "Robot bir çiçeğin yarısını çiziyor. «Böyle bir şeyi tek başıma bitirebiliyorum. Bir başkası ne ekleyecek, onu merak ediyorum.»"
          },
          {
            "label": "Kılavuzdaki standart işi oku, değişen yanı gözle",
            "out": "Robot eğitim masasında boş kutuları sıraya koyuyor. Son kutuyla işi bitince bir daha yük taşımıyor. «Yardım istenirse ne yapacağım?» diye soruyor."
          }
        ]
      },
      "a": {
        "text": "Mühendis Derya telefonla, sergi odasındaki düşük güçlü gösteri robotlarının ayrı denetlenebildiğini söylüyor. Kendi kendine başlayan robot, çizimi bir başka robotla tamamlamak ya da ritimle ona ne zaman söz vereceğini öğrenmek istiyor. Derya gözetebileceği tek prova ayırdı.",
        "opts": [
          {
            "label": "Çiçeği ikinci robotla tamamlamak için izin iste",
            "out": "Derya sergi odasında yanında kalıyor. İkinci gösteri robotu kâğıdın karşısına geçiyor ama çizime kendi başına başlamıyor."
          },
          {
            "label": "Ritimle sıra alma denemesini hazırla",
            "out": "Fabrika şefi sana eski gösteride kullanılan küçük, hazır bir müzik kutusu getiriyor. Robot komutun sessizlikte mi, parça bitince mi geldiğini öğrenmek istiyor."
          }
        ]
      },
      "b": {
        "text": "Mühendis Derya standart işi gördüğünü, ama yeni davranışın henüz anlaşılmadığını söylüyor. Eğitim kutularıyla daha kolay erişilen bir masa düzeni denenebilir. Sergi odasında ise kuralları belli bir satranç gösterisi var. Üretim alanı her iki durumda da kapalı kalacak.",
        "opts": [
          {
            "label": "Kutuları kimin kullanacağını öğren, eğitim masasında kal",
            "out": "Gece vardiyasındaki paket görevlisi Ada geliyor. Kutu sırasının, alçak raftan çalışırken son iki etiketi ulaşılmaz bıraktığını söylüyor."
          },
          {
            "label": "Gösteri robotunu satranç odasında gözle",
            "out": "İkinci gösteri robotu aynı satranç açılışını yıllardır oynuyor. Gece robotu ise taşlar dizilince «Rakibim istemezse başlamam» diyor."
          }
        ]
      },
      "aa": {
        "text": "Derya, robotun zaten çizdiği ilk çiçeği ve karşı robotun boş sayfasını gösteriyor. Eski gösteride ikisi de aynı çiçeği kopyalıyordu. Bu kez ya tek bir yarım dal bırakıp karşısındakinin neyi tamamladığını kaydedeceksin ya da en iyi görünen bitmiş resmi seçip sergileyeceksin.",
        "opts": [
          {
            "label": "Yarım dalı bırak, ikinci robotun katkısını ayrı kaydet",
            "out": "İlk robot bekliyor. Karşı robot aynı çiçeği kopyalamak yerine dalın ucuna çiçek değil kuş ekliyor. Derya katkının nerede başladığını not alıyor."
          },
          {
            "label": "Bitmiş çiçeği seç, ikinci robotu yanına al",
            "out": "İki robot bitmiş resmin önünde duruyor. Güzel bir sergi karesi oluşuyor, ancak ikinci robotun resme katkısı yok."
          }
        ]
      },
      "ab": {
        "text": "Müzik kutusunda kısa parça ile uzun parça aynı melodiyle başlıyor. Robot melodinin bitişini anladığını söylüyor. Yalnız tanıdık parçayı çalarsan daha düzgün bir sunum çıkar; başka uzunlukta ikinci bir parça seçersen beklemeyi gerçekten öğrenip öğrenmediği ortaya çıkar.",
        "opts": [
          {
            "label": "İki farklı uzunlukta parça seç",
            "out": "Robot kısa parçanın sonunda da, uzun parçanın sonunda da bekleyip diğerine dönüyor. Derya ikinci parçada sabit süreye dayanmadığını not ediyor."
          },
          {
            "label": "Sadece iyi bildiği kısa parçayı prova et",
            "out": "Robot beklediğiniz saniyede başlıyor. Şef bunun melodinin sonu mu, eski gösterideki sabit bekleme mi olduğunu ayırt edemiyor."
          }
        ]
      },
      "ba": {
        "text": "Ada aynı kutu düzeninin sayım işine yaradığını ama alt rafta erişimi zorlaştırdığını söylüyor. Şef, düzgün görünen bir rafın sergiye daha uygun olduğunu öne sürüyor. Ada'yla, fabrikanın zaten deneme için ayırdığı eğitim masasında ya iki düzeni sırayla karşılaştırırsın ya da estetik bir sunum yaparsın.",
        "opts": [
          {
            "label": "Ada'dan eski düzeni ve yeni düzeni aynı işte denemesini iste",
            "out": "Ada artık iki son etikete de ulaşabiliyor. Robot sırayı Ada'nın tarif ettiği kadar değiştiriyor; kutu sayısı aynı kalıyor."
          },
          {
            "label": "En simetrik kutu sırasını gösteri için düzenle",
            "out": "Kamera önünde sıra çok düzgün. Ama Ada iki etikete yine ulaşamıyor; yeni fotoğraf sorunu çözmüş olduğunuzu göstermiyor."
          }
        ]
      },
      "bb": {
        "text": "Satranç odasında beyaz taşların yanında eski gösteri kartı var: robot, oyun başlar başlamaz hazır olan ilk hamleyi oynar. Şimdi karşı robotun seçimini beklediğini iddia ediyor. Önce siyah ve beyazı değiştirirsen gerçek bir sınama olur; eski dizilimle oyun daha güzel akar.",
        "opts": [
          {
            "label": "Robotlara bu kez karşılıklı renk seçtir",
            "out": "Gece robotu siyahı seçiyor ve hemen oynamıyor. Diğer robot yeni bir ilk hamle yapınca sen ve Derya ikisinin aynı diziyi tekrarlamadığını görüyorsunuz."
          },
          {
            "label": "Eski gösteri dizilimini olduğu gibi kur",
            "out": "Taşlar kusursuz oynanıyor ve erken bir şah geliyor. Ancak seyirci kartındaki eski gösterinin ilk beş hamlesiyle hepsi aynı."
          }
        ]
      },
      "aaa": {
        "text": "Derya'nın defterinde yarım dal ve ikinci robotun kuşu ayrı ayrı kayıtlı. Çiçeği tek başına gösterirsen görüntü saklanabilir; katılımı göstermek için yarım daldan sonraki birkaç dakikayı da ayırman gerek. Müdür vardiya toplantısında yalnız bir dosyaya vakit ayırabiliyor.",
        "opts": [
          {
            "label": "İki katkının sırasını gösteren dosyayı sun",
            "out": "Müdür ikinci robotun ilk resmi kopyalamadığını görüyor. Derya, üretimden ayrı bir çalışma saati açılmasını öneriyor."
          },
          {
            "label": "Çiçeği sabah sergisine yetiştir",
            "out": "Resim gösteri duvarına yetişiyor. Müdür, hangi robotun ne yaptığını göremediği için bunu bir sonraki denemenin dayanağı saymıyor."
          }
        ]
      },
      "aab": {
        "text": "Elinde güzel bir resim ve iki robotun çekimi var. İkinci robotun yanında durması ortak çizim yaptığını kanıtlamıyor. Sergi fotoğrafını saklayıp eksik denemeyi kabul edebilir ya da ortak çizim diye sunabilirsin. Sabah kapanışı yaklaştı.",
        "opts": [
          {
            "label": "Resmi sakla, ortak çizimin yapılmadığını yaz",
            "out": "Müdür resmi sergi seçkisine alıyor. Nasıl çizildiğini ayrı bir gün göstermen gerekecek."
          },
          {
            "label": "Yan yana durduklarını ortak çizim kanıtı diye sun",
            "out": "Derya senin kaydında ikinci robotun çizmediğini gösteriyor. Bu iki robotun aynı çalışmaya katıldığını söyleyemiyorsun."
          }
        ]
      },
      "aba": {
        "text": "İki farklı uzunluk, robotun duraklamayı ezberlemediğini gösterdi. Müdüre yalnız en pürüzsüz parça ya da iki sınama ile başta gözlenen hata birlikte sunulabilir. İkinci dosya daha uzun ama sıranın gerçekten öğrenildiğini gösteriyor.",
        "opts": [
          {
            "label": "İki parçayı ve ilk tereddüdü peş peşe göster",
            "out": "Müdür ikinci parçanın uzun olmasına rağmen robotun doğru anda karşısındakine döndüğünü görüyor."
          },
          {
            "label": "Tek kusursuz kısa parçayla ilgi çekmeye çalış",
            "out": "Müdür parçayı sergiye uygun buluyor. Zamanlamanın eski gösteridekiyle aynı olup olmadığını bu kayıttan anlayamıyor."
          }
        ]
      },
      "abb": {
        "text": "Kısa parçadaki başlangıç eski gösteri saniyesiyle aynı. Elde bir gösteri var ama yeni davranışın kanıtı yok. Tekrar deneme vaktiniz dolduğu için sınırı açıkça söyleyebilir veya bu benzerliği öğrenme diye yorumlayabilirsin.",
        "opts": [
          {
            "label": "Kısa parçayı arşivle, zamanlamayı doğrulanmamış yaz",
            "out": "Derya dosyayı ikinci denemenin hazırlığı olarak tutuyor. Müdür yeni deneye izin vermese de kaydı inceleme için saklıyor."
          },
          {
            "label": "Kısa parçadan ritmi öğrenmiş olduğunu ilan et",
            "out": "Fabrika şefi eski gösterideki aynı başlangıcı açıyor. Yeni sonuç diye sunduğun şey önceki gösteriden ayrılmıyor."
          }
        ]
      },
      "baa": {
        "text": "Ada yeni düzende iki etikete ulaşabildi. Çizelge sayıyı, Ada'nın sözleri erişimi gösteriyor. Müdür karşılaştırmayı kabul ederse eğitim masasında devam edebilirsiniz. Standart işe geçtiğinizi söylemek daha etkileyici, ama üretim alanında hiç provanız olmadı.",
        "opts": [
          {
            "label": "Ada'nın karşılaştırmasını ve deneme sınırını birlikte anlat",
            "out": "Müdür yeni sıranın Ada'nın işine yaradığını ve yalnız eğitim masasında denendiğini anlıyor. Derya'nın gözetiminde bir sonraki prova için izin yazıyor."
          },
          {
            "label": "Eğitim masasındaki sonucu tüm hat için yeterli göster",
            "out": "Müdür üretimde deneme olmadığını görünce geniş onayı durduruyor. Ada'nın elde ettiği iyi sonuç tek bir masa düzeni olarak kalıyor."
          }
        ]
      },
      "bab": {
        "text": "Simetrik sıra fotoğrafta iyi ama Ada etiketlere ulaşamamıştı. Bunu rapora yazarsan gerçek ihtiyaç kaybolmayacak. Fotoğrafı tek başına 'iş kolaylaştı' diye sunarsan sonraki tasarım toplantısı yanlış bir sonuçla başlayacak.",
        "opts": [
          {
            "label": "Ada'nın erişemediği iki etiketi rapora ekle",
            "out": "Müdür yeni düzeni onaylamıyor ama Ada'nın ihtiyacını tasarım notuna alıyor. Robotun yararlı olabileceği sınama başka vardiyaya kaldı."
          },
          {
            "label": "Düzenli raf fotoğrafını onaya sun",
            "out": "Ada gösteriyi izleyip yine aynı iki etiketi alamadığını söylüyor. Fotoğrafın gösterdiği düzgünlük, sorunu çözdüğünüzü kanıtlamıyor."
          }
        ]
      },
      "bba": {
        "text": "Bu kez hem renk hem ilk hamle değişti. Robot eski açılışı yapmak yerine rakibini bekledi; sonrasında yeni sırayı sürdürebildi. Müdüre farkı gösterebilir ya da yalnız son şahın görüntüsünü gönderip oyunun kendi kendine anlatmasını bekleyebilirsin.",
        "opts": [
          {
            "label": "Renk seçimini ve beklediği ilk hamleyi göster",
            "out": "Müdür eski gösteri kartında olmayan seçimi görüyor. Derya sabah için ayrı bir gözlem oyunu düzenleyebiliyor."
          },
          {
            "label": "Yalnız yeni oyunun sonundaki şahı göster",
            "out": "Müdür son hamleyi izliyor ama oyunun nasıl değiştiğini görmüyor. Yeni bir davranış gördüm diye imza atmıyor."
          }
        ]
      },
      "bbb": {
        "text": "Eski satranç gösterisinin ilk beş hamlesi tekrarlandı. Elindeki kayıt yine de robotun başka bir gösteri robotuyla masada kalabildiğini gösteriyor. Bunu dar kapsamda bildirebilir ya da hazır oyunu yeni bir karar verme becerisi diye sunabilirsin.",
        "opts": [
          {
            "label": "Gördüğün denetimli tekrarın sınırını yaz",
            "out": "Müdür eski gösterinin sürdürülebildiğini kabul ediyor. Robotun yeni kararlar almasına ilişkin çalışma henüz onaylanmıyor."
          },
          {
            "label": "Eski hamleleri yeni karar diye sun",
            "out": "Derya eski gösteri kartını yanına koyuyor. Hamlelerin tek tek aynı olduğunu görünce müdür kaydı yeni davranış kanıtı olarak reddediyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Dalın Ucunda Kuş",
        "place": "Gösteri odasındaki çizim masası",
        "scene": "İlk çiçeğin nerede bittiğini ve ikinci robotun nerede başladığını kaydettin. Müdür üretimden ayrı bir ortak çizim çalışması açtı. İki robotun katkısı da dosyada.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Çerçevede Tek Çiçek",
        "place": "Fabrika sergi duvarı",
        "scene": "Bitmiş resim duvara asıldı. Yarım daldan sonrasını göstermediğin için iki robotun gerçekten birlikte çalıştığı kanıtlanmadı. Deneme izni çıkmadı.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Biri Çizdi, İkisi Baktı",
        "place": "Hazırlık odasının resim rafı",
        "scene": "Resmi kurtardın, katkı yapmayan robota yapılmamış bir işi de yazmadın. Çalışma korunuyor ama yeni ortak deneme için bir kanıtınız yok.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Yan Yana Durmak",
        "place": "Kontrol masasının ekranı",
        "scene": "Bitmiş resmi seçtiğin anda ikinci robotun katkısını sınama fırsatını kaçırdın. Yan yana durdukları görüntü raporu kurtarmadı; müdür ortak çalışma dosyasını kapattı.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "İki Farklı Son",
        "place": "Sergi odasının müzik köşesi",
        "scene": "Beklemeyi iki ayrı uzunlukta sınadın ve aradaki farkı gösterdin. Robotun sırayı sabit süreden değil parçanın sonundan öğrendiği kayda geçti. Gözetimli provalar sürecek.",
        "verdict": "success"
      },
      "abab": {
        "title": "Kusursuz Tek Parça",
        "place": "Sergi duvarının küçük ekranı",
        "scene": "Gösteri beğenildi. Ama ikinci sınamayı kesip atınca müdür yeni beceriyi öncekinden ayıramadı. Resmî izne dönüşen bir kayıt olmadı.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Bir Sonraki Prova İçin",
        "place": "Mühendis odası",
        "scene": "Sabit sürenin işe karışmış olabileceğini rapora yazdın. Kayıt yarın için bir başlangıç, bu akşam için gösteri izni değil.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Aynı Saniye",
        "place": "Vardiya teslim masası",
        "scene": "İkinci bir parça seçmedin, birinciyi de olduğundan fazla yorumladın. Eski gösteriyle farkı kanıtlayamayınca kayıt reddedildi ve deneme sona erdi.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Ada'nın Eriştiği İki Etiket",
        "place": "Eğitim masası",
        "scene": "Robotun dizisinin yalnız güzel değil işe yarar olduğunu Ada'yla sınadın. Müdür iki etiketin yerini ve değişmeyen sayımı gördü. Eğitim odasında yeni deneme onaylandı.",
        "verdict": "success"
      },
      "baab": {
        "title": "Bir Masanın Dışına Çıkmak",
        "place": "Fabrika sorumlusunun odası",
        "scene": "Ada'nın erişim sorunu testte çözüldü, ama denemediğiniz hat için de geçerli dedin. Müdür büyük onayı vermedi; elde yalnız kullanışlı bir prova düzeni var.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Düzgün Sıra, Açık İhtiyaç",
        "place": "Eğitim raflarının yanı",
        "scene": "Simetri işe yaramadı ama Ada'nın sözünü raporda tuttun. Gerçek ihtiyaç kaybolmadı; robotun yeni davranışıyla çözüldüğüne dair bir sonuç çıkmadı.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Fotoğrafın Dışında Kalan El",
        "place": "Vardiya toplantı masası",
        "scene": "Ada'nın neye ulaşamadığını ölçmek yerine güzel rafı gösterdin. Ada aynı engeli masada gösterince iyileştirme iddian reddedildi ve o gece yeni prova açılmadı.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Siyahla Bekleyen Robot",
        "place": "Satranç odası",
        "scene": "Yeni rengi ve ilk hamleyi kaydettin; robot ezberdeki açılışı değil rakibinin seçimini bekledi. Müdür Derya'nın gözetiminde açık satranç gösterisine izin verdi.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Yalnız Son Hamle",
        "place": "Satranç ekranının arkası",
        "scene": "Yeni oyunu gerçekten oynadılar. Başını göstermeyince izleyenler onun eski oyundan farkını bilemedi. Kaydın var ama yeni çalışmaya izin çıkmadı.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Eski Açılışın Yeri",
        "place": "Gösteri arşivi",
        "scene": "Denetimli tekrarın çalıştığını belgeledin. Renkleri ve ilk hamleyi değiştirmediğin için yeni karar verildiğini gösteremedin. Standart gösteri devam edecek.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "İlk Beş Hamle",
        "place": "Gösteri odasının çıkışı",
        "scene": "Eski dizilimi baştan kurup aynı oyunu yeni gibi sundun. Derya kartı açınca fark kalmadı. Müdür kayıt dosyasını yeni deneme açmadan kapattı.",
        "verdict": "failure"
      }
    }
  },
  "denizalti": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Araştırma denizaltısında derinlik göstergesi üç bin metreyi geçmiş. Dalışı bitirmeden önce bir keşfi konumuyla kayda almanız gerek. Farların kıyısında dört nokta yanıp sönüyor; aynı anda soldaki çamurdan eski bir gemi çanı beliriyor. Yüzey ekibi son veri alımına hazırlanıyor. Biri giderse diğerine dönmeye vakit yok.",
        "opts": [
          {
            "label": "Dört ışığa yaklaş, canlının yakın görüntüsünü al",
            "out": "Dev kalamar camın önünden geçiyor. Işıklarından biri sönük; yakın çekimde bu ayrıntı görünüyor ama çekim yerini gösteren işaret kadrajın dışında."
          },
          {
            "label": "Çanın bulunduğu noktada kal, geniş kadrajı koru",
            "out": "Canlı uzaklaşıyor. Aynı dört ışık çanın yanında yeniden yanıyor; biri hep sönük. Bir yanda metal gövde net, öbür yanda yalnızca ışıklar seçiliyor."
          }
        ]
      },
      "a": {
        "text": "Kalamarın ilk kaydı bulanık ama çıplak gözle gördüğün sönük ışık görüntüde var. Kameracı Nil, aynı canlı tekrar çanın önünden geçerse görüntüyü bir yere bağlayabileceğinizi söylüyor. Öte yandan karanlıkta beliren parlak damarlar hiç kayda geçmemiş bir deniz tabanı oluşumu olabilir.",
        "opts": [
          {
            "label": "Çanın önünden geçeceği anı bekle",
            "out": "Dört ışık çanın üzerinde kayıyor. Nil geniş çekimi bitirirken görüntüde çanın yanındaki mavi boya izini de yakalıyor."
          },
          {
            "label": "Canlı kaydını olduğu gibi bırak, parlak damarları belgele",
            "out": "Damarları yakın çekime alınca ışık kendiliğinden sönüyor. Kayıttaki parlaklığın taşta mı yoksa üzerinde dolaşan canlıda mı olduğu belirsiz."
          }
        ]
      },
      "b": {
        "text": "Geniş çekimde metal gövdenin bir parçası sürüklenmiş gibi duruyor. Çanın üstündeki küçük oyuk ekibin aradığı geminin eski fotoğrafındaki oyuğa benziyor. Geminin ileri tarafında ise çandan bağımsız, düzgün bir kanyon ağzı var. Elinizde yalnız bir doğrulama çekimi kalmış.",
        "opts": [
          {
            "label": "Çandaki oyuğu geminin eski fotoğrafıyla karşılaştır",
            "out": "Eski fotoğrafta çanın hemen altında üç kısa iz var. Kamerada birinci ve üçüncü iz görünüyor; orta izin yerinde bir gölge var."
          },
          {
            "label": "Kanyon ağzını gemi görüntüsünden ayrı kayda al",
            "out": "Kanyonun girişindeki iki yuvarlak taş ve içe uzanan çatlak görüntüye giriyor. Haritada bu tarafta başka bir oyuk daha olduğu işaretli."
          }
        ]
      },
      "aa": {
        "text": "Çanlı geniş çekim ve kalamarın sönük ışığını gösteren yakın çekim elinizde. Yüzeye tek paket yetişecek. Nil görüntülerin ortak birkaç saniyesini ayırabilir. Müdürse belgesel ekibine sadece temiz yakın çekim sözü vermiş; öyle yollarsan canlı çok daha belirgin görünüyor.",
        "opts": [
          {
            "label": "Ortak saniyeleri birleştir, iki kanıtı aynı pakete koy",
            "out": "Nil çanla canlının aynı karede olduğu anı yakalıyor. Kesitte kalamarın son hareketi yok ama sönük ışık seçiliyor."
          },
          {
            "label": "Kesilmemiş yakın çekimi gönder, geniş görüntüyü dönüşe bırak",
            "out": "Canlının gövdesi baştan sona görünüyor. Çanı gösteren görüntü araçta kalıyor; bu paketten bile bakan biri hangi dalışta çekildiğini doğrulayamıyor."
          }
        ]
      },
      "ab": {
        "text": "Parlak damarlar sönünce arkalarında çamurlu bir taş kalıyor. Nil ilk kalamar çekiminin zamanının araç günlüğünde durduğunu hatırlatıyor; içeriğe sonradan eklemeniz gerek. Öte yandan birkaç saniye daha beklediğinizde aynı damar bir taş ötede yeniden parlıyor.",
        "opts": [
          {
            "label": "Kalamar kaydını araç günlüğündeki zamanla eşleştir",
            "out": "Zamanlar tutuyor. Aynı anda batığın kenarını gören sabit kamera da çalışıyormuş; kısa görüntüsü önüne düşüyor."
          },
          {
            "label": "Bir sonraki parıltıyı izle, oluşumun taşla bağını kontrol et",
            "out": "Parıltının aslında tabana yakın yüzen küçük bir canlı sürüsüyle yer değiştirdiği ortaya çıkıyor. Anı kaydettin, ama ilk kalamarın kayıt sırası şimdi uzak."
          }
        ]
      },
      "ba": {
        "text": "Üç izin ortasındaki gölge hafifçe açılıyor. Sağda gemi bordasına ait iki perçin de görünüyor; perçinlerin düzeni aynı yıllarda birkaç gemide ortak. Bir yandan yüzey ekibi tek bir kesin kimlik ya da ayrıntılı bir aday kaydı istiyor.",
        "opts": [
          {
            "label": "Orta izin görünmesini bekle, üçü de seçilirse kimliği yaz",
            "out": "Çamur bulutu dağılıyor. Orta iz de ortaya çıkıyor ama sandığından kısa; eski fotoğrafın çekildiği açı izi olduğundan uzun gösteriyormuş."
          },
          {
            "label": "Bordadaki perçinleri ikinci kanıt say, gönderime hazırlan",
            "out": "İki perçin eski fotoğraftaki sıraya uyuyor. Fakat Nil aynı dizilimi hazırlık dosyasındaki ikinci gemide de gösteriyor."
          }
        ]
      },
      "bb": {
        "text": "Kanyon girişindeki taşları haritadaki iki oyukla da eşleştirebiliyorsun. Nil, ana gemiden paylaşılan referans görüntüsünde birinde çatlağın ikiye ayrıldığını görüyor. Diğer oyukta ise içerisi daha geniş; o tarafa bakarsan ilk görüntüdeki çatlağa dönmeye zaman kalmayacak.",
        "opts": [
          {
            "label": "Çatlağın nereye ayrıldığını izle, hangi oyuk olduğunu belirle",
            "out": "Tabandaki koyu çizginin ikiye ayrıldığı yer ekrana giriyor. Artık yanlış oyuğu elemek mümkün; içerideki ayrım ayrıca bir yan geçidi gösteriyor."
          },
          {
            "label": "Geniş açıklığa bak, ikinci bir keşif noktası kaydet",
            "out": "Açıklığın duvarı etkileyici görünüyor ama ilk oyukta gördüğün çatlak burada yok. Nil, ikinci çekimin harita etiketinin henüz ayırt edilmediğini söylüyor."
          }
        ]
      },
      "aaa": {
        "text": "Yüzey ekibi kaydın ilk kısmını görüyor. Canlı ile çanın birlikte olduğu kare sağlam; ancak kapak görselinde dört ışık yerine parlak bir yansıma daha var. Mesaj penceresinde bir metinlik yer kaldı: Bilimsel not ya da belgesel için tek başlık.",
        "opts": [
          {
            "label": "Sönük noktayı ve kapak yansımasını ayrı ayrı not et",
            "out": "Yüzeydeki gözlemci aynı canlıyı seçip görüntüye “konumu doğrulandı” kaydı düşüyor."
          },
          {
            "label": "Canlıya “beş ışıklı” başlığı koy, belgesel seçkisine yolla",
            "out": "Yansıma kaydın geri kalanında yok. Paket ilgi görüyor ama yüzeydeki uzman tür tarifini kapak görüntüsünden çıkaramıyor."
          }
        ]
      },
      "aab": {
        "text": "Temiz yakın çekimin izleyicisi var, araştırma karşılığı yok; alıcı dosyanın yerini soruyor. Nil alıcının dijital ön izlemeyi kapatacağını, ama sesli not defterinin biraz daha açık kalacağını söylüyor. Geminin konum dosyası sizde ve yüzeye varana dek gönderime dönülmeyecek.",
        "opts": [
          {
            "label": "Yer belirsizliğini dürüstçe not düş, kayda aday gözüyle bakılmasını iste",
            "out": "Görüntünün yanında bir uyarı beliriyor. Dönüşte geniş kaydı sunabilirsin, fakat bu akşam kapanan bilim oturumuna dosya yetişmeyecek."
          },
          {
            "label": "Yer hanesini kesinmiş gibi doldurup ilk gösterime yetiştir",
            "out": "Karelerdeki zemin akışı yazdığın konumla uyuşmuyor. Alıcı, yanlış kayıt yüzünden klibi keşif oturumundan çekiyor."
          }
        ]
      },
      "aba": {
        "text": "İki görüntünün zamanı aynı ama sabit kamerada kalamarın yalnız sönük ışığı ve çan seçiliyor. Görüntü yetmiyormuş gibi duruyor; Nil, ışığın sönük kaldığı birkaç ortak kareyi gösterebiliyor. Yüzeyden daha temiz bir görüntü istenmiş.",
        "opts": [
          {
            "label": "Ortak sönük ışığı göster, zayıf kaydı bağlamıyla gönder",
            "out": "Yüzey ekibi iki karedeki aynı hareketi izliyor ve gözlemi çanın konumuna bağlıyor."
          },
          {
            "label": "Sabit çekimi bırak, yalnız netleştirilmiş yakın görüntüyü yolla",
            "out": "Görüntünün kenarı netleşirken sönük nokta bütünüyle kayboluyor. İzleyenlerin bölgeyle eşleştirebileceği tek ayırt edici iz siliniyor."
          }
        ]
      },
      "abb": {
        "text": "Taşın kendisi parlamıyor. Küçük sürünün görüntüsü açık ama türü seçilemiyor. Yüzey ekibi kaydı “gözlem” diye arşivleyebilir; katalogda yer açılması için ise kesin sınıflandırma isteniyor.",
        "opts": [
          {
            "label": "Sürüyü “sınıflandırılmamış gözlem” olarak arşivle",
            "out": "Kayda küçük bir not ekleniyor. Sonraki dalış aynı bölgeye bakabilir; bugün kalamar da sürünün türü de doğrulanmadı."
          },
          {
            "label": "Yeni oluşum bulduk diyerek “parlayan taş” diye kaydet",
            "out": "Ardışık karelerde ışığın taşlar arasında hareket ettiği görülüyor. Dosya keşif listesine girmeden geri çevriliyor."
          }
        ]
      },
      "baa": {
        "text": "Orta iz artık seçiliyor. Nil fotoğrafı çevirdiğinde görünür üç izin de düzeni tutuyor. Çanda yıllardır kapalı duran çatlaktan bir şerit boya da görünüyor. Yüzey ekibi tek bir sağlam kimliğe razı; belgeselci ayrıca “batmadan önce kırılmış” ayrıntısı istiyor.",
        "opts": [
          {
            "label": "Çandaki izleri sun, hasarın zamanını açık bırak",
            "out": "Fotoğraf ve canlı çekim yan yana gelince arşivci aynı çanı tanıyor. Geminin yeri deftere ilk kez kesin olarak işleniyor."
          },
          {
            "label": "Kırığın tarihini tahmin et, kimliği bu öykünün üzerinden sun",
            "out": "Kırığın üzerindeki boya tabakası ekibin sunduğu öyküyle örtüşmüyor. Kimlik kanıtı inceleniyor ama isim alanı bugün boş kalıyor."
          }
        ]
      },
      "bab": {
        "text": "Perçinler iki gemiye de uyuyor. Güvertedeki açık kanalda kayıt geri sayıyor; Nil “adaşı da olabilir” notunu yükleyebileceğini söylüyor. Organizasyon ekibinde ilk geminin bulunmasını bekleyen insanlar var.",
        "opts": [
          {
            "label": "İki gemiyi de olası göster, ayrımı ileriki dalışa bırak",
            "out": "Arşivde iki aday kalıyor. Emeğiniz kayıt altına alınıyor ama aranılan geminin nerede olduğu belirlenemiyor."
          },
          {
            "label": "İlk geminin adını ilan et, kalabalığa net yanıt ver",
            "out": "Arşivci ikinci geminin aynı perçin fotoğrafını perdeye alıyor. Duyuru iptal ediliyor; rapor sizin kesin iddianızla çelişiyor."
          }
        ]
      },
      "bba": {
        "text": "İkiye ayrılan çatlak sayesinde oyuk belli oldu. Basit kroki gönderime hazır, ama yan geçidin sonu çekimde görünmüyor. Yüzey ekibi ya görünen sınırla yetinecek ya da birkaç saniyelik ek çekimi bekleyecek; alıcı penceresindeki süre daralıyor.",
        "opts": [
          {
            "label": "Haritayı görünen sınırıyla gönder, yan geçidi açık uçlu bırak",
            "out": "Kroki ve iki taşın görüntüsü aynı paketle yüzeye ulaşıyor. Bir sonraki dalış ilk kez doğru girişe yönlendirilebilecek."
          },
          {
            "label": "Yan geçidin sonunu da görmeden haritayı gönderme",
            "out": "Son köşe seçilmeden aktarım penceresi kapanıyor. Hazır olan giriş haritası da toplantıya yetişmiyor."
          }
        ]
      },
      "bbb": {
        "text": "İkinci açıklığın görüntüsü iyi ama koordinat etiketi yok. İlk girişin taşları ise sadece baştaki geniş çekimde görünüyor ve o dosya hazır. Yüzey ekibine bugün doğrulanmış bir harita değil, sınırlı da olsa gözlem yollayabilirsin.",
        "opts": [
          {
            "label": "Yer iddiası olmadan iki farklı açıklığın kaydını bırak",
            "out": "İki görüntü de korunuyor, ikisinin aynı yer olmadığı not ediliyor. Harita ekibi bu dalış için giriş işareti koyamıyor."
          },
          {
            "label": "İkinci açıklığa birincinin etiketini takıp haritayı yolla",
            "out": "İlk kayıttaki ayrık taşlar yeni görüntüde yok. Haritacı eşleştirmeyi açıkça reddediyor; kulaklıkta görevin kapandığını duyuyorsun."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Bir Işık Eksik",
        "place": "Araştırma gemisinin karanlık gösterim odası",
        "scene": "Yüzeye dönünce iki görüntüyü yan yana izliyorsun. Çan her iki karede sabit; aynı sönük nokta üstünden bir kez geçiyor. İlk kez biri “kalamarı burada gördünüz” diyebiliyor.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Beşinci Işık",
        "place": "Geminin basın masasındaki bekleme ekranı",
        "scene": "Canlı ilk yayında büyüleyici görünüyor. Uzman yanlış başlığı silerken keşif listesi kapanıyor; çekim arşivde kalıyor ama tür kaydı çıkarılamıyor.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Yer Doğrulanacak",
        "place": "Yüzey gemisinde kayıt sırasının sonu",
        "scene": "Geniş çekiminiz daha sonra görülmek üzere ayrıldı. Camın arkasındaki toplantı bitiyor. İlk doğrulamanın yapıldığı o akşamın tutanağına gözleminiz girmedi.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Kartı Masadan Aldılar",
        "place": "Geminin boş projeksiyon duvarı",
        "scene": "Ekranda kaydın adı bir an görünüp siliniyor. Sorulan konumu kanıtlayamayınca keşif sırasını kaybettiniz; yerin kesin yazılması görüntüyü de şüpheli kıldı.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "İki Kameranın Arasında",
        "place": "Araştırma kabininin ortak ekranı",
        "scene": "Geniş görüntüde nokta çanın ardından çıkarken yakın görüntüde kalamarın gövdesi ortaya geliyor. Nil iki pencerenin yanına aynı saati yazıyor. Gözlem doğrulandı.",
        "verdict": "success"
      },
      "abab": {
        "title": "Düzgün Ama Adsız",
        "place": "Denizaltının görüntü masası",
        "scene": "Pürüzsüz kayıtta canlı var, ayırıcı iz artık yok. Yüzeyden “eşleştirilemedi” yanıtı gelince boş kalan koordinat satırına bakıyorsun.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Sürünün Geçtiği Yer",
        "place": "Geminin örnek görüntü arşivi",
        "scene": "Işıkların taştan taşa ilerlediği kısa kesit arşive giriyor. Yeni bir tür ya da oluşum bulunduğu iddiası çıkmadı. İlk kalamarın nerede görüldüğünü de doğrulayamadınız.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Taş Yerinde Kaldı",
        "place": "Yüzey gemisindeki geri çevrilen kayıt kuyruğu",
        "scene": "Kayıt masasındaki görevli görüntüyü durduruyor: ışık bir sonraki karede taşın üstünden ayrılıyor. Gönderiminiz yanlış sınıflandırma yüzünden kapanıyor.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Çanın Üç İzi",
        "place": "Yüzeydeki batık haritasının başı",
        "scene": "Eski fotoğrafla yeni görüntüde aynı oyuk ve üç iz beliriyor. Arşivci haritadaki boş noktaya batığın adını yazdırıyor. Gövdeye dokunmadan kimliği saptadınız.",
        "verdict": "success"
      },
      "baab": {
        "title": "Önce mi Sonra mı?",
        "place": "Geminin doğrulama masası",
        "scene": "Çanın kaydı önünüzde duruyor ama kırığın tarihini anlatan kart ters çevriliyor. İlk buluntuyu bildirdiniz; ek iddia yüzünden kimliği aynı oturumda kayda geçiremediniz.",
        "verdict": "cost"
      },
      "baba": {
        "title": "İki Aday Kaldı",
        "place": "Batıklar arşivinin geçici rafı",
        "scene": "Arşivci aynı üç iz yerine iki geminin perçin düzenini koyuyor. Konumu belli olan bir batık artık var, ama aradığınız geminin bulunduğunu ilan edemiyorsunuz.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Yanlış Ad",
        "place": "Geminin sönen duyuru panosu",
        "scene": "Beklenen geminin adı ekrandan indiriliyor. Perçinlerin ikisine de uyduğu gösterildiğinde kimlik iddianız tümüyle geri alınmış oluyor.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Haritada Açılan Yer",
        "place": "Yüzey gemisinin dalış planı masası",
        "scene": "İki kaya ve ayrılan çatlak aynı harita karesinde birleşiyor. Yüzey ekibi ilk geçişi doğru yerden planlıyor; haritada daha önce olmayan gerçek bir giriş var.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Eksik Çizginin Peşinde",
        "place": "Denizaltının kapanan aktarım ekranı",
        "scene": "Ekrandaki çizgi son köşeye varamadan pencere kapanıyor. Tamamlanmış giriş kaydını vaktinde paylaşmadığınız için dalış teslimi boş görünüyor.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Aynı Olmayan İki Oyuk",
        "place": "Yüzeydeki inceleme dolabı",
        "scene": "İki ayrı görüntü yan yana saklanıyor, etiketler “doğrulanmadı”. Keşif ihtimali korunuyor ama ekibe kullanılabilir bir geçit haritası veremediniz.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Kâğıttaki Yanlış Geçit",
        "place": "Yüzey gemisinin kırmızı işaretli haritası",
        "scene": "Haritacı yanlış etiketin üstünü kırmızı kalemle çiziyor. Son koordinat doğrulanamadı; sonraki dalış planına sizden gelen hiçbir giriş konmadı.",
        "verdict": "failure"
      }
    }
  },
  "yanardag": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Adadaki tatilinin son sabahı pencere tek seferde sarsılıyor. Yanardağın üstündeki gri sütun büyürken otel boşaltılıyor. Son geminin yolcu listesi kapanmadan limana inmen gerek. Ön kapıda belediye otobüsü görünüyor ama neredeyse dolu. Arka avludaki otel servisini görevli henüz bırakmamış; kırmızı panoda liman yolu “yeniden kontrol ediliyor” görünüyor.",
        "opts": [
          {
            "label": "Belediye otobüsünün sırasına gir",
            "out": "Son boş koltuğa sen oturuyorsun. Görevli camına yolcu kartı yapıştırırken arkandaki çift otobüse sığmıyor."
          },
          {
            "label": "Arka avludaki otel servisini bekle",
            "out": "Avluda az kişi var. Görevli daha çok yer olduğunu söylüyor, ama yol açılmadan kimseyi götüremiyor. Bu arada sana otelin liman listesini gösteriyor."
          }
        ]
      },
      "a": {
        "text": "Otobüs yokuşta durunca listeye adının işlendiğini görüyorsun. Şoför bir sonraki durağı soranlara çatlak köprü yüzünden cevabın henüz gelmediğini söylüyor. İlk durakta inersen oradaki liman görevlisinin danışma masasına ulaşırsın; otobüste kalırsan bir koltuğun garanti ama süresi belirsiz.",
        "opts": [
          {
            "label": "Otobüste kal, yönlendirme gelince devam et",
            "out": "Otobüs kontrol noktasında bekliyor. Şoför ön camdaki kartı çıkarıp görevliye veriyor; kartta önceki limanın adı var."
          },
          {
            "label": "İlk duraktaki liman danışmasına git",
            "out": "Otobüs kalkınca durakta otelden tanıdığın Nevin ile Ekrem’i görüyorsun. Araçları yolda kalmış, adları ise kimsenin elindeki yolcu çizelgesinde yok."
          }
        ]
      },
      "b": {
        "text": "Otelin yazdırdığı liman listesi kapı açılmadan önce tutulmuş. Sırada iki çanta ve daha az yolcu var. Resepsiyondaki memur ek kayıtları ana irtibata iletebilir; avlu görevlisi ise kısa süre içinde yedek geçit için onay beklediğini söylüyor. İkisini de bekleyecek kadar zamanın yok.",
        "opts": [
          {
            "label": "Yeni yolcu listesini resepsiyonla doğrula",
            "out": "Resepsiyondaki ekranda bir çocuğun adı iki defa var. Görevli bir kaydın ilk otobüse, diğerinin otel servisine yazıldığını fark ediyor."
          },
          {
            "label": "Avlu görevlisiyle kal, onaylı servis hareketini kaçırma",
            "out": "Sana küçük bir yolcu fişi veriliyor. Fişte limanın arka kapısı ve aracın adı var. Birazdan yeni gelenlere dağıtılan fişlerde kapı numarası değişiyor."
          }
        ]
      },
      "aa": {
        "text": "Ön camdaki kart eski güzergâha ait. Yeni açılan servis yolu yalnız adları önceden gönderilmiş araçları alıyor. Otobüsün kendi listesi var; kontrol görevlisi bu listeyi yeni kapıyla eşleştirebilir. Karşı yoldaki başka bir otobüste ise birkaç kişi inmeye hazırlanıyor; sürücüsünün hangi iskelede duracağı henüz yazılı değil.",
        "opts": [
          {
            "label": "Kendi otobüsünün listesini kontrol görevlisine göster",
            "out": "Görevli otobüse yer açıyor; yeni kartta “küçük iskele” yazıyor. Vardığınızda ana kapıda aynı anda biniş alınmadığı söyleniyor."
          },
          {
            "label": "Karşı otobüse geç, bekleme sırasını atla",
            "out": "Yeni otobüs hızla kalkıyor ama yolcularını ana iskeledeki eski bekleme alanına bırakıyor. Senin adın küçük iskelenin otobüs listesinde kalmış."
          }
        ]
      },
      "ab": {
        "text": "Danışmadaki görevli Nevin ile Ekrem’in ek kayıt fişini doldurabilir. Masanın yanından limana giden son kısa servis kalkacak; şoför seni şahsen görürse bir koltuğu tutabilir. Çiftin kimlikleri çantada fakat araçla birlikte yolda kalan telefonlarında otel kaydı var.",
        "opts": [
          {
            "label": "Çifti görevliye tanıt, bir sonraki araç listesine birlikte gir",
            "out": "Görevli oteli arayıp adları doğrulatıyor. Üç kişiye bilezik veriliyor. Son araçta üç yer olduğu söylense de liman fişi araç listesiyle aynı belge değil."
          },
          {
            "label": "Kısa servisteki koltuğunu al, çifti danışmaya bırak",
            "out": "Servis seni kıyıya indiriyor. Danışmadaki masanın numarası sende; buradaki ekranda Nevin ile Ekrem henüz görünmüyor."
          }
        ]
      },
      "ba": {
        "text": "Çocuk ilk otobüsten inmemiş gibi kayda düşmüş ama otelin avlusunda olduğuna dair görüntü yeni. Üzerindeki yeşil okul çantası ayırt edici. Limanda bir yakını bekliyor; servis hareket etmeden iki kaydı birleştirebilir veya boş koltuğuna geçip otel görevlisinin yazılı bildirimi beklemesini isteyebilirsin.",
        "opts": [
          {
            "label": "Tek kaydı görevliyle düzelt, çocuğun yerini kesinleştir",
            "out": "Görevli avludaki çocukla listedeki kaydın aynı olduğunu doğruluyor. Yeni servis listesinde ikinizin adı var; limanda teslim masasına da bilgi gidiyor."
          },
          {
            "label": "Koltuk boşken bin, karışıklığı otelin yazılı bildirimine bırak",
            "out": "Servis seni götürüyor. Avluda son gördüğün yeşil çanta açılan otel kapısının önünde kalıyor; vardığında iki kayıt hâlâ ayrı."
          }
        ]
      },
      "bb": {
        "text": "Eski fiş “arka kapı 2” diyor; onaylı yeni fişlerde “arka kapı 4” var. Senin servisindeki görevlilerden biri ilk duyurunun kalktığını, öteki ise kapı değişse de aracınızın aynı kaldığını söylüyor. Ön kapıya koşan turistler açık bir gişe gördüklerini söylüyor.",
        "opts": [
          {
            "label": "Avlu görevlisine iki fişi de göster, kendi aracının güncel kapısını sor",
            "out": "Aracın adı değişmemiş, ancak indirileceğiniz kapı artık 4. Görevli eski fişe yeni numarayı basıp servisi yola çıkarıyor."
          },
          {
            "label": "İlk fişinle öndeki açık gişeye git",
            "out": "Açık gişe biniş değil, eski kapıya gelenleri sayıyor. Hareket eden son servisi camdan görüyorsun; seni alan yeni bir kayıt yok."
          }
        ]
      },
      "aaa": {
        "text": "Küçük iskelede otobüsten önce inen bir çocuk, bileziğindeki grubun ana kapıda olduğunu söylüyor. Görevlinin masasında kırmızı ipi olan bir teslim panosu var; biniş turnikesinin düdüğü ise şimdi çalıyor. Senin ismin güncel listede.",
        "opts": [
          {
            "label": "Görevliye çocuğun bileziğini göster, ardından kendi sırana geç",
            "out": "Görevli aileyi hangi kapıda beklettiğini kayıttan görüyor. Sen sırayı kaybetmeden teslim çağrısı anons ediliyor."
          },
          {
            "label": "Ana kapıda ailesini bulmak için sıradan ayrıl",
            "out": "Ana kapıda aile yerine kapanmış bir gişe var. Geri döndüğünde çocuk görevlinin yanında ama geminin yolcu listesi mühürlenmiş."
          }
        ]
      },
      "aab": {
        "text": "Eski ana iskelede iki sıra oluşmuş. Uzun olan sıranın tepesinde biniş değil, “itiraz kaydı” yazıyor. Görevli küçük iskeleden yolcu teyidi alabilirse adını aktarabilir. Boştaki görevlide ise bir gece kalacakların listesi duruyor.",
        "opts": [
          {
            "label": "Teyit masasında otobüs kartını okut, aktarım iste",
            "out": "Otobüs kartı tanınıyor fakat aktarımın tamamlanmasını beklerken gemi açılıyor. İsmin doğru kayda alınıyor ve kapalı salona giriyorsun."
          },
          {
            "label": "Kalabalığın oluşturduğu sırayı biniş sanıp yerini tut",
            "out": "Önün açıldığında gişeden bilet değil form veriliyor. İskeleden ayrılan gemide senin eski otobüs kartınla açılmış bir koltuk yok."
          }
        ]
      },
      "aba": {
        "text": "Araç sizi kıyıya getiriyor ama biniş görevlisi bilezikten ayrı bir onay istiyor. Danışma kaydını ekranda gösterebiliyor; Ekrem’in adı soyadının ilk harfinde farklı yazılmış. Gişenin yanındaki görevlide düzeltme ekranı, turnikede ise hareket çağrısı var.",
        "opts": [
          {
            "label": "Ekrem’in adını görevliyle düzelt, üç onayı birlikte göster",
            "out": "Nevin ile Ekrem’in onayı aynı ekrana düşüyor. Üçünüz, kapanacak son grupta içeri alınıyorsunuz."
          },
          {
            "label": "Kendi doğru fişinle geç, çiftin düzeltmesini görevliye bırak",
            "out": "Sen gemiye geçerken Ekrem ile Nevin’in adları düzeltme masasında kalıyor. Görevli ikisini kapalı bekleme salonuna alıyor."
          }
        ]
      },
      "abb": {
        "text": "Kıyıda bileziğin kabul ediliyor. Danışma masası telefonda, çifti kayda almak için otel adını ve kimin yanına gideceklerini tekrar soruyor. Kısa bir cevapla doğru masayı tarif edebilir ya da turnikeden çıkıp çifti bizzat arayabilirsin; bir kez çıkarsan sıran yanacak.",
        "opts": [
          {
            "label": "Danışmaya otel adını ve kayıt görevlisinin masasını söyle",
            "out": "Görevli çifti doğru çizelgeye alıyor ama onlar gemiye yetişemiyor. Sen geçiyorsun; Nevin telefonla kapalı salona kabul edildiklerini söylüyor."
          },
          {
            "label": "Turnikeden dışarı çıkıp çifti kendin ara",
            "out": "Danışma masası boşaltılmış. Çiftin başka kayıt noktasına alındığını öğrenene kadar geri dönüş kapısı da kapanıyor."
          }
        ]
      },
      "baa": {
        "text": "Limanın teslim masasında yeşil çantalı çocuğu bekleyen teyzesinin adı yazıyor. Bir görevli onay bekliyor, öbürü senin numaranı biniş için okuyor. Çocuğun ilk kartı geçersiz; güncel listeyi gönderen otel görevlisinin kaşesi yeni kâğıtta.",
        "opts": [
          {
            "label": "Yeni listeyi teslim masasına bırak, kendi çağrına dön",
            "out": "Masadaki görevli çocuğun doğru kayıtla teyzesine teslim edildiğini bildiriyor. Biniş sırasında isimleri yeniden okunuyor; üçünüz de güvertedesiniz."
          },
          {
            "label": "Çocuğu da yanına kat, tek kartla birlikte turnikeye yönel",
            "out": "Turnike ikinci kişiyi kabul etmiyor. Çocuk teslim masasına dönüyor ama sen uygun sırayı geri aldığında listen kapanmış."
          }
        ]
      },
      "bab": {
        "text": "Kıyıdaki ekranda iki kayıt yüzünden çocuk “açık” görünüyor. Bir görevli hatayı tarif edersen otelle aranda teyit alabilir. Yan taraftaki hızlanan sırada ise gönüllüler arayıp çocuğun gemiden inmiş olabileceğini söylüyor. Teyit henüz gelmedi.",
        "opts": [
          {
            "label": "Yeşil çantayı ve avludaki son görülüşü görevliye bildir",
            "out": "Otel teyidi geliyor: çocuk avludaki sorumluda. Sen gemiye biniyorsun, teyzesi kapalı karşılama salonuna yönlendiriliyor."
          },
          {
            "label": "Gönüllülerin sırasına katıl, çocuğu kıyıda aramaya başla",
            "out": "Aranan kayıt kıyıda hiç kullanılmamış. Sıradan ayrıldığın sürede adın okunuyor; döndüğünde kendi binişin de kapanmış."
          }
        ]
      },
      "bba": {
        "text": "Arka kapı 4’te araç fişin geçerli. Yalnız iki yolcu bavullarıyla birlikte eski 2 numaralı kapıda sizi bekliyor. Görevli listedeki adları görürse onları çağırabilir; ama sen yolcu numaranı teslim etmeden kapılar arasındaki koridora geçersen biniş çağrını kaçırabilirsin.",
        "opts": [
          {
            "label": "Kapı görevlisine listedeki iki boş sırayı göster, burada kal",
            "out": "Görevli isimleri anons ediyor. Yolcular yönleri doğrulayıp geliyor; senin numaran okunduktan hemen sonra son grup birlikte biniyor."
          },
          {
            "label": "İki yolcuyu bulmak için eski kapıya kendin dön",
            "out": "Onlara rastlıyorsun ama yeniden 4’e döndüğünüzde yürüyüş koridoru kapatılmış. Elinizdeki doğru fişler bir sonraki listeye kalıyor."
          }
        ]
      },
      "bbb": {
        "text": "Eski kapıdaki gişe kayıt alıyor ama senin fişin başka araca ait. Yetkili, yeni biniş kapandıktan sonra kapalı bekleme salonu için adını alabileceğini söylüyor. Açık görünen kıyı şeridinde başka bir biniş girişinin olduğunu söyleyenler de var; gişe panosunda ikinci gemi yok.",
        "opts": [
          {
            "label": "Elindeki eski fişi gösterip kapalı salon kaydına gir",
            "out": "Gişe adını gece listesine alıyor. Son gemiyi kaçırdığın kesin; içerideki görevliler yatak ayrılacağını bildiriyor."
          },
          {
            "label": "Kıyıdaki boş girişe git, başka bir gemi olabileceğine güven",
            "out": "Orada yalnızca karaya çekilmiş servis botunun brandası var. Gişeye dönünce kayıt penceresinin kapandığını görüyorsun."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Son Sırada Üç İsim",
        "place": "Küçük iskeleyi yeni geçmiş geminin güvertesi",
        "scene": "Çocuğun bileziği artık ailesinin bilekleri yanında. Görevli küçük iskele çizelgesinin son satırına üçünü işaretliyor. Sen de kıyıdan ayrılıyorsun.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Mühür Vuruldu",
        "place": "Küçük iskelenin biniş turnikesi",
        "scene": "Kapı görevlisi çocuğun ailesine ulaşıldığını söylüyor. Ama kırmızı mühür sen dönmeden basılmış. Son gemi sen kıyıdayken açılıyor.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Sonraki Çizelge",
        "place": "Eski ana iskelenin kapalı yolcu salonu",
        "scene": "Görevli otobüs kartını gece çizelgesine iliştiriyor. Kapalı, güvenli bir yere girdin; bugün gemiyle adadan çıkamadın.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Bilet Değil Form",
        "place": "Ana iskeledeki itiraz gişesi",
        "scene": "Sıra bittiğinde elindeki kâğıdın üzerinde “itiraz” yazıyor. Gemi kalktı ve bekleme listesine de geçirilmedin.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Üçüncü Bilezik",
        "place": "Son geminin giriş rampası",
        "scene": "Nevin, Ekrem’in düzeltilmiş fişini sıkıca tutuyor. Görevli üç bileziği peş peşe okuttuğunda kahramanlık anonsu yok; üç kişi de doğru gemiye biniyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "İki İsim Karada",
        "place": "Geminin kıyıya bakan yan sırası",
        "scene": "İskeleden uzaklaşırken danışma ekranında iki tanıdık adın soluk kaldığını görüyorsun. Adayı terk ettin; Nevin ile Ekrem bu gemide değil, görevli salonunda bekliyor.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Kapalı Salondan Arama",
        "place": "Son geminin telefon çekmeye başlayan baş tarafı",
        "scene": "Telefon açıldığında Nevin, hangi masanın onları kapalı salona aldığını anlatıyor. Sen adadan ayrıldın, onlar için tahliye bu akşam tamamlanmadı.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Dönmeye Yetmeyen Yol",
        "place": "Liman danışmasının boş masası",
        "scene": "Masadaki kâğıtlarda çiftin yönlendirildiği yer var, masanın kendisi boş. Dışarı çıktığında biniş sırasına dönüş kapalı; sen de çift de bu gemiye yetişmediniz.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Tek Kayıt",
        "place": "Güvertedeki aile karşılama bankı",
        "scene": "Yeşil çanta teyzesinin omzuna asılı. Görevli ikinci ismi çizelgeden silip kapatıyor; hem çocuk ailesinde hem sen gemidesin.",
        "verdict": "success"
      },
      "baab": {
        "title": "Kaçan Numara",
        "place": "Dördüncü kapının turnike yanı",
        "scene": "Görevli çocuğu teslim masasına götürürken senin numaran son kez okunuyor. Kartın elinde kaldı. Gemi sensiz çıktı.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Yerini Biliyorlar",
        "place": "Gemideki biniş listesi panosu",
        "scene": "Görevli telefonla çocuğun oteldeki yerini teyit ediyor. Sen geçtin, teyzesi bekleme salonuna alındı; buluşma bugün gerçekleşmedi.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Kıyıda Aranan Avlu",
        "place": "Limanın boş karşılama koridoru",
        "scene": "Ekranda çocuğun avluda bulunduğu yeni kayıt açılıyor. Onu yanlış yerde ararken kendi adın silinmiş; gemiye yetişemedin.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "İki Boş Satır Doldu",
        "place": "Dördüncü kapının gemiye açılan geçidi",
        "scene": "Görevli listedeki boş iki satıra işaret koyuyor. İkisi de doğru kapıya geldi; son grubun arkasından geçince gemi ağır ağır hareket ediyor.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Fiş Doğru, Kapı Kapalı",
        "place": "İki iskele arasındaki kapanmış koridor",
        "scene": "Eski kapıdaki iki yolcu yanında, fişleriniz geçerli. Ama zamanında geçilmemiş gişeler sessiz. Bu sefer hiçbiriniz son gemiye binemedi.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Geminin Yerine Bir Sandalye",
        "place": "Eski iskelede açılan gece salonu",
        "scene": "Fişin arkasına gece kaydı basılıyor. Gemi yok; sana pencereden uzak bir sandalye veriliyor. Bu gece adadasın ama nerede olduğunu biliyorlar.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Branda Sesi",
        "place": "Boş servis yanaşma yeri",
        "scene": "Rüzgâr brandayı kaldırınca altındaki küçük botun karada durduğunu görüyorsun. Dönüş yolundaki gişe kapandı; ne gemiye ne kayıtlı salona yetiştin.",
        "verdict": "failure"
      }
    }
  },
  "final": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Kupa finalinde skor 1-1. Doksanıncı dakikada oyuna giriyorsun. Hakem dört dakika ekledi; eşitlik bozulmazsa uzatma var. İlk top sana geliyor. İki stoperin arasındaki aralık bir açılıp bir kapanıyor. Sağda Deniz boş, ama sol bekin çoktan hücuma çıktığını görüyorsun: Top kaybında geride yalnız kaptan kalacak.",
        "opts": [
          {
            "label": "Stoperlerin arasına sür",
            "out": "Aradaki boşluğa ilk adımı atıyorsun. İkinci stoper yetişemeyince seni ceza sahasının hemen dışında durduruyor. Hakem serbest vuruş veriyor."
          },
          {
            "label": "Deniz’e pas verip sağdan hücuma katıl",
            "out": "Deniz çizgide topu tutuyor. İki stoper seni bırakıp ona doğru kayıyor; arkalarında kalan tek savunmacı eliyle yardım istiyor."
          }
        ]
      },
      "a": {
        "text": "Ceza yayının sağ ucundasın. Kaleci bir yandan barajı diziyor, bir yandan arka direkteki boşluğa bakıyor. Hakem henüz düdükle beklemeni istemedi; kaptan kısa pas için yanında. Kendi kalenin önünde ise rakibin en hızlı oyuncusu, stoperinin omzunda bekliyor.",
        "opts": [
          {
            "label": "Kaleci hâlâ yer ararken çabuk kullan",
            "out": "Kaptan topu ayağının altından bırakıyor. İlk savunmacı dengesiz yakalanıyor; ikinci savunmacı kısa pasa dönüyor."
          },
          {
            "label": "Baraj kurulsun, arka direği hedefle",
            "out": "Rakip beş kişiyi baraja çekiyor. Deniz arka direğin biraz dışında; ona bakan savunmacının gözüyse topta."
          }
        ]
      },
      "b": {
        "text": "Deniz sırtında rakibi taşıyor. Kısa pasla tekrar seni bulabilir, ama yanında çıkış yapabileceği boş alan yok. Arkasındaki sağ bek ileri koşuyor; onu kullanmak iki savunmacıyı geçebilir, ancak pas gecikirse rakip koşuyu kapatacak.",
        "opts": [
          {
            "label": "Deniz’den ilk dokunuşta geri pas iste",
            "out": "Top gelirken Deniz’e çıkan stoperin boşalttığı aralık açılıyor. Kaleye bakan sağ ayağına geldi; kaptanın karşı çaprazda eli havada."
          },
          {
            "label": "Sağ bekin bindirmesini kullan",
            "out": "Sağ bek topu çizgiye yakın alıyor. Rakip onu geriden takip ediyor; önde bekleyen tek stoper ön direği işaret ediyor."
          }
        ]
      },
      "aa": {
        "text": "Çabuk pasla ceza yayına yetiştin. Kaleci ön direğe doğru ağırlık veriyor; uzak köşeyi görüyorsun. Deniz de penaltı noktasına doğru dönmüş ama önünden savunmacı koşuyor. Kısa köşeyi kapatan kaptanın geriye dönüşüne en az birkaç saniye var.",
        "opts": [
          {
            "label": "Kalecinin boş bıraktığı tarafa vur",
            "out": "Top uzak direğin içine değil, dibine çarpıyor. Yayda kalan topa hem sen hem kaleci yöneliyorsunuz."
          },
          {
            "label": "Deniz’i savunmacının arkasında bulmaya çalış",
            "out": "Savunmacı topa uzanıp değiyor; Deniz’e giden pas, ters yönde rakibin hızlı oyuncusunun önüne düşüyor."
          }
        ]
      },
      "ab": {
        "text": "Hakem düdüğü çaldı. Deniz’in arkasındaki savunmacı topa bakıyor; Deniz koşusuna erken başlarsa bir adım önde kalacak. Ön tarafta iki takım arkadaşın barajdan çıkıp yay çevresine geliyor, kaleci ise ortayı bekleyerek kaleden yarım adım açılmış.",
        "opts": [
          {
            "label": "Ortayı Deniz’in koşuyu geciktirmesini bekleyip kes",
            "out": "Deniz topa yetişiyor ve kafayla içeri indiriyor. Kaleci arka direğe uzanmış; ağzında bir savunmacı kaleyi tek başına tutuyor."
          },
          {
            "label": "Kaleci açılmışken vuruşu doğrudan kaleye gönder",
            "out": "Kaleci toparlanıp topu yumrukluyor. Top çizgiye çıkmıyor; ceza yayı dışında kaptanın önüne sekiyor."
          }
        ]
      },
      "ba": {
        "text": "Kaptan çaprazda boş, ama topun yanında bekleyen savunmacı yüzünü dönmeye başladı. Vuruş yolunda iki rakip üst üste geldi; ikisi de senin kaleye vuracağını sanıyor. İstediğini yapacak yalnızca bir dokunuşun var.",
        "opts": [
          {
            "label": "Kaptana tek dokunuşla ver",
            "out": "Kaptan topu kontrol etmeden kaleye gönderiyor. Kaleci topu tam tutamıyor; Deniz kapattığı yönden kaleye koşuyor."
          },
          {
            "label": "Savunmacılara rağmen ilk anda vur",
            "out": "Şut ilk rakibe takılıyor. Kaptanın sana doğru koştuğu yerden boş kalan orta alanı şimdi rakip dolduruyor."
          }
        ]
      },
      "bb": {
        "text": "Sağ bek çizgide topu kapatıyor. Önde yalnız stoper var; fakat yakınındaki forvet koşuya başladığında rakibin ön direkte ona ayak uydurduğunu görüyorsun. Uzak direkte Deniz ellerini indirip orta yere yanaştı. Arkadaki pas istasyonunu kaptan kapatabilir.",
        "opts": [
          {
            "label": "Çizgiye inip topu geriye çıkarmasını iste",
            "out": "Pas Deniz’in ilerisine açılıyor; sen ceza sahasına girerken savunmacı hâlâ ön direğe bakıyor."
          },
          {
            "label": "Forvetin ön direk koşusuna erkenden orta iste",
            "out": "Forvetin önüne çıkan stoper kafayı vuruyor. Top taca çıkmıyor: Sağ bekin bıraktığı boş çizgiden rakip hızlanıyor."
          }
        ]
      },
      "aaa": {
        "text": "Topu alırsan kale çizgisinde yalnız bir savunmacı kalacak. Sağ ayağın vuruşa uygun, ama kaleci yerden topa uzanırken seni de çizgiye yönlendiriyor. Daha geride Deniz kendini göstermiş; pas yavaş kalırsa kaleci geri dönebilir.",
        "opts": [
          {
            "label": "Topu Deniz’in önüne bırak",
            "out": "Kaleci sana uzanırken ters yönde kalan Deniz tek vuruşla topu çizgiden geçiriyor."
          },
          {
            "label": "Daralan açıdan seken topa kendin vur",
            "out": "Top dış ağlara vuruyor. Yakın tribün ses çıkarıyor ama hakem kale vuruşunu gösteriyor."
          }
        ]
      },
      "aab": {
        "text": "Rakibin adamı merkezden koşuyor; solundaki takım arkadaşı ise ceza yayına önce varacak. Kaptan kenarda senin dönmeni bekliyor. Topa hamle edersen tek bir pasla ikiniz de oyun dışında kalabilirsiniz, ama geri dönersen rakip vuruş mesafesine girebilir.",
        "opts": [
          {
            "label": "Kaptana merkezde kalmasını söyle, pas yolunu kapat",
            "out": "Rakip tek başına vurmak zorunda kalıyor. Kalecin topu iki hamlede kapatıyor, üstünüze koşan kimse kalmıyor."
          },
          {
            "label": "Topa yetiştiğini düşünerek ilk anda öne çık",
            "out": "Rakip topu ayağından çıkarıyor. Geri döndüğünde diğer oyuncu kaleciyle karşı karşıya kalmış."
          }
        ]
      },
      "aba": {
        "text": "Deniz’in indirdiği top sana bel hizasında geliyor. Çizgideki savunmacı omzunu sana verdi; kaptan arkandan gelen topu daha rahat görebilir. Kaleci kalkmadan şansın var, ancak topu bekletirsen çizgi savunması iki kişiye çıkacak.",
        "opts": [
          {
            "label": "Topa dokunmadan kaptanın önünü aç",
            "out": "Kaptan topu yere iner inmez kaleye yolluyor. Savunmacı hangi ayağa hamle edeceğini anlayamadan ağlar titriyor."
          },
          {
            "label": "Topu havadayken kaleye çevirmeyi dene",
            "out": "Ayağının dışına çarpan top açılıyor. Döndüğünde rakibin ilk pası doğru oyunu kurmuş bile."
          }
        ]
      },
      "abb": {
        "text": "Kaptanın önünde iki rakip toplanıyor. Kaleci hâlâ bir eli yerde; ama Deniz arka direkte vuruş yerine pas bekliyor. Top ikisinin arasından zorlanırsa rakip boş kanada hemen çıkabilir.",
        "opts": [
          {
            "label": "Kaptandan topu yana açmasını, Deniz’den içeri girmesini iste",
            "out": "İlk pas temiz geçiyor. Deniz köşede topu kapatsa da kaleci yetiştiği için yalnızca korner alabiliyorsunuz."
          },
          {
            "label": "Kaleci kalkmadan kaptana doğrudan şut işareti ver",
            "out": "Top ilk rakibin ayağına çarpıyor; böldüğünüz dizilişin boş tarafına atılan pas kendi kalenize doğru gidiyor."
          }
        ]
      },
      "baa": {
        "text": "Kalecinin elinden sıyrılan topu Deniz görüyor; aynı anda sağından biri geliyor. Kaptan şut çektiği anda kaleci birkaç adım öndeydi; kaleciyle kale arasında bir savunmacı ve sen vardın. Deniz arkadan geliyor. Seken topa sen gidersen bayrak kalkabilir.",
        "opts": [
          {
            "label": "Topa karışmadan Deniz’e bırak",
            "out": "Yandan ve geriden yetişen Deniz ayak içiyle vuruyor. Yardımcı hakemin bayrağı aşağıda."
          },
          {
            "label": "Kalecinin toparlanmasını beklemeden topu tamamla",
            "out": "Topu ağlara vuruyorsun. Sen daha dönmeden yardımcı hakem bayrağını kaldırmış."
          }
        ]
      },
      "bab": {
        "text": "Top sizin ceza sahanızın hemen dışında rakipte. Kaptan ara pası engellemek için döndü, kalecin topu görüyor. Rakip şut için durduğu anda önüne atlayabilir veya kalecinin görüşünü açık tutup arkadaki koşuyu karşılayabilirsin.",
        "opts": [
          {
            "label": "Şut yolundan çekilip arkadaki koşuyu karşıla",
            "out": "Kalecin şutu görüyor ve çekip alıyor. Arkadaki rakip boş yere direğe koşuyor."
          },
          {
            "label": "Şutu önüne atlayıp bedeninle kapatmayı dene",
            "out": "Top dizine vurup ters tarafa sekiyor. Kalecinin adımları bir tarafa, top diğer tarafa gidiyor."
          }
        ]
      },
      "bba": {
        "text": "Top sana doğru açılıyor. Deniz biraz geride; pası alırsa uzak köşeyi görebilir. Arkadan dönen rakibin adımlarını duyuyorsun. Kaleci ağırlığını yakın direğe vermiş; şutla pas arasında karar vermek için bir dokunuşun var.",
        "opts": [
          {
            "label": "Tek dokunuşla Deniz’e bırak",
            "out": "Deniz karşı köşeyi görüyor ve topu direğin yanından içeri gönderiyor."
          },
          {
            "label": "Kaleci dönmeden yakın direği dene",
            "out": "Kaleci ayağını usulca uzatıyor. Top ayağından çıkıp üst fileye konuyor; oyun dışı."
          }
        ]
      },
      "bbb": {
        "text": "Rakip sağ çizgide koşarken kaptanın topa yakınlığı seninkinden iyi. Asıl tehlike kör taraftan ön direğe gelecek diğer oyuncu; ancak kaptan yetişemezse rakip bu kez kaleye giderek açı bulacak.",
        "opts": [
          {
            "label": "Kaptanı çizgide bırak, ön direğe döneni izle",
            "out": "Rakip orta yapmak zorunda kalıyor. Döndüğün yerde öndeki oyuncudan önce topa ulaşıyorsun."
          },
          {
            "label": "Toplu oyuncuya yetişmek için kaptanın arkasından çizgiye koş",
            "out": "Aynı oyuncuyu iki kişi kovalayınca ön direk boş kalıyor. Rakip son adımında topu ortaya çıkarıyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Direkten Doğan Gol",
        "place": "Rakip kale ağzı",
        "scene": "Sen yerde kalırken Deniz’in şutuyla arka ağ havalanıyor. Santradan sonra rakibin ileri vurduğu top havadayken düdük geliyor. Kupayı size getiren gol, ilk şutun değdiği direkten çıktı.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Ağın Yan Yüzü",
        "place": "Rakip kale direğinin dışı",
        "scene": "File sallandığı için en yakındaki sırada biri gol diye sıçrıyor. Topun ağın dışında olduğunu sen önce görüyorsun. Yetmeyen açı 1-1’i bozmadı; yeniden uzatmaya hazırlanıyorsunuz.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Eldiven ile Çim Arasında",
        "place": "Kendi ceza sahanızın önü",
        "scene": "Kaleciniz yüzüstü topu ikinci hamlede kavradığında rakip forvet adımını kesiyor. Kaptan skorboarda dönüyor. Golü engellediniz ama erken vuruşta kaybettiğiniz hücum geri gelmedi.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Kaptan Tek Kaldı",
        "place": "Kendi penaltı noktası",
        "scene": "Top kalecinin bacaklarının yanından geçtiğinde kaptan hâlâ senin ilk hamle yaptığın yöne bakıyor. Santranın ardından gelen düdükle finali 2-1 kaybediyorsunuz.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Top Gelirken Bırak",
        "place": "Rakip kale çizgisinin önü",
        "scene": "Arka direkte Deniz son bir adım daha atmıyor; kaptanın şutunu olduğu yerden izliyor. Bayrak kalkmıyor. Son düdükte kaptan golünü değil, topa dokunmamayı seçtiğin ânı anlatıyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "Geriden de Kimse Gelmedi",
        "place": "Kendi ceza sahasının sol yanı",
        "scene": "Havadaki topa yaptığın vuruş boşa gidince rakip iki pasla sola çıkıyor. Sol bek hâlâ dönüş yolunda. Savunma çizginiz dağınıkken gelen son vuruşla kupa karşı tarafa gidiyor.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Gönderilemeyen Korner",
        "place": "Rakip korner yayı",
        "scene": "Deniz’in kazandığı korneri kullanmak için topu çizgiye koyuyorsun. Hakem saati gösterip doksan dakikayı bitiriyor. Kaleni açmadan topu tuttun, ama final hâlâ 1-1.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Açık Kanadın Bedeli",
        "place": "Kendi ceza sahasının ters direği",
        "scene": "Kaptanın vurduğu şutun sesi tribünde kayboluyor; rakibin ters kanada attığı pas ise bir anda herkesi susturuyor. Son dokunuş boş direkte geliyor. Artık eşitliği aramak için zaman yok.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Bayrak Aşağıda",
        "place": "Rakip kalenin çaprazı",
        "scene": "Deniz vururken yardımcı hakeme bakıyorsun. Bayrak hareket etmiyor. Top az önce kalecinin kapattığı köşenin tam tersinde ağları buluyor; maç 2-1 bitiyor.",
        "verdict": "success"
      },
      "baab": {
        "title": "Ağlar Sayılmaz",
        "place": "Ceza alanı ile yan hakem çizgisi arasında",
        "scene": "Topu ağlarda görüp koşmaya başladığın anda hakem iki eliyle beklemeni işaret ediyor. Yardımcı bayrağı hiç indirmemiş. Gol sayılmıyor; yeni fırsat yaratmadan uzatmaya gidiyorsunuz.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Kalecinin Gördüğü Top",
        "place": "Kendi kale ağzı",
        "scene": "Kaleciniz topu göğsünde tutarken sen boşa çıkan koşucuyla birlikte direk çizgisini geçiyorsun. Rakibe ikinci vuruş kalmadı. Senin hücumun da bitti; kupayı bu devrede alamadınız.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Ters Ayakta",
        "place": "Kendi kale çizgisi",
        "scene": "Dizine çarpan top kalecinin ilk adımının tersine gidiyor. Kaleci direğe tutunup yön değiştirse de yetişemiyor. Son düdükte skor tabelası rakip adına 2-1.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Ön Direk Tuzaktı",
        "place": "Rakip penaltı noktası",
        "scene": "Ön direği tutan stoper dönene kadar Deniz çoktan sevinmeye başlamış. Yakın direğe bakan kaleci, karşı köşede kalan topu çıkaramıyor. Kupa sizin.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Üst Ağ, Dışarı",
        "place": "Rakip kalenin arkası",
        "scene": "Top havalanınca Deniz elini kaldırıyor, sonra üst ağın dışına düştüğünü görüyor. Kalecinin ayak ucunun yettiği o vuruş sizin son fırsatınız. Uzatma için tekrar kenara dönüyorsunuz.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Ön Direkte Dönüş",
        "place": "Kendi kale ön direği",
        "scene": "Topu uzaklaştırınca kaptan çizgiden başparmağını kaldırıyor. Düdük birkaç saniye sonra geliyor. Kazanamadınız ama kazanmaya çalışırken bıraktığınız boşluğu son anda kapattınız.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "İki Kişi Aynı Yöne",
        "place": "Kendi ceza sahanızın ön direk tarafı",
        "scene": "Kaptanla yan yana kalıyorsun. Ortadaki rakip ön direğe varıp topa tek dokunuş yapıyor. Santrada topun başına yürürken hakem bitişi çalıyor; finali kaybettiniz.",
        "verdict": "failure"
      }
    }
  },
  "yarisma": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Yemek yarışmasının finalindesin. Sepetinde kuzu, patlıcan ve nar; önünde altmış dakikalık sayaç var. Başjüri, “Birinci kaşıkta üç malzemeyi de anlayayım,” diyor. Annenin tarifini ezbere biliyorsun ama onda nar yok. Kendi tabağında nara yer açabilirsin; patlıcanla narın dengesini ise daha önce denemedin.",
        "opts": [
          {
            "label": "Annenin hünkârbeğendisini temel al",
            "out": "Patlıcanın köz kokusu tam çocukluğundaki gibi çıkıyor. Ama annenin defterinde “az az kat” yazan yerde acele edince beğendinin kıvamı ayrılıyor."
          },
          {
            "label": "Kuzu, köz patlıcan ve narla kendi tabağını kur",
            "out": "Kuzunun tadı yerinde. Nar, deneme kaşığında o kadar öne çıkıyor ki patlıcanın köz kokusunu ancak en sonda duyuyorsun."
          }
        ]
      },
      "a": {
        "text": "Kırk dakikan var. Tencerede beğendi kenarlardan yağ bırakmaya başlamış. Kenarda ayırdığın köz patlıcanın tadı iyi ve miktarı üç jüri kaşığına yeter. Tenceredeki beğendiyi korursan annenin dokusuna yaklaşabilirsin; yeniden başlarsan sunum için ancak tek prova kalacak.",
        "opts": [
          {
            "label": "Ayrılan beğendiyi bırak, ayırdığın közle yeniden kur",
            "out": "İkinci beğendi düzgün ama daha sade. Duvardaki sayaç ilerlerken yan tezgahtaki rakibin ocağı sönüyor."
          },
          {
            "label": "Ayrılan kısmı ayırıp kalan beğendiyi tat",
            "out": "Kalan kısım düzgün görünüyor; ne var ki soğudukça ağızda yağlı bir his bırakıyor. Annenin defterinde bir kenar notu arıyorsun."
          }
        ]
      },
      "b": {
        "text": "Narın fazla baskın olduğunu ilk lokmada anladın. Elinde bir avuç köz patlıcan var; bir kısmı bütün ve dilimlenmiş, kalanı ezilmiş. Yan taraftaki rakibin ocağı sönünce görevli bir ortak ocak gözü gösteriyor: Sırayla kullanabilirsiniz, ama orada geçirdiğin her dakika servis provasından düşecek.",
        "opts": [
          {
            "label": "Narı azaltıp patlıcan dilimine başrol ver",
            "out": "Dilimler tabağa yan yana duruyor; nar artık uzaktan kırmızı bir dokunuş. Sıcak deneme kaşığı dengeli; ikinci kaşığın servis tepsisinde nasıl kalacağını bilmiyorsun."
          },
          {
            "label": "Narı ayrı tut, bileşenleri servis anında birleştir",
            "out": "Üç tadın da kendi yeri var. Ama ayrı hazırladığın son parça, fark etmediğin bir anda nem çekmeye başlıyor."
          }
        ]
      },
      "aa": {
        "text": "Yeniden kurduğun beğendi narın keskinliğini taşıyor, ama ocaktan uzakta beklerse koyulaşacak. Rakibin pişirdiği bir parça hazır; onun eksik olanı kısa bir son dokunuş. Hakem ocak paylaşımına izin veriyor. On beş dakika kaldı.",
        "opts": [
          {
            "label": "Ocak gözünü rakibinle sırayla paylaş",
            "out": "Rakip teşekkür edip zamanında çekiliyor. Senin beğendin beklerken koyulaşmış; servis provasına iki dakika kaldı."
          },
          {
            "label": "Kendi kıvamını koru; rakibi görevlinin ocağına yönlendir",
            "out": "Rakip ortak göz için sıraya giriyor. Senin tabağın zamanında yürüyecek; jüri kaşığına koyduğun narın çekirdekleri tadı bölüyor."
          }
        ]
      },
      "ab": {
        "text": "Defterin arka sayfasında annenin küçük bir işareti var: İlk lokma yağlıysa eski tarifi kurtarmaya çalışmak yerine közün tadına güven. Elde kalan köz az; yağlı kısımla karıştırırsan üç iri tabak çıkar, ayrı kullanırsan üç küçük tadım ancak yetişir.",
        "opts": [
          {
            "label": "Kalan közü ayırıp tadım porsiyonuna geç",
            "out": "Üç küçük kaşığın hepsi doldu. Patlıcan belirgin, kuzu yerinde; son provada narı nereye koyacağını seçmek kaldı."
          },
          {
            "label": "Yağlı beğendiyi közle birleştirip üç tam porsiyon çıkar",
            "out": "Tabakların dolu. Jüri tepsisine yaklaştığında üçüncü tabağın kenarına ince bir yağ halkası çıkıyor."
          }
        ]
      },
      "ba": {
        "text": "Patlıcan dilimi kenarda bekledikçe suyunu bırakıyor. Sunum görevlisi son beş dakikada tepsiyi bir kez alacağını söylüyor. Erken verirsen süre garanti, ama en son kaşık beklemiş olacak. Beklersen yalnız bir deneme yapabilirsin; rakip o anda ocak sırasında.",
        "opts": [
          {
            "label": "Tepsiyi erkenden ver, süreyi garantiye al",
            "out": "Tabağın jürinin ön sırasında bekliyor. Altından yayılan koyu iz, ilk dilimin dokusunu değiştirmeye başlamış."
          },
          {
            "label": "Tek prova yapıp son tepsiyi bekle",
            "out": "Bir dilimi bölünce sağlam olan ortayı, yumuşayan kenardan ayırabiliyorsun. Servis çağrısı gelmek üzere."
          }
        ]
      },
      "bb": {
        "text": "Nemlenen kıtırı düzeltmek için hazırlanmış yeni bir parça yok. Bir kenarda patlıcanın közlü kısmı, öbüründe ayrı nar birikintisi var. Rakibin ocağı çalışmıyor; ortak gözde son rezervasyon ise senin adına. Sırayı bırakırsan ilk fikrinden vazgeçebilirsin ama tabağı mevcut üç tatla bitirebilirsin.",
        "opts": [
          {
            "label": "Ocak sırasını rakibe bırak, tabağı eldekiyle yeniden düşün",
            "out": "Kıtırı çıkardığında fikir daha yalın duruyor. Rakip hazır tabağını taşırken senin üç tadını birbirine bağlayan tek kaşığın eksik olduğunu görüyorsun."
          },
          {
            "label": "Sırayı kullanıp üç ayrı dokuyu da yetiştirmeye çalış",
            "out": "Nemli parça kenarda duruyor. Yeni parçayı yetiştirmeden de sunabilirsin; kırmızı süre ışığı yanmaya başladı."
          }
        ]
      },
      "aaa": {
        "text": "Paylaşılan ocak yüzünden beğendin koyulaştı ama ilk kaşıkta kuzu ve köz hâlâ seçiliyor. Üç tabağa ince bir kat sürebilir, fazla kısmı geride bırakabilirsin. Annenin tarifindeki kalın görünümü korursan beğendi diğer tatları örtebilir.",
        "opts": [
          {
            "label": "Az beğendiyle üç eşit lokma hazırla",
            "out": "Üç tabakta da kuzu görülebiliyor. Nar sonda kalıyor; üçüncü jüri üyesi ilk lokmayı yutunca bir kez daha kaşığına bakıyor."
          },
          {
            "label": "Beğendiyi kalın bırakıp üstünü narla kapat",
            "out": "Narın parlaklığı tabağı kurtarmış gibi görünüyor. İlk kaşıkta ise jüri, koyu beğendinin altındaki etin tadını bulamıyor."
          }
        ]
      },
      "aab": {
        "text": "Tabağın zamanında. Nar çekirdeği deneme kaşığındaki yumuşak dokuyu bölüyor, ama başjüri asitli sonu beğenecek mi belli değil. Narı küçük bir alanda tutarsan her kaşıkta değil, ikinci lokmada karşılaşacaklar. En son anda ayıklarsan sunum kenarlarını düzeltmeye zaman yok.",
        "opts": [
          {
            "label": "Narı küçük bir iz olarak bırak",
            "out": "İlk jüri üyesi közün kokusunu alıyor; ikinci lokmada narın nereden geldiğini anlamak için tabağın kenarına dönüyor."
          },
          {
            "label": "Narı tamamen çıkar ve tabağı sade ver",
            "out": "Tadımda herkes közle kuzuyu ayırt ediyor. Üçüncü jüri üyesi sepetteki kırmızı meyveyi sorunca tezgâhına dönüp bakıyorsun."
          }
        ]
      },
      "aba": {
        "text": "Tadım kaşıklarında birbirine benzeyen üç küçük porsiyon var. Narın yalnız süs olarak kaldığını ilk provada fark ettin. Tamamlanmış tadımın kenarına küçük bir nar dokunuşu eklemek mümkün; ama kıt közün üstünü örtersen ikinci bir deneme yok.",
        "opts": [
          {
            "label": "Narı yalnız son lokmanın yanına taşı",
            "out": "İlk kaşık anne tarifini hatırlatıyor, sonrasında gelen nar tadı koyu dokuyu kesiyor. Jüri üç tabağın da aynı çıktığını görüyor."
          },
          {
            "label": "Küçük porsiyonları daha iddialı göstermek için narlı bir katman ekle",
            "out": "Son kat ilk iki tadı kapatıyor. İlk tabak canlı görünüyor ama jürinin elindeki üç kaşık da neredeyse aynı tadı veriyor."
          }
        ]
      },
      "abb": {
        "text": "Yağ halkası genişliyor. Hazır üç tabaktan en az biri kurtarılabilir; öteki ikisini küçük tadıma çevirmek için süre yetersiz. Bunları aynen gönderirsen herkes tadabilir, fakat her birinin kıvamı farklı. Yarışma kuralı üç eşit sunumu istiyor; tek başarılı tabağın ödülü karşılamayacağını biliyorsun.",
        "opts": [
          {
            "label": "En iyi tabağı göster, diğer ikisini kendin geri çek",
            "out": "Başjüri tek tabağa bir kaşık uzatıyor. Sonuç kâğıdında lezzet notu kalıyor ama tam servis puan hanesi boş."
          },
          {
            "label": "Üç tabağı da gönder, tadın kıvamı telafi etmesini um",
            "out": "İlk tabağın üstü düzgün, ikincisi göllenmiş, üçüncüsü ise jürinin kaşığında ayrılıyor. Üç ayrı not gelince umut sönüyor."
          }
        ]
      },
      "baa": {
        "text": "Tepsi erken gitti. Bekleyen patlıcan yumuşamış, tabağa yayılan nar suyu da tadı değiştirmeye başlamış. Servis görevlisi, kimse dokunmadan tepsiyi geri alabileceğini söylüyor. Şimdi aldırırsan son çağrıya kalacaksın.",
        "opts": [
          {
            "label": "Tepsiyi geri alıp patlıcanın sağlam ortasını yeniden sun",
            "out": "Tepsiyi son anda yetiştiriyorsun. Kuzu ve köz seçiliyor ama üç eşit dilim için en iyi kısmı ayırınca porsiyonlar rakibinkinden küçük kalıyor."
          },
          {
            "label": "Tepsiyi bırak, erken çıkmanın avantajına güven",
            "out": "Jüri ilk tabağı kaşığıyla böldüğünde patlıcanın altından nar suyu yayılıyor."
          }
        ]
      },
      "bab": {
        "text": "Son tepsi henüz alınmadı. Ayırdığın ortayla üç dengeli lokma hazır. Rakip başlangıçta kullanamadığı gözü yeni boşaltıyor. Yeni ocağa dönersen belki daha parlak bir son dokunuş eklersin, ama görevli son tepsiyi kapıya kadar yürüttü bile.",
        "opts": [
          {
            "label": "Hazır tabakları değiştirmeden tepsiye koy",
            "out": "Görevli üçünü alıp içeri geçiyor. İlk kaşığı alan başjüri, dilimi çevirip közün rengini inceliyor."
          },
          {
            "label": "Eksik sandığın son dokunuş için ocağa dön",
            "out": "Tepsinin götürüldüğünü zilin sesiyle anlıyorsun. Elindeki son kaşık, servis masasında yer bulamıyor."
          }
        ]
      },
      "bba": {
        "text": "Kıtırı istemeden çıkardın. Üç malzeme hâlâ hazır; jürinin ihtiyacı ayrı üç lezzet değil, aynı lokmada bir bağlantı. Narın yoğun kısmından çok az bırakabilirsin. Baştaki deneme kaşığında en koyu bölümün her şeyi bastırdığını hatırlıyorsun.",
        "opts": [
          {
            "label": "Üç tadı az narlı tek lokmada birleştir",
            "out": "Üç jüri üyesi de kaşığa aynı yerden girebiliyor. Köz önde, kuzu arkada, nar ise yuttuktan hemen sonra geliyor."
          },
          {
            "label": "Üç ayrı tadımı olduğu gibi etiketleyip sun",
            "out": "Her küçük tadım kendi başına anlaşılır. Jüri kaşığıyla ortada hepsini birleştirecek bir yer arıyor."
          }
        ]
      },
      "bbb": {
        "text": "Göz senin ama süre neredeyse yok. Elindeki üç bileşen servise hazır; dördüncü doku için bitiş ziline kalma riski var. İlk kuzu parçasının yanında ayrılmış orta lokma hâlâ dengeli, ancak baştan vadettiğin kıtırı sunamayacaksın.",
        "opts": [
          {
            "label": "Kıtır fikrini bırak, üç dengeli lokmayı şimdi sun",
            "out": "Görevli tepsiyi alıyor. Jüri önündeki tabaklarda denge var; eksik kalan doku masada konuşuluyor."
          },
          {
            "label": "Üç ayrı dokuyla başladığın fikri bitirmeden verme",
            "out": "Sayaç sıfırı gösterdiğinde son parça tabağa değiyor. Görevli tepsine hiç dokunmuyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Defterin Kenarında",
        "place": "Başjürinin orta servis tabağı",
        "scene": "Kupa açıklanmadan hemen önce başjüri üç boş kaşığı yan yana bırakıyor. Rakip kendi tabağını çıkarmış, sen de ödüle uzanan tadı korumuşsun. Annenin defterine ekleyeceğin tek satır belli: Bazen daha azı aynı kokuyu daha uzağa taşır.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Kalın Son",
        "place": "Jüri masasının sağ ucu",
        "scene": "Koyu beğendi kaşığın arkasına tam bir tabaka gibi yapışıyor. Köz kokusu geliyor ama et yokmuş gibi kalıyor. Rakip tabağını bitirirken puanının yetmediğini görüyorsun.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "İkinci Kaşık Narı Buldu",
        "place": "Jüri masasının ortasındaki çizgili tabak",
        "scene": "Başjüri ilk lokmadan sonra tabağa geri dönüyor. Nar yalnız son lokmayı değiştirince diğer iki jüri üyesi de yeniden tadıyor. Adın ilk sırada okunuyor.",
        "verdict": "success"
      },
      "aabb": {
        "title": "Bir Malzeme Dışarıda",
        "place": "Soğuyan nar kâsesinin yanındaki servis bankosu",
        "scene": "Köz ve kuzu yüksek not alıyor, ama üçüncü malzemenin eksikliği birinciliğe engel. Başjüri sonuç kâğıdında nar için ayırdığı satırın altını çiziyor. Kupa değil, klasik teknik övgüsü alıyorsun.",
        "verdict": "cost"
      },
      "abaa": {
        "title": "Üç Küçük, Bir Büyük",
        "place": "Jürinin üç tadım kaşığı",
        "scene": "Üç küçük kaşık birer kez masaya değiyor. Hiçbirinde yağ halkası kalmamış; köz, kuzu ve nar üçünde de aynı sırayla geliyor. Kupa anonsunda taşan porsiyon değil, bu tutarlılık konuşuluyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "Kırmızı Perde",
        "place": "Tadım masasındaki ortadaki küçük tabak",
        "scene": "İlk kaşığın bıraktığı kırmızı iz çok belirgin, ama közün hatırlanacak bir yeri kalmamış. Jüri üçüncü lokmaya uzanmadan kâğıtları kapatıyor. Finale çıkmak yetmiş; kupayı alamadın.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Tek Kalan Tabak",
        "place": "Tek servis tabağının durduğu değerlendirme köşesi",
        "scene": "Başjüri bitirdiğin tabağı tadıp sana yağlı kısmı çekme kararının doğru olduğunu söylüyor. Ancak iki boş yer dururken yarışmayı kazanamazsın. Notunu aldın, kupayı kaybettin.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Üç Ayrı Sonuç",
        "place": "Yan yana üç tam porsiyonun durduğu masa",
        "scene": "İlk kaşık temiz çıkıyor, ikinci parlak bir yağa batıyor, sonuncusu da beğendiyi parçalıyor. İlk tabağın lehine olsa da diğer ikisi servis puanını düşürdü; ödül rakibine gidiyor.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Son Anda Daralan Tabak",
        "place": "Son tepsinin bırakıldığı jüri bankosu",
        "scene": "Sert orta dilim işi toparlıyor; tadı hâlâ sende. Jüri küçük ama dengeli kalan tabakları bitiriyor. Porsiyon ve servis notu birincilikten az farkla düşüyor; ikincisin.",
        "verdict": "cost"
      },
      "baab": {
        "title": "Bekleme Suyunda",
        "place": "Jüri bekleme rafının önündeki ilk tabak",
        "scene": "Patlıcan iyice yumuşayınca narın tadı bütün tabağa yayılıyor. Erken teslim ettiğin için süre notun tam, fakat ilk kaşığın söylediği tek tat yüzünden kupayı rakip alıyor.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Son Tepsinin Birincisi",
        "place": "Başjürinin solundaki son tepsi",
        "scene": "Ortadan aldığın dilim kaşığın üzerinde bozulmuyor. Jüri üyeleri birbirlerine bakıp üç malzemenin adını aynı sırayla söylüyor. Ardından sunucu kupayı kaldırman için seni bir adım öne çağırıyor.",
        "verdict": "success"
      },
      "babb": {
        "title": "Zilden Sonra",
        "place": "Boş servis koridoru",
        "scene": "Bir elinde son dokunuşun var, önünde ise tepsinin boş çerçevesi. Jüri kapısı kapalı. Yetişen iki kişiden birinin adı okunurken senin tabağın hiç değerlendirilmedi.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Kıtır Şart Değilmiş",
        "place": "Jüri masasında tek lokmalık servis",
        "scene": "Başjüri tek lokmayı bitiriyor, boş kaşığı çevirip narın ancak sonda hissedildiğini söylüyor. Rakibin ortak ocağı kullanıp yarışmayı bitirdi; kazanan yine sen oldun.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Üç Tat, Tek Boşluk",
        "place": "Üç bölmeli tadım tabağının önü",
        "scene": "Her bileşenden iyi bir kaşık çıkıyor ama jüri senin yerine doğru bileşimi kurmak zorunda kalıyor. Menü fikri övgü alıyor, sunum puanı kupaya yetmiyor.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Verdin, Ama Vaatten Eksik",
        "place": "Ortadaki jüri tadım yeri",
        "scene": "Tepsin süresinde masada. Üç tadın dengesi not alıyor ama vaat ettiğin doku yok; son oy farkını rakibin sunumu yaratıyor. İkincilik belgeni alıyorsun.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Teslim Alınmadı",
        "place": "Kırmızı ışığın yandığı final tezgâhı",
        "scene": "İstediğin üç doku aynı tabağa nihayet değiyor. Zil çoktan çaldı, görevlinin elleri boş. Kameralar yana dönerken bu tabağın jüriye hiç gitmeyeceğini anlıyorsun.",
        "verdict": "failure"
      }
    }
  },
  "uzayli": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Köyün dışındaki tarlaya parlak bir cisim iniyor. Açılan kapağın önünde küçük bir varlık duruyor. Avucundaki küre kimi zaman iki kısa, kimi zaman tek uzun ışık veriyor. Arkanda köye giden yol, cebinde akşamdan kalma bir elma var. Uzakta ilk siren duyuluyor.",
        "opts": [
          {
            "label": "Toprak çizgisinde kal, elini kaldır",
            "out": "Varlık aynı yerde durup elini kaldırıyor. Kürede iki kısa ışık yanıyor; tek uzun ışıkta açık kapağa bir adım geri atıyor."
          },
          {
            "label": "Eşiği geçip neye işaret ettiğini yakından gör",
            "out": "Kapağın içinden geçerken küre tek uzun ışık veriyor. Varlık yolu kapatmıyor; bir eliyle avucunu, diğer eliyle toprağı gösteriyor."
          }
        ]
      },
      "a": {
        "text": "Varlık küreyi yere, ikinizin arasına bırakıyor. İki kısa ışığı ancak sen hareket etmeyi bırakınca tekrar ediyor. Sen elmaya uzanınca ışık sönmüyor. Köyün ilk aracı kavşağa vardığında camından tarlanın içi görülecek.",
        "opts": [
          {
            "label": "Küreye dokunmadan iki kısa ışığı geri ver",
            "out": "Küre aynı aralıkla karşılık verip iki boş daire gösteriyor: biri kapağın yanında, biri tarla girişinde."
          },
          {
            "label": "Elmayı aranızdaki toprağa koy, varlığın seçmesini bekle",
            "out": "Varlık elmayı alıyor, küreden bir tohum çıkarıp elmanın durduğu yere bırakıyor. Kapıdaki ışık bu kez ikişerli yanıyor."
          }
        ]
      },
      "b": {
        "text": "Eşiğin içinde iki kabartma var: birinde yere basan ayak, diğerinde tek ayak biçiminin ikiye ayrılması. Varlık küreyi sana uzatırken öteki avucunu açık tutuyor. Küre yaklaştıkça dışarıdaki ışıklar camda kayboluyor.",
        "opts": [
          {
            "label": "Küreyi al, gösterdiği görüntüyü takip et",
            "out": "Bir an başka bir gökyüzü görüyorsun. Sonra zemine dönen iki ayak izi: biri varlığın, biri senin. Görüntünün sonunda tarlanın girişindeki farlar kadrajı örtüyor."
          },
          {
            "label": "Küreyi alma; elmayı ve boş elini göster",
            "out": "Varlık elmayı alıyor, küreyi duvara dayıyor. Duvar iki görüntü veriyor: iki kişinin yüz yüze olduğu eşik ve dolunca kapanan kalabalık bir giriş."
          }
        ]
      },
      "aa": {
        "text": "İlk araç kavşağın başında duruyor. Yanında bekleyen köy öğretmenini tanıyorsun. Küredeki ikinci boş daire tam onun durduğu tarafta. Musluk kulübesinin camında da iki parlama görüyorsun ama bunlar araç farlarıyla birlikte kımıldıyor.",
        "opts": [
          {
            "label": "Öğretmene dışarıda durmasını söyle, sabit ikinci noktayı işaret et",
            "out": "Öğretmen eşik çizgisini geçmeden bekliyor. Kürede dairelerden biri doluyor; diğeri toprağın üzerinde sizden karşılık bekliyor."
          },
          {
            "label": "Kulübenin camındaki parlamayı ikinci çağrı sanıp oraya yönel",
            "out": "Camın önüne vardığında farlardan biri sönüyor, iki parlama da kayboluyor. Elinde yalnız varlığın ilk iki vuruşuna ait kayıt kalıyor."
          }
        ]
      },
      "ab": {
        "text": "Tohum tarlanın ışığında soluk, varlığın gölgesinde canlı görünüyor. Varlık tohumu değil, gölgede kalan bir boş toprağı gösteriyor. Yoldan gelen öğretmen seni görüyor ama yabancıyı henüz görmedi.",
        "opts": [
          {
            "label": "Öğretmeni yerinde bırak, tohumu gölgedeki boş toprağa koy",
            "out": "Varlık ilk kez ikinize de dönüyor. Tohumun yanında iki iç içe halka oluşuyor; öğretmen ışığı ve gölgeyi aynı anda görüyor."
          },
          {
            "label": "Tohumu öğretmene götür; konuşmadan önce somut kanıtı koru",
            "out": "Tohum gölgeden çıkar çıkmaz sönüyor ama dağılmıyor. Varlık gelirken açtığı kapağı yarıya kadar indiriyor."
          }
        ]
      },
      "ba": {
        "text": "Küre elindeyken pencerenin yanında iki farklı görüntü beliriyor. Topraktaki çift ayak izinin hizada olduğu kare sabit kalıyor. Mor deniz ise varlık geriye çekilince bile pencerede oynuyor; eşiğin üzerindeki ışık daralıyor.",
        "opts": [
          {
            "label": "Çift ayak izini işaret edip kendi başına eşiğe geri dön",
            "out": "Ayağını toprağa basınca kürede köy yolu tekrar beliriyor. Varlık eşiğin iç yanında, sana dönük duruyor."
          },
          {
            "label": "Mor denizin önünde kal, davetin ne olduğunu anlamaya çalış",
            "out": "Görüntü çok güzel ama artık kendi adımına tepki vermiyor. Sonunda tarlayı gösteren pencere sönerken iç panelde tek bir ayak izi kalıyor."
          }
        ]
      },
      "bb": {
        "text": "Varlık elmanın yarısını bırakıp açık avucunu öğretmenin durduğu yola çeviriyor. Duvar, bir misafir yan yana durduğunda açık; üç şekil üst üste bindiğinde kapalı bir eşik gösteriyor. Yolda ilk gelen aracın arkasında iki motosikletin sesi var.",
        "opts": [
          {
            "label": "Yola çık ve yalnız bir kişinin tanık olmasını iste",
            "out": "Öğretmen sana katılıyor, diğerleri kavşakta kalıyor. Varlık, elmanın öteki yarısını tam eşiğe koyuyor."
          },
          {
            "label": "Eşiğin içinden elmayı göstererek öğretmeni çağır",
            "out": "Öğretmen işaretini görüyor; arkasındaki iki kişi de çağrıyı kendilerine sanıyor. Üç adımın sesi üst üste gelince iç duvarda uzun ışık yanıyor."
          }
        ]
      },
      "aaa": {
        "text": "Öğretmen, telefonunun ışığıyla ikinci noktada bekliyor. Senin de cebinde küçük bir fener var. Kürede iki kısa vuruş arasında belirgin bir bekleme var. Yoldaki araçlar hâlâ uzakta ama ikinci aracın gürültüsünü duymaya başladın.",
        "opts": [
          {
            "label": "Öğretmenin ışığını bekle, cevabını ayrı bir noktadan ver",
            "out": "Karşılıklı üç çift ışığın ardından varlık kapağı biraz daha açıyor. Küreden ikinize ayrı birer tane görüntü ulaşıyor."
          },
          {
            "label": "Zaman kazanmak için öğretmenle aynı anda işaret ver",
            "out": "Küre önce iki ışığı tek bir parlama gibi gösteriyor, sonra dolu daireyi siliyor. Öğretmen ilk ışığı neden beklemeniz gerektiğini artık anlıyor."
          }
        ]
      },
      "aab": {
        "text": "Kulübenin yanında bir ölü nokta var; oradan tarladaki kapak görünmüyor. Elde doğrulanabilir tek şey ilk düzenli vuruşun kaydı. Araca karşı taraftaki kulübenin değil, nerede durduğunun anlaşılmasını sağlayacak sabit işaretleri gösterebilirsin.",
        "opts": [
          {
            "label": "Kaydı ve toprağın yerini ayrı ayrı öğretmene göster",
            "out": "Öğretmen isteğin üzerine araçları bekletiyor. Varlık uzaklaşıyor ama ikiniz de kalkıştan hemen önce aynı iki ışığı tarlada görüyorsunuz."
          },
          {
            "label": "Önce aracı kulübeye çevir; ikinci parlama döner diye bekle",
            "out": "Farlar camı baştan aşağı dolduruyor. Tarlaya geri döndüğünde istediğin yönde ışık yok; kupkuru bir iz dışında hiçbir şey seçilmiyor."
          }
        ]
      },
      "aba": {
        "text": "Toprakta iki iç içe halka, varlığın ayağının yanında belirginleşiyor. Öğretmen cebinden bir defter çıkarıyor. Tohum yerinden kımıldadığında iç halka küçülüyor; elmanın bırakıldığı noktada sabit kaldığında ikisi aynı boyda.",
        "opts": [
          {
            "label": "Tohumu yerinde bırak; öğretmenle birlikte iki halkayı kaydet",
            "out": "Varlık elmanın bir parçasını toprağın dışına koyuyor, sana da diğer parçayı uzatıyor. İkiniz sınırı geçmeden karşılık veriyorsunuz."
          },
          {
            "label": "Tam ışık yanmışken tohumu alıp öğretmene uzat",
            "out": "İç halka küçülüp tamamen kayboluyor. Tohum elinde kalıyor ama varlık ikinci kez eşikten dışarı çıkmıyor."
          }
        ]
      },
      "abb": {
        "text": "Varlık kapağı yarıya indirdi. Tohum avucunda sönük; tarla kenarındaki gölgeye yaklaştırınca zayıf bir çizgi yine beliriyor. Öğretmen ilk araçtakilere nereden görüş alınacağını anlatabilecek durumda.",
        "opts": [
          {
            "label": "Tohumu önceki yerine bırakıp geri çekil; öğretmeni uzakta tut",
            "out": "Varlık tohumu geri alıyor ve eliyle vedalaşıyor. Öğretmen eşiğin açık olduğunu gördü ama aranızda yeni bir işaret alışverişi kurulmadı."
          },
          {
            "label": "Sönen tohumu ilk gelene göster, daha iyi görmek için tarlaya çağır",
            "out": "Yeni gelenler neye baktığını anlayamadan etrafı doluyor. Elindeki tohum griye dönüyor; kapak sessizce kapanıyor."
          }
        ]
      },
      "baa": {
        "text": "Kendi ayak izinin bittiği yerde küre tek kez yanıyor. Varlık, onun ayağının bastığı çizginin gerisinde ayrı bir ışık yakıyor. Öğretmen bu noktadan sizi görebilir. Küre toprakla eşik arasındayken iki kişi de avucunu çekebiliyor.",
        "opts": [
          {
            "label": "Küreyi iki iz arasına koy; birbirinizin hamlesini bekleyin",
            "out": "Varlık seninle aynı anda elini çekmiyor. Önce bekliyor, sonra dışarı çıkmadan sana baktığında kürede ilk kez köy ve yabancı gökyüzü yan yana duruyor."
          },
          {
            "label": "Yerinde kalacağını varsayıp küreyle yola çık, tanığı yakına getir",
            "out": "Tarladan çıkınca ekrandaki köy görüntüsü dağılıyor. Öğretmen elindeki ışığı görüyor ama varlık gelmeden kapak kapanıyor."
          }
        ]
      },
      "bab": {
        "text": "Tarlanın penceresi karanlık; yalnız bir çizgide kendi köyünün lambası belli belirsiz yanıyor. Varlık eliyle o çizgiyi, ardından diğer penceredeki mor denizi gösteriyor. Duvar, karaya ait ayak izini karartmadan kısa bir an önce geri verebiliyor.",
        "opts": [
          {
            "label": "Köy ışığını seçip karşılığı almadan karaya dön",
            "out": "Ayağın yeniden toprağa değiyor. Duvar kapanırken öteki gökyüzüyle ilgili aklında kalan tek görüntü siliniyor."
          },
          {
            "label": "Mor denizi seç, penceredeki kaydın ötesini görmeye çalış",
            "out": "Gemi yükselmiyor; görüntü kapanıştan önce kalan son kayıtmış. Varlık seni eşikte bırakıyor ve sen dışarı adım atınca kapıyı örtüyor."
          }
        ]
      },
      "bba": {
        "text": "Elmanın iki yarısından biri eşikte. Öğretmen seni orada görüyor; varlık önce sana, sonra ona bakıyor. Duvar, eşikte tutulan nesneye yanıt veriyor; dışarı taşınan hiçbir nesneye yanıt vermemişti.",
        "opts": [
          {
            "label": "Öğretmenle sırayla karşılık ver; elmayı eşikte bırakın",
            "out": "Varlık duvara ilk kez başka bir çift halkayı gösteriyor. Öğretmen senin ilk hareketini, varlık onun yeni hareketini tekrar ediyor."
          },
          {
            "label": "Öğretmeni tanık olarak bırak, elmayı cebine alıp aşağı in",
            "out": "Geri çekilirken iç ışık küçülüyor. Öğretmen varlığı gördüğünü söylüyor ama ikinizin kurduğu ortak işaret duvarda oluşmuyor."
          }
        ]
      },
      "bbb": {
        "text": "Kapağın önü doluyor. Duvar üç şekli üst üste çiziyor; dışarıdaki insanlar seni içeride kaldın sanıyor. Sen dışarı çıkınca varlığın önündeki çizgi boş kalabilir. Küreye dönmekse arkandakileri daha da yakına çağırmak anlamına geliyor.",
        "opts": [
          {
            "label": "Dışarı çık, yanlış çağrıyı açıkça düzelt ve eşiği boşalt",
            "out": "Kalabalık seni dışarıda görünce duruyor. Varlık tek bir ışıkla vedalaşıyor; eşiğin kapanışı sona ermeden kimse bir daha içeri girmiyor."
          },
          {
            "label": "Varlığa dön, küreyi yeniden açmasını iste",
            "out": "Arkadakiler sana yetişmeye çalışıyor. Varlık beklemeyi bırakıp eşiğin gerisine çekiliyor. Dışarıdaki ışık üzerinde olduğun toprağa erişmez oluyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Aynı Aralık",
        "place": "Tarlanın iki ışıklı sınırı",
        "scene": "Öğretmen defterine senin gördüğünden farklı olan kısmı çiziyor. Çizgileri yan yana koyunca iki yarı birbirini tamamlıyor. Varlık da farkı görünce aranızdaki ışığı üçüncü kez kendi başına yakıyor.",
        "verdict": "success"
      },
      "aaab": {
        "title": "İki Kişi, Tek Parlama",
        "place": "Sönen ikinci işaret noktası",
        "scene": "Öğretmen feneri indiriyor; seninkinden gelen ışık tek leke olarak kalıyor. Tarlada tanık var ama ilk yanıtı ikinizin ayrı ayrı verdiğini karşı tarafa gösteremediniz.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Tanığın Defteri",
        "place": "Tarla girişindeki sundurma",
        "scene": "Öğretmen kayda son iki kısa ışığı kendi gözüyle gördüğünü ekliyor. Küredeki ikinci noktayı hiç dolduramadınız; yine de ilk ışığın bir far olmadığını artık bilen iki kişi var.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Yanlış Pencere",
        "place": "Musluk kulübesinin ıslak camı",
        "scene": "Farlar kesilince camda kendi yüzünden başka bir şey kalmıyor. Varlık seni bir daha görmeden gitmiş. Ne tarladaki konumu işaretledin ne son ışığı gören bir tanık buldun.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Topraktaki Yanıt",
        "place": "Cismin gölgesindeki iki halka",
        "scene": "Varlık elma parçasına dokunuyor, sen kendi parçana. Halkalar önce iki farklı ritim tutup sonra eşitleniyor. Öğretmen ikisini ayrı ayrı çizerken varlık elmayı geri istemiyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "Avuç Dolusu Sessizlik",
        "place": "Sola bükülen tarla yolu",
        "scene": "Öğretmen avucundaki tohumu deftere çizerken gölgede kalan eşik sönüyor. Keşfin elle tutulur bir parçası var; karşılıklı yanıt kurma fırsatını ise tohumu kaldırdığın anda bıraktın.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Geri Verilen Emanet",
        "place": "Yarı kapanmış ayak eşiği",
        "scene": "Tohum avucundan gidince, kapağın içindeki el bir an durup el sallıyor. Toprağa düşen son ışık kayboluyor. Nesne geri verildi ama iki tarafın konuşması ilk alışverişte kaldı.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Gri Tane",
        "place": "Aracın yanındaki açık tarla yolu",
        "scene": "Yanındakiler sırayla eğilip eline bakıyor. Tohum artık toprağa karışmış sıradan bir parça gibi. Kimse varlığın kendisini görmeden talep ettiğin kanıt da ortadan kalktı.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "İki Gökyüzü Açık",
        "place": "Küreyle toprak arasındaki eşik",
        "scene": "Bir yanda mor su kıvrılırken diğer yanda köyün sokak lambası yanıyor. Küre ilk kez ikinize de aynı anda konuşma sırası veriyor. Öğretmen yerinden kıpırdamadan her iki görüntüyü görüyor.",
        "verdict": "success",
        "art": "uzayli-son-baaa"
      },
      "baab": {
        "title": "Yola Kadar Taşınan Işık",
        "place": "Köy yolu ilk kavşağı",
        "scene": "Öğretmen kürenin ışığının söndüğünü görünce sana bakıyor. Elindeki şey beklediğin kanıt değil; onu eşiğin dışında yalnızca bir kez yanan boş bir ekrana çevirdin.",
        "verdict": "failure",
        "art": "uzayli-son-baab"
      },
      "baba": {
        "title": "Karaya Tek Başına",
        "place": "Tarlanın en iç sürüm çizgisi",
        "scene": "Tarladaki ilk ayak izine yeniden basıyorsun. Pencere gerinde sönüyor. Varlığa karşılık veremedin, gördüğün yerin neresi olduğunu da artık hatırlamıyorsun; eve boş ama kendi isteğinle dönüyorsun.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Davet Sandığın Kayıt",
        "place": "Kapalı kabinin dış basamağı",
        "scene": "Mor dalganın aynı kıvrımı üçüncü kez dönüp ekrandan siliniyor. Sana açılan bir geçiş değilmiş. Varlık arkana dönmene izin veriyor, ama önceki işaretine bir daha karşılık vermiyor.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Üçüncü Hareket",
        "place": "Elma yarısının durduğu kapı eşiği",
        "scene": "Öğretmen elini yavaşça indiriyor. Varlık ne seninkini ne öğretmeninkini kopyalıyor; ikisini birleştirip size yeni bir hareket gösteriyor. Bu kez soruyu karşı taraf sordu.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Tanıklık Yetmedi",
        "place": "Tarla yoluna inen taş basamak",
        "scene": "Öğretmen gördüklerini anlatabiliyor; elma cebinde olduğu için duvarın size ilk ne söylediğini artık yeniden göremiyorsunuz. İkiniz olaya tanıksınız ama ortak bir cevap çıkaramamışsınız.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Önce İnsanları Durdurdun",
        "place": "Kavşaktan görülen tarla ağzı",
        "scene": "İlk araçtan inenler ellerini indirince varlık bir çizgi kadar görünüp vedalaşıyor. Kimse çizgiyi aşmıyor; gelişini gördünüz ama gitmeden önce yeni bir temas kuramadınız.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Kapanan Açıklık",
        "place": "Işığın vurmadığı tarla çizgisi",
        "scene": "Üç kişi gelip senin yanında durduğunda içeriden bakacak kimse kalmamış. Arkandaki araçlar geldikleri gibi farlarını yakıyor. Varlığın tepkisini kimse doğrulayamadan ilk temas kesildi.",
        "verdict": "failure"
      }
    }
  },
  "saray": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Sarayın genç kâtibisin. Bu gece hazine anahtarının kopyalandığını duydun. Sabah bir devir yapılacak; biri deftere eski tarih atarsa o ana kadar eksilenler resmen hiç kayda geçmemiş sayılacak. Koridorda vezirin adamları var. Cebinde boş bir kâğıt ve sana zimmetli mum mührü.",
        "opts": [
          {
            "label": "Duyduğun cümleyi saatini de yazarak mühürle",
            "out": "Kâğıda tahminini değil, duyduğun cümleyi geçiriyorsun. Mühürdeki sıra numarası bu geceyi doğruluyor."
          },
          {
            "label": "Sultanın özel kâtibinden yalnız bir görüşme iste",
            "out": "Kâtip odasına alıyor. Nöbetçi içeri girmiyor ama kapının dışındaki isim çizelgesine seni yazıyor."
          }
        ]
      },
      "a": {
        "text": "Ertesi sabah mutfak çırağı avucuna “Sus, ödüllendirilirsin” yazan bir kâğıt sıkıştırıyor. Kâğıdın köşesinde nakil fişlerinden tanıdığın kesik var. Çırak, bir tepsiyi teslim ederek birazdan saraydan çıkacak. Sabah defterinin kendi nüshası hâlâ yanında.",
        "opts": [
          {
            "label": "Çırağa kâğıdı nerede aldığını yalnızken sor",
            "out": "Çırak arka depo yolunu tarif ediyor. Biri adını bilirse mutfaktan çıkarılmaktan korkuyor; sana bunu açıkça söylüyor."
          },
          {
            "label": "Kâğıdın kesik köşesini nakil fişleriyle karşılaştır",
            "out": "Erzak defterinde aynı kâğıt var, fakat iki farklı defterci aynı desteyi kullanıyor. Kesik, tek başına isim göstermez."
          }
        ]
      },
      "b": {
        "text": "Özel kâtip, hazine anahtarı iddiasını kayda alabilir ama bunun için seni sabah divanında tanık olarak çağırması gerekir. Kapıdaki nöbetçi görüşme listesini vezirin kalemine götürecek. Kâtip, adını geçirmeden bir ön sayım da isteyebilir; o formda duyduğun konuşma yazılamaz.",
        "opts": [
          {
            "label": "Adın yazılsın, sözün resmi kayda girsin",
            "out": "Kâtip tanıklık formunu kapattığında saat vuruyor. Nöbetçinin listesinde senin adın artık başka bir satıra da eklenmiş."
          },
          {
            "label": "İsimsiz ön sayım iste, önce sandıkları doğrulat",
            "out": "Kâtip boş sayım kâğıdını hazine görevlisine veriyor. İhbarın içeriği kayda girmiyor; ön sayım teslimden önce bitmeli."
          }
        ]
      },
      "aa": {
        "text": "Arka depoda iki sandık yan yana. Soldaki sandığın etiketinde sabahın tarihi, sağdakinde dünün tarihi var; ikisinin yerleri de tebeşir izlerine göre değiştirilmiş. Çırak dış kapıya çıkmadan bir şeye daha tanıklık edebilir ama adını ortaya koymak istemiyor.",
        "opts": [
          {
            "label": "Sandıkları yerinde kaydet, çırağın adını not etme",
            "out": "Sayıyı, tarihleri ve eski tebeşir izlerini çiziyorsun. Çırak seni arka koridora kadar çıkarıp mutfağa dönüyor."
          },
          {
            "label": "Çıraktan sandığın dünkü yerini imzalı tarif etmesini iste",
            "out": "Çırak durup imza atıyor. Çizimde eksik kalan eski nokta tamamlanıyor ama kimin konuştuğu artık kâğıtta."
          }
        ]
      },
      "ab": {
        "text": "Erzak defteri ve hazine çizelgesi aynı kâğıdı kullanıyor. Fakat nakil fişinde üç sandık yazarken envanter sayfasında dört eşya grubu işaretli. Fişi yazan kişi seni karşı odada bekliyor. Birazdan defterlerin ikisi de teslim edilecek.",
        "opts": [
          {
            "label": "İki defterdeki sayıları yan yana yazdır, nüshaları sakla",
            "out": "Defterci üç ve dördü yan yana yazıyor. Sana verilen karşı nüshada onun görev mührü var."
          },
          {
            "label": "Notun köşesinden gelen adı fişçiye doğrudan sor",
            "out": "Fişçi köşenin herkese açık desteden geldiğini söylüyor. Vaktini sorduğun kişiye ayırdığın sırada hazine defteri odadan çıkıyor."
          }
        ]
      },
      "ba": {
        "text": "Tanık listesi vezirin kalemine ulaşmış. Seni arayan iki görevli var: hazine envanterini tutan kadın sandık mühürlerini teslimden önce birlikte incelemeyi teklif ediyor; divan habercisi duyduğun cümlenin hemen salonda tekrarlanmasını istiyor. Salon kalabalık ve ilk söz bir daha geri alınamaz.",
        "opts": [
          {
            "label": "Envanter görevlisiyle mühürleri karşılaştır",
            "out": "Resmi tabloda bir mührün kopyası var ama iki sandığın saati aynı değil; gerçek farkı görevli de görüyor."
          },
          {
            "label": "Devir kapanmadan salona gir ve duyduğunu anlat",
            "out": "Sözün tutanağa giriyor. Vezir, gecenin konuşmasını tartışmak yerine resmi teslim saatiyle ilgili soru soruyor."
          }
        ]
      },
      "bb": {
        "text": "Ön sayım kâğıdı boş döndü. Altında “ambar kapalı” notu, altında da görevliden düşmüş küçük bir çizelge var: ilk teslim doğu çıkışında, ikinci teslim avluda. Sayım isteği resmi olmadığı için elindeki yazı emir yerine geçmiyor.",
        "opts": [
          {
            "label": "Kâtibe iki çıkışı aynı anda saydırmayı teklif et",
            "out": "Kâtip saat çizelgesini eşliyor: İki yerde birden olmaları mümkün görünmeyen iki sandık kayda girmiş."
          },
          {
            "label": "Yalnız ilk çıkışı gözle, sıra gelince kaydı tamamla",
            "out": "Doğu çıkışında iki sandık duruyor. Avluda bekletilen bir emanet olduğunu, ikinci taşıyıcının ayrıldığını sonradan duyuyorsun."
          }
        ]
      },
      "aaa": {
        "text": "Krokinde eski ve yeni yerler ayrılıyor. Kapalı inceleme isteyebilirsin; bu, vezir gelip görene kadar iki sandığı depoda tutar. Salona ayrılan özet ise beş satır; yer değişikliğini çıkarırsan daha hızlı okunur.",
        "opts": [
          {
            "label": "İki konumu da çizdiğin tam krokiyle kapalı inceleme iste",
            "out": "İnceleme görevlisi çizgiyi yerdeki izle eşliyor, iki sandığın yanına birer kayıt görevlisi koyuyor."
          },
          {
            "label": "Yer ayrıntısını at, divanda yalnız tarihleri söyle",
            "out": "Tutanak tarihi kayda geçiriyor. Aynı gün meşru iki sandık daha olduğu için aradaki fark kayboluyor."
          }
        ]
      },
      "aab": {
        "text": "İmzalı çizim çırağın sözüyle depodaki izi bağlıyor. Resmî ekte ismini saklayacak bir zarf var; yalnız başkâtip açabiliyor. Divan kopyasındaki imza ise kapının dışındaki listede görülebilir. Hazineyi durdurmak için yer değişikliğini iki tanığın doğrulaması yeterli.",
        "opts": [
          {
            "label": "Çizimi görevliye zarfla ver, depodaki ikinci tanığı çağır",
            "out": "Başkatip zarfı açıyor; görevli izlerin karşısında imzasını ayrı bir kâğıda atıyor. Çırağın adı dışarı çıkmıyor."
          },
          {
            "label": "İmzayı herkes duysun diye yüksek sesle oku",
            "out": "Yerler karşılaştırılıp sandıklar tutuluyor. Çırak çıkış listesinde adını görünce tepsisini bir başkasına bırakıyor."
          }
        ]
      },
      "aba": {
        "text": "Nüshada üç ve dört yan yana. Defterci bir grubun geçici sergiye ayrıldığını söylüyor; ayrı bir makbuz varsa fark normal. Makbuzları tutan kişi divan salonuna geçmeden kanıtı isteyebilirsin. Yalnız sayıyı ileri sürersen iş sabahki devirle kapanır.",
        "opts": [
          {
            "label": "Eksik makbuzu görevliye arat, yoksa sandık sırasını dondurmasını iste",
            "out": "Üç gerçek belge var; dördüncünün numarası ikinci sandıkta kullanılmış. Devir kâğıdına işlem durduruldu yazılıyor."
          },
          {
            "label": "Nüshadaki dört işareti dört sandık kabul et, sayıyı ilan et",
            "out": "Geçici sergi kaydı itirazına karşı gösteriliyor. Tekrar kullanılan numarayı incelemeden talebin reddediliyor."
          }
        ]
      },
      "abb": {
        "text": "Aradığın kişi defterden sorumlu değilmiş. Hâlâ dünün kareli mum mührüyle mühürlediğin kendi notun var. Kapalı şikâyet defterine girebilir ama bu, bugünkü teslimi durdurmaz. Fiilî bir kayıt olmadan açık suçlama ise vezire reddetmesi kolay bir hedef verir.",
        "opts": [
          {
            "label": "Kendi gece kaydını kapalı şikâyet defterine bırak",
            "out": "Mühür saati teyit ediliyor. Olay sonraki denetime giriyor; bugün çıkan sandıkların kaydı tamamlanmış durumda."
          },
          {
            "label": "Kâğıdın kesik köşesini hırsızlığın kanıtı diye sun",
            "out": "Kalem odasından aynı kâğıttan koskoca bir deste getiriliyor. Sandıkların nerede aranacağı tutanağa bile girmiyor."
          }
        ]
      },
      "baa": {
        "text": "İki sandıktaki mühür renkleri uyuyor ama envanter görevlisinin baktığı saat yuvarlağı yalnız birinde tutuyor. Görevli farkı yazılı olarak üstlenebilir. Halkın önünde mühürlerin aynı renkte olduğunu söylemek daha hızlı ama tek başına yanlış sandığı da işaret eder.",
        "opts": [
          {
            "label": "İki kayıttaki saati görevlinin karşı imzasıyla eşleştir",
            "out": "Divan saati yanlış olan sandığı ayırıyor; doğru sandığın devri devam ediyor."
          },
          {
            "label": "Her iki sandığın da sahte olduğunu ilân et",
            "out": "Gerçek sandığın doğru saati herkesin önünde okunuyor. Görevlinin diğer sandıkla ilgili notu itiraz dosyasında kalıyor."
          }
        ]
      },
      "bab": {
        "text": "Vezir herkesin önünde sana bir soru soruyor: “O anahtarı kendi gözünle mi gördün?” Görmedin. Kapıdaki nöbetçi konuşmanın gerçekten duyulduğunu teyit edebilir ama kopyayı gördüğünü o da söyleyemez. Yetkin olan tek şey gözlem ve ön inceleme istemek.",
        "opts": [
          {
            "label": "Anahtarı görmediğini söyle, tanıklığı yalnız duyduğun cümleyle sınırla",
            "out": "Nöbetçi aynı cümleyi doğruluyor. Hazine odası açılmadan denetim başlatılıyor; sabahki sevkiyatın biri çoktan tamamlanmış."
          },
          {
            "label": "Salondaki kuşkuyu dağıtmak için anahtarı gördüğünü söyle",
            "out": "Tutanak hangi anahtar olduğunu soruyor. O saatte görüş çizgisini kapatan paravanı gösterdiklerinde sözün kayıttan düşüyor."
          }
        ]
      },
      "bba": {
        "text": "İki çıkışın saatleri çakışıyor ve görevli aynı sıra numarasını iki formda görüyor. İlk sayımı yapanlar çağrılabilir; ikisi de kendi gözlemini imzalarsa bu isimsiz ihbar değil, doğrulanmış envanter farkı olur. Tek form gönderilirse diğer kapı normal çalışır.",
        "opts": [
          {
            "label": "Her iki görevlinin karşı imzasını aynı sayfada topla",
            "out": "Doğu çıkışı ve avlu aynı deftere bağlanıyor. Mühür saati düzeltilmeden üçüncü sandık teslim edilmiyor."
          },
          {
            "label": "En çabuk yetişen doğu çıkışı kaydını tek başına ver",
            "out": "Doğu çıkışı duruyor. Avludaki teslimin nüshası inceleme emirleri arasında yok ve taşıyıcı oradan ayrılıyor."
          }
        ]
      },
      "bbb": {
        "text": "Doğu çıkışında gördüğün iki sandık normal kayda uyuyor. Arkadan gelen tek not, avlu teslimine ayrılmış sıra numarasını taşıyor; malın kimin eline geçtiği belli değil. Boş sayım formuna “her şey yerinde” yazılırsa başka kayıt açılmayacak.",
        "opts": [
          {
            "label": "Eksik çıkışı açık bırak, avlu teslim kaydını ayrıca iste",
            "out": "Kâtip sabahı tam kapanış saymıyor. Avluda çıkan sandık geri gelmiyor fakat kime teslim edildiği denetlenecek."
          },
          {
            "label": "Doğu çıkışındaki iki sandıkla bütün devir kaydını tamamla",
            "out": "Defter kapatılıyor. Avluda çıkan sandığın numarası bir sonraki sayfada da görünmüyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Tebeşir Çizgisi",
        "place": "Arka depo taş zemini",
        "scene": "Görevli eğilip çizgiyi baştan sona izliyor. Tezgâha konan iki mühür de bozulmadan kalıyor. Hazine aynı yerde, tanığın adı kayıtta yok.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Aynı Güne Ait",
        "place": "Divanın okunmuş kâğıt masası",
        "scene": "Bir değil, üç sandığın aynı tarihi taşıdığı anlaşılıyor. Kroki açılmadığı için yanlış taşınan sandık tespit edilmiyor. Devir kapanıyor.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Kapalı Zarf",
        "place": "Başkâtip odasının mühür masası",
        "scene": "İki gözlem üst üste geldiğinde başkâtip emri imzalıyor. Emanetler yerinde tutuluyor. Zarf kapanınca çırağın adı yalnız içeride kalıyor.",
        "verdict": "success"
      },
      "aabb": {
        "title": "Boşalan Tepsi",
        "place": "Mutfak arka koridoru",
        "scene": "Kayıt memuru iki sandığı yerinde sayıyor. Çırak, başkasının omzundan kendi adını duyup boş tepsisini kapıya bırakıyor. Hazineyi kurtardın, tanığı koruyamadın.",
        "verdict": "cost"
      },
      "abaa": {
        "title": "Tek Numaraya İki İz",
        "place": "Hazine teslim masası",
        "scene": "Aynı numarayı taşıyan iki belge tezgâhta yan yana duruyor. Görevli sahte kayıtla çıkacak sandığı kenara alıyor. Dördüncü emanet bu kez kayıttan düşmüyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "Yanlış Toplam",
        "place": "Divan sergi kitaplığı",
        "scene": "Savunma gerçek sergi fişini masaya yayıyor. Senin dört sandık dediğin şeyin biri bir eşya grubu. İkinci sandığın numarasına bakılmadan kapı açılıyor.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Gecenin Defteri",
        "place": "Kapalı şikâyet dolabı",
        "scene": "Dünkü mühür doğru saatle kayda giriyor. Aynı anda hazine defterinin devir sayfası kapanıyor. İnceleme başlayacak; bugün korunması gereken sandık artık içeride değil.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Herkesin Kâğıdı",
        "place": "Kalem odası servis tezgâhı",
        "scene": "Destedeki her kâğıdın kesik köşesi sana gösteriliyor. İhbarı bağlayacağın başka kayıt elinde yok. Görevli depoya gitmeden defteri kapatıyor.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Vaktinden Ayrılan",
        "place": "Yan yana iki hazine rafı",
        "scene": "Görevli saati yanlış olan sandığı yeniden zimmete alıyor. Gerçek teslimin yolu kapanmıyor ve araya karıştırılan emanet depoda kalıyor.",
        "verdict": "success"
      },
      "baab": {
        "title": "İkinci Saat Okunmadı",
        "place": "Divanın açık tutanak sırası",
        "scene": "İlk sandığın gerçek saati salonu ikna ediyor. Başkâtip, öteki saatin yazılı notunu okumaya sıra gelmeden oturumu kapatıyor. İkinci sandık geri dönmüyor.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Tanıklığın Sınırı",
        "place": "Hazine salonunun mühürlü kapısı",
        "scene": "Nöbetçi duyduğun cümleyi kelimesi kelimesine doğruluyor. Bir sandık içeride kalıyor; diğer teslimin makbuzu ise çoktan dış deftere işlenmiş.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Paravan",
        "place": "Özel kâtip odasının aralanan kapısı",
        "scene": "Paravan yeniden önüne sürülünce iddianı savunamıyorsun. Tutanak yalnızca geri çekilen tanıklığı saklıyor. Devir aynı şekilde gerçekleşiyor.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Çifte İmza",
        "place": "Avlu ile doğu çıkışı arasındaki kayıt masası",
        "scene": "Son imza, iki ayrı teslimi tek çelişkiye dönüştürüyor. Saray görevlisi üçüncü sandığı emanet rafına çeviriyor. İsimsiz sayım gerçekten işe yarıyor.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Bir Kapı Açık",
        "place": "Doğu çıkışının kapalı kayıt kulübesi",
        "scene": "Demir kapı kapandığında doğu sandıkları içeride. Avludaki görevli boş makbuz kalıbını eline alıp geri dönüyor. Tek çıkışı durdurmak hepsini durdurmadı.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Eksik Hane",
        "place": "Avlu teslim kayıt dolabı",
        "scene": "Boş hane açık bırakıldı. Bir isim daha sonra eklenebilecek ama sandığın kendisi avluyu geçmiş. İz korunuyor, emanet bugün geri gelmiyor.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Tamam İşareti",
        "place": "Mühürlenen sabah defteri",
        "scene": "Son boş kutuyu da dolduruyorsun. Doğudaki sayı doğru, bütün saray için değil. Avludaki sandık bir daha sayılmayacak.",
        "verdict": "failure"
      }
    }
  },
  "dugun": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Kuzeninin köy düğününün düzeni sana emanet. Davula yarım saat var; pasta yolda devrilmiş. Fırıncının dükkânında, pastadan ayrı hazırladığı avuç içi kadar bir yedek pasta duruyor. Teyzeler yarım saatte baklava tepsileri de dizebilir. Kuzeninin tek isteği, köyden ayrılacak ninesiyle ilk dans öncesi aynı karede olmak. Nineyi taşıyan minibüs yirmi beş dakika sonra meydanda; gökyüzü kararıyor.",
        "opts": [
          {
            "label": "Komşuların baklavalarını düğün tatlısı yap",
            "out": "Haberi alan teyzeler birkaç evden tepsi çıkarıyor. Ama aynı iki kişi hem tepsileri getirecek hem minibüsten inen yaşlılara eşlik edecekti."
          },
          {
            "label": "Fırıncıdan ayrı kutudaki küçük pastayı iste",
            "out": "Fırıncı küçük pastayı ayırıyor. Onu getirecek araç, aynı zamanda zurnacıyı yol ayrımından alabilecek tek araç."
          }
        ]
      },
      "a": {
        "text": "Baklavalar gelecek ama bir tepsi okulun yanındaki evde; o eve giden araç minibüsün de geçeceği dar yolda. Halay çalgıcılarının yanında tek davulcu var. Köy konağının ana salonu boş, giriş anahtarı muhtarda; yağmur başlamadan kimi nereye yollayacağına karar vermelisin.",
        "opts": [
          {
            "label": "Tepsi sayısını azalt, iki kişiyi minibüse ayır",
            "out": "Dağıtılacak baklava azaldı ama minibüs iner inmez ninenin yanında biri olacak. Muhtar sana konağın ana kapısının anahtarını uzatıyor."
          },
          {
            "label": "Bütün tepsileri bekle, davulcuyu konukları yönlendirmeye gönder",
            "out": "Tatlı masası doluyor. Davulcu minibüse giderken elindeki anons kâğıdında hâlâ meydan yazdığını fark ediyor."
          }
        ]
      },
      "b": {
        "text": "Fırıncı şoförün kısa yoldan gelirse küçük pastayı beş dakikada bırakabileceğini, zurnacıya uğrarsa üç katı süreceğini söylüyor. Yolda yağmur başladığını da ekliyor. Davulcu burada, köyün çobanı kavalını getirebilir; zurnacı ise çiftin prova ettiği giriş türküsünü biliyor.",
        "opts": [
          {
            "label": "Aracı doğrudan gönder, kavalcının gelmesini iste",
            "out": "Pasta erkenden geliyor. Çoban türküyü kulaktan çıkarabileceğini söylüyor ama davulcu onun başladığı işareti bilmiyor."
          },
          {
            "label": "Zurnacıyı da aldır, ilk on dakikaya başka bir düzen kur",
            "out": "Çalgıcıyla pasta aynı araca biniyor. Çift hazırlanıyor ama ilk damlalar davulun boş kaldığı anda masalara iniyor."
          }
        ]
      },
      "aa": {
        "text": "Konağın kapısı açıldı. Sedirler taşınırsa girişte ninenin yanında durabileceği yer var. Havada ilk çisenti görünüyor; tepsileri ve davulu içeri çağırabilirsin. Meydanda aile fotoğrafı için çoktan ayrılmış bir yer de var, fakat minibüsün şoförü konağın girişini bilmiyor.",
        "opts": [
          {
            "label": "Şoföre konak kapısını tarif et, töreni içeri taşı",
            "out": "Minibüs konağın girişinde duruyor. Nine içeri geliyor, ancak meydandaki çalgıcılar hâlâ hangi kapının önünde toplanacağını soruyor."
          },
          {
            "label": "Fotoğrafı meydanda erkene çek, konağı yalnız yemek için aç",
            "out": "Fotoğrafçı meydana dönüyor. Minibüs görününce konuklar yağmurdan konağa hareket ediyor; çift meydanın orta yerinde bekliyor."
          }
        ]
      },
      "ab": {
        "text": "Davulcunun kâğıdı düzeltmesi beş dakika, tepsileri getiren iki kişiyi beklemek on dakika. Meydandaki hoparlörün duyulduğu yer minibüs durağı; köy konağına oradan görünür bir yönlendirme yok. Otobüs şoförü ninenin dönüşü için vaktin kısa olduğunu hatırlatıyor.",
        "opts": [
          {
            "label": "Tek mesajda yeni yeri duyur, bir kişiyi durakta bırak",
            "out": "Ninenin yanına bir komşu yetişiyor. Davulcu konukları içeri alıyor; dışarıda dizilen bol tepsinin bir kısmı başka bir kapıda kalıyor."
          },
          {
            "label": "Önce tatlı masasını tamamlayıp yeri topluca duyur",
            "out": "Beşinci tepsi masaya ulaştığında şoför duraktan ayrılıyor. Ninenin meydanda mı, birinin arabasında mı olduğu henüz belli değil."
          }
        ]
      },
      "ba": {
        "text": "Çoban davulcunun yanında ilk ezgiyi deniyor. Tempo çiftin provasıyla uyuşmuyor ama ilk taksimi tek başına çalarsa davulcu sonradan katılabilecek. Küçük pasta hazır; fotoğrafçı hem pastayı hem nineyi almak için beş dakika sonra kapıda. Çisenti başlamadan yalnız bir prova yapabilirsin.",
        "opts": [
          {
            "label": "Kavalı tek başına başlat, davulu ikinci bölümde sok",
            "out": "Ezgiyi duyan çift kapıya geliyor. Nine henüz araçtan inmiş; herkesin gözünün önünde ama yağmur yaklaşıyor."
          },
          {
            "label": "İki müzisyene bildikleri bir halay havasıyla beraber başlat",
            "out": "Meydana canlı bir ses yayılıyor. Çift giriş türküsünü duymadığı için hâlâ hazırlık odasının kapısında bekliyor."
          }
        ]
      },
      "bb": {
        "text": "Zurnacının arabası geliyor ama sürücü, konağın avlu kapısına döneceğini söylüyor. Minibüsteki nine ise davetiyede ön kapı yazdığı için oraya bakacak. İki kapı arasında içeriden gidilmiyor; dolaşmak süre alacak. Gelin ninesini görmeden sahneye girmek istemiyor.",
        "opts": [
          {
            "label": "Gelinle damadı ön kapıya al, müziği beklet",
            "out": "Nine ön kapıda beliriyor. Zurnacı hâlâ avluda ama küçük pasta ön kapıya elde taşınabilecek kadar hafif."
          },
          {
            "label": "Zurnacıyı alıp herkesi avluda buluşturmayı dene",
            "out": "Çalgıcılar avluda yerini alıyor. Ön kapıdan gelen konuklar parçalı gruplar hâlinde; nineyi alan komşu bir telefon numarası istiyor."
          }
        ]
      },
      "aaa": {
        "text": "Nine konakta başköşede. Damat girişte, gelin elini tutuyor. Çalgıcılara haber ulaştırırsan türkünün ilk bölümüne beş dakika var. Fotoğrafçının ışığını kurması biraz zaman alacak; nine şimdi yola çıksa da minibüse yetişecek kadar yakın, çok beklerse değil.",
        "opts": [
          {
            "label": "Telefonla tek kare çek, sonra giriş müziğini başlat",
            "out": "Nine eli gelinin elinde görünürken kadraj kapanıyor. Davulcu da kapıya yetişip ilk vuruşu bu kez içeride yapıyor."
          },
          {
            "label": "Fotoğrafçının ışığını bekle, müziği planlandığı saatte aç",
            "out": "Fotoğrafçı ışığı kurarken müzik başlıyor. Nine şoförü görünce dışarı çıkıyor; çekilen ilk karede boş koltuk kalıyor."
          }
        ]
      },
      "aab": {
        "text": "Meydanda çift hazır, yağmur artıyor. Minibüsteki nine basamakta kalmış; sürücü, konağa dönerse rahat inebileceğini söylüyor. Fotoğrafçı yağmur yüzünden çıkacaksa bir defa deklanşöre basabilecek. Çifte iyi bir kare mi, nineyle birlikte gerçek bir an mı istediğini sormak için yanlarındasın.",
        "opts": [
          {
            "label": "Çifti minibüsün yanına çağır, kareyi orada çek",
            "out": "Fotoğrafçı minibüs kapısındaki üç kişiyi alıyor. Sonra kutlamayı konağa taşıyorsunuz; planlı meydan dansından vazgeçiliyor."
          },
          {
            "label": "Önce meydandaki geniş kareyi çek, nine için sonra dön",
            "out": "Geniş kare çekiliyor. Sen minibüse yürürken şoför ön cama “dönüş” yazısını koyuyor ve nineyi arka koltukta görüyorsun."
          }
        ]
      },
      "aba": {
        "text": "Çift konağa girince baklavaların yarısı başka girişte kalmış. Nine oturdu, ama dönüş aracı dışarıda. Herkes fotoğrafı takıdan sonra bekliyor; düzeni değiştirecek tek cümle için mikrofon sende.",
        "opts": [
          {
            "label": "Takıyı sonraya al, nineyle ilk dans karesini şimdi çek",
            "out": "Gelinin elindeki takı kurdelesi masaya bırakılıyor. Davulcu iki vuruşla başlıyor, nine öne çağrılıyor."
          },
          {
            "label": "Sırayı bozma, önce takıya başlayıp fotoğrafı sonra çek",
            "out": "Takı masasına sıra oluşuyor. Ninenin koltuğuna döndüğünde komşusu yalnızca mendilini almış."
          }
        ]
      },
      "abb": {
        "text": "Şoförün duraktan ayrılması henüz köyden çıktığı anlamına gelmiyor; komşu, ninenin fırının önünde olduğunu söylüyor ama onu görmemiş. Diğer komşu minibüse bizzat bindiğini gördü. Çift artık meydanda “ilk dans” anonsunu duyuyor.",
        "opts": [
          {
            "label": "Şoförü ara, ninenin gördüğün son yerini teyit et",
            "out": "Şoför yoldan geri dönmeyeceğini söylüyor, ama telefonu nineye veriyor. Çift telefondan sesini duyabiliyor; aynı kare mümkün değil."
          },
          {
            "label": "Fırın önüne koş, telefondaki beklemeyi sonraya bırak",
            "out": "Fırında kimseyi bulamıyorsun. Geri dönene kadar çift müziğe göre iki kez kapıya çıkmış; bekledikleri kişi yine yok."
          }
        ]
      },
      "baa": {
        "text": "Kaval duyuldu ve çift kapıda. Nine minibüsten iniyor; hazırladığın giriş kaydını çalarsan kalabalık çifti meydanın ortasına çekecek. Davulcuysa kavalın tek başına çaldığı ezgiyi sonunda tanıdı. Fotoğrafçı iki metre ötede, ana kapının saçağı üçüne de yeter.",
        "opts": [
          {
            "label": "Önce saçağın altına çekil, davulu oradan başlat",
            "out": "Fotoğrafçı çifti ve nineyi tek karede, davulun ilk vuruşunda yakalıyor. Küçük pasta da aynı anda kapıya geliyor."
          },
          {
            "label": "Hazır parçayı çal, meydana çıkınca nineyi yanınıza alın",
            "out": "Çift meydana çıkıyor, kalabalık etrafını sarıyor. Nine kapının önünde kalıyor; fotoğrafçı ancak onu kenardan ayrı çekebiliyor."
          }
        ]
      },
      "bab": {
        "text": "Çift yanlış havayı duyup kalkmadı. Fotoğrafçı, havanın daha da kapanmasına bakıp gelinle damadı bir kez kendisinin çağırmasını öneriyor. Ninenin aracı kapıdan kalkmaya hazırlanıyor; yeni bir müzik provasına vakit olmadığını biliyorsun.",
        "opts": [
          {
            "label": "Çifti doğrudan kapıya çağır, müziği bırak",
            "out": "Hazırlık odasındaki ikisi kapının eşiğinde nineyi buluyor. Zaman yetti; ilk dans evin içinde müziksiz olacak."
          },
          {
            "label": "Türküyü bir kez daha prova ettir, onları doğru ezgiyle çıkar",
            "out": "Davulcu doğru vuruşa geçiyor ama bu kez kapıdan duyulan başka bir ses var: Ninenin minibüsü."
          }
        ]
      },
      "bba": {
        "text": "Nine ön kapıda ve müzik bekliyor. Damat fotoğrafçının konağın öbür ucunda olduğuna bakıyor; oraya yürütürsen dönüş zamanı geçecek. Nine bastonuyla ayakta ama gelinin yanında oturmaya razı. Kendi telefonunda çiftin sevdiği türkü kayıtlı.",
        "opts": [
          {
            "label": "Nineyi oturt, ilk dansı kapıda telefondan başlat",
            "out": "Damat gelini bastonun yanına getiriyor. Komşu telefonu çevirip üçünü birlikte çekiyor; küçük pasta sonra aynı yere geliyor."
          },
          {
            "label": "Zurnacıyı ön kapıya getirip asıl avlu düzenini koru",
            "out": "Zurnacı dolaşıp ön kapıya varıyor, ama ninenin dolu koltuğu o sırada boşalıyor. Gelin ancak kapıdan el sallayabiliyor."
          }
        ]
      },
      "bbb": {
        "text": "Konağın avlusunda müzik başladı, ninenin komşusu ön kapıda. Çift birbirine bakıp duruyor; şimdi müziği kapatırsan ne olduğunu açıklamak zorunda kalacaksın. Havaya rağmen avlu dolu ve şoför birazdan hareket edecek. Görevli giriş kapısına koşanları yanlışlıkla konuk çıkışı sanıyor.",
        "opts": [
          {
            "label": "Müziği durdur, çifti ve telefonu ön kapıya götür",
            "out": "Ön kapıya varıyorsunuz. Fotoğrafçı gelmedi ama telefonu uzatan komşu, ninenin gelinin alnına dokunduğu ânı alıyor."
          },
          {
            "label": "Avluda programı sürdür, komşudan nineyi göndermesini iste",
            "out": "Komşu doğru kapıyı ararken şoför aracını çeviriyor. Avludaki alkışlar sürüyor ama çift kimin beklediğini biliyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Üç El, Bir Kare",
        "place": "Köy konağının baş sediri",
        "scene": "Nine gelinin elini tutarken damat sandalyeyi fotoğrafa doğru çeviriyor. Telefonun ekranında üçü yan yana. İçeri aldırdığın davul ilk kez onlara çalıyor.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Işık Kurulduğunda",
        "place": "Konağın boş döner koltuğu",
        "scene": "Fotoğrafçının lambası tam yanıyor, sedirin yanındaki koltuk boş. Kalabalık müzikle oyalanıyor ama çift ninenin yerini ikinci kez dolduramıyor.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Minibüsün İlk Sırası",
        "place": "Meydandaki minibüs basamağı",
        "scene": "Nine oturduğu yerden gelinin elini sıkıyor. Fotoğraf üç kişilik ama prova edilen dansa yağmurda yer kalmadı; konağa bu küçük kareyle giriyorsunuz.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Meydanda İki Kişi",
        "place": "Boşalan açık hava fotoğraf alanı",
        "scene": "Fotoğrafçının kartında çift ve arkalarında geniş meydan var. Ninenin minibüsü kadrajın dışından geçiyor. Kuzeninin istediği tek kareyi alamadın.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Takıdan Önce",
        "place": "Konağın girişteki dans alanı",
        "scene": "Takı kurdelesi hâlâ masada, baklavaların bazıları hâlâ öteki kapıda. Ama ilk davul vuruşunda ninenin yüzü karede ve çift onun etrafında dönüyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "Koltuktaki Mendil",
        "place": "Takı masasının yanı",
        "scene": "Takı kuyruğu bitince mikrofonu yeniden açıyorsun. Ninenin oturduğu yerde komşusunun unutup bıraktığı mendil var; dans videosunda boşluk kalıyor.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Telefondaki Dilek",
        "place": "Konağın anons köşesi",
        "scene": "Nine ahizeden “İyi olun yavrularım,” diyor ve davulcu bir an duruyor. Çift vedayı duydu ama birbirine söz verdikleri üç kişilik kare yok.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Fırın Kapısı Kapalı",
        "place": "Düğün meydanına dönen sokak",
        "scene": "Fırının kepenginde kimse yok. Meydana döndüğünde ilk dans bitmiş, gelin ninesinin neden gelmediğini kardeşine hâlâ soruyor.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Saçak Altında Başladı",
        "place": "Ön kapının geniş saçağı",
        "scene": "Davul kavala katılıyor. İlk vuruşta nine iki genci yanına çekiyor; fotoğrafta küçük pastanın kutusu da görünüyor. Yağmur üç adım ötede kalıyor.",
        "verdict": "success"
      },
      "baab": {
        "title": "İki Ayrı Fotoğraf",
        "place": "Meydan ile kapı arasındaki basamaklar",
        "scene": "Fotoğrafçı çiftin halayını ve ninenin gülüşünü ayrı dosyalarda gösteriyor. İkisini görmek güzel ama ikisi de istenen yan yana an değil.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Sessiz Dönüş",
        "place": "Hazırlık odasının kapı eşiği",
        "scene": "Nine gelinin başını düzeltiyor, damat eğilip üçünü telefon karesine sığdırıyor. Orkestranın provasından geriye bir şey kalmıyor; çift, içeride dizilen sandalyelerin arasında sessizce dönüyor.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Doğru Türkü Geç Kaldı",
        "place": "Meydanda davulcunun önü",
        "scene": "Prova sonunda ezgi tam doğru. Gelin çıkıyor, ama minibüs çoktan virajda. Türkünün ilk notasında bakacağı kişi orada değil.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Bir Telefon Yetti",
        "place": "Konağın ön kapısındaki taş oturak",
        "scene": "Ninenin bastonu taşta kalıyor, eli gelinin omzunda. Damat ilk dönüşü tamamladığında komşunun telefonunda üçünün yüzü de aynı karede.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Son El Sallayış",
        "place": "Konağın ön kapı merdiveni",
        "scene": "Zurnacı dar sokağı dönüp kapıda türküye giriyor. Gelin elini kaldırdığında nine artık camın arkasında. Vedalaştılar ama yan yana gelemediler.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Dilek Duyuldu",
        "place": "Konağın yağmur gören ön eşiği",
        "scene": "Programı durdurmana kimse ilk anda anlam vermiyor. Sonra nine gelinin alnına dokunuyor, damat kadraja eğiliyor ve avludaki alkışlar kapıya kadar ulaşıyor. Birlikte kare elinizde.",
        "verdict": "success"
      },
      "bbbb": {
        "title": "Müzik Devam Etti",
        "place": "Dolu düğün avlusu",
        "scene": "Avluda türkü kesilmiyor. Çift halayın ortasında dönüp boş kapıya bakıyor. Gecenin en dolu yerinde ikisinin de aradığı tek kişi yok.",
        "verdict": "failure"
      }
    }
  },
  "muze": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Okul gezisinin sonunda müzenin dinlenme köşesinde uyuyakaldın. Uyandığında ana kapılar kilitli, salonlar loş. Biletinin arkasında okul otobüsünün arka servis kapısından 19.55’te kalkacağı yazıyor; son yoklamayı orada yapacaklar. Telefonun yüzde üçte. Dinozor salonundan düzenli bir tıkırtı, Mısır salonundan sesler geliyor. Karşındaki danışma masasının küçük ışığı hâlâ yanıyor.",
        "opts": [
          {
            "label": "Danışmaya git ve yerini okul grubuna bildir",
            "out": "Masadaki telefonun yanında kapanış yönergesi duruyor. Cep telefonun bir çizgi çekiyor; ancak buradan müzenin hangi kanadında olduğunu kestiremiyorsun."
          },
          {
            "label": "Dinozor salonunu dışarıdan gözle, geçitteki bir görevliyi ara",
            "out": "Tıkırtının, havalandırmayla kıpırdayan boş bir isimlikten geldiğini görüyorsun. Mısır salonunun camında iki siluet var; birinin boynunda kart ya da kart gibi duran bir şey sallanıyor."
          }
        ]
      },
      "a": {
        "text": "Danışma masa lambasının altında kat planı var; üzerindeki yıldız “Buradasınız” diyor. Kapanış yönergesi bu masanın kısa süre sonra kontrol edileceğini yazmış; kesin saat yok. Öğretmenin kalan şarjla tek görüşme yapabileceğini biliyor ama seni sınıf arkadaşlarının toplandığı arka kapıda sanıyor.",
        "opts": [
          {
            "label": "Kat planından tam yeri okuyup öğretmenine mesaj gönder",
            "out": "Mesajın yanında gönderildi işareti çıkıyor. Sonra telefonun ekranı kararıyor; cevabı göremiyorsun."
          },
          {
            "label": "Danışmadan müze görevlisini ara, öğretmene onun ulaşmasını iste",
            "out": "Nöbetçi görevliden yanıt geliyor. Masaya birini yollayabileceklerini söylüyorlar; “Danışma” deyince hangi katta olduğunu soruyor."
          }
        ]
      },
      "b": {
        "text": "İki siluetin yanında bir malzeme arabası duruyor. Salon girişinde, “Kapanış sonrası geçici sergi çalışması” yazılı tabela var. Öte yanda halka açık geçitte tanıdık mavi bir yelek görüyorsun; fakat yelek sergi askısında hareketsiz duruyor. Tıkırtının sürmesi buradaki insanların hareketiyle örtüşmüyor.",
        "opts": [
          {
            "label": "Eşikten ayrılmadan iki siluete görevli olup olmadıklarını sor",
            "out": "Bir kadın açık alana çıkıp kimlik kartını gösteriyor. Çalışma ekibindenmiş; öğrenci çıkışına bir görevli eşliğinde gidebileceğini söylüyor."
          },
          {
            "label": "Kendi yerini kesinleştirmek için halka açık geçitteki salon planına dön",
            "out": "Yeleğin sergilenen bir üniforma olduğunu anlıyorsun. Planda iki kapının adı yan yana: “Grup Çıkışı” ve “Öğrenci Servis Avlusu.” Bayrak simgesi toplantı salonunun, otobüs simgesi avlunun yanında."
          }
        ]
      },
      "aa": {
        "text": "Telefon artık kapalı. Danışma yönergesinde görevlinin seni yerinde bulması için beklemen yazıyor; galeriden duyduğun bir okul anonsunun sonu ise “arka avlu” diye bitiyor. Görevli gelirse seni eşlik ederek çıkarabilir, ama telaşla gidersen mesajda verdiğin yer boş kalacak.",
        "opts": [
          {
            "label": "Mesajda verdiğin masada kal, gelene kadar salona seslen",
            "out": "Bir nöbetçi danışmaya geliyor. Seni gördüğü yeri telsizde masadaki yıldızla tarif ediyor; başka kanada giden görevli yönünü değiştiriyor."
          },
          {
            "label": "Anonsu izleyip avluya çıkan ziyaretçi holüne geç",
            "out": "Holde aynı anonsun kayıt olarak dönüp durduğunu duyuyorsun. Önündeki kapı avluyu gösteriyor ama kapalı; danışma masası artık görüş alanının dışında."
          }
        ]
      },
      "ab": {
        "text": "Nöbetçi zeminde iki danışma bulunduğunu söylüyor. Masa lambası karşıdaki dinozorun camında yansıyor; Mısır salonundaki maskenin kartına ise buradan yazı seçilmiyor. Duvarın üstünde bir salon adı, kat planının yanında küçük bir danışma numarası var. Telefon kapandıktan sonra bunların hangisini ilettiğin önemli olacak.",
        "opts": [
          {
            "label": "Masa numarasını ve görünür salon adını birlikte oku",
            "out": "Görevli “Doğru masadasın,” diyor. Bir iş arkadaşının dış gruplara haber verdiğini, kendisinin sana doğru geldiğini söylüyor."
          },
          {
            "label": "Gördüğün maskeyi işaret sayıp “Mısır danışması” de",
            "out": "Nöbetçi Mısır tarafına bir görevli çağırıyor. Beklerken kat planının üstündeki temsili resimde aynı maskenin karşı kanada da basıldığını fark ediyorsun."
          }
        ]
      },
      "ba": {
        "text": "Restorasyon görevlisinin yanında bir teknisyen daha var; ikisinin de kartı var ama öğrenci çıkışına kadar yalnız nöbetçi eşlik edebiliyor. Koridordaki yeşil ışığın açık kapı işareti değil, çalışan havalandırmanın ışığı olduğunu söylüyorlar. Görevliyi telefonla çağırabilirler; okulun adını ve çıkış kapısını bilirsen doğrudan haber gider.",
        "opts": [
          {
            "label": "Görevliye okul adını ve biletteki servis avlusunu göster",
            "out": "Teknisyen bilgi kartına okul adını yazıyor. Nöbetçi telefonda avlu ekibinin hâlâ otobüsün yanında olduğunu doğruluyor."
          },
          {
            "label": "Tıklayan salondaki gölgeyi önce ayrıntısıyla anlat",
            "out": "Görevli ekip arkadaşına seslenip ikisinin de kim olduğunu gösteriyor. Çıkış için bağlantı kurana kadar otobüsün kalkışına daha az zaman kalıyor."
          }
        ]
      },
      "bb": {
        "text": "Planın yanında okul gruplarına ait eski bir “çıkış” oku var, altında akşam programında diğer avlunun kullanıldığı yazıyor. “Grup Çıkışı”na doğru ışık var; “Öğrenci Servis Avlusu”na bakan oturma bölümünde bir çağrı zili ve bilet numarası için kısa bir kutu var. Koridorda ziyaretçi dışında kimse görünmüyor.",
        "opts": [
          {
            "label": "Salon adını ve biletini çağrı noktasından görevliye bildir",
            "out": "Görevli iki girişin bu akşam hangisinin kullanıldığını teyit ediyor. Ondan cevap beklerken camdan okul otobüsünün sarı farları görünüyor."
          },
          {
            "label": "Işığı takip et, Grup Çıkışı’nda bekle",
            "out": "Işık, boş salona dönük bir sergi spotu. Kapının içindesin; dışarıda gelen giden yok. Duvar bankında arkadaki avluyu gösteren yeni plan var."
          }
        ]
      },
      "aaa": {
        "text": "Görevli öğretmenine ulaştı. Servis avlusuna iki koridor var; biri normalde daha kısa, ancak kapanışta kapalı. Görevli açık olan halka açık geçitten seni götürüyor. Telefonun kapalı diye otobüse kendi başına kestirmeden gidebileceğini düşünüyorsun; kapalı kapıda bir arama daha kaybettirebilir.",
        "opts": [
          {
            "label": "Görevlinin yanında kal, öğretmenle orada buluş",
            "out": "Açık geçitten çıkınca öğretmenin, yoklama listesini elinde tutarak seni karşılıyor. Otobüs kapısı açık."
          },
          {
            "label": "Camda otobüsün farını görünce kısa koridora sap",
            "out": "Kısa geçit camdan gördüğün avluya açılmıyor. Görevli seni geri alıp doğru kapıya götürüyor ama dışarıdaki grup başka araca aktarılmış."
          }
        ]
      },
      "aab": {
        "text": "Ziyaretçi holündeki camın ardından iki öğretmen görüyorsun; okulunuzun renklerini taşıyan montları yok. Geride, geldiğin yönde danışma ışığı hâlâ duvara düşüyor. Kayıtlı anons ikinci kez başlayınca kapıyı zorlamanın değil, doğru yerde bulunmanın önemli olduğunu fark ediyorsun.",
        "opts": [
          {
            "label": "Aydınlık danışmaya dön, görevliden el işaretiyle yardım iste",
            "out": "Nöbetçi seni döndüğün anda görüyor. Okul aracına yetişemiyorsun; görevli öğretmene ulaşıp seni aileden biriyle buluşturuyor."
          },
          {
            "label": "Camın önünde gördüklerin okuldan sanıp orada bekle",
            "out": "İki öğretmen başka okulun otobüsüne biniyor. Hol boşalınca seni arayan danışma görevlisinin çağrısı öteki kanattan yankılanıyor. Buluşmayı kaçırdın."
          }
        ]
      },
      "aba": {
        "text": "Görevli masada. Otobüsün yan kapısına yürürken öğretmen, yoklamadan önce neden bir anda kaybolduğunu soruyor. Uyumadan önce rehberin “Bu oturma köşesinden gezinin sonuna yetişirsiniz,” dediğini hatırlıyorsun, sonra grubunun ayak sesleri kesilmiş. Başka bir öğrenci de aynı köşede ödev yazıyordu.",
        "opts": [
          {
            "label": "Uyuyakaldığını ve köşenin yerini tam olarak anlat",
            "out": "Öğretmen son yoklamaya adını işaretliyor. Görevli dinlenme köşesini kapanış listesine eklemek için not alıyor."
          },
          {
            "label": "Seni salondan bir çalışanın ayırdığını varsayarak anlat",
            "out": "Görevli önce bunu doğru sanıp çalışma ekibini arıyor. Sen oturma köşesini hatırladığını söyleyene kadar acil açıklama uzuyor; otobüsün sonraki durağına aileyle yetişeceksin."
          }
        ]
      },
      "abb": {
        "text": "Yanlış danışma tarifi yüzünden görevli karşı tarafta. Nöbetçi hatta dönüyor; duvardaki numara çok net. Salondan ayak sesleri senin bulunduğun masaya yaklaşmıyor. Tıklamayı izlemek yerine kesin bir yer söyleyebilirsin, fakat otobüsün sesini de artık duymuyorsun.",
        "opts": [
          {
            "label": "Yanlış tarifini düzelt, masa numarasını verip bekle",
            "out": "Ekip seni doğru masadan alıyor. Öğretmenin servis avlusunu boşaltmış; resepsiyonda aile teslimi kaydı açılıyor."
          },
          {
            "label": "Görevlinin “Mısır” dediğin diğer masaya gitmeye çalış",
            "out": "Öteki masayı bulduğunda o görevli seni ilk verdiğin noktada aramak için geri dönmüş. İkiniz de yer değiştirdiğinizden otobüsle buluşma olmuyor."
          }
        ]
      },
      "baa": {
        "text": "Nöbetçi gelmek üzere. Kartlı ekip, gördüklerini tam tarif etmen gerekirse camda iki gölge ve bir arabadan fazlasını bilmediğini hatırlatıyor. Bir görevli seni çıkışa götürebilir; diğer salonun yanlış anlaşılması içinse sadece net bir not yeterli.",
        "opts": [
          {
            "label": "Nöbetçiye yalnız gördüğünü kısaca söyle, sonra onunla çık",
            "out": "Oda adı ve duyduğun ses kayda geçiyor. Okul çıkışında öğretmenin hâlâ son yoklama için bekliyor."
          },
          {
            "label": "Gölgedeki ikinci kişinin kim olduğunu kendin doğrulana kadar bekle",
            "out": "Teknisyen geri geliyor ve kendini tanıtıyor. Şüphen giderildi, ama öğrenci servisi bu sırada programdaki saatte ayrıldı."
          }
        ]
      },
      "bab": {
        "text": "Telsizde öğretmeninin sesi var; görevli aracı birkaç dakika daha bekletebilir. Restorasyon ekibi yanlış duyulan tıkırtıya bakmak için dinozor salonunun ışığını açmış. Seni de gördüğün yeri göstermek üzere çağırıyorlar ama gitmek zorunda değilsin.",
        "opts": [
          {
            "label": "Tıkırtının geldiği yeri sözle tarif et, görevliden hemen çıkış iste",
            "out": "Nöbetçi ekibe koridorun adını aktarıyor. Öğretmenin açık avlu kapısında seni sayıyor; bekleyen öğrencilere el ediyor."
          },
          {
            "label": "Birlikte salona dönüp tıkırtıyı baştan dinle",
            "out": "Havalandırma durunca isimlik de duruyor. Sesin sebebi belli; avluya indiğinde otobüsün yerinde yalnız iki teker izi var."
          }
        ]
      },
      "bba": {
        "text": "Camın dışında otobüsün farları kapıda. Görevli, otobüsle aranda yalnız bir avlu varmış gibi görünse de gördüğün camın başka bir girişe baktığını söylüyor. Kısa ad için iki kapı aynı anonsla geçiyor, fakat o senin okulunun çıkışını biliyor.",
        "opts": [
          {
            "label": "Gelen görevliyi bekle, okul adını onunla doğrula",
            "out": "Görevli sana adıyla sesleniyor ve otobüsün nerede olduğunu elindeki plandan gösteriyor. İki dakika sonra kendi sınıfının yanında duruyorsun."
          },
          {
            "label": "Camın dışındaki aracı kendi okulunun sayıp ön hole dön",
            "out": "Ön hole varınca camdaki aracın boş tur otobüsü olduğunu anlıyorsun. Nöbetçi seni buluyor ama okul servisi için kapı kaydı kapanmış."
          }
        ]
      },
      "bbb": {
        "text": "Işıklı çıkışta kimse yok. Yeni planın yönünde bir görevli, banka bakıp elindeki listede öğrenci arıyor. Karşıdaki hoparlörden ise yine “grup çıkışı” kaydı duyuluyor. Görevlinin seni bulması için yerinde kalabilirsin; anonsu takip edersen eski çıkışa doğru yürürsün.",
        "opts": [
          {
            "label": "Görevliye bulunduğun banktan seslen ve bekle",
            "out": "Görevli adını listede buluyor. Otobüs artık geri dönmeyecek kadar uzakta; aileden biri gelene dek görevli müze salonunda seninle kalıyor."
          },
          {
            "label": "Anonsun geldiği tarafı izle, listeli görevliyi sonra bul",
            "out": "Anonsun altına vardığında salonun boş olduğunu görüyorsun. Görevli eski bekleme noktanı kontrol edip geçmiş. Sen geldiğinde okul grubu artık avluda değil."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Son Yoklamada Bir Çizgi",
        "place": "Öğrenci servis avlusundaki otobüs basamağı",
        "scene": "Öğretmenin listedeki son çizgiyi çekiyor. Ayakkabın otobüsün ilk basamağına vururken arkadaki müze kapısı görevlinin elinde kapanıyor.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Camın Öbür Tarafı",
        "place": "Kısa geçidin kapalı cam kapısı",
        "scene": "Nöbetçi iki kola ayrılan planda kapalı geçidi gösteriyor. Otobüsün farı köşeyi döndüğünde kendi gözünle gördüğün araçtan bile uzak kalmışsın. Gezi dönüşünü kaçırdın.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Masaya Dönen Öğrenci",
        "place": "Danışmanın yanan masa lambasının yanı",
        "scene": "Ailen gelince görevli kayıt defterine dönüş saatini yazıyor. Öğretmenin yolda ulaşabildi, ama sınıf arkadaşlarınla aynı araçta dönemedin.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Yanlış Okul",
        "place": "Ziyaretçi holündeki uzun cam",
        "scene": "Öteki grubun montlarını son kez görüyorsun. O otobüste senin adını kimse söylemedi. Nöbetçi sonunda seni holün öbür ucunda buluyor; okul gezisinin buluşması kaçtı.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Köşe de Listeye Girdi",
        "place": "Servis avlusundaki yoklama çizgisi",
        "scene": "Otobüse çıkmadan dinlenme köşesinin yerini bir kez daha söylüyorsun. Görevli planı açıp kenara küçük bir işaret koyuyor. Sınıf dönüşte eksik değil.",
        "verdict": "success"
      },
      "abab": {
        "title": "Yanlış İsim",
        "place": "Resepsiyonun telefonlu masası",
        "scene": "Ekip aramasının boşuna olduğu ortaya çıkınca görevli telefonu indiriyor. O sırada öğretmen çoktan diğer durakta; gecenin son bölümünü açıklamayı baştan yaparak ve aracını bekleyerek geçiriyorsun.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Doğru Numara, Geç Saat",
        "place": "Numaralı danışma masasının karşısı",
        "scene": "Nöbetçi sonunda masanın numarasını kendi kâğıdıyla eşleştiriyor. Çıkış tamam, yoklama kapanmış. Bir aile üyesi gelip seni müzeden alıyor.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "İki Boş Masa",
        "place": "Mısır salonu önündeki ikinci danışma",
        "scene": "İkinci masanın ışığı yanıyor ama sandalye boş. Seni arayan görevli ilk masaya döndüğünde sen yine burada kalmışsın. O iki boş masa arasında bütün süre geçti; servis köprünün karşısında.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Arabayı Çeken Kimdi?",
        "place": "Servis avlusundaki kapı önü",
        "scene": "Otobüse adım atmadan güvenlik görevlisi notunu okuyor: İki gölge, bir tekerlekli araba, tarih ve yer. Gerisini onun araştırmasına bıraktın; son yoklamaya sen de yetiştin.",
        "verdict": "success"
      },
      "baab": {
        "title": "Kartı Gördün, Servisi Değil",
        "place": "Restorasyon çıkışındaki bekleme bankı",
        "scene": "Teknisyen kartını gösterince aklındaki son soru gidiyor. Dışarıda öğretmenin yerine nöbetçi seni aile buluşmasına götürüyor; okul otobüsünde koltuğun boş.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Ses Arkanda Kaldı",
        "place": "Arka avludaki okul sırası",
        "scene": "Öğretmen seni sınıfın en sonuna alıyor. Müzeden artık tıkırtı duymuyorsun; ne gördüğünü doğru söyledin ve neyi onların araştıracağına bıraktın.",
        "verdict": "success"
      },
      "babb": {
        "title": "Sessizlik Fazla Geç",
        "place": "Dinozor salonunun yanındaki boş servis girişi",
        "scene": "Tıkırtının kesildiğini bir tek sen duyuyorsun. Avluda da ses yok, çünkü okul otobüsü çoktan ayrılmış. Bulduğun açıklama seni buluşmaya yetiştirmedi.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "İkinci Aracın Farları",
        "place": "Avludaki okul otobüsünün açık kapısı",
        "scene": "Görevli doğru aracın kapısını gösteriyor. Ön camda okulunuzun adı var; öğretmenin elini kaldırınca camdan gördüğün öteki aracı nihayet unutuyorsun.",
        "verdict": "success"
      },
      "bbab": {
        "title": "İsimsiz Otobüs",
        "place": "Ön holdeki camın karşısı",
        "scene": "Ön holün camına yaklaştığında farların karşı sokaktan yansıdığını görüyorsun. Tur otobüsü boş. Nöbetçi yanına geliyor ama okul servisine yetişme şansın bitmiş.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Nöbetçi Yanında",
        "place": "Grup çıkışındaki nöbetçi bankı",
        "scene": "Görevli montunu bankın üstüne koyup yanında bekliyor. Öğretmenin doğru yerde olduğunu biliyor; geceyi tek başına geçirmiyorsun ama eve sınıfla dönemedin.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Tekrar Eden Anons",
        "place": "Boş grup çıkışı salonu",
        "scene": "Aynı iki kelime bir daha yankılanıyor. Önündeki kapıda hiçbir otobüs yok. Eski anonsu seçtiğin için gerçek buluşma noktası boşaldı; nöbetçi seni ancak okul döndükten sonra teslim ediyor.",
        "verdict": "failure"
      }
    }
  },
  "kar": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Araba kara oturduğunda camda son virajın kırmızı baklavalı levhası görünüyor. Köy on kilometre aşağıda. Kar nöbetçisi Derya, kısa bir görüşmede bu gece geçide yalnız bir araç çıkarabileceklerini söyledi. Yanındaki Ece konuşmayı yazıya dökmeye çalışırken yol bakım ekibinin turuncu yelekli bir çalışanı yakındaki sayım kulübesine yolcu alıyor. Arabadan ayrılsanız aracın yanına gelecek ekip sizi orada bulamayacak.",
        "opts": [
          {
            "label": "Arabada kal, nöbetçiye bulunduğun yeri kesinleştir",
            "out": "Telefon kısa bir an çekiyor. Derya aynı viraj numarasının eski yol tabelasında da bulunduğunu, yolun hangi yüzünde olduğunuzu bilmesi gerektiğini söylüyor."
          },
          {
            "label": "Görevliyle birlikte sayım kulübesine geç",
            "out": "Kulübede yolun iki kolunu gösteren eski bir defter var. İçeri girince görevli, araç yerini bildirdiğin telefon numarasının henüz kulübe listesine eklenmediğini fark ediyor."
          }
        ]
      },
      "a": {
        "text": "Camın karşısında bir ahşap kulübe ışığı ve daha aşağıda iki sarı ışık var. Kulübe eski yolun doğu cephesinde, iki ışık ise bazen yol aracının, bazen taş ocağının kapısının üstünde görünüyor. Derya ya fotoğrafı alabilecek ya da yol bakım defterinden levha kaydını arayabilecek; mesaj penceresi kapanıyor.",
        "opts": [
          {
            "label": "Camdan kırmızı levhayı ve kulübe ışığını aynı karede gönder",
            "out": "Fotoğrafta kırmızı işaret net ama kulübenin çatı çizgisi yarım. Derya eski ve yeni yolun kayıtlarını önüne açıyor."
          },
          {
            "label": "Derya’ya levhanın numarasını ver, bakım defterinden baktır",
            "out": "Defterde iki aynı numara var. Birinin altında “baklavalı”, diğerinin altında “sarı çerçeveli” yazıyor. Kayıtlardan birinin geçerlilik tarihi kar yüzünden kapanan eski yola ait."
          }
        ]
      },
      "b": {
        "text": "Sayım kulübesinin kapısında iki kayıt var: “doğu yolunda kalanlar” ve “bakım ekibiyle aşağıya aktarılacaklar”. Çoban Nihat içeriye odun getirmiş; eski yolun kırmızı levhasını her gün görüyor. Görevli ise konumları yol haritasına önden girmeye başladı; kulübenin adı resmî kayıtta “üst konak” geçiyor.",
        "opts": [
          {
            "label": "Görevliye arabadan ayrıldığınızı yazdır, kulübenin resmî adını teyit et",
            "out": "“Üst konak” konumu işleniyor. Ece’nin ve senin adın aynı kâğıtta; eski araç kaydı henüz silinmemiş."
          },
          {
            "label": "Nihat’tan kırmızı levhanın hangi kolda olduğunu öğren",
            "out": "Çoban çizdiği krokiye ağıl çatısını da koyuyor. Böylece hat kesilse bile gördüğünüz ışığın köyden değil, hangi yandaki binadan geldiği belli."
          }
        ]
      },
      "aa": {
        "text": "Derya fotoğrafta kırmızı işareti tanıdı ama yarım çatı iki farklı binaya benziyor. Fotoğrafın köşesindeki kırık direk, Ece’nin söylediği iki çivili çit ayrıntısıyla aynı yerde. Derya öte yandan sarı ışıkların hangisine vardıklarını soruyor; yanlış kola araç gönderirse dönüşe zaman yok.",
        "opts": [
          {
            "label": "Fotoğraftaki kırık direği tarif et, yarım çatıyı kesin sayma",
            "out": "Derya bakım kaydında aynı direğin yerini buluyor. Taş ocağından gelen ışığı ayırınca aracın durduğu kol ilk kez tek bir noktaya düşüyor."
          },
          {
            "label": "Yanan sarı ışıkları gelen araç say, yönü ona göre teyit et",
            "out": "Derya bildirime dayanarak aracı taş ocağı yanına yönlendiriyor. Camdaki iki sarı ışık hiç yer değiştirmiyor."
          }
        ]
      },
      "ab": {
        "text": "İki levhadan kırmızı olan gerçekten eski yola ait. Bakım defterinde kapanış notu var ama not yolun tamamını mı, yoksa eski köprü kolunu mu kapsıyor belli değil. Derya nöbetçi haritacıya bunu sorabilir. Uzakta görünen farlar ise konuşma biterse bu vadinin üst kolunu geçecek.",
        "opts": [
          {
            "label": "Derya’ya “kırmızı baklava”yı kesin bilgi olarak ver, açık kolu görevliye sorgulat",
            "out": "Haritacı kapanışın eski köprüye ait olduğunu söylüyor. Üst kolun ayrı bir adı var ve o isimle ekip hastane yolundan dönüp kontrol edebiliyor."
          },
          {
            "label": "Defterdeki en yeni yol adını seç, farlar dönmeden tek yön ver",
            "out": "Farların uzaktaki kola ayrıldığı görülüyor. Ece seni son kez düzeltiyor: Yeni satırdaki levha sarı çerçeveliydi."
          }
        ]
      },
      "ba": {
        "text": "Üst konak kaydına Ece ile birlikte girmişsiniz, fakat araba hâlâ “iki yolcu içinde” diye işaretli. Nöbetçi listenin bir satırını düzeltebiliyor ya da iki yeri birden açık tutabiliyor. Araca tanımlanan ilk çağrı erken, üst konaktaki servis sıraya alınmış.",
        "opts": [
          {
            "label": "Eski araç satırını kapattır, servis isteğini tek konumda tut",
            "out": "Bakım ekibi boş aracı aramak yerine kulübeyi yeni listeye alıyor. Derya, yolcuyla bagaj kaydının ayrı tutulduğunu hatırlatıyor."
          },
          {
            "label": "İki çağrıyı da açık bırak, ilk gelen ekip nereye giderse gitsin",
            "out": "İlk ekip eski araç çağrısını teslim alıyor. Üst konak satırı “aynı iki yolcu” uyarısıyla otomatik beklemeye düşüyor."
          }
        ]
      },
      "bb": {
        "text": "Nihat’ın kâğıdındaki ağıl çatısı, telefondaki haritanın ters cephesinde. Görevli bölgeyi yalnız iki resmî kapı adıyla biliyor; biri kar yükünden bu gece kapalı. Çobanın kroki kâğıdındaki küçük üçgenin ne olduğunu sorabilir ya da onun “kestirme” dediği eski kapı adını deftere geçirebilirsin.",
        "opts": [
          {
            "label": "Krokideki üçgeni görevliye göster, güncel kapıyla eşleştir",
            "out": "Üçgenin bir bakım panosu olduğu ortaya çıkıyor. Görevli onu açık kapının güncel adıyla eşleştiriyor; o ismi bilen bir ekip yokuşta bekliyor."
          },
          {
            "label": "Çobanın kullandığı eski kapı adını hiç değiştirmeden bildir",
            "out": "Nihat’ın yıllardır kullandığı ad iki ayrı yerde geçiyor. Nöbetçi birini seçiyor; yazıdaki kayıt bu gece açılmayan kapıya düşüyor."
          }
        ]
      },
      "aaa": {
        "text": "Ekip doğru kolda. Ece’nin çantası arka koltukta ve araçta daha sonra alınabilecek bir kâğıt var. Derya ekip listesini kapatmadan önce işaret direğinin yanında görünür olan araca mı bakacaklarını, yoksa bagaj için ayrıca bekleyip beklemeyeceklerini soruyor.",
        "opts": [
          {
            "label": "İkinizin adını ekip listesine geçir, araç eşyasını sonraya bırak",
            "out": "Son farlar kırık direğin önünde gerçekten duruyor. İsimlerinizi okuyup yan yana iki yer açıyorlar."
          },
          {
            "label": "Önce çantanın kaydını tamamlat, yolculuğu ona göre onayla",
            "out": "Ekip seni ve Ece’yi alıyor, ama masada bagaj fişi çıkana kadar ana köy bağlantısı kapanıyor. Bu gece yol bakım istasyonundasınız."
          }
        ]
      },
      "aab": {
        "text": "Taş ocağı ışıklarının çevresinde kimse yok. Derya ikinci bir araç çıkaramıyor; ilk ekip köy yoluna dönmeden konum notunu güncelleyebilir. Ece fotoğrafın başka bir köşesindeki kırık direği hatırlatıyor. Bu konumu daha geç bir arama için kayda aldırabilir ya da o ışıkların az sonra size döneceğini varsayabilirsin.",
        "opts": [
          {
            "label": "Yanlış ışığı kayıttan çıkar, kırık direğin yerini güncelle",
            "out": "Derya konumu düzeltiyor ve gece nöbetine bırakıyor. Fakat bu akşamki araç doğru kola yetişmiyor."
          },
          {
            "label": "Sarı ışıkların size dönmesini bekle, kaydı değiştirme",
            "out": "Gece o ışıklar hiç yaklaşmıyor. Derya’nın ekranında konum taş ocağı kapısı olarak kalıyor; beklediğiniz kol aranmıyor."
          }
        ]
      },
      "aba": {
        "text": "Üst kolun resmî adı şimdi belli. Telefon zor çekiyor, o yüzden tek satırlık teyit gönderilebiliyor. Ece “üst kapı” diye kısa yazmayı öneriyor ama Derya az önce iki farklı üst kapı olabileceğini söylemişti. Ekip yer tarifiyle birlikte yolcu sayısını bekliyor.",
        "opts": [
          {
            "label": "Açık kolun tam adını ve iki yolcuyu aynı kayda yaz",
            "out": "Derya isimleri ikinci kez sormuyor. Köye dönen ekip doğru tabeladaki adı görür görmez duruyor."
          },
          {
            "label": "Tek sözcüklü “üst kapı” notunu yolla, yolcu sayısını sonra tamamla",
            "out": "“Üst kapı” iki kola da ait. Ekip üstteki ilk geçidi sayıyor; sizi bulamayınca konumu kesinleşmedi diye işaretliyor."
          }
        ]
      },
      "abb": {
        "text": "Ekip yanlış yola girmiş. Yine de Derya defterdeki kırmızı levhanın eski adını yazabileceğiniz bir kayıt açıyor. Buna öncelik verirsen yanlış çağrı kapanacak ve görünür bir konum kaydınız kalacak. Ece, farları kaybetmeden eski tahmine bağlı kalmanın daha çabuk sonuç verebileceğini söylüyor.",
        "opts": [
          {
            "label": "Kırmızı levhayı kayda geçir, yanlış çağrıyı iptal ettir",
            "out": "Doğru nokta haritada duruyor ama ekip dönmüş. Bölge komiserinin sabah listesinde yeriniz var; gece hâlâ bitmedi."
          },
          {
            "label": "Eskiden verdiğin yol adında ısrar et, ekibi orada tut",
            "out": "Yanlış geçit ikinci kez taranıyor. Son ekip yoldan geri çekildiğinde arabanın nerede olduğu hâlâ teyitsiz."
          }
        ]
      },
      "baa": {
        "text": "Kulübe tek adres olarak kabul edildi; sıradaki araçta iki koltuk var. Fakat şoför açık hareket saatini söyleyince içeride sonradan gelen bir yolcunun henüz kayda girmediğini görüyorsun. Görevli yeni adı ayrı satıra alabilir, sen de Ece’yle yerini bırakıp bir sonraki görevi bekleyebilirsin.",
        "opts": [
          {
            "label": "Görevliye yeni yolcuyu göster, kendi teyitli iki yerini koru",
            "out": "Yeni yolcunun konumu ayrı kayda düşüyor. Sen ve Ece çıkış listesinde okunuyorsunuz; servis sizi köye indiriyor."
          },
          {
            "label": "Bir koltuğunu yeni yolcuya bırak, Ece’yi gönder",
            "out": "Serviste Ece’nin yanında başka yolcu oturuyor. Sen kulübede görevliyle kalıyorsun. Bakım aracı bu gece bir kez daha çıkmıyor."
          }
        ]
      },
      "bab": {
        "text": "İlk ekip boş arabayı buldu. Nöbetçi iki çağrının aynı kişiye ait olduğunu şimdi görüyor. Ekip aşağı inmeden üst konak satırını açıklayabilirsin, ama artık oraya kadar gelmesine vakit yok. Dışarıdan görünen ilk sarı ışık için görevli bakım aracınız olmadığını söylüyor.",
        "opts": [
          {
            "label": "Üst konak kaydını tek başına bırak, yanlış araç satırını kapattır",
            "out": "Ekip aramayı yanlış yerde sürdürmüyor. Kulübedeki görevliye gece kalacağınız bildiriliyor; köye iniş sabaha sarktı."
          },
          {
            "label": "İki kaydı tut, sarı ışık geliyorsa yerinde değişiklik yapma",
            "out": "Ekip araç kaydını kapanmış sayıyor, kulübe satırı açılmıyor. Gece listesinde sizin doğru adresiniz görünmüyor."
          }
        ]
      },
      "bba": {
        "text": "Bakım panosunu tanıyan ekip açık kapıya geldiğini bildiriyor. Kulübenin camında bu ekibin adının yazdığı duyuru var. Nihat, kayıtsız bir araçla kendince daha çabuk gidebileceğinizi söylüyor; o araç farklı bir kolu kullanacak. Resmî ekibin yolcu sayısında Nihat yok ama ek satır açılabilir.",
        "opts": [
          {
            "label": "Onaylı ekipte kal, Nihat için ayrı kayıt iste",
            "out": "Görevli Nihat’ı da deftere geçiriyor. Kendi ekibinin adını camdan doğrulayan şoför üçünüzü sayıyor."
          },
          {
            "label": "Nihat’ın söylediği kayıtsız araca yer ayırt, sıradan çık",
            "out": "Kayıtsız araç açık kapıya değil, ağılın yanına dönüyor. Resmî ekip ayrıldıktan sonra Nihat arabayı geri çağırıyor; bu gece çıkışa yetişmediniz."
          }
        ]
      },
      "bbb": {
        "text": "Eski kapı adı yüzünden araç kapalı kola gitmiş. Kulübenin kapısındaki yeni harita açık; görevlinin sıradaki ekip için kayıt defteri kapanmak üzere. Kapalı kola ayrı bir araç daha göndermelerine çalışabilir ya da bu gece yerinizden emin olunmasını sağlayabilirsin.",
        "opts": [
          {
            "label": "Güncel haritaya göre kulübe kaydını açtır, orada kalacağını bildir",
            "out": "Derya kapı adının yanına doğru konumu ekliyor. Geceyi kulübede geçireceksiniz, ama hangi kapıda olduğunuz artık biliniyor."
          },
          {
            "label": "Eski kapı adını bir kez daha ver, gelen aracın dönüşünü bekle",
            "out": "Liste aynı kapanmış kapıyı gösteriyor. Yokuştaki ekip ayrılınca nöbetçi aramanın teyitsiz kaldığını bildiriyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Kırık Direğin Önünde",
        "place": "Doğu virajındaki bakım aracının arka koltuğu",
        "scene": "Camın arkasında az önce fotoğrafta gördüğün kırık direk kayıyor. Ece köyün ışıkları görünür görünmez Derya’ya son bir mesaj yazıyor. Bu gece geçitten çıktınız.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Çanta Durdu, Yol Kaldı",
        "place": "İlçe bakım istasyonunun boş dinlenme odası",
        "scene": "Ece’nin çantası ayaklarınızın dibinde, istasyonun kapısı kapalı. Açıkta kalmadınız ama köye giden son araç sizin bagaj kaydınız tamamlanırken ayrıldı.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Çifte Lamba",
        "place": "Arabanın kırağı tutmuş yan camı",
        "scene": "İki sarı ışığın altında taş ocağı levhası sonunda seçiliyor. Doğru kol nöbet defterine girdi; sizi almaya kimse gelmedi. Gece bitmeden köye inemediniz.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Bekleyen İki Işık",
        "place": "Doğu cephesindeki kara gömülü araç",
        "scene": "Sarı lambalar tekerlek sesi olmadan sabaha doğru soluyor. Ece’nin cebindeki ıslak kâğıtta yalnız yanlış kapı adı duruyor. Bu gece arama sizin kola hiç girmedi.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Levhanın Gerçek Adı",
        "place": "Köyün üst girişindeki sağlık bürosu durağı",
        "scene": "Aracın sürücüsü camı açıp eski kırmızı işaretin adını son kez söylüyor. Ece aynı adı külüstür deftere yazıyor. İkiniz de bu gece köydesiniz.",
        "verdict": "success"
      },
      "abab": {
        "title": "İki Üst Kapı",
        "place": "Eski köprü yoluna bakan viraj",
        "scene": "İlk geçidin ekran işareti sönüyor. Sizi arayanlar sadece yanlış üst kapıyı saydı; yeriniz ve gece çıkışınız teyit edilmedi.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Sabaha Bırakılan Nokta",
        "place": "Araç içindeki bakım defteri kopyasının yanı",
        "scene": "Kırmızı levhanın altında açık kolun yeni adı yazıyor. Nöbetçi gelecek sırayı biliyor, ancak o sıranın bugün olmadığı da kesin. Ece camdan çobanın ışığına bakıyor.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Aranmayan Viraj",
        "place": "Karanlık doğu kolu",
        "scene": "Telsiz haberi son aracın geri çekildiğini söylüyor. İnsanın durduğu yerle haritanın gönderdiği yer bir türlü örtüşmedi. Köye ulaşamadın; senin bulunduğun viraj aranmadı.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Kulübede Okunan Adlar",
        "place": "Köy kahvesinin önü",
        "scene": "Servis köyün önünde durduğunda iki adınızı listeden çiziyor. Sonradan gelen yolcunun adı ise ayrı bir satırda, hâlâ kulübede olarak görünüyor. Kimsenin kaydı karışmadı.",
        "verdict": "success"
      },
      "baab": {
        "title": "Boş Bir Tabure",
        "place": "Sayım kulübesinin iç masası",
        "scene": "Ece’den köye vardığına dair tek bir satır geliyor. Görevli boş tabureyi masaya çekiyor; onun yerine sen kaldın ve bu gece başka araç yok.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Gece Listesine Doğru Adres",
        "place": "Üst konak olarak kaydedilen sayım kulübesi",
        "scene": "Eski “araçta iki kişi” satırı nihayet kapanıyor. İkinizin de nerede olduğu belli. Kapı açılmadığı için köye iniş sabaha kalıyor.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Boş Araba, Boş Satır",
        "place": "Sayım kulübesinin kayıt penceresi",
        "scene": "İlk ekip arabayı teyit etmiş, kulübeyi değil. Ekranda iki kişi için tek konum bile görünmüyor. Bu gece sizi arayacak bir ekip kalmadı.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Üç Kişi Sayıldı",
        "place": "Bakım panosunun yanındaki yolcu aracının içi",
        "scene": "Nihat duyurudaki ekip adını görünce eski yol defterini kapatıyor. Çıkış sayacı üçe geçiyor. Geçitten kayıtlı araçla ayrılıyorsunuz.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Ağılın Önünde Durdu",
        "place": "Eski yolun ağıl avlusu",
        "scene": "Sizi alacağı söylenen araç iki binanın karanlık tarafında durmuş. Resmî aracın dönüş plakası listeden silinmiş. Köy çıkışını bu gece kaybettiniz.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Üçgenin Karşısı",
        "place": "Görevlinin telefonuyla açık tutulan kulübe odası",
        "scene": "Yeni haritada üçgenin karşısına üç isim yazılıyor. Kimin nerede olduğu belli; dışarıdan araç gelmediği için bu gece burada kalacaksınız.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Kapalı Kapının Adı",
        "place": "Sayım kulübesinin dışındaki levha",
        "scene": "Bir kez daha aynı eski ad okunuyor. Aracın izleri kapalı kolun önünde bitiyor. Kendi yolunuz hâlâ kayıtta görünmüyor; yardım bu gece size ulaşmadı.",
        "verdict": "failure"
      }
    }
  },
  "balon": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Kapadokya’da gün doğarken bir anda sepet sessizleşiyor. Pilot yere çökmüş. Ekipteki ikinci pilot Dilan onun yerini alırken rüzgâr sizi iki benzer vadi ağzının üstüne sürüklüyor. Aşağıdaki ekip hangi balonun yardıma ihtiyacı olduğunu ve pilotun durumunu henüz bilmiyor. Yolculardan biri sağlık çalışanı; diğeri perde gibi yaklaşan yağmurun önünde kalan iki beyaz yapıyı gösteriyor.",
        "opts": [
          {
            "label": "Sağlık çalışanını pilotla buluştur, yolcuları onun etrafından çek",
            "out": "Pilot gözlerini açıyor ama cümlesi yarıda kesiliyor. Sağlık çalışanı, yer ekibine bunu kısaca anlatmanı istiyor. Bu sırada Dilan aşağıdaki vadinin adını soruyor."
          },
          {
            "label": "Yer ekibine balon kimliğini ve gördüğün yeri bildir",
            "out": "Sepetteki turuncu kartta yazan harfler teyit ediliyor. Yer ekibi diğer balonun çağrısını ayırıyor ama hangi vadiyi gördüğünüzden hâlâ emin değil."
          }
        ]
      },
      "a": {
        "text": "Pilotun yanında biri var. Dilan’ın önündeki camda iki ad yazılı: Göncü Bağı ve Taş Düzü. İlkinde sağlık aracı bekleyebilir; ikincisi daha geniş ama iki takım orada başka bir balonu karşılıyor. Yer ekibi kısa bir mesaj alacak, sonra yağmur görüş hattını kapatacak.",
        "opts": [
          {
            "label": "Pilotun gözlem bilgisini sağlık aracına ilet, bekleme yerini onlara sor",
            "out": "Sağlık aracı hazır olduğunu bildiriyor. Ancak onların gösterdiği yerde iki eski bağ evi var; doğru ev kırık beyaz panjurlu."
          },
          {
            "label": "Dilan’la birlikte yerdeki en belirgin işareti bul, konumu doğrulat",
            "out": "Bir vadi evinin dış duvarında altı niş görünüyor. Bu yapı ekibin çiziminde var ama sağlık aracının erişebileceği yola değil, eski bağ yoluna bakıyor."
          }
        ]
      },
      "b": {
        "text": "Yer ekibinde iki benzer vadi fotoğrafı var. Biri mor çiçekli bağın yanındaki kırık beyaz panjurlu ev; diğeri üzüm taşımakta kullanılan sarı gölgelik. Kamera anlık sis yüzünden kapalı. Sepette yolcu Selin, fotoğrafını gösterebilir; sağlık çalışanıysa ilk sağlık kaydının açılmasını bekliyor.",
        "opts": [
          {
            "label": "Selin’in fotoğrafında çatı ve yolun aynı karede kalmasına bak",
            "out": "Fotoğrafın en altında eski bağ duvarının yarım daire çizgisi görünüyor. Ekibin görüntüsünde bu çizgi iki renkten sadece biriyle birlikte var."
          },
          {
            "label": "Pilotun durumunu sağlık ekibine doğrulat, konumu Dilan’a bırak",
            "out": "Sağlık çağrısı ayrılıyor. Dilan büyük açıklığı görebiliyor ama o açıklığın iki farklı girişinden hangisinde olduğunu görmüyor."
          }
        ]
      },
      "aa": {
        "text": "Sağlık ekibi “beyaz ev”i biliyor ama bu isimle iki ayrı yer işaretli. Sepetteki Selin, ilkinin bütün panjurlarını, ikincisinin sağdaki kırığı kameradan açık seçik görüyor. Yer gözcüsü ise gündoğumu parlaklığında ilk beyaz evin daha önde olduğunu söylüyor. Karşılayacak araç yalnız bir yola girecek.",
        "opts": [
          {
            "label": "Kırık panjuru ikinci bağımsız işaret olarak aktar",
            "out": "Sağlık aracı ikinci beyaz eve yönlendiriliyor. Oranın bağına açılan toprak cebi gözcü tanıyor, Dilan o alanı ekipten teyit ediyor."
          },
          {
            "label": "İlk görünen beyaz evi seç, aracı hemen oraya gönder",
            "out": "Araç ilk eve gidiyor. Onun beyaz panjurlarının hepsi sağlam. Dilan bağın diğer ucuna yöneldiğinizi söylediğinde yer ekibi artık başka yolda."
          }
        ]
      },
      "ab": {
        "text": "Altı niş açıkça görülüyor ve eski bağ yolu belli. Sağlık aracının erişebileceği geniş alanın konumu yağmur altında belirsiz. Yer gözcüsünün yürüdüğü güvenli karşılama bölgesinde sağlık aracı bulunmayabilir; ikinci fotoğrafı beklemekse yakın bölgenin penceresini daraltacak.",
        "opts": [
          {
            "label": "Gözcünün teyit ettiği bağ bölgesini Dilan’a ilet, sağlık aracı farkını not et",
            "out": "Dilan bağda karşılayan ekiple konuşuyor. Sağlık görevlisi yanında değil ama doğrulanmış yere ikinci ekip yollanabileceğini söylüyor."
          },
          {
            "label": "İkinci fotoğrafı bekle, geniş alanın sağlık yolunu kesinleştir",
            "out": "İkinci kare yarısında donuyor. Altı niş gözden çıkıyor; elde geniş alanın girişini ayıracak görüntü yok."
          }
        ]
      },
      "ba": {
        "text": "Fotoğrafın altında yarım daire duvar ve üstünde mor çiçekler var. Gözcü ekranda mor çiçekli bağın yanında taş yol görüyor; telsizdeki başka bir ekip “sarı gölgelik çok daha kolay bulunur” diyor. Dilan, iletilen adayın hangi görüntüye dayandığını bilmek istiyor.",
        "opts": [
          {
            "label": "Duvarla çiçeği aynı kareden doğrula, tanımını değiştirme",
            "out": "Doğru gözcü ikisini de görüp kendi konumunu bildiriyor. Hemen arkasında küçük, boş bir karşılama alanı var."
          },
          {
            "label": "Sarı gölgeliği seç, ayırt edilmesi daha kolay olsun",
            "out": "Sarı gölgeliğin önüne ekip ulaşıyor ama yarım daire duvar orada yok. Yağmurun içinden sizin balonu kaybettiklerini bildiriyorlar."
          }
        ]
      },
      "bb": {
        "text": "Pilotun durumu kayda geçti. Geniş açıklığın bir ucunda iki mavi varil, diğerinde tek kırmızı römork var. Yer ekibi sağlık aracının varillerin olduğu uca, çekim ekibinin ise römorka gittiğini söylüyor. Rüzgâr sizi römorka doğru taşırken Dilan, yere hangi ayrımı bildireceğinizi soruyor.",
        "opts": [
          {
            "label": "Römorkun göründüğünü söyle, sağlık ekibinin yerini ayrı teyit et",
            "out": "İki ekibin aynı açıklığın ayrı ucunda olduğu doğrulanıyor. Sağlık görevlisi römorka doğru görevlendiriliyor."
          },
          {
            "label": "Bir “geniş açıklık” onayı ver, sağlık aracını varillerde tut",
            "out": "Sağlık aracı yerinde. Römorkun başındaki ekip sizi görüyor ama beklediğiniz sağlık görevlisi görünmüyor."
          }
        ]
      },
      "aaa": {
        "text": "Dilan ikinci evin yanındaki alanı yer ekibiyle kabul etti. Sağlık görevlisi “pilot kısa süre önce gözünü açtı” cümlesini teyit etmek istiyor. Yolculardan biri pilotun “iyiyim” dediğini duyduğunu söylüyor; sen cümlenin sonunu işitmedin. Gönderimde tek bilgi satırı kaldı.",
        "opts": [
          {
            "label": "Yalnız gördüğünü söyle, sağlık kaydının açılmasını iste",
            "out": "Sağlık görevlisi hazır kaydıyla alana geliyor. Dilan’ın yönettiği inişten hemen sonra pilotu teslim alıyor."
          },
          {
            "label": "“İyiymiş” diye aktar, sağlık aracını diğer balona bırak",
            "out": "Dilan balonu doğrulanmış yerde indiriyor; ancak gelen karşılama takımında sağlık görevlisi yok. Pilot ikinci aracın gelmesini bekliyor."
          }
        ]
      },
      "aab": {
        "text": "İlk beyaz evdeki araç sizi görmedi. Dilan, bağın ötesinde ekibi olmayan bir açıklığa inmek zorunda kalabileceğini söylüyor. Selin’in telefonunda ikinci evin kırık panjuru ve arkanızda kalan tek kavak aynı karede; yer ekibi bunu şimdi alırsa sizi sonrasında aramak için bir konumu olur.",
        "opts": [
          {
            "label": "Kırık panjur ile kavağı aktar, yanlış ev çağrısını düzelt",
            "out": "Yer ekibi yeni koordinat bölgesini açıyor. Balon açıklığa inerken orada kimse yok; ama nerede olduğunuz doğrulanmış."
          },
          {
            "label": "Sağlık aracını ilk evde tut, balonun oraya varacağını söyle",
            "out": "Dilan ilk eve gidemediğinizi bildiriyor. İniş başlamışken çağrı diğer vadide açık kalıyor; verilen söz yardımın daha da uzaklaşmasına yol açıyor."
          }
        ]
      },
      "aba": {
        "text": "Bağdaki gözcü hazır ama sağlık ekibi bu bağa kendi aracından doğrudan ulaşamıyor. Pilot hâlâ sersem. Başlangıçtan beri söylenen tek değişmemiş işaret altı niş. Gözcüye o yapıyı içeren konumu aktarabilir ya da sağlık yardımını yeni bir güvenli buluşma teyidi gelene kadar bekletebilirsin.",
        "opts": [
          {
            "label": "Altı nişli yapının karşısındaki gözcüyü sağlık ekibine bağla",
            "out": "İki ekip aynı yeri doğruluyor. Dilan’ın inişi bitince gözcü sağlık görevlisini kendi bulunduğu alana getiriyor."
          },
          {
            "label": "Sağlık aracına yalnız geniş alan adını ver, teyidi yere bırak",
            "out": "Rüzgâr içinden bağın yanına iniyorsunuz. Gözcü orada, sağlık aracı geniş alanı bekliyor. Sağlık buluşması gecikiyor."
          }
        ]
      },
      "abb": {
        "text": "Ekran karardı ve yeni görüntü yok. Dilan yakındaki boş bir alana yöneliyor, ama yer ekibi gördüğünüz açıklığın adını bilmiyor. Altı nişi son gördüğün tarafı “geride” olarak tanımlayabilirsin ya da geciken fotoğrafın işinizi göreceğini varsayabilirsin.",
        "opts": [
          {
            "label": "Son güvenilir işareti ve onun artık geride kaldığını bildir",
            "out": "Gözcü haritadaki aramayı daraltıyor. İniş bittiğinde ilk ekip sizi görmüyor, fakat yanlış açıklığa kilitlenmediler."
          },
          {
            "label": "Fotoğrafın inmesini bekle, konumu şimdilik boş bırak",
            "out": "Fotoğraf hiç tamamlanmıyor. Sepet boş alana değdiğinde telefon ekranında sadece kapanmış bir bağlantı var; yardım yerinizi bilmiyor."
          }
        ]
      },
      "baa": {
        "text": "Gözcü küçük karşılama alanında sizi görüyor. Ekip temasını kurdu ama ilk başta sizi diğer balonla karıştıran kayıt hâlâ açık. Turuncu kartı okuyup altı yolcu ve iki pilotun tek listede yer almasını isteyebilir ya da kalabalık çağrıda sadece balon rengini tekrarlayabilirsin.",
        "opts": [
          {
            "label": "Turuncu karttaki doğru kimliği ve sekiz kişiyi teyit et",
            "out": "Gerçek çağrı ayrılıyor. Yer ekibi Dilan’ın inişinden sonra sekiz kişinin de kaydını tamamlıyor; sağlık görevlisi doğrudan pilota ulaşıyor."
          },
          {
            "label": "Rengi teyit et, yolcu sayısını indiniz diye sonra ver",
            "out": "İki balonun rengi aynı çıktı. İniş tamamlandı ama yanlış ekip önce diğer balonun listesini kapattı; sağlık görevlisi size daha geç geliyor."
          }
        ]
      },
      "bab": {
        "text": "Sarı gölgeliğin önündeki ekip sizi kaybetti. Selin telefonda mor çiçekli ilk fotoğrafı hâlâ gösterebiliyor. Dilan artık o yöne dönmeyeceğinizi söylüyor; fotoğraf yalnız geçmiş konumu gösteren işaret. Bunu yeni yer diye verirsen ekip ilk doğrultuyu yeniden arayacak.",
        "opts": [
          {
            "label": "İlk fotoğrafı geçmiş konum diye etiketle, Dilan’ın teyidini bekle",
            "out": "Sarı gölgelik kaydı kapatılıyor. İnişte ekip hâlâ ulaşmadı, fakat aramayı yanlış noktadan sürdürmüyor."
          },
          {
            "label": "İlk fotoğrafı son konum diye gönder, aramayı çabuk başlat",
            "out": "Ekip mor bağın boş alanını tarıyor. Siz ondan çok ötede yere değdiğinizde ilk kayıt hâlâ eski görüntüyü gösteriyor."
          }
        ]
      },
      "bba": {
        "text": "Görevli römorkun başına doğru geliyor. İlk sağlık kaydında çağrı öteki balonun rengiyle açılmıştı. Kayıt kapanmadan biri doğru turuncu kartın harflerini, diğeri gözlemi bildirmek istiyor. İkisini tek mesajda kısa söyleyebilir ya da ekiplerin birbirini bulmasına güvenebilirsin.",
        "opts": [
          {
            "label": "Karttaki kimliği ve güncel sağlık notunu tek çağrıda birleştir",
            "out": "Görevli kartı doğrulayıp doğrudan sepetin yanına geliyor. İniş tamamlandığında yanlış çağrı kapanmış; yolcular da pilot da doğru ekibin kaydında."
          },
          {
            "label": "Ekiplerin sizi gözleriyle bulduğunu varsay, kimliği sonra ver",
            "out": "Görevli yerde sizi sonunda görüyor ama elindeki kayıt başka balona ait. Yolcuları teslim alıyorlar; pilot için yeni kayıt bekleniyor."
          }
        ]
      },
      "bbb": {
        "text": "Römorkun başındaki ekip sizi gördü; sağlık aracı hâlâ variller tarafında. Yer ekibi son çağrıda bütün ekibin yerini değiştirebilir ya da görüşü olan gözcünün buluşma yerini kayda bağlayabilir. Diğer uç eskisi gibi “geniş düz” diye görünüyor; aradaki mesafe yağmurda kapandı.",
        "opts": [
          {
            "label": "Sağlık ekibine römorku ve gözcünün adını ver",
            "out": "Dilan yerde görevlilere ulaşınca sağlık aracı doğru uca dönüyor. İlk temasta pilotu karşılayamadılar; kısa süre sonra doğru yerde buluşuyorlar."
          },
          {
            "label": "Buluşma yerini değiştirme, variller tarafına ulaştığınızı varsay",
            "out": "Dilan, varillere ulaşılmadığını söylüyor. Gözcü dışında ekip yok. Sağlık aracının açık kaydı öteki uçta kaldığı için pilot orada teslim alınmıyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Kırık Beyaz Panjur",
        "place": "İkinci bağ evinin yanındaki karşılama cebi",
        "scene": "Camda kırık panjur duruyor, yanında sağlık aracının kapısı açılıyor. Sağlık çalışanı pilotu teslim alan görevliye durumu anlatıyor. Ekip doğru yer ve doğru kişiye yetişti.",
        "verdict": "success"
      },
      "aaab": {
        "title": "İyi Sandığın Ses",
        "place": "İkinci bağ evinin önündeki sepet",
        "scene": "Balon yerde, yolcular gözcünün yanında. Pilot hâlâ yardıma ihtiyaç duyduğunda “iyiyim” diye gönderdiğin not geri okunuyor. Sağlık ekibinin yeniden gelmesini bekliyorsunuz.",
        "verdict": "cost"
      },
      "aaba": {
        "title": "Kavağın Gerisindeki Yer",
        "place": "Karşılayanı olmayan bağ açıklığı",
        "scene": "Dilan sepetin yanındaki toprağı gösteriyor. Ekip bu alanı ekranda artık bulabiliyor ama pilota ilk temas için birkaç kişi daha bekleyeceksiniz.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "İki Beyaz Ev, Tek Yanlış Kayıt",
        "place": "Öteki vadinin yamaç açıklığı",
        "scene": "Pilot yerde hâlâ sağlık görevlisi bekliyor. Açık çağrı ilk beyaz evi gösterdiği için o anda hiç kimse bulunduğunuz vadiye gelmiyor.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Altı Nişin Tam Karşısı",
        "place": "Eski bağın gözcü alanı",
        "scene": "Gözcü uzaktan geldiğinde arkasındaki görevlinin yeleği ilk kez yağmur perdesinden seçiliyor. Pilot buraya gerçekten ulaşan sağlık ekibine veriliyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "Doğru İniş, Ayrı Buluşma",
        "place": "Altı nişli duvarın altındaki servis masası",
        "scene": "Gözcü sepetin dibinde. Sağlık aracının beklediği geniş alan buradan görünmüyor. Yere ulaştınız ama pilotun teslimi tamamlanmadı.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Son Görüldüğü Yer",
        "place": "Bağ ile geniş açıklık arasındaki boş düzlük",
        "scene": "Gözcünün iletisinde artık “altı nişin sonrası” yazıyor. İlk ekip hâlâ görünmüyor. İniş tamamlandı ama pilot bekliyor ve karşılama kaçtı.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Açılmayan Fotoğraf",
        "place": "Yağmur perdesindeki boş tarla",
        "scene": "Yer ekibi gelmedi. Ekran görüntüsünün yarısı siyah, hangi açıklığa indiğinizi gösteren bir kayıt yok. Pilotun yardım çağrısı oraya ulaşmadı.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Sekizinci Kişi",
        "place": "Mor bağın yanındaki saha masasının önü",
        "scene": "Görevli kimliği bir kez sesli okuyup son kişiyi işaretliyor. Sekiz kayıt tamamlanıyor; sağlık görevlisi pilotu karşılıyor. Bu kez iki balon birbirine karışmadı.",
        "verdict": "success"
      },
      "baab": {
        "title": "Aynı Renk",
        "place": "Mor bağ cephesindeki karşılama çizgisi",
        "scene": "Diğer balonun listesi yanlış ekibe gidiyor. Siz yerdesiniz, pilotun yanındaki sağlık çalışanı doğru görevliyi tekrar çağırmak zorunda.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Görüntünün Arkasında Kalan",
        "place": "Bağdan sonra inilen yağmurlu açıklık",
        "scene": "İlk fotoğraf geçmiş gözlem olarak saklanıyor. Yere vardığınızda yeni nokta aranıyor ama pilotun ilk teslimi için ortada ekip yok.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Haritada Eski Bir Kare",
        "place": "Mor bağdan uzaktaki tarlanın başı",
        "scene": "Telsizde arama eski fotoğrafın yerinde sürüyor. Durduğunuz tarlada ne sağlık aracı ne yer ekibi var. İlk yardım çağrısının hedefi sizden çok uzakta kaldı.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Kırmızı Römorkun Yanında",
        "place": "Geniş açıklığın kırmızı römorklu ucu",
        "scene": "Yağmur araçların arasında haleler çizerken görevli turuncu karttaki harfleri tekrar ediyor. Dilan önce pilotu teslim ediyor, sonra yolcuların sonuncusunu sayıyor.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Bir Liste Daha",
        "place": "Römorkun kapalı yan tarafındaki bekleme yeri",
        "scene": "İnenler gözcünün yanında toplanıyor. Sağlık görevlisinin elindeki çağrı size ait değil. Pilotla birlikte beklerken yanlış balonun satırı yeni kapanıyor.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Açıklığın İki Ucu",
        "place": "Römorklu alanın yol bağlantısı",
        "scene": "Gözcü ilk gelen ekip, sağlık aracı onun ardından geliyor. İlk buluşmayı kaçırdınız ama pilot ikinci çağrıyla doğru yerde teslim alınıyor.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Varillerin Olduğu Taraf",
        "place": "Geniş açıklığın yağmur altında kalan römork ucu",
        "scene": "Gözcünün telefonu yağmurdan kapanıyor. Alanın öteki ucunda kalan sağlık aracının ışığı yok oluyor. Pilot tam karşılamaya yetişemedi; yardım ilk çağrıda yanlış uçta kaldı.",
        "verdict": "failure"
      }
    }
  },
  "kesinti": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Elektrik kesilince şehrin ışıkları sönüyor. Apartmanın en üst katındasın. Telefonun yüzde on gösteriyor. Bir el fenerin var ama ışığı arada zayıflıyor. Sahanlıktan iki ayrı ses geliyor: biri “Buradayım” diye sesleniyor, diğeri kısa kısa kapıya vuruyor. Bina görevlisi girişte; o da hangi binadan ses geldiğini anlamaya çalışıyor.",
        "opts": [
          {
            "label": "“Sesi duyuyorum” de, yerini öğrenmeye çalış",
            "out": "Sözünü kesmeden bekleyince asansördeki kişi sana adını söylüyor: Cem. İçeride hangi katta olduğunu göremiyor."
          },
          {
            "label": "Feneri al, alt kattaki komşuna uğra",
            "out": "Sevim Hanım kapıyı açıyor. “Ben iyiyim. Az önce alt kattan bir genç kapıma vurdu; asansörden ses duyup duymadığımı sordu,” diyor."
          }
        ]
      },
      "a": {
        "text": "Cem, asansör durmadan önce altıncı kat ışığının söndüğünü, ardından katta bir kapının açıldığını duyduğunu söylüyor. Sahanlığın yankısı yüzünden ses, üst kapıdan da alt kapıdan da geliyormuş gibi. Telefonuna bina numarasını soran görevlinin mesajı düşüyor; pil simgesi kırmızı.",
        "opts": [
          {
            "label": "Görevliye adresi ve sesin doğrulanmış kısmını bildir",
            "out": "Görevli hemen yetkili ekibe haber veriyor. Cem’in adını yazıyor, katı ise kesinleştirmeden bırakıyor."
          },
          {
            "label": "Cem’in anlattığı katı doğrulayabilecek komşuyu bul",
            "out": "Kapıya vuran gencin ardından üst sahanlığa geliyorsun. Asansör dururken demir kapıyı açan kişinin kendisi olduğunu söylüyor."
          }
        ]
      },
      "b": {
        "text": "Sevim Hanım fenerinin ışığında tahtaya iki not yazmış: “Cem asansörde” ve “Ece çıkışta annesini arıyor.” İkisini de görevliye ulaştırmak gerekiyor. Komşun, dışarıda aynı numarayla anılan iki ayrı giriş olduğuna dikkat çekiyor.",
        "opts": [
          {
            "label": "Sevim Hanım’la notları güvenli girişe götür",
            "out": "Görevliye ulaşınca “B girişinin yanındaki meydan” dediğini duyuyorsun. Sizin bina A girişinin arkasında; karanlıkta aradaki pasaj görünmüyor."
          },
          {
            "label": "Ece’yi bulup aradığı kişiyi doğrula",
            "out": "Ece alt kat merdiveninde bekliyor. Annesinin beyaz mont giydiğini söylüyor ve cebindeki eski adres kartının iki farklı giriş için kullanıldığını gösteriyor."
          }
        ]
      },
      "aa": {
        "text": "Görevli, yetkili ekibin yola çıktığını yazıyor. Yalnızca yanıt gelirse Cem’in yanında birini bekletebileceğini söylüyor. Yoldan gelen bir komşu da Cem’e seslenecek kadar yakın. Telefonun kararıyor; son enerjiyi tek kısa iletiye harcayabilirsin.",
        "opts": [
          {
            "label": "Komşuya Cem’le konuşmasını söyle, ekibe giriş ayrımını ilet",
            "out": "Komşu içerideki sesi duyduğunu söylerken görevli A girişini doğruluyor. Bir ekip aracı meydana dönüyor."
          },
          {
            "label": "Son mesajı Cem’in kardeşine gönder, burada olduğunu haber ver",
            "out": "Mesaj gidince ekran kararıyor. Kardeşi Cem’den haber alıyor; ama ilk ekip aynı bina numarasını taşıyan öteki girişte duruyor."
          }
        ]
      },
      "ab": {
        "text": "Kapıya vuran Deniz, yanlış daireye gitmemek için cebindeki küçük blok krokisini gösteriyor. “Asansörü son duyduğum yer burası,” diyerek altı ve yedinin arasını işaretliyor. Fenerin tavanı ancak birkaç kez daha aydınlatabilir; görevli aşağıda sizi bekliyor.",
        "opts": [
          {
            "label": "Deniz’i gözlemlediği yerde bırakıp bilgiyi görevliye aktar",
            "out": "Deniz, Cem’in sesine bir kez karşılık verip yerinde kalıyor. Görevli, ekibe hangi sahanlıktan ses geldiğini kaydediyor."
          },
          {
            "label": "Deniz’in kroki üzerindeki işaretini kesin kat sanıp sahanlığı değiştir",
            "out": "Daha yukarıda yankı kesiliyor. Ekip gelince Deniz de Cem’i son duyduğu noktayı artık gösteremiyor."
          }
        ]
      },
      "ba": {
        "text": "Görevli başka girişte bekleyen ekiple konuşuyor. Sevim Hanım avludan geçmeden de açık sokaktan doğru kapının görülebildiğini söylüyor. Yanındaki iki komşu ise adresi yarım duymuş; öteki girişe doğru yürüyor.",
        "opts": [
          {
            "label": "Görevliye açık sokaktaki A levhasını göster, Sevim Hanım’ı güvenli noktada bırak",
            "out": "Görevli konuşmayı kesip adresi düzeltiyor. İlk araç, iki girişin aynı bina olmadığını anlıyor."
          },
          {
            "label": "Komşularla B girişine gidip ekibi bizzat oradan getir",
            "out": "Arka bahçeye varmadan ekip araç değiştirmiş. Karşı girişte beklerken Cem’in binasını bilen görevliyle aranıza bir sıra insan giriyor."
          }
        ]
      },
      "bb": {
        "text": "Ece merdiven boşluğundan beyaz montlu birini gördüğünü sanıyor; açık kapıdaki kumaşın ise rüzgârla kımıldadığı belli. Kartta “B, avlu yanı” yazıyor ama Ece’nin annesinin aramadan önce aldığı son mesajda “A, giriş” var. Sevim Hanım şu an nerede olduğunu bilirse Ece’yle kalabilir.",
        "opts": [
          {
            "label": "Ece’yi Sevim Hanım’a götür, görevliye son mesajın yerini söyle",
            "out": "Görevli beyaz montlu birinin A girişinde beklediğini söylüyor; Ece’nin anlattığı ayrıntılardan biri daha, yeşil çanta, doğru çıkıyor."
          },
          {
            "label": "Ece’yle beyaz kumaşın görüldüğü avlu girişine bak",
            "out": "Yaklaşınca kumaşın korkuluğa takılmış eski bir gömlek olduğunu anlıyorsun. Ece annesini son gördüğü yerden şimdi daha uzakta."
          }
        ]
      },
      "aaa": {
        "text": "Ekip doğru binaya geldi. Aradıkları kişinin adı, içeriden karşılık verdiği yön ve ekip çalışırken boş bırakacakları sahanlık önemli. Komşulardan biri “Ben kırmızı ışığı olan katı biliyorum” deyip kesin konuşuyor ama o ışık ilk kesintiden beri kapalı.",
        "opts": [
          {
            "label": "Cem’in sesini duyan komşuyu ekiple buluştur, tahmini ayrı tut",
            "out": "Ekip sesin geldiği sahanlığı doğrulayıp kalabalığı girişte bekletiyor. Bir süre sonra Cem kendi adımlarını atarak oraya geliyor."
          },
          {
            "label": "Kat numarasını kesin diye aktar, kalabalığı da o katta topla",
            "out": "Ekip önce yanlış yerde yanıt arıyor. Aşağıdan gelen Cem’i daha sonra başka komşu duyuruyor; geçen zamanı geri alamıyorsun."
          }
        ]
      },
      "aab": {
        "text": "Telefon kapandı. Bir komşunun telefonunda hem Cem’in kardeşinin adı hem de yanlış B girişini tarif eden dolaşımdaki mesaj görünüyor. Düzeltmeyi yapan kişi hangi girişi kendi gözüyle gördü, onu netleştirebilirsin.",
        "opts": [
          {
            "label": "Görevliye yüz yüze ulaş, A girişini ve Cem’in adını tekrar söyle",
            "out": "Görevli yeni konumu ekibe iletiyor. Bu sırada kardeşi eski konumdan dönerken bina yeniden bulunuyor."
          },
          {
            "label": "Kardeşini B girişinde karşıla, buradaki işi öteki komşuya bırak",
            "out": "B’ye vardığında kardeşi çoktan A’ya geçmiş. Kimse görevliye tek bir düzeltilmiş bilgi vermediğinden ekip yeniden doğrulama istiyor."
          }
        ]
      },
      "aba": {
        "text": "Ekip doğru sahanlığı biliyor. Deniz burada kalıp Cem’le konuşuyor. Tam önlerinde yeni gelen komşuların telefon ışıkları birbirine karışıyor; görevli çalışmaya başlamadan önce alanın açık kalmasını istiyor.",
        "opts": [
          {
            "label": "Deniz’in söylediği son yanıtı aktar, meraklıları girişe yönlendir",
            "out": "Sahanlık boşalınca Cem’in “Duyuyorum” sözü bu defa herkesin değil, doğru kişilerin kulağına gidiyor."
          },
          {
            "label": "Deniz’den Cem’in kardeşini aramasını iste; ekibe bilgiyi tek başına ver",
            "out": "Deniz telefondayken Cem yanıt vermeyi kesiyor. Ekip yerini kendi kontrol ediyor; buluşma kardeş dışarıdaki bankta beklerken gecikmeli oluyor."
          }
        ]
      },
      "abb": {
        "text": "Kroki üzerinden gittiğiniz katta kimse karşılık vermiyor. Cem’in en son ses verdiği yerin neresi olduğuna dair Deniz’in tereddütü var; görevli, kanıtlanana kadar iki olasılığı da açık bırakıyor.",
        "opts": [
          {
            "label": "Görevliye krokinin gözlem değil tahmin olduğunu açıkça söyle",
            "out": "İlk işareti silip iki sahanlığı da kontrol ediyorlar. Bu sırada aşağıda bekleyen Sevim Hanım bir kez daha Cem’i duyuyor."
          },
          {
            "label": "Krokinin doğru olduğunu savun, Deniz’i üst katta tekrar dinlemeye çağır",
            "out": "Deniz üst katta avucuyla sus işareti yapıyor ama içeriden hiçbir ses gelmiyor. Görevli emin olmadığı noktayı tekrar doğrulamak zorunda kalıyor."
          }
        ]
      },
      "baa": {
        "text": "Ekip A girişine geliyor. Görevli içeri girerken Ece’nin de adını duyuyor ama notta “çıkışta” dışında yer yok. Sevim Hanım Ece’yi merdivende gördüğünü hatırlıyor; üstündeki beyaz şeyi birinin annesi sanması mümkün.",
        "opts": [
          {
            "label": "Ece’nin tarifini ekibe değil görevliye ayrı not olarak ver",
            "out": "Görevli eşzamanlı iki işi ayırıyor. Ekip Cem’le ilgilenirken Sevim Hanım Ece’nin annesini doğru kapıda karşılıyor."
          },
          {
            "label": "İki ismi tek bir vakaymış gibi aceleyle söyle",
            "out": "Görevli “Ece de asansörde mi?” diye tekrar soruyor. Yanıt netleşene kadar annesi yanlış girişte oğlunu arayan başka bir aileyi takip ediyor."
          }
        ]
      },
      "bab": {
        "text": "B girişinin önünde yanlış adres söylentisi büyüyor. Ece’nin annesine benzeyen kişi burada duruyor ama üzerinde yeşil çanta yok. Sevim Hanım görevliden haber bekliyor; net bilgi vermeden Ece’nin bulunduğu yeri kalabalığa göstermek gereksiz.",
        "opts": [
          {
            "label": "Görevliye B’nin yanlış olduğunu teyit et, olduğu yerde kalmasını iste",
            "out": "Yardımcı görevli mesajı alıyor. Cem ekibi buluyor; sen B’de kaldığın için Ece’nin annesine ilk gelen yanlış bilgi bir süre daha düzelmiyor."
          },
          {
            "label": "Yeşil çanta ayrıntısını görmezden gel, kişiyi Ece’ye götür",
            "out": "Kişi aradığınız aileden çıkmıyor. Görevliyi bulduğunda Ece başka bir komşuyla çıkışa yönelmiş; kimsenin güncel yeri belli değil."
          }
        ]
      },
      "bba": {
        "text": "Görevli doğru kişiyi belirledi, ama kapıda “Cem’in kardeşi de içerideymiş” söylentisi çıkıyor. Sevim Hanım, Ece’nin çıkışta annesiyle buluşacağını duyurabileceğini söylüyor; çıkarılan asansör yolcusunu ise ekip ayrı karşılayacak.",
        "opts": [
          {
            "label": "Ece’yi Sevim Hanım’la doğru kapıya gönder, görevliye yanlış söylentiyi düzelt",
            "out": "Ece elindeki kartı annesine gösterirken ekipten Cem’in güvenle çıktığı haberi geliyor. İki buluşma birbirinin önünü kesmiyor."
          },
          {
            "label": "Anneyi burada aramaya bırak, önce asansörün başına geri dön",
            "out": "Anne çıkışta beklerken Ece başka kalabalığın sesini takip ediyor. Cem’in işlemi bitiyor; anneyle kız ise ancak daha sonra buluşabiliyor."
          }
        ]
      },
      "bbb": {
        "text": "B girişindeki beyaz gömlek şimdi tamamen görünür. Ece gözlerinin onu aldattığını fark ediyor. Anne aynı güzergahta tekrar yürüyebilir diye düşünüyorsun; ama kesin elinizdeki tek yer son mesajdaki A girişi.",
        "opts": [
          {
            "label": "Görevliye yanıldığınızı bildir, Ece’yle bilinen buluşma yerine dön",
            "out": "Sizi Sevim Hanım karşılıyor. Anne doğru girişte sizi beklemiş ama bu gecikmede birkaç kez başka binanın önüne gidip dönmüş."
          },
          {
            "label": "Avluda aynı monta benzeyen birini daha aramaya devam et",
            "out": "Ece korkuluklardaki iki beyaz beze daha bakıyor. Siz iz sürerken annenin son mesajda beklediği kapıda kimse kalmıyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "İki Ses Doğru Yerde",
        "place": "A girişinin iç basamakları",
        "scene": "Cem kapı eşiğinde derin bir nefes alıyor. Görevli listede hem adını hem doğru girişi işaretliyor. İçeride kimse kalmadığından emin olunca komşular bahçede ilk yıldızı fark ediyor.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Yanlış Sahanlık",
        "place": "Yedinci kat koridoru",
        "scene": "Yukarıda birbirinize yer açarken ekibin aşağıya indiğini görüyorsun. Cem’in sesi doğru katta yeniden işitildi ama acil ilk aramayı senin kesin diye aktardığın tahmin geciktirdi.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "B’den A’ya",
        "place": "İki binanın arasındaki A levhası",
        "scene": "Kardeşi koşarak A levhasına varıyor. Cem ekiple buluştu; ama iki kapı arasındaki her yanlış uğrak Cem’i içeride biraz daha bekletti.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Israrla Yanlış Kapı",
        "place": "B girişinin soluk zili",
        "scene": "İki kişi aynı anda senin olmadığın iki yeri tarif ediyor. Görevli sonunda kapıda buluşmakta ısrar ediyor. Bu arada Cem’e, ilk ekibin neden onun binasına gelmediğini kimse açıklayamıyor.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Sessiz Sahanlık",
        "place": "Altıncı katın karşılıklı iki kapısı",
        "scene": "Cem çıkınca önce yanında kalan Deniz’e adını soruyor. Artık ekibin arasında kimse bir yüz aramıyor; aşağıya inerken ilk defa sahanlık tümüyle sessiz.",
        "verdict": "success"
      },
      "abab": {
        "title": "Bekleyen Kardeş",
        "place": "Girişteki ahşap bank",
        "scene": "Cem güvenle çıkıyor, ama kardeşi onun geldiğini ekibin son kontrolü tamamlanınca öğreniyor. Deniz aramaya gittiğinde içerideki kişiye kimin yanıt vereceği belirsiz kaldı.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Krokideki Soru İşareti",
        "place": "Merdiven boşluğuna bakan niş",
        "scene": "Deniz kâğıttaki kesin oku bir soru işaretine dönüştürüyor. Cem doğru yerde bulunuyor; ekibin ikinci araması için harcadığı vakti o kâğıtta görebiliyorsun.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Üst Kata Bakarken",
        "place": "En üst katın kapalı pencere önü",
        "scene": "Fenerin sönüyor. Görevli aşağıda kimin son gördüğünü yeniden sorarken sizin baktığınız yerde kimse yanıt vermedi. Cem’i doğru yerde bulan kişi daha sonra Sevim Hanım oldu.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "İki Not da Kapandı",
        "place": "Bahçeye açılan A girişi",
        "scene": "Sevim Hanım, tahtadaki iki notun üstünü ayrı ayrı çiziyor. Cem bahçede nefesleniyor; Ece annesiyle yan bankta. Yukarı bakınca şehrin hiç göstermediği kadar çok yıldız var.",
        "verdict": "success"
      },
      "baab": {
        "title": "Bir Vaka Sanmıştın",
        "place": "Girişteki ilan panosu",
        "scene": "Görevli Ece’nin adını asansör notundan çizip ayrı satıra yazıyor. Cem’e ulaşıldı; bu arada yanlış binaya giden anne kızına ancak epey sonra sarılabiliyor.",
        "verdict": "cost"
      },
      "baba": {
        "title": "İkinci Adres Sabahı",
        "place": "B girişinin alçak taş duvarı",
        "scene": "Karşı binada ekip aracının ışığı sönüyor. Cem çıkarılmış ama Ece seni beklerken annenin yerinden emin olmak için Sevim Hanım’la kapıda fazladan bir tur daha atıyor.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Montun İçindeki Yabancı",
        "place": "B avlusunun tanınmayan bankı",
        "scene": "Beyaz montlu kişi size iyi geceler dileyip kendi binasına giriyor. Sana verilen iki işaretten yalnız biri uymuştu. Ece’nin annesini bulma işini başkasına bırakmak zorunda kaldın.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Doğru Çanta",
        "place": "A girişindeki paspas",
        "scene": "Ece yeşil çantanın sapını tanıyıp annesine koşuyor. Arkada Cem ekipten ayrılıp merdivendeki komşusuna el sallıyor. İki ayrı iz, iki ayrı kişiye doğru ulaştı.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Geç Kalan Sarılma",
        "place": "Sevim Hanım’ın yarı açık kapısı",
        "scene": "Anne kapının önünde oturuyor. Ece nihayet onu görüyor; ne yazık ki son mesajın adresine bir daha bakmadan siz yukarı çıktığınız için ayrı geçirdikleri zaman uzadı.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Son Mesaj Okundu",
        "place": "A girişinin duvar lambası",
        "scene": "Lambanın önünde annesi Ece’yi görünce mesajını yeniden gösteriyor. Birbirlerini buldular, ama bunu yapabilmek için iki ayrı yanlış yerden dönmeleri gerekti.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Yalnız Kumaş",
        "place": "B’nin dış korkulukları",
        "scene": "Aynı beyaz gömlek son bir kez rüzgârla kımıldıyor. Ece’nin buluşma yeri şimdi boş; annesine nerede olduğunu görevliden tekrar haber vermen gerekiyor. Önünüzdeki iz hiçbir yere çıkmadı.",
        "verdict": "failure"
      }
    }
  },
  "tren": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Gece treninde karşındaki yolcu bir bardak çay almaya gitti ve dönmedi. Yerinde küçük bir bavul ve düzenli bir tıkırtı kaldı. Bavulun tutamağından sarkan eski kartta yalnız “13” ve “tünelden önce” yazıyor. Tren levhasında on iki vagon var. Kondüktör birazdan geçecek; karşı sıradaki kadın yolcuyu görmüş olabilir.",
        "opts": [
          {
            "label": "Bavula dokunmadan kondüktöre bırakılan eşyayı bildir",
            "out": "Kondüktör yerini kayıt altına alıyor. Bu koltuğun biletini kimsenin kullanmadığını ve 13 numaralı vagon olmadığını söylüyor."
          },
          {
            "label": "Karşı sıradaki kadına yolcunun ne dediğini sor",
            "out": "Kadın, yolcunun iki ayrı saatten söz ettiğini hatırlıyor: istasyon saati ve “hep on iki dakika önden giden” saat. O sırada kondüktör salona giriyor."
          }
        ]
      },
      "a": {
        "text": "Kondüktör bavula bakarken son vagonun yolcu salonunda eskiden kalma “13” kabartmasını hatırlıyor. Tren tünele girmeden önce o salonu gözden geçirecek. Bavula iliştirilmiş kartta bir saat çizilmiş; yelkovanın yanında on iki küçük çizgi var.",
        "opts": [
          {
            "label": "Kondüktöre 13’ün yer değil, eski bir saat işareti olabileceğini söyle",
            "out": "Kondüktör çizimi eski salonun duvarındaki kabartmayla karşılaştırmak için seni yolcu salonuna çağırıyor. Bavul yerinden oynamıyor."
          },
          {
            "label": "Kayıp yolcuyu trenin son görüldüğü ortak salonda tarif etmesini iste",
            "out": "Kondüktör, yolcuyu çay masasından sonra gören tek kişinin salon görevlisi olduğunu söylüyor. Oraya vardığınızda görevli, yolcunun “iki gölgeli” dediği pencereyi işaret ediyor."
          }
        ]
      },
      "b": {
        "text": "Kadın, karşıdaki yolcunun saatini çekip çevirmediğini, yalnız pencereye tutup bir şey beklediğini hatırlıyor. Elindeki eski yolcu çizelgesinde “13”ün yanında yazan isim kadının hatırladığı soyadla aynı. Bunu hızlıca kondüktöre anlatabilir veya kadının kendi gördüğü yeri göstermesini isteyebilirsin.",
        "opts": [
          {
            "label": "Kadının tanıklığını eşyanın yerinden ayrı tutarak kondüktöre aktar",
            "out": "Kondüktör koltuk numarasını ve duyduğun adı ayrı yazar; sonra o adı taşıyan yolcunun eski salonda bir tanıklığı bıraktığını hatırlıyor."
          },
          {
            "label": "Kadından pencereyi bizzat göstermesini iste, kondüktöre yeri bildir",
            "out": "Kadın seni son vagondaki aydınlık yolcu salonuna götürüyor. Aynı pencerenin camında bu defa ikiniz iki ayrı saati görüyorsunuz."
          }
        ]
      },
      "aa": {
        "text": "Kabartmanın altında bugün kullanılan istasyon saatini gösteren küçük bir çizim var. Trenin iç saati on iki dakika ileri. Karttaki yelkovan ileri olanla eşleşiyor. Uzakta bir tünel ışığı seçiliyor; pencerede sarı bir salon, her iki saatte bir görünüp kayboluyor.",
        "opts": [
          {
            "label": "Kartı hangi saatin doğruladığını not et, o sırada cama bak",
            "out": "Eski salonun görüntüsü bir süre kalıyor. İçeride yolcuyu görevliden başka kimseye benzemeyen uzun paltosuyla seçiyorsun."
          },
          {
            "label": "Kartın istasyon saatini anlattığını varsay, çizimi o saate göre oku",
            "out": "Görüntü ışıklı bir salonla boş koridor arasında gidip geliyor. On iki kısa çizginin geri kalanı pencerenin kararan kenarında yitiyor; şimdi yalnız yarısını görebiliyorsun."
          }
        ]
      },
      "ab": {
        "text": "Ortak salondaki görevli, tarif ettiğin kişinin kapı yanında konuştuğunu doğruluyor. Camın sarı yansımasında bir koltuk dolu, kırmızısında boş. Yolcu kartın çizimine değil, kendi yansımasına işaret ediyor. Arayacağın kişinin gölgesi bir tarafta ikiye ayrılmış.",
        "opts": [
          {
            "label": "Kondüktörden iki yansımayı ayrı gözlemesini iste",
            "out": "Görevli ve kondüktör, biri dolu biri boş iki görüntüyü birbirine karıştırmadıklarını anlıyor. Şimdi yolcunun bir sonraki hareketi açıkça seçiliyor."
          },
          {
            "label": "Dolu görünen sarı koltuğa güvenip görevliye yalnız onu tarif et",
            "out": "Sarı koltuktaki kişi yüzünü çeviriyor: paltosunun yakası farklı. Kayıp yolcunun yansıması bir pencere ileride sönmek üzere."
          }
        ]
      },
      "ba": {
        "text": "Eski salon duvarında üstü çizilmiş bir gar adı ve altına sonradan eklenen bir durak adı var. Kondüktör iki adın aynı yere ait olabileceğini söylüyor. Kadın geçen yolcunun “ilk adla çağırırlarsa tanımam” dediğini duymuş. Bavul, görevlinin gözetiminde ilk bulunduğu koltukta.",
        "opts": [
          {
            "label": "Yeni durak adını bir soru olarak kondüktörle birlikte doğrula",
            "out": "Camda beliren yolcu, yeni ad söylenince başını çeviriyor. Duyduğunu kendi saatiyle değil, pencerenin kenarındaki yazıyı göstererek onaylıyor."
          },
          {
            "label": "Üstü çizilmiş eski gar adını tek kanıt diye yazdır",
            "out": "Kondüktör camın üstündeki yazıyı eski kayda geçiriyor. Yolcu adının söylenmesini duyuyor ama gösterilen yere hiç bakmıyor."
          }
        ]
      },
      "bb": {
        "text": "Kadın, kendi yansımasındaki saatin on iki dakika ileri olduğunu fark ediyor; seninki de aynı saati gösteriyor ama sadece camın sarı kenarında. Kendi salonunuzun beyaz ışığında saat yok. Tünele birkaç saniye kalmış; kadın, gördüğünüzü çizmek için defterini açıyor.",
        "opts": [
          {
            "label": "İki saati de ayrı çizdir, kondüktöre farkı göster",
            "out": "Kadın iki çizime de baktığı cam köşesini yazıyor. Kondüktör kenardaki görüntüde yolcunun eski koltuk numarasını okuyor."
          },
          {
            "label": "Yalnız ileri giden saati çizdir, öteki görüntüyü yok say",
            "out": "Kadın ileri saati çiziyor ama hangi dilden ya da hangi vagondan geldiğini yazamıyor. Camda artık salon yerine yalnız bir masa görünüyor."
          }
        ]
      },
      "aaa": {
        "text": "Yolcu camın ardından “Beni bulduysan adımı nöbet defterine bırak,” diyor. “Bavul benim değil; sahibinin adı iade kaydında.” Kondüktör ilk cümleyi duydu; ikinci cümleyi yalnız sen seçtin. İkisini tek kişinin hikâyesi sanmak kolay ama koltuğun hiç kullanılmadığını biliyorsun.",
        "opts": [
          {
            "label": "Sözü eksiksiz tekrarla, yolcuyla eşyanın kayıtlarını ayrı tut",
            "out": "Kondüktör ismi tanık olarak, eşyayı sahibine ulaştırılmak üzere ayrı kaydediyor. Yolcu camın ardından güvenilir bulduğu işareti veriyor."
          },
          {
            "label": "Yolcunun adını bavulun sahibi olarak kaydettir",
            "out": "Yolcu bunu duyunca elini geri çekiyor. Deftere bir ad yazılmış olsa da yolcu onu kendisi için yazdırmamıştı."
          }
        ]
      },
      "aab": {
        "text": "Camdaki görüntünün yarısı tünele doğru kararıyor. Kalan çizgilerden saat farkını son kez teyit edebilirsin. Bir başka yolcu her iki ışığı da istasyon saatine benzetiyor ve ilk gördüğünüzü “yanlış gösterge” diye açıklamak istiyor.",
        "opts": [
          {
            "label": "Saat varsayımını bırak, hangi görüntüyü nerede gördüğünü anlat",
            "out": "Kondüktör yanlış saat yorumunu çıkartıyor. Bavul kayıt altında kalıyor; sarı salonu ise ikinci kez görecek zaman yok."
          },
          {
            "label": "İlk saat yorumunda ısrar edip boş pencerenin açılmasını bekle",
            "out": "İki ışığın da sönmesini beklerken tünel camı kararıyor. Kondüktör yalnız boş bir salon gördüğünü doğruluyor."
          }
        ]
      },
      "aba": {
        "text": "Yolcu saatini cama yaslayıp iki kez başını sallıyor. İlk hareketi yanlış paltolu kişinin ardından geldi; ikincisinde kondüktöre bakıyor. Görevli onun bıraktığı adın doğru kişiye bağlanıp bağlanmadığıyla ilgili son bir soru sorabilecek.",
        "opts": [
          {
            "label": "Yolcunun adını sor, cevabı kondüktörün duymasını bekle",
            "out": "İki tanık adı aynı şekilde yazıyor. Paltolu yabancıyı değil, kayboldu sanılan asıl yolcuyu kayda alıyorlar."
          },
          {
            "label": "Tanık aynı yerdeyken önce sarı salona ait saati sor",
            "out": "Yolcu saatini yeniden kaldırıyor ama adı için fırsat kalmıyor. Görevlinin defterinde iki saatin farkı var; kişinin kimliği yok."
          }
        ]
      },
      "abb": {
        "text": "Yanlış paltolu kişi görüntüden çıktığında asıl yolcunun boş sandığınız koltukta oturduğunu fark ediyorsun. Son işaretini kaçırdınız; ama servis masasındaki görevli bir tanık bulduysa kaydı açık tutabilecek.",
        "opts": [
          {
            "label": "Görevliye yanlış tanımlamayı düzelt; kalan görüntüyü tanıkla doğrula",
            "out": "Görevli artık yanlış kişiyi aramıyor. Asıl yolcunun orada olduğunu iki kişi görüyor, ama adı tünelin sesi altında kayboluyor."
          },
          {
            "label": "İlk tarifin yeterli olduğunu düşünüp koltuğuna dön",
            "out": "Kondüktör defterde yanlış paltoyu ararken yolcu kendi ışığını söndürüyor. O trende kiminle karşılaştığını bir daha öğrenemiyorsun."
          }
        ]
      },
      "baa": {
        "text": "Camdaki yolcu yeni durak adını dudaklarıyla doğruladı. Kadının eski çizelgesindeki isimle duyduğun isim aynı ama yansımanın altında bugünkü tarih değil, eski kalkış günü var. Kendi seferinizde onu arayan bir kayıt açılırsa başka bir yolcuya karışabilir.",
        "opts": [
          {
            "label": "Eski tarihi ayrı kaydet, yorumu değil yolcunun kendi teyidini esas al",
            "out": "Kondüktör duyduğunuzu olduğu gibi yazıyor. Yolcu, adını bugünün listesine geçirmek yerine onun kendi tarihindeki ayrı sayfada kaldığını görüp gülümsüyor."
          },
          {
            "label": "Adı bu gecenin kayıp yolcusu diye yazdır, tarih farkını atla",
            "out": "Kondüktör aynı adlı güncel yolcuya ulaşıyor. Yansıma hâlâ önünüzdeyken yanlış kişinin trende olduğunu öğreniyorsunuz."
          }
        ]
      },
      "bab": {
        "text": "Yolcu eski adı açıkça reddediyor. Kadın yeni adı hatırlıyor ama senin tek yazılı izinin üstü çizili olan ad olduğu ortada. Kondüktör kaydı kesinleştirmek yerine iki ayrı şeyi not edebilecek kadar vaktiniz olduğunu söylüyor.",
        "opts": [
          {
            "label": "Eski adı geçersiz diye işaretle, kadının duyduğu yeni adı ayrı yazdır",
            "out": "Yansımadaki yolcu iki isim ayrılınca eliyle yeni adı gösteriyor; tünel başlamadan başka hiçbir söz vermiyor."
          },
          {
            "label": "Yazılı olan eski adı son cevap sayıp defteri kapattır",
            "out": "Camda bir an yolcunun başını çevirdiğini görüyorsun. Görevli artık eski durağa bakıyor; o yerdeki hiç kimse seni tanımıyor."
          }
        ]
      },
      "bba": {
        "text": "Saati ileri giden camda yolcu kendi koltuğunu değil, senin bu geceden kalan biletini gösteriyor. Kadın kendi çizimini yolcuya göstermek istiyor. Sizin biletinizle onun saatinin aynı seferi anlatmadığı artık yazıyla da belli.",
        "opts": [
          {
            "label": "İki kaydın farkını göster, yolcunun çizelgesini ayrıca okumasını iste",
            "out": "Yolcu eski çizelgedeki adını gösteriyor; senin biletini geri itiyor. Üçünüz farklı seferleri birbirine katmadan aynı kişiyi buluyorsunuz."
          },
          {
            "label": "Kendi biletini camdaki saate uydurup tek bir sefer numarası ver",
            "out": "Kondüktör birleşik numarayı iletiyor ama bu numara yolcunun hiç kullanmadığı tarihte doğmuş. Dışarıdaki ışık sönüyor."
          }
        ]
      },
      "bbb": {
        "text": "Masada iki bardak çay duruyor. Biri boş, diğeri buhar çıkarıyor; tek çizdiğiniz saatin yansıması buhara karışıyor. Kadın kendi gördüğünü tam teyit edemiyor. Duvara yansıyan saat dışında elinizde bavula dokunmadan alınmış ilk kart görüntüsü var.",
        "opts": [
          {
            "label": "Kartın görüntüsünü ve belirsiz tanıklığı ayrı ayrı bırak",
            "out": "Kondüktör ikisini birbirine kanıt saymıyor. Kayıt sürüyor, ama on üçüncü vagonun penceresi karardığında kimliği not etmeye yetişmediniz."
          },
          {
            "label": "Buhardaki saati kesin kanıt sayıp eksik çizimi imzala",
            "out": "Aynı buhar kıvrımı saatin iki farklı konumda belirmesine yol açıyor. Kesin işaret diye verdiğin çizim hiçbir durakla eşleşmiyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "İsim Ayrı, Eşya Ayrı",
        "place": "Son vagonun nöbet masası",
        "scene": "Kondüktör defterde iki satır açıyor. Camın gerisindeki yolcu kendi satırını gördüğünde camdan çekiliyor. Tünel sonunda iki tanığın aynı adı yazdığı sayfa ve yanlış kişiye verilmemiş bir bavul kalıyor.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Yanlış İade Adı",
        "place": "Tutanak kâğıdının durduğu katlanır masa",
        "scene": "Görevli tutanağı imzalamadan önce yolcunun reddini not alıyor. Bavul emin ellerde, ama onu yanlış kişiye bağladığın için karşılaşmanın son sözü itiraz oldu.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Saatleri Ayırdın",
        "place": "On üçün kabartıldığı ahşap panel",
        "scene": "Panelin üstüne gerçek saatle görüntünün farkı kurşun kalemle yazılıyor. Bavulun kaydı doğru; seni arayan kişinin kimliğini bir daha göremedin.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Camda Sadece Sen",
        "place": "Tünele girerken kararan sol cam",
        "scene": "Dışarıdaki son lamba kayıyor. Camda kondüktörün yüzü ve arkanda boş bir koltuk var. Saat yanlışına tutunduğun için başka bir tanıkla hiçbir şeyi doğrulayamadın.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Paltonun Ardındaki Ad",
        "place": "Sarı ışıklı camlı bölmenin önü",
        "scene": "Görevli ismi okuyunca paltolu yolcu kaşını kaldırıp evet diyor. Üzerine tahminler değil, bağımsız iki tanığın aynı cümlesi yazılı kalıyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "On İki Dakikanın Kaydı",
        "place": "Çay pervazındaki saat çizimi",
        "scene": "Defterde iki zamanın farkı var. Kondüktör saati görmüş, ama o saatin kime ait olduğunu soracak kişi artık camda değil.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Düzeltilen Palto",
        "place": "Köşedeki cam sütunu",
        "scene": "Görevli yanlış paltolu kişiyi nottan çiziyor. Asıl yolcunun nerede göründüğünü doğru yere işaretliyor ama adı için bir boşluk bırakıyor.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Boş Sandığın Koltuk",
        "place": "Ana kompartımanın karşı sırası",
        "scene": "Kendi yerine vardığında karşındaki koltuk yine boş. Kondüktörün defterinde senin bile tanımadığın bir palto tarifi var; doğru görüntüye dönmek artık mümkün değil.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Kendi Tarihinde",
        "place": "Eski kalkış kaydının önündeki cam",
        "scene": "Yolcu adıyla tarihi aynı satırda görünce elini camdan ayırıyor. Kondüktör karşıdaki koltuğun bu gece boş olduğunu kayda geçirmeyi de unutmuyor. İki farklı zamanın yolcusu birbirine karışmadı.",
        "verdict": "success"
      },
      "baab": {
        "title": "Karşına Başkası Çıktı",
        "place": "Bugünkü yolcu listesinin asıldığı cep",
        "scene": "Aynı adlı güncel yolcu biletini çıkarıp size uzatıyor. Onun doğru salonda oturduğu belli; sizin aradığınız kişi kayıtta başka biri olmuş.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Durağın Yeni Adı",
        "place": "Yazılı camın altındaki bank",
        "scene": "Yeni ad yazılınca camdaki el bir kez sallanıyor. Tünel kapatmadan saptadığınız şey durak oldu. Yolcunun neden döndüğünü ve eşyayı kimin bıraktığını öğrenemediniz.",
        "verdict": "cost"
      },
      "babb": {
        "title": "O Gar Artık Yok",
        "place": "Üzeri çizik eski tabela resmi",
        "scene": "Kondüktör kalemin ucunu eski durağın üstünde tutarken cam tamamen kararıyor. Yazıya güvendin ama yolcunun reddini gördüğünde onsuz devam ettin.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "İki Ayrı Bilet",
        "place": "Pencereli salonun orta masası",
        "scene": "Kadın bir elinde bu gecenin biletini, diğerinde eski çizelgeyi tutuyor. Yolcu doğru kâğıda değdiği anda adı saatin yanına yansıyor. Tünelden üç tanıklı bir kayıtla çıkıyorsunuz.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Hiç Kesilmemiş Bilet",
        "place": "Pencere yanındaki beyaz ışık",
        "scene": "Kondüktör nottaki seferi arıyor. Bu numarada bilet yok. Tünel sonunda iki ayrı zamanı tek bir kayda sığdırmaya çalıştığınızı ancak şimdi anlıyorsunuz.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Kanıt Demeden Önce",
        "place": "Görevli salonundaki kayıt cebi",
        "scene": "Kartın görüntüsü bir yerde, kadının belirsiz diye yazdığı gözlem başka yerde. Kimse kesinmiş gibi konuşmadı; bu yüzden bavul güvenle kayıtta, karşılaşma ise tamamlanmamış kaldı.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "Buhar Çekilince",
        "place": "Camın dibindeki çay bölmesi",
        "scene": "Buhar azalınca saati de kaybediyorsun. İmza kalmış ama çizim hiçbir kişinin, durak adının ya da tarihin karşılığı değil. İlk görüntüyü tekrar doğrulayacak kimse yok.",
        "verdict": "failure"
      }
    }
  },
  "okul": {
    "version": 1,
    "nodes": {
      "": {
        "text": "Yeni şehir, yeni okul, ilk gün. Öğretmen, sınıfın gösteride yalnız bir sahne sunacağını söylüyor; ekipler son teneffüste kesinleşecek. Herkes sana bakıyor. Öğretmenin masasındaki dosyada bir afiş çizimi, tahtada ise henüz silinmemiş bir prova saati var. “Kendini tanıtır mısın?” diye soruyor.",
        "opts": [
          {
            "label": "Kısaca tanış, sonra dosyadaki afişi kimin çizdiğini sor",
            "out": "Arka sıradaki bir öğrenci çizimi işaret ediyor: “Selin’in. Ama taslağı pankart sanıp yanlış yere koymuşlar.”"
          },
          {
            "label": "Yeni okulda yanlış sınıfa girme hikâyeni anlat",
            "out": "Sınıf gülüyor. Gösteriyi hazırlayanlar, anlatımını sevdikleri için seni ilk teneffüste bahçeye çağırıyor."
          }
        ]
      },
      "a": {
        "text": "İlk teneffüste kütüphanede satranç masası kuruluyor. Selin orada; masanın altında iki farklı afiş taslağı var. Gösterinin eski hazırlık çizelgesinde de aynı tarih yazıyor ama yeni kâğıdın kenarında mavi bir değişiklik mührü görüyorsun. Selin’e katılmak veya sınıf temsilcisinden hangi çizelgenin yürürlükte olduğunu öğrenmek için vaktin var.",
        "opts": [
          {
            "label": "Kütüphanede Selin’in maçının bitmesini bekle, taslağı ona sor",
            "out": "Selin iki taslaktan birinde sınıfın adının yanlış olduğunu gösteriyor. Öbürü doğru sınıf ama prova saatini içermiyor."
          },
          {
            "label": "Sınıf temsilcisine duvardaki mavi mühürlü çizelgeyi sor",
            "out": "Temsilci son teneffüste eskisinden farklı odada sayım yapılacağını söylüyor. Elindeki liste yalnız ön kayıt için."
          }
        ]
      },
      "b": {
        "text": "Bahçede iki takım futbol oynuyor. Gösteri ekibinden Deniz, oyuna girersen sonrasında sana boş rolü anlatacak. Bir kenarda sahneyi kuran Efe dizilmiş eşyalara bakıyor; elindeki çizelgede futbol grubunun adları olmadığı hâlde o da gösteri ekibinde. Bir teneffüste yalnız bir grupla kalabilirsin.",
        "opts": [
          {
            "label": "Maça gir, Deniz’le gösteri ekibinin nerede toplanacağını öğren",
            "out": "Maç bitince Deniz seni “mavi oda”ya çağırıyor. Kapıdaki renk işareti silik; okulda iki mavi oda olduğunu henüz bilmiyor."
          },
          {
            "label": "Efe’ye sahne kurulurken yardım et, neyin gerçekten eksik olduğunu sor",
            "out": "Efe sana bir kutudan iki farklı sahne planı çıkarıyor. Birinde sağdan giriş, birinde soldan giriş yazıyor; sağ giriş bu hafta kapalı."
          }
        ]
      },
      "aa": {
        "text": "Selin yanlış afişin öğle salonuna asılacağını duydu. Doğru afişi tasarlamak için süre var, ama prova saatini öğrenmesi gerek. Masada boş bir kart var; bir arkadaşının elinde prova saatinin bir fotoğrafı var, ancak fotoğrafta tarihin altı kesilmiş.",
        "opts": [
          {
            "label": "Selin’le temsilciye git, doğru afiş ve güncel saati birlikte doğrula",
            "out": "Temsilci mavi mühürlü çizelgeyi açıyor. Selin’in taslağı doğru, fotoğrafın tarihi ise geçen pazartesi."
          },
          {
            "label": "Fotoğraftaki saati doğru taslağa hemen yaz, öğleye yetiştir",
            "out": "Afiş zamanında çıkıyor. Üzerinde doğru sınıfı ama eski prova saatini taşıyor; koridordan okuyanlar o saati not alıyor."
          }
        ]
      },
      "ab": {
        "text": "Ön kayıt iki sayfa. Birinde oynayacakların, birinde sahne arkasındakilerin adları var; sahne ekibinde yalnız bir boşluk gözüküyor. Öğleden sonra ikisi de güncel odaya taşınacak. Başka biri afişin altına isim toplamaya başlamış ama onun kâğıdı imzasız.",
        "opts": [
          {
            "label": "Sahne arkasındaki boşluğu temsilciyle birlikte teyit et",
            "out": "Temsilci bir yer kaldığını işaretliyor. Ancak ışık ve dekorun aynı anda yapılmasını tek kişi üstlenemez; gerçekten hangi görevi seçeceğin son provada belli olacak."
          },
          {
            "label": "Afiş yanındaki gönüllü kâğıdına adını yaz, sınıfı gez",
            "out": "Kâğıtta adın üst sırada duruyor. Öğle arasında gerçek liste başka odaya taşınıyor; senin adın oraya hiç gitmiyor."
          }
        ]
      },
      "ba": {
        "text": "İki mavi oda var: biri depo, diğeri çok amaçlı sınıf. Geçen haftanın çizelgesinde depo kodu, en yeni duyuruda zemin kat kodu okunuyor. Deniz senin uğramadığın yeri bekliyor olabilir. Hızlıca kodu teyit edebilir ya da futbol takımının gittiği kapıya yetişebilirsin.",
        "opts": [
          {
            "label": "Yeni koddaki zemin kat odasına Deniz’i de çağır",
            "out": "Deniz, eski odanın kapısında beklediğini yazıyor. Birlikte yeni odaya girdiğinizde rol denemeleri başlamamış."
          },
          {
            "label": "Takımın eski mavi kapısına git, sıraya girmeyi kaçırma",
            "out": "Depoda birkaç kişi prova yapıyor gibi görünüyor ama eski ekibin dekorunu topluyorlar. Asıl odanın saati ilerliyor."
          }
        ]
      },
      "bb": {
        "text": "Sahne kurulunca sağ girişin önü kapalı kalıyor. Sol tarafta yer var, fakat yürüyüş yolunu değiştirirsen Efe’nin eski işaretleri yanlış yerde kalacak. Vakitli bir kuru provaya katılabilir ya da aynı sırayı koruyup değişikliği son anda anlatabilirsin.",
        "opts": [
          {
            "label": "Efe’yle soldan girişli kısa kuru provayı yap",
            "out": "İlk turda oyuncu eski işarete dönüyor. Herkes oradayken yeni işareti yan yana gösteriyorsunuz; bir kişi sahne dışında kalıyor ve bunu fark ediyor."
          },
          {
            "label": "Yeni yolu kâğıda çiz, prova süresini sahne görevine ayır",
            "out": "Sahneye yakın olman için bir sandalye ayrılıyor. Oyuncular sol yolu henüz birlikte yürümüş değil; herkeste başka bir plan var."
          }
        ]
      },
      "aaa": {
        "text": "Güncel afiş öğle panosunda doğru saati taşıyor. Selin kalabalık önünde konuşmak istemiyor ama çiziminin adıyla anılmasını istediğini söyledi. Temsilci senden rol denemesi ve afiş sunumundan yalnız birini istiyor; afişi Selin’in sesine zorlamadan sunabilirsin.",
        "opts": [
          {
            "label": "Afişi Selin’in adıyla sun, ardından onunla görev çizelgesini tamamla",
            "out": "Çizim yerini buluyor, ekip yeni saatte geliyor. İkinize de sahne arkası için ayrı görev yazılıyor."
          },
          {
            "label": "Afişi hızlıca kendi çalışman gibi gösterip rol denemesine koş",
            "out": "Rol denemesi bitince çizimin kime ait olduğu soruluyor. Selin orada ama senin adına istenen ikinci onayı vermiyor."
          }
        ]
      },
      "aab": {
        "text": "Koridordaki afişte yanlış saati artık herkes görüyor. Temsilci güncel saati sana söyledi. İki dakikada afişin üstüne okunaklı bir düzeltme yetişir ama rol seçmelerini kaçırabilirsin. Yalnız kendi grubuna söylersen diğerlerinin hatalı afişte kalması olası.",
        "opts": [
          {
            "label": "Afişi açıkça düzeltip eski saati çiz, sınıfa haber ver",
            "out": "Herkes doğru saati görmeye başlıyor. Sen seçme odasına vardığında rol listesi kapanmış."
          },
          {
            "label": "Sadece yakınındakilere yeni saati söyle, seçmelere yetiş",
            "out": "Seçme odasında grubunun bir kısmı yok. Eski saatte gelenler dağıldığında sahne eksik üye yüzünden başlatılamıyor."
          }
        ]
      },
      "aba": {
        "text": "Doğru listede yerin var; Efe “ışık” sütununda, Selin “dekor” sütununda farklı bir görev istiyor. Öğretmen boş kalan son iş için sahne giriş işaretini öneriyor. Işığı da aynı anda üstlenirsen iki işaret aynı ana geliyor.",
        "opts": [
          {
            "label": "Yalnız giriş işaretini üstlen, diğerlerini ekip arkadaşlarına bırak",
            "out": "İşaretin provadaki yeri açık. Efe ışığı, Selin dekoru tutarken sen oyuncuya soldan girişini hatırlatıyorsun."
          },
          {
            "label": "Işığı da senden istediler sanıp iki işi birlikte üstlen",
            "out": "Son prova ikisini aynı anda gerektiriyor. Bir saniye kime bakacağını seçerken giriş kaçıyor; öğretmen görevleri yeniden paylaştırıyor."
          }
        ]
      },
      "abb": {
        "text": "Gerçek listeye yazılmadığını öğrendin. İlk teneffüste konuştuğun temsilci kapıda. Sabahki yanlış kâğıdı gösterebilir ve ancak kalan küçük iş varsa isteyebilirsin. Listenin tepesinde adını göstermek tek başına katılım hakkı vermiyor.",
        "opts": [
          {
            "label": "Yanlış kâğıdı kabul et, sahne dışındaki kalan işe yazıl",
            "out": "Programları dağıtacak biri bulunamamış. Gösteri kadrosunda değilsin ama temsilci seni izleyici girişine alıyor."
          },
          {
            "label": "Afiş kâğıdındaki sıranı gerçek kayıt diye öne sür",
            "out": "Temsilci iki kâğıdı yan yana koyuyor. Senin sayfanda görev, oda ve imza yok. Son boşluk başkasına veriliyor."
          }
        ]
      },
      "baa": {
        "text": "Doğru odada Deniz iki kişilik bir metin getiriyor. Öğretmen tek bir sahneye izin veriyor; metnin ilk kısmı daha önce prova edilmiş, sonu ise teneffüste yazılmış. Deniz yeni sona çok güveniyor ama ikiniz de ikinci repliği henüz birlikte okumadınız.",
        "opts": [
          {
            "label": "Yeni sonu kenara al, bildiğiniz kısa sahneyi anlaşarak oyna",
            "out": "Deniz ilk işaretini tanıyor. Kısa sahneyi ikiniz de tamamlayınca öğretmen gösteri kadrosuna adlarınızı yazıyor."
          },
          {
            "label": "Yeni sonu ilk kez sınıfın önünde dene, etkiyi kaybetme",
            "out": "Deniz ikinci repliğin kendisine ait olduğunu bilmiyor. Uzun sessizlikte öğretmen sonraki ekibe geçiyor."
          }
        ]
      },
      "bab": {
        "text": "Asıl odanın kapısı önünde “son iki dakika” yazıyor. Yanlış yerde bekleyenlerin arasında Deniz var ve eliyle gelmeni işaret ediyor. Onu alıp dönersen birlikte seçmeye yetişmeyebilirsiniz; şimdi girersen yalnız oynama denemesi mümkün.",
        "opts": [
          {
            "label": "Deniz’i yönlendir, seçme kapanırsa birlikte yedek iş iste",
            "out": "Doğru kapıya geldiğinizde son sahne bitmiş. Temsilci ertesi prova için yedek yazıyor; bugünkü kadro sizsiz kapanıyor."
          },
          {
            "label": "Deniz’i beklemeden yalnız rol iste",
            "out": "Öğretmen iki oyuncuya yazılmış metni eline alıyor. Deniz’in sırasına geldiğinde karşıdan ses gelmiyor; o tek rol size ayrılmamış."
          }
        ]
      },
      "bba": {
        "text": "Kuru provada Efe, sahne dışına kalan öğrencinin görev işaretini değiştirebileceğinizi söylüyor. Gösteriyi başlatmadan bir tek deneme kalmış; yeni işareti o öğrenci koyarsa herkesin önünde netleşecek. Eski işaret bir kez tutmuştu, ama sağ giriş artık tamamen kapalı.",
        "opts": [
          {
            "label": "Dışarıda kalanın yeni işareti koymasını iste, bir kez beraber dönün",
            "out": "Öğrenci kendi yerini gösteriyor. Dönüşte herkes aynı çizgiyi takip edip sahneye soldan çıkıyor."
          },
          {
            "label": "Eski zamanlamayı koru, o öğrenci arkadan yetişir diye başlat",
            "out": "Eski işarete bakıp bekliyor; kimse ona sıra olduğunu söylememiş. Öğretmen eksik bölümü atlayıp kısa sürümü geçiriyor."
          }
        ]
      },
      "bbb": {
        "text": "Senin çizdiğin sol plan ile oyuncuların eski kroki notu farklı. Çıkış bölümündeki tek boş vakitte bütün sahneyi değil, yalnız girişleri yerinde gösterebilirsin. Ön sırada kalmak istiyorsan planı sahne başında sözle tarif etmek yeterli görünse de sana ilk işaret çoktan verilmiş.",
        "opts": [
          {
            "label": "Ön sıradan vazgeç, giriş değişimini yerinde göster",
            "out": "Ekip geçişi anlıyor. Gösteri başlayabiliyor; yeni planı göstermek için çıktığında kendi küçük rolünü başka biri alıyor."
          },
          {
            "label": "Ön sıradan planı sesle tarif et, eski krokiler toplansın diye bekleme",
            "out": "İkinci oyuncu eski notundan dönüyor. Prova saati bittiğinde sahne iki ayrı girişten bölünmüş kalıyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Adı Afişte",
        "place": "Gösteri hazırlık panosunun önü",
        "scene": "Selin, çiziminin altında kendi adını ve yeni prova saatini birlikte görüyor. Afişin önünde ekip eksiksiz toplanıyor. İlk gün sonunda listenin içinde yerin var.",
        "verdict": "success"
      },
      "aaab": {
        "title": "Çizginin Kime Ait Olduğu",
        "place": "Rol seçmelerinin koridoru",
        "scene": "Selin afişin ucunu tutup kendi adını arıyor. Öğretmen başvurunu sıraya almıyor; çalışmayı tek başına yaptığını söylediğin an yeni tanışıklığı da kaybediyorsun.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Saati Kurtardın",
        "place": "Öğle panosu ve kapalı seçme odası",
        "scene": "Eski saat çizilmiş. Uzaktan grup güncel kapıya dönüyor. Sen kapıyı açtığında ise adlı roller kapanmış; başkaları zamanında geldi, sen seçmeye yetişemedin.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Bir Kısmı Eski Saatte",
        "place": "Gösteri odasının yarım sırası",
        "scene": "Sandalyelerin yarısı boş. Öğretmen ilk sahnenin kaydını silip diğer sınıfa yer açıyor. Geri kalanların çektiği afiş fotoğrafında hâlâ eski saat var.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "Üç Ayrı İşaret",
        "place": "Okul sahnesinin sol kanadı",
        "scene": "Senin elin kalkıyor, Efe’nin ışığı yanıyor, Selin’in çizdiği duvar yerinde. Perde ilk provada kesintisiz açılıyor; üçünüzün işi de kayda giriyor.",
        "verdict": "success",
        "art": "okul-son-abaa"
      },
      "abab": {
        "title": "İki İş Aynı Anda",
        "place": "Işık masasıyla kulis arasındaki çizgi",
        "scene": "Işık yanana dek oyuncu doğru işareti bekliyor. Öğretmen birini senin yerine koyarken seni deneme gününe yazıyor. Ekiple temas kurdun, bugünkü görevi bitirmedin.",
        "verdict": "cost"
      },
      "abba": {
        "title": "Programı Elinde Tutan",
        "place": "Okul salonunun giriş masası",
        "scene": "İlk gelen velinin eline programı sen veriyorsun. Rolün listede yok; buna rağmen günün sonunda iki kişi durup sana adınla teşekkür ediyor.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "İmzasız Kâğıt",
        "place": "Sınıf temsilcisinin kayıt klasörü",
        "scene": "İsmin üstte duruyor ama yanlış sayfada. Klasör kapanıyor. Bugün ne bir görev aldın ne ekipte prova yapabildin.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "İkinci Repliği Biliyordu",
        "place": "Çok amaçlı sınıfın alçak sahnesi",
        "scene": "Deniz öbür cümleyi tam sırasında söylüyor. Son bir nefeslik sessizlik bu kez planladığınız yerde. Öğretmen kadroyu yazarken ikiniz de aynı sayfaya bakıyorsunuz.",
        "verdict": "success"
      },
      "baab": {
        "title": "Kimin Sırasıydı",
        "place": "İki sandalyeli seçme köşesi",
        "scene": "Boş kalan replik bir kez daha bekleniyor. Öğretmen saati gösterip sonraki ekibi çağırıyor. Yeni sonunuz ne kadar iyiyse de kimse duymadı.",
        "verdict": "failure"
      },
      "baba": {
        "title": "Bir Sonraki Prova",
        "place": "Zemin katın yedek listesi",
        "scene": "Deniz’le aynı çizelgede adlarınızı görüyorsun. Bugünkü kısa liste üst tarafta kapanmış; ikiniz ancak sonraki prova için başvurabildiniz.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Karşı Sandalye Boş",
        "place": "Tek kişilik kalan seçme alanı",
        "scene": "Metnin ortasında bakışını boş sandalyeye çeviriyorsun. Deniz kapıya vardığında öğretmen son çizgiyi çekmiş. Ayrı ayrı da birlikte de rol alamadınız.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Soldan Gelen Dördüncü",
        "place": "Sahnenin açık sol girişi",
        "scene": "Yeni işareti çizen öğrenci ilk çıkan oluyor. Sen çıktığında sağ taraftaki kapının kapalı olduğunu izleyici hiç fark etmiyor. Gösteri kadrosu tam.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Atlanan Giriş",
        "place": "Eski sağ kanat çizgisi",
        "scene": "Bir kişinin adımı gelmeyince sahne yarım dönüyor. Öğretmen kısa sürümü geçiriyor. Grubun işini bitirdi ama yer vermediğiniz ekip arkadaşı dışarıda kaldı.",
        "verdict": "cost"
      },
      "bbba": {
        "title": "Yerini Başkası Aldı",
        "place": "Sol geçide açılan perde aralığı",
        "scene": "Senin gösterdiğin işaretten herkes içeri giriyor. Kendi cümleni başka birinin ağzından duyuyorsun. Gösteri devam etti; sen sahneye çıkmadın.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "İki Giriş Birden",
        "place": "Salonun iki farklı zemin izi",
        "scene": "Bir oyuncu sağa, bir oyuncu sola dönüyor; perdedeki boşluk büyüyor. Öğretmen prova çizelgesini kapattığında ekibiniz o sahneyi gösteriye götüremiyor.",
        "verdict": "failure",
        "art": "okul-son-bbbb"
      }
    }
  },
  "yayin": {
    "version": 1,
    "nodes": {
      "": {
        "text": "İlk büyük yayınındasın. İzleyici sayısı beş bine çıktı; bağımsız oyun festivali finalini kendi sayfasında canlı göstermek istiyor. Öne çıkarılan yayın süren 22.00’de bitecek. Festivale, seçtiğin zorlukta kesilmeden oynanmış tek bir tur borçlusun. Sohbet en zor modu istiyor. Normal modda bir çıkış yolunu biliyorsun, en zor modda ise yardım ekranı kapalı.",
        "opts": [
          {
            "label": "Festival slotuna en zor modla gir",
            "out": "İlk iki turda geriye dönemediğin yerleri buluyorsun. Saat ilerliyor; baştan alınırsa en fazla iki tur daha var."
          },
          {
            "label": "Normal modda bir ısınma turu aç, sonra karar ver",
            "out": "İlk odaları hızlı okuyorsun. Canlı sürenin önemli bir kısmı duruyor, ama bitirdiğin turu tekrar oynayıp farklı bir sonuç göstermen bekleniyor."
          }
        ]
      },
      "a": {
        "text": "Tanıdık bir yayıncı, tek kamera açıp sana katılmayı teklif ediyor. Kurallar ikinci bir oyuncuya izin veriyor ama izleyicinin hangi hamleyi kimin yaptığını açıkça duyması şart. Görüntü yan penceresinde arada gri kareler belirmeye başladı.",
        "opts": [
          {
            "label": "Yayıncıdan ikinci oyuncu değil, sesli gözlemci olmasını iste",
            "out": "Kabul ediyor. Sen hamleleri yapacaksın; o sana ekranda görmediğin yeni bir şey söylemeden yalnız konuşma sırasını tutabilecek."
          },
          {
            "label": "İzin verilen ortak modu aç, görevleri yayında bölüş",
            "out": "İkiniz farklı işaretleri görüyorsunuz. Ortak modu başlatınca görüntü önizlemesindeki gri kareler sıklaşıyor."
          }
        ]
      },
      "b": {
        "text": "Oyunun normal turunda önceki kaydın son iki odası iyi görünmedi. Sohbette tanınan yayıncı bu iki odayı denetlemek için bir yardımcı teklif ediyor. Festival görevlisi tek tur kimliğini takip ediyor; birlikte prova yapabilirsin ama yarışma turunu onunla başlatırsan önceki ısınma damgası sayılmayacak.",
        "opts": [
          {
            "label": "Yardımı kibarca reddet, bu kez kendi turunu baştan aç",
            "out": "Tekli tur sayacı yeniden başlıyor. Sohbetten oyunu yöneten üç farklı yanıt gelince arka oda ekranında yanlış renkleri ayırman gerekiyor."
          },
          {
            "label": "Konuğunla kısa prova yap, yarışma turunu sonradan ayır",
            "out": "Prova ve yarışma etiketleri ayrı kalıyor. Konuk bir kapıyı işaretliyor ama oradaki simgeyi sadece onun ekranı tam gösteriyor."
          }
        ]
      },
      "aa": {
        "text": "Gözlemci “dondu” diyor. Oyun penceresi sende çalışıyor, festivalin yayın önizlemesinde ise birkaç saniye geriden tekrar ediyor. Festival görevlisi 22.00’den önce bir kez yeni tur bağlantısı kabul edeceğini yazıyor. Mevcut turda sona yakınsın.",
        "opts": [
          {
            "label": "Aynı oyunu durdur, yeni yayın bağlantısını test edip turu baştan al",
            "out": "İlk görüntü geri geliyor. Doğrulanmış tek bağlantı sana ait; saatte ancak bir kusursuz turluk zaman kaldı."
          },
          {
            "label": "Mevcut turu yerel kayda al, asıl canlı görüntüyü açık bırak",
            "out": "Yerel kayıt akıcı. İzleyicinin neyi görebildiğine dair tek işaret ise sağdaki kesik önizleme."
          }
        ]
      },
      "ab": {
        "text": "Ortak turda ilk oda geçti. Konuk senin sesinin gecikerek geldiğini söylüyor. İkinizin de önünde aynı sayaç ama onun ekranında sarı, seninkinde beyaz bir çizgi var. Ekranları tek kareye küçültürsen iki çizgi de görünür fakat gecikme tek başına düzelmez.",
        "opts": [
          {
            "label": "Konuşmayı sıraya koy; biriniz onaylamadan öteki hamle yapmasın",
            "out": "Ortak ekranda bir kayma daha görünüyor; iki onay arasındaki farkı ayrı ayrı duyurabiliyorsunuz."
          },
          {
            "label": "Sohbet temposu düşmesin diye iki hamleyi de eşzamanlı başlat",
            "out": "İlk düğme senin ekranda sararıyor, konuk diğeriyle devam ettiğini düşünüyor. Kayıt aynı anda iki ayrı sıraya girmiş gibi."
          }
        ]
      },
      "ba": {
        "text": "Tek başına girdiğin yeni turda sohbet iki renk söylüyor. Sol işaret sabit, sağdakinin rengi her oda değişiyor. Hangi önerinin eski klipten geldiğini ancak saat etiketinden anlayabilirsin. Karar vermek için son odadan önce bir tek kontrol noktası var.",
        "opts": [
          {
            "label": "Önerilerin saatine bak, bu tura ait işareti odada karşılaştır",
            "out": "Bir mesajın dünkü klibi tarif ettiğini fark ediyorsun. Sabit sol işaret bu turla uyumlu, sağdaki rengi kapı yeniden belirliyor."
          },
          {
            "label": "En çok tekrar edilen rengi seç, süreyi kontrol için harcama",
            "out": "Kalabalığın söylediği renk bir önceki klipten geliyor. Kapı ilerliyor ama yanlış tur türüne geçildi işareti yanıyor."
          }
        ]
      },
      "bb": {
        "text": "Prova iyi geçti. Konuk, kendi ekranını canlıya açarsan son simgeyi herkese gösterebilecek. Fakat onun ekranında henüz bitmemiş prova turunun sayacı var; şimdi açarsan izleyici yarışma turu başladığını sanabilir. Tekli pencere açılırsa kendi yolunu kendin tanıyacaksın.",
        "opts": [
          {
            "label": "Prova penceresini kapat, tekli turu yeni etiketle aç",
            "out": "Ekranda yarışma başlığı ayrı duruyor. Son odadaki işareti sen görüyorsun ama eski provadakine hiç benzemiyor."
          },
          {
            "label": "İki pencereyi birlikte göster, hangisi olduğunu sesle açıkla",
            "out": "Canlıda iki sayaç birden görünür oluyor. Konuk senin sesini bekliyor ama festival kaydında önce hangi pencerenin başladığı belirleyici."
          }
        ]
      },
      "aaa": {
        "text": "Yeni bağlantı denemesi temiz. Son oda açılırken sohbet “bir tur daha, uzun yayın!” diye hızlanıyor. Festival sayacı hâlâ açık ama yalnız seksen saniyen var. Bu odada gerekli son hamle oyunun son ekranını getirecek; ikinci deneme ise slotu aşacak.",
        "opts": [
          {
            "label": "Son hamleyi yap, sonuç ekranını gösterip festival turunu kapa",
            "out": "Bitiriş ekranı sayacın üzerinde beliriyor. Gözlemci aynı anda sonuç kodunu görüyor, canlı bağlantı kesilmiyor."
          },
          {
            "label": "Son hamleyi bırakıp daha iyi başlangıç için oyunu yeniden al",
            "out": "Yeni tur açılıyor ama üstteki festival saati sıfırlanmıyor. Sen ilk odaya varamadan sayfadaki canlı yer kapanıyor."
          }
        ]
      },
      "aab": {
        "text": "Yerel kayıtta son oda açıldı. Festival önizlemesinde hâlâ bir önceki ekran duruyor. Canlı yayın görevlisi özel etkinlik arşivine kesintili kaydı sonradan alabiliyor ama sana canlı bitiriş rozeti yazamayacak. Şimdi bitti dersen festival bunu kayıtla karşılaştıracak.",
        "opts": [
          {
            "label": "Yerel kaydı sakla, canlı bitişin doğrulanamadığını duyur",
            "out": "Sohbet kısa bir sessizliğin ardından yarın için bildirim istiyor. Görevli sana arşiv teslimi açıyor."
          },
          {
            "label": "Önizleme çalışmış gibi canlı sonucu kesinleştir",
            "out": "Festival görevlisi son odayı almadığını bildiriyor. Canlı başlık yandığı hâlde resmi ekrandaki sonuç boş."
          }
        ]
      },
      "aba": {
        "text": "İkinizin doğrulaması kayıtta net. Çizgiler ilk kez aynı renkte, ama konuk son işareti kendi başına bastığında kimin bitirdiği karışabilir. Sıra sende; önce sesli işaret verip başlatırsan konuk kendi çizgisine bir tur daha bekleyebilir.",
        "opts": [
          {
            "label": "Kendi sıranı sesle doğrula, konuğun son görüntüsünü bekle",
            "out": "Her iki çizginin aynı anda durduğu ilk kare kayda giriyor. Kimin hangi hamleyi yaptığı da duyuluyor."
          },
          {
            "label": "Konuğun son işaretini doğrudan zafer say",
            "out": "Onun saati bitiyor ama seninki açık kalıyor. Festival turu ortak kayıt değil, yarım kalan deneme olarak işaretliyor."
          }
        ]
      },
      "abb": {
        "text": "İki farklı sıraya geçtiniz. Konuk hâlâ beklediğini söylüyor, senin ekranda tamamlandı yazıyor. Yeni ortak tur için süre yok; eğer bu kaydı özel ders klibi diye ayırırsan yarına saklanabilir. İki çarpışmış yarıyı kesip biçmek ise festivalin tek tur kuralına uymayacak.",
        "opts": [
          {
            "label": "İki kaydı ham hâliyle sakla, ilk doğru birlikte oyunu yarına bırak",
            "out": "Konuk farklı kareleri yan yana not ediyor. Bugünkü görevi tamamlamadın, fakat iki kayıt neden tekrar denemeniz gerektiğini gösteriyor."
          },
          {
            "label": "İki yarıyı birleştirip tamamlanmış tek tur gibi göster",
            "out": "Festival görevlisi orta noktada sıfırlanan saati görüyor. Arşiv dosyası ödül ekranı açılmadan geri çevriliyor."
          }
        ]
      },
      "baa": {
        "text": "Doğru turdasın. Son duvardaki sabit sol işaret oyunun bitişini, sağdaki yanıp sönen simge ise bir sonraki tura geçmeyi gösteriyor. Sohbet taze bir izlenme dalgasıyla yeni tur istiyor. Bir hareket sonra canlı görevin tamamlanabilir ya da her şey bir sonraki turla değişebilir.",
        "opts": [
          {
            "label": "Sabit sol işaretle ilk yarışma turunu bitir",
            "out": "Tur numarası ve bitiş aynı karede okunuyor. Festival penceresi ekranda beyaz bir onay veriyor."
          },
          {
            "label": "İzlenme dalgasına uy, yanıp sönen simgeden yeni tura atla",
            "out": "İlk turun kapanış anı kayda girmiyor. Yeni tur saati ilerliyor; festival slotu arada kapanıyor."
          }
        ]
      },
      "bab": {
        "text": "Yanlış kapı sana kolayca akan bir ek tur açtı. Girerken sol köşede tur türü farklı bir ad gösterdi. Bunu kural dışı bir deneme diye anlatabilirsin. Finalde bir sayıyı kapatsan bile festival görevlisi baştaki etiketi zaten gördü.",
        "opts": [
          {
            "label": "Neden yanlış turda olduğunu açıkça göster",
            "out": "Yanlış tavsiyelerin saatini ekrana getiriyorsun. Kayıt bir hata dersine dönüşüyor ama yarışma turunun yerini tutmuyor."
          },
          {
            "label": "Yeni türü kendi turunun adıyla duyur, bitişi öne çıkar",
            "out": "Son ekran açılıyor, festival daha önce gördüğü giriş başlığını geri yolluyor. Kimse bu sonucu resmi tura yazmıyor."
          }
        ]
      },
      "bba": {
        "text": "Sadece kendi yarışma sayacın açık. Son simge, provada görülen figürün tersi; ilk ipucu panelinde bu turun ters kuralı gösterilmişti. Konuk yayında değil ama mesajında kendi provasındaki şekli yazıyor. Bir deneme hakkın kaldı.",
        "opts": [
          {
            "label": "Bu turun sol üstündeki ters kuralı esas al",
            "out": "Kendi işaretin açıldığında sayaç kapanıyor. Prova ve yarışma görüntüleri birbirine hiç karışmıyor."
          },
          {
            "label": "Konuğun prova mesajındaki simgeyi seç",
            "out": "Prova simgesi bu turda geçersiz. Son oda kapanıyor, tekrar denemeye vakit kalmıyor."
          }
        ]
      },
      "bbb": {
        "text": "İki pencerenin görüntüsü kesilince festival görevlisi sana hangisinin yarışma olduğunu soruyor. Sağdaki pencere temiz ama prova; soldaki asıl turda otuz saniye kayıp var. Eksik yayını olduğu gibi açıklayabilir veya daha düzgün görünen provayı seçenek diye sunabilirsin.",
        "opts": [
          {
            "label": "Doğru pencereyi belirt, kayıp bölümü açıkça işaretle",
            "out": "Görevli kesik pencereyi arşiv notuna alıyor. Canlı turu tamamlayamadın; bir sonraki etkinlik için temiz tek ekran isteyecek."
          },
          {
            "label": "Temiz prova görüntüsünü yarışma diye seç",
            "out": "Prova sayacındaki eski numara kalıyor. İki pencere aynı anda kapanıyor, festival sorusuna bir sonraki canlı yayıncı cevap veriyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Bitiriş Karesi",
        "place": "Festivalin canlı sonuç penceresi",
        "scene": "İlk odaya yeniden girişinden son hamlene kadar tek saat görüldü. Son ekran geldiğinde seyirci sayısı bir an duruyor; festival turu yeşil onayla kapanıyor.",
        "verdict": "success",
        "art": "yayin-son-aaaa"
      },
      "aaab": {
        "title": "Yeniden Başlatınca",
        "place": "Oyunun ilk oda sayacı",
        "scene": "Oda açılıyor, ama festival sayfasındaki yerin bir sonraki yayına geçmiş. Ekranda iki farklı sayaç var ve seninki buna yetişmiyor.",
        "verdict": "failure"
      },
      "aaba": {
        "title": "Yerelde Tam, Canlıda Eksik",
        "place": "Kesik önizleme paneli",
        "scene": "Oyun kaydında son ışık yanıyor. Festival ekranında bir önceki oda duruyor. Güzel bir kayıt kurtardın ama ilk canlı finalin tamamlanmış sayılmadı.",
        "verdict": "cost"
      },
      "aabb": {
        "title": "Kimse Sonu Görmedi",
        "place": "Festival kontrol odasının gri kutusu",
        "scene": "Sohbet aynı donmuş kareyi tarif ediyor. Görevli sonucu boş bırakıyor. Doğruluğunu gösteremediğin canlı yayını tamamlanmış diye duyurmuş oldun.",
        "verdict": "failure"
      },
      "abaa": {
        "title": "İki Sıranın Tek Bitişi",
        "place": "Ortak yayın ekranının ortası",
        "scene": "Konuk son onayı söylerken senin sayacın da kapanıyor. İlk kez iki duruş aynı görüntüde. Hangi bitirişin kime ait olduğu anlaşılır biçimde festivalde kalıyor.",
        "verdict": "success"
      },
      "abab": {
        "title": "Bir Yarı Hâlâ Oynuyor",
        "place": "İki pencerenin ayırma çizgisi",
        "scene": "Konuğun ekranı tamamlanıyor. Senin çizgin ise bir sonraki hamleyi bekliyor. Turun iki yarısı tek bir sonuca dönüşmedi.",
        "verdict": "failure"
      },
      "abba": {
        "title": "Ayrı Ayrı Saklanan",
        "place": "Yayın sonu dosya listesi",
        "scene": "İki kayıt diskinde yan yana duruyor; ikisi de olduğu gibi. Farkı açıklayabilecek malzeme var, festival finalini ise bu akşam kaçırdınız.",
        "verdict": "cost"
      },
      "abbb": {
        "title": "Tam Ortadaki Atlama",
        "place": "Gönderilen dosyanın önizlemesi",
        "scene": "Bir karede zaman geri sıçrıyor. Görevli görüntüyü o noktada durduruyor. Ne ortak sonuç sayıldı ne kesilip birleştirilmiş kayıt kabul edildi.",
        "verdict": "failure"
      },
      "baaa": {
        "title": "Birinci Turun Sonu",
        "place": "Tekli canlı yayın kapanışı",
        "scene": "Sol işaret söndüğünde turu gösteren numara sabit kalıyor. Festival ilk tamamlanan turunu kabul ediyor. Yeni izleyiciler bir sonrakini görmek için yarını bekliyor.",
        "verdict": "success"
      },
      "baab": {
        "title": "Fırsat Geçti",
        "place": "Yeni turun giriş ekranı",
        "scene": "Yeni odada sohbet tekrar coşuyor ama festival işareti gri. Bir anda daha çok kişi seni izlerken asıl davetin bittiğini fark ediyorsun.",
        "verdict": "cost"
      },
      "baba": {
        "title": "Dünkü Renk",
        "place": "Yanlış tur kapısının izleme paneli",
        "scene": "Dünkü klibin saatiyle bugünkü tur saati yan yana duruyor. Hatayı görünür yaptın ve sohbet neden saptığını anladı. Kendi finalin yine de yarım.",
        "verdict": "cost"
      },
      "babb": {
        "title": "Adı Doğru Değil",
        "place": "Festivale giden sonuç kartı",
        "scene": "Renkli son kartının altında eski tur türü yazıyor. Alttaki resmi sonuç listesine eklenmiyorsun; kalabalık gerçek bir final görmedi.",
        "verdict": "failure"
      },
      "bbaa": {
        "title": "Bu Turun Kuralı",
        "place": "Ters işaretli son oyun odası",
        "scene": "Sol üstteki kuralın açık olduğu kareyle bitiş aynı kayıtta buluşuyor. Konuğun provası faydalıydı ama final hamlesini kendi ipucunla buldun.",
        "verdict": "success"
      },
      "bbab": {
        "title": "Başkasının Simgesi",
        "place": "Kapanan tekli oda kapısı",
        "scene": "Konuğun mesajı hâlâ açık. Üstteki kural o simgeyi kabul etmiyor ve zaman göstergesi kapanıyor. Sana ait tur sona ulaşmadı.",
        "verdict": "failure"
      },
      "bbba": {
        "title": "Kesinti Notuyla",
        "place": "Festival arşiv teslim ekranı",
        "scene": "Görevli yarışma penceresini notuna ekliyor. Kayıt düzenli kalıyor ama ortasındaki boşluk resmi bitirişi engelliyor.",
        "verdict": "cost"
      },
      "bbbb": {
        "title": "İki Saat, Hiç Sonuç",
        "place": "Festivalin sıradaki yayın duyurusu",
        "scene": "Eski prova numarası altyazı kartında yakalanıyor. Yeni yayın başladığında senin iki ekranın da kapanmış ve resmi bir sonucun yok.",
        "verdict": "failure"
      }
    }
  }
};
