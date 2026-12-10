/* Dört karar ve her rota için ayrı final sahnesi. */
const STORY_TREES = {
  "orman": {
    "nodes": {
      "": {
        "text": "Yürüyüş grubundan koptun. Hava kararıyor, telefon çekmiyor. Bir tarafta vadiye bakan bir tepe, öbür tarafta aşağı doğru akan bir dere var. Çantanda telefon, kafa lambası, çakmak ve azıcık su kaldı.",
        "opts": [
          {
            "label": "Tepeye tırman, etrafı yukarıdan gör",
            "out": "Zirveden uzakta ince bir duman görüyorsun. İnişte ayağının altındaki taşlar gevşek.",
            "art": "orman-1-a"
          },
          {
            "label": "Dereyi takip et, vadinin aşağısına in",
            "out": "Suyun sesini izleyerek taşlık kıyıya iniyorsun. Yamaç gözden kayboluyor ama artık yönünü şaşırmıyorsun.",
            "art": "orman-1-b"
          }
        ]
      },
      "a": {
        "text": "Dumanı gördüğün yamaçtaki küçük düzlüğe kadar iniyorsun. Rüzgâr iyice sertleşti. Düzlükte devrik bir çam ve onun karşısında kuru bir mağara ağzı var.",
        "opts": [
          {
            "label": "Devrik çamın altına dallardan sığınak yap",
            "out": "Dalları devrik gövdeye dayıyorsun. Dışarıdaki rüzgâr aynı, çömeldiğin yerdeyse dinmiş gibi.",
            "art": "orman-2-a"
          },
          {
            "label": "Mağaranın ağzına sığın, içeri ilerleme",
            "out": "Giriş kuru. Derinden gelen bir hırıltıyı duyunca fenerini daha ileri tutmuyorsun.",
            "art": "orman-2-b"
          }
        ]
      },
      "b": {
        "text": "Dere kıyısında su yükselmeye başlıyor. Akışın yanında, yosunlu bir duvarla birbirine bağlanan iki eski yapı görüyorsun. Yukarıdaysa ağaçlara çakılmış soluk beyaz parkur işaretleri var.",
        "opts": [
          {
            "label": "Yosunlu duvarı izleyip eski yapılara git",
            "out": "Duvarın bittiği yerde, dereye bakan kapalı bir taş değirmene ulaşıyorsun."
          },
          {
            "label": "Dereyi bırakıp beyaz parkur işaretlerine tırman",
            "out": "Toprak kaygan, ama yamaçta yükseldikçe suyun uğultusu azalıyor."
          }
        ]
      },
      "aa": {
        "text": "Rüzgârı kesen sığınağından karşı yamaca bakıyorsun. Ağaçların arasındaki ışık bir yerde durmuyor. Birkaç adım ötede taşları külle kararmış eski bir ateş yeri var.",
        "opts": [
          {
            "label": "Karanlıkta hareket eden ışığa doğru yürü",
            "out": "Islak dallar çantana takılıyor. Işık artık daha yakın, fakat sis alçalmaya başlıyor.",
            "art": "orman-3-a"
          },
          {
            "label": "Sığınağın yanındaki küçük ateşin başında sabahı bekle",
            "out": "Alev rüzgâr kesilince küçülüyor. Geceyi sığınağa yakın geçiriyorsun.",
            "art": "orman-3-b"
          }
        ]
      },
      "ab": {
        "text": "Mağaranın içinde yuvarlanan taşların sesi var. Dışarı bakınca girişin yanında rüzgâr almayan bir kaya sahanlığı, yamacın aşağısındaysa üzerinde kırmızı numara olan bir ormancılık direği seçiyorsun.",
        "opts": [
          {
            "label": "Dışarıdaki kaya sahanlığına çekil",
            "out": "Mağarayla arana birkaç metre koyuyorsun. Sahanlıktan vadinin sesleri çok daha net geliyor."
          },
          {
            "label": "Kırmızı direğe kadar kontrollü biçimde in",
            "out": "Kayan çakılların arasından dereyi görmeden iniyorsun. Direğin dibinde iki ayrı ormancılık izi var."
          }
        ]
      },
      "ba": {
        "text": "Değirmen boş gibi. Penceresinin pervazında paslı bir çan ve üstü yeni süpürülmüş bir eşik var. Duvar dibinde ise dereyi boydan boya geçen eski su oluğu yükseliyor.",
        "opts": [
          {
            "label": "Çanın bulunduğu değirmen kapısına yönel",
            "out": "Ahşap kapı kilitli, ama küçük bir pencerenin ardında katlanmış temiz bir battaniye görüyorsun."
          },
          {
            "label": "Dere boyunca uzanan eski su oluğunu izle",
            "out": "Oluğun boyunca yürüyünce değirmeni gözden kaybediyorsun. İleride bir servis rampası ve açık bir su yapısı beliriyor."
          }
        ]
      },
      "bb": {
        "text": "En dik kısmı aştın. Bir çatalda, bir kol boyunca sarı reflektörler parlıyor. Diğer kolun başında yarısı yırtık bir parkur paftası ve çatısının sacı rüzgârla oynayan küçük bir baraka var.",
        "opts": [
          {
            "label": "Reflektörleri izleyip sırttaki açıklığa çık",
            "out": "Üçüncü reflektörün ötesinde ağaçlar seyrekleşiyor. Vadinin karşı yamaçları ilk kez açılıyor."
          },
          {
            "label": "Parkur paftasını incele, geceyi barakada geçir",
            "out": "Paftada baraka ile köy arasındaki eski odun yolu görünüyor. Dışarıdaki rüzgâr kesilmese de içeride kuru kalıyorsun."
          }
        ]
      },
      "aaa": {
        "text": "Işık sisin içinde yeniden beliriyor. Aşağıdan yürüyenlerin dallara değdiğini duyabiliyorsun. Hemen yanında da beyaz «çeşme» oku olan daha düzgün bir patika ayrılıyor.",
        "opts": [
          {
            "label": "Patikadan ayrılmadan seslen, lambanı kaldır",
            "out": "Bir fener aniden yön değiştiriyor. Bu kez ışık ağaçların arasında kaybolmuyor."
          },
          {
            "label": "Işığı bırak, çeşme okunun gösterdiği patikaya gir",
            "out": "Gevşek yamaç yerini basamak gibi dizilmiş düz taşlara bırakıyor. Suyun sesi giderek yaklaşıyor."
          }
        ]
      },
      "aab": {
        "text": "Sabah ateş sönmüş. Sığınağın önünde böğürtlen dolu bir çalı, ilerideki oyuk ağacın çevresinde de arılar var. Açıklığın öbür ucunda sırta uzanan ezilmiş otları fark ediyorsun.",
        "opts": [
          {
            "label": "Kovana yaklaşmadan, yol kenarından birkaç böğürtlen topla",
            "out": "Çalıdan bir avuç böğürtlen alıyorsun. Açlığın biraz yatışıyor, çantanın askısını sıkıp doğruluyorsun.",
            "art": "orman-4-a"
          },
          {
            "label": "Oyuk ağaçtaki arıları görünce geri çekil, açıklığı dolaş",
            "out": "Arıları ürkütmeden çalıların öbür tarafına geçiyorsun. Aşağıya inen bir kapı ağzı beliriyor.",
            "art": "orman-4-b"
          }
        ]
      },
      "aba": {
        "text": "Sahanlıkta oturup dinlerken tepende metal bir şey taşıyan birinin adımlarını duyuyorsun. Diğer yönde gri boya izleri taşıyan, taşların üzerine kurulmuş ince bir patika var.",
        "opts": [
          {
            "label": "Adımları duyduğun üst yamaca ses ver",
            "out": "Adımlar kesiliyor. Yukarıdan «Orada kal, seni duyduk» diye bir ses geliyor."
          },
          {
            "label": "Gün ağarırken taş patikadaki gri boya izlerini izle",
            "out": "Gri izler kayanın arkasından dolaşıp tel örgünün dibine ulaşıyor. Örgünün içindeki kulübenin bacası tütüyor."
          }
        ]
      },
      "abb": {
        "text": "Kırmızı direğin üstündeki 27 rakamını okuyorsun. Yakındaki kavşakta çakıllı bir araç izi ile su deposu oku bulunan taş basamaklar ayrılıyor. Uzakta bir motor çalışıyor.",
        "opts": [
          {
            "label": "Numarayı aklında tut, araç izini açıklığa kadar izle",
            "out": "Açıklığın ucunda çalışan motor görünür oluyor: yol bakım ekibi, devrilmiş bir gövdeyi kaldırıyor."
          },
          {
            "label": "Su deposu okunu izle, basamaklardan aşağı in",
            "out": "Taşlar seni derenin üstüne kurulmuş küçük bir pompa yapısına çıkarıyor. Kapının yanında bir bakım düğmesi var."
          }
        ]
      },
      "baa": {
        "text": "Değirmen kapısının camında bir anahtarın izi var ama anahtar yok. Eşiğin süpürülmüş kısmı yağmurdan kuru; çanın ipi kopmamış. Yolun ötesinden koyun çanları duyuluyor.",
        "opts": [
          {
            "label": "Kapının dışında kal ve değirmen çanını çal",
            "out": "Çan sesi suyun üstünden yayılıyor; koyun çanları aynı anda yavaşlıyor."
          },
          {
            "label": "Saçağın altında bekle; karşı kıyıdaki sürüyü gözden kaybetme",
            "out": "Eşiğe oturunca rüzgârdan korunuyorsun. Yağmur hafiflerken çobanın elindeki değneği seçebiliyorsun."
          }
        ]
      },
      "bab": {
        "text": "Oluğun sonunda iki çıkış var: araçların kullandığı eğimli bir servis yolu ve su bentlerini gören küçük bir kontrol sahanlığı. Yol ıslak, sahanlığın altından parlak bir fener yaklaşıyor.",
        "opts": [
          {
            "label": "Servis rampasından çıkıp yol korkuluğuna var",
            "out": "Derenin seviyesi aşağıda kalıyor. Korkuluğun öbür yanında asfalt ve köyün ilk damları var."
          },
          {
            "label": "Kontrol sahanlığında kal, yaklaşan fenere seslen",
            "out": "El feneri bentten yukarı kalkıyor. Üstünde fosforlu yelek olan biri sana dönüyor."
          }
        ]
      },
      "bba": {
        "text": "Açıklığın en yüksek yerinde bir telefon çubuğu belirip kayboluyor. Reflektörler ise yerini, ucunda küçük bir yangın gözetleme yapısı görünen geniş yola bırakıyor.",
        "opts": [
          {
            "label": "Açıklıkta bekle, konumunu gruba ilet",
            "out": "Telefon bir kez titriyor. Giden iletinin yanına küçük bir onay işareti geliyor."
          },
          {
            "label": "Geniş yolu yangın gözetleme yapısına kadar takip et",
            "out": "Yolun sonunda camlı bir kulübe ve altında üstü kapalı bir sahanlık var. İçeride bir termos ve görevli çantası görünüyor."
          }
        ]
      },
      "bbb": {
        "text": "Sabah sac çatı artık sallanmıyor. Paftanın okunur kısmında köye giden odun yolunun yanında, iki dağlının bilmesi gereken bir ziyaretçi defteri işareti var. Pencereden aynı yöne çıkan taze lastik izi fark ediyorsun.",
        "opts": [
          {
            "label": "Paftadaki odun yolunu izle",
            "out": "Islak çamur yerini geniş bir çayıra bırakıyor. Patika, köyün üstündeki taş duvara ulaşıyor."
          },
          {
            "label": "Barakadaki ziyaretçi defterine saatini ve adını yazıp araç izinin yanında kal",
            "out": "Kapağı nemden şişmiş defteri kapatıp pencereye koyuyorsun. Bir motorun uğultusu yavaş yavaş yaklaşmaya başlıyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Fenerler Birleşti",
        "place": "Sisli yamaç, çeşme ayrımı",
        "scene": "Arama ekibinin feneri sisin içinde önce omzunu, sonra botlarını buluyor. Grubundan biri ekibin arkasından ayrılıp sana sarılıyor; o ışığa buradan karşılık verdiğin için artık tepeyi taramalarına gerek kalmıyor."
      },
      "aaab": {
        "title": "Çeşme Yolu",
        "place": "Taş çeşme, köy üstü",
        "scene": "Fenerleri yamacın öbür tarafında bırakınca sessizlik çöküyor. Taş basamakların sonunda bir köy çeşmesinin suyu şırıldıyor; şişeni doldurduğunda ilk evin avlusunda bir kapı açılıyor. Köye kendi yolunu bularak ulaşıyorsun."
      },
      "aaba": {
        "title": "Sabahın İlk İzi",
        "place": "Böğürtlenli açıklık, işaretli sırt",
        "scene": "Dikenlerden kurtardığın son böğürtleni yerken ezilmiş otların çizgisini iyice görüyorsun. İz seni kırmızı beyaz parkur taşına çıkarıyor. İlk yürüyüşçüler geçerken yönünü soruyor, onlarla birlikte buluşma noktasına dönüyorsun."
      },
      "aabb": {
        "title": "Arıları Arkanda Bıraktın",
        "place": "Eski otlak kapısı",
        "scene": "Ağaç oyuğundaki uğultu arkada kalıyor. Açıklığı dolanınca boyası dökülmüş otlak kapısından aşağıya bakan bir traktör yolu görüyorsun. Yol seni ilk çiftliğe çıkarıyor; çantanda böğürtlen yok ama ormandan yara almadan çıktın."
      },
      "abaa": {
        "title": "Kayadaki Ses",
        "place": "Mağara üstü sahanlık",
        "scene": "Yukarıdaki iki arama görevlisi sesinin geldiği kayaya ulaşıyor. Birinin feneri mağara ağzını aydınlatınca taşların içine geri çekilmediğine seviniyorsun. Seni geldikleri geniş yoldan güvenle aşağı indiriyorlar."
      },
      "abab": {
        "title": "Bacası Tüten Kulübe",
        "place": "Ormancı kulübesi",
        "scene": "Tel örgüyü dolanınca soba dumanı yüzüne geliyor. Kapıyı açan ormancı seni ısınmak için içeri alıyor, sonra telsizle adını anons ediyor. Vadide hâlâ seni arayan ekibin sesi bu kez sobanın çıtırtısına karışıyor."
      },
      "abba": {
        "title": "27 Numaralı Direk",
        "place": "Yol bakım açıklığı",
        "scene": "Motorun başındaki görevliye 27 numaralı direği tarif ediyorsun. Yol ekibi bulunduğun kolu haritada işaretleyip seni aracın yanındaki kuru yere alıyor. Grubuna nereden çıktığını haber veriyorlar."
      },
      "abbb": {
        "title": "Pompa Kapısındaki Işık",
        "place": "Eski su deposu",
        "scene": "Düğmeye bastığında önce sarı bir lamba, sonra pompa odasının içi aydınlanıyor. Nöbetçi kapıyı açıp seni ofise alıyor; telefonunu orada kullanabiliyorsun. Dereye yeniden inmeden evdekilere ulaştığını bildiriyorsun."
      },
      "baaa": {
        "title": "Değirmen Çanı",
        "place": "Eski taş değirmen eşiği",
        "scene": "Çan üçüncü kez çınlarken karşı patikadan bir çoban dönüyor. Değirmenin anahtarını kuşağından çıkarıp sana kapıyı açıyor, ardından köyden yardım çağırıyor. Su yükselirken onu eşiğe çeken şey senin vurduğun çan oluyor."
      },
      "baab": {
        "title": "Yağmurun Dindiği Yer",
        "place": "Değirmen saçağı",
        "scene": "Saçaktan son damlalar düşerken sürü karşı yamacın yoluna giriyor. Çobana el sallıyorsun; o da geniş araç yoluna çıkan güvenli geçidi işaret ediyor. Onun gösterdiği kıyıdan yürüyerek köye iniyorsun."
      },
      "baba": {
        "title": "Asfalta Çıkış",
        "place": "Servis rampası ve köy yolu",
        "scene": "Çamurlu botların son rampada metal korkuluğa sürtüyor. Asfalta çıktığında ilk evlerin ışıkları hâlâ açık. Erken saatte köy minibüsünü durdurup toplamda tek başına geçtiğin rotayı sürücüye anlatıyorsun."
      },
      "babb": {
        "title": "Bent Nöbetçisi",
        "place": "Su bendi kontrol sahanlığı",
        "scene": "Nöbetçi feneri gözünden indirip seni korkuluğa yakın çizgide bekletiyor. Kontrol turunu bırakıp kapalı merdivenden yukarı çıkarıyor; kulübeye varınca seni orada arayan aileye ulaşabiliyorsun."
      },
      "bbaa": {
        "title": "Giden Mesaj",
        "place": "Reflektörlü sırt açıklığı",
        "scene": "Ekrandaki tek çizgi bir an daha kalıyor. Arkadaşın «İşaretin geldi, kıpırdama» yazıyor. Bir süre sonra reflektörler boyunca önce onun turuncu bere, sonra iki yürüyüş arkadaşın beliriyor; konum mesajın buluşmayı sağlıyor."
      },
      "bbab": {
        "title": "Gözetleme Kulübesi",
        "place": "Yangın gözetleme noktası",
        "scene": "Gözetleme görevlisi camın önünde seni görünce sıcak suyu termostan bardağa döküyor. Kulübenin terasından sis altında kalan dereyi görebiliyorsun. Seni arayanlara, vardığın noktanın adını telsizle o söylüyor."
      },
      "bbba": {
        "title": "İlk Köy Duvarı",
        "place": "Odun yolunun köy çıkışı",
        "scene": "Islak çayırın sonunda paftadaki taş duvarı buluyorsun. Duvarı izleyerek köyün ilk bahçesine giriyor ve oradan yol soruyorsun. Kimseyi beklemeden, gece kaldığın barakadan kendi rotanla çıkmış oluyorsun."
      },
      "bbbb": {
        "title": "Defterdeki Son Satır",
        "place": "Parkur barakasının önü",
        "scene": "Bir orman aracı barakanın yanında duruyor. Görevli pencereye koyduğun defteri açıp adınla saati görüyor; aranan yürüyüşçü olduğundan emin olunca telsizine uzanıyor. Geri dönüşünü, el yazındaki son satır hızlandırıyor."
      }
    },
    "version": 1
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
        "text": "Son taşı yerleştirirken kayalıkların kıyıya attığı eski bir sandal görüyorsun. Gövdesi yıpranmış ama büyük parçaları yerinde. Ufuk kararırken uzakta bir geminin silueti beliriyor.",
        "opts": [
          {
            "label": "Hasarlı sandalı onar, sığda yüzüp yüzmediğini dene",
            "out": "Sandal su almasına rağmen sığda yüzüyor. Açığa çıkmadan kıyıya geri çekip ipini kayaya bağlıyorsun.",
            "art": "ada-2-a"
          },
          {
            "label": "Sandalın tahtalarını ayır, kıyıya bir barınak kur",
            "out": "İlk gece yağan yağmurda eski sandal tahtalarından kurduğun barınağın içi kuru kalıyor.",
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
        "text": "Akşam bağladığın sandal hâlâ kıyıda. Hava açınca geminin yavaşça koyun hizasına geldiğini görüyorsun. Ne kadar yakına girebileceğini bilmiyorsun. Çakmağın yanında, kumda güneşi tutan eski bir metal kapak var.",
        "opts": [
          {
            "label": "Kıyıda bir duman işareti ver",
            "out": "Duman kayalığın üstüne kadar yükseliyor. Geminin yön değiştirip değiştirmediğini hemen anlayamıyorsun.",
            "art": "ada-3-a"
          },
          {
            "label": "Metal kapağa düşen güneşi gemiye yansıt",
            "out": "Her parıltı kısa sürüyor. Bir süre sonra geminin bulunduğu yönden karşılık gibi tek bir parlama görüyorsun.",
            "art": "ada-3-b"
          }
        ]
      },
      "ab": {
        "text": "Yağmur kesilince barınaktan çıkıyorsun. Kumsaldaki taş işaretin alt sırasına dalgalar yaklaşmış. Uzakta bir motorun boğuk sesi var; sandığınsa alçak sahilde duruyor.",
        "opts": [
          {
            "label": "Dalgaya yakın SOS taşlarını yukarıdaki kuru kuma taşı",
            "out": "İşaret yeniden bütünüyle ortaya çıkıyor. Koyu taşlar, ıslak kumdan kuru kısma geçince iyice belirginleşiyor."
          },
          {
            "label": "Sandığı alçak sahilden alıp barınağa çek",
            "out": "Sandığı kuru yere taşıyorsun. Gece döndüğünde kapağında küçük bir maymunun oturduğunu fark ediyorsun."
          }
        ]
      },
      "ba": {
        "text": "Akıntının denize dönmeden önce ikiye ayrıldığı yerdesin. Sol tarafta ağaçların arasında olgun meyveler ve hayvan izleri var. Sağ tarafta su, taş yığınıyla korunmuş küçük bir koy ağzına dökülüyor.",
        "opts": [
          {
            "label": "Ağaçların arasındaki meyveli açıklığa sap",
            "out": "Dallar arasında yerde taze meyveler ve onların ötesinde yosun tutmuş bir taş oluk görüyorsun."
          },
          {
            "label": "Su ağzından taş yığınının koruduğu koya geç",
            "out": "Taşların arkasında dalgalar sakinliyor. Yarım daire kıyının bir ucunda iki ahşap kazık, öbür ucunda sararmış bir yüzdürücü var."
          }
        ]
      },
      "bb": {
        "text": "Yukarıdan bakınca dar koyun kenarında suya uzanan iki ahşap direk ve eski bir çekek görüyorsun. Tepenin öte tarafında, ufka açık ama rüzgâr döndüğünde korunaklı olabilecek geniş bir kaya sahanlığı var.",
        "opts": [
          {
            "label": "Yamaçtan ahşap direklerin bulunduğu koya in",
            "out": "Ayağının altında gevşeyen taşları geçiyorsun. Çekeğin dibindeki ipin uçları yeni kesilmiş gibi duruyor."
          },
          {
            "label": "Yüksek kaya sahanlığında kal, denizin açık tarafını gözle",
            "out": "Sahanlık dere sesini bile kesiyor; ufuk bütünüyle önünde. Akşam karanlığında üç kısa beyaz parıltı görüyorsun."
          }
        ]
      },
      "aaa": {
        "text": "Dumanın üstünde duran gemi sonra gözden kayboluyor. Az sonra geminin bulunduğu taraftan küçük bir servis motoru sesi duyuyorsun. Kayalık kıyıda motoru karşılamak zor; bağladığın sandalın öbür tarafında kumsalın geniş, sığ ucu var.",
        "opts": [
          {
            "label": "Dumanın yanından ayrılma, motorun geldiği yöne el salla",
            "out": "Teknenin pruvası kayalıktan dönerken seni görüyorlar. Sahilden ayrılmadan elini havada tutuyorsun."
          },
          {
            "label": "Geniş kumsala geçip sağlıkla çıkabilecekleri sığ yeri göster",
            "out": "Kıyıyı yürüyerek dönüyorsun. Suyun içinde koyu taşların bittiği yerde motorun yaklaşabileceği açıklığı buluyorsun."
          }
        ]
      },
      "aab": {
        "text": "Karşılıklı parlamadan sonra gemi açıkta duruyor. Küçük bir tekne suya indirilmiş gibi; küreklerini belli belirsiz seçiyorsun. Sandalının bağı çözülürse akıntı onu sürükleyecek. Koyu renkli bir tahta parçası kıyının üstünde duruyor.",
        "opts": [
          {
            "label": "Kayalığın açık ucunda kal, kapağı tekneye doğru yeniden kaldır",
            "out": "Bu kez parlama yakın suya düşüyor. Küçük tekne yönünü senin bulunduğun çıkıntıya çeviriyor."
          },
          {
            "label": "Sandalı kıyıya daha sıkı bağla, geniş işarete dön",
            "out": "Sandal akıntıya gitmiyor. Kumsala dönünce SOS'un gölgesi taşların arasında, güneşin son ışığıyla koyulaşıyor."
          }
        ]
      },
      "aba": {
        "text": "İşaret kuru yerde kalacak. Motor sesi kesiliyor, sonra yeniden duyuluyor. Kuru kumun bir yanında kuma sürtünen bir şamandıra, öbür yanında yağmurdan sonra açılmış temiz bir kaynak oluğu var.",
        "opts": [
          {
            "label": "Kopan şamandırayı işaretin yanına çek ve kumsalda bekle",
            "out": "Parlak turuncu şamandıra, koyu renk SOS taşlarının yanında kıyıdan çok daha belirgin kalıyor."
          },
          {
            "label": "Kaynak oluğunu kontrol et, işareti ve şişeyi yukarıda bırak",
            "out": "Dalgaların çekilmesiyle, oluğun denizden ayrı aktığını görüyorsun. Kıyıya geri çıkabileceğin yer artık belli."
          }
        ]
      },
      "abb": {
        "text": "Maymun çakmağı kapıp çalılığa kaçıyor. İp ve şişe sandığın içinde duruyor; ağaçların arasında küçük bir açıklık seçiyorsun. Ay yükselse de kıyıdan uzaklaştıkça ışık azalıyor.",
        "opts": [
          {
            "label": "Çakmağı düşürdüğü yere kadar maymunu gözden kaybetme",
            "out": "Maymunun sıçradığı daldan çakmak yere düşüyor. Meyve dolu bir vadinin girişinde onu buluyorsun.",
            "art": "ada-4-a"
          },
          {
            "label": "Kalan eşyalarını topla, sandığı kapat ve barınağa dön",
            "out": "Maymun çalılığa karışıyor. İpin ve suyun sende kalıyor; karanlıkta ormana dalmıyorsun.",
            "art": "ada-4-b"
          }
        ]
      },
      "baa": {
        "text": "Meyvelerin altındaki taş oluk burada birilerinin suyu yönlendirdiğini düşündürüyor. Oluğun alt kısmında boş bir kurutma çardağı görüyor, üst tarafında ise toprağa vurmuş taze palet izleri seçiyorsun.",
        "opts": [
          {
            "label": "Taş oluğu izleyip kurutma çardağına git",
            "out": "Çardağa vardığında kıyıda düzenli dizilmiş oltalık sırıklar beliriyor. Burası terk edilmiş gibi görünmüyor."
          },
          {
            "label": "Taze palet izlerini takip ederek açık kumsala çık",
            "out": "İzler geniş, düz bir kum şeridine ulaşıyor. Kenarında katlanmış bir çevre araştırma brandası var."
          }
        ]
      },
      "bab": {
        "text": "Koy korunaklı ama boş. Ahşap kazıklarda yeni bir ağın püskülleri takılı kalmış. Suya vurmuş sarı yüzdürücüdeyse tekneye bağlı olmayan uzun bir ip var. Akıntı ipe vurdukça yüzdürücü biraz daha dışarı kayıyor.",
        "opts": [
          {
            "label": "Ahşap kazıkların başında bekle, ağı kontrol etmeye gelecek birini gözle",
            "out": "Sular çekilirken lagünün ağzına küçük bir balıkçı kayığı yanaşıyor. Kayıktaki kişi önce ağına, sonra kazıkların yanına bakıyor."
          },
          {
            "label": "Yüzdürücüyü karaya al, kayalık çıkıntının ucunda görünür tut",
            "out": "İpin son kısmı sudan çıkınca sarı yüzdürücüyü kayalığın üstüne taşıyabiliyorsun. Denize bakan taraftan rahatça görülüyor."
          }
        ]
      },
      "bba": {
        "text": "Çekeğin yanındaki ipi ve suya düşmüş küçük bir metal feneri görüyorsun. Ahşabın yeni kırılan yerleri hâlâ açık renkte. Koyun öte ucunda, kapısının üzerine kabuk dizilmiş alçak bir balıkçı yapısı var.",
        "opts": [
          {
            "label": "Eski çekekte kal, gelip geçeni görebilmek için açıkta bekle",
            "out": "Feneri suyun kıyısından alıp kuru ahşabın üstüne bırakıyorsun. Açık koydan yaklaşan ilk teknenin burnu görünmeye başlıyor."
          },
          {
            "label": "Koyun öte ucundaki balıkçı yapısına git",
            "out": "Açık pencerenin içinde katlanmış bir battaniye ve dünden kalma közleri olan bir ocak görüyorsun."
          }
        ]
      },
      "bbb": {
        "text": "Beyaz parıltı aynı aralıkta tekrarlanıyor. Bir deniz feneri olabilir; aşağı inersen sahanlıkla kıyı arasında geri çıkması zor bir boğaz var. Sabah açıkta bir tekne geçerse seni görebileceği tek yer bu kayalık çıkıntı.",
        "opts": [
          {
            "label": "Geceyi sahanlıkta geçir, sabah açık sudan geçecek teknelere işaret et",
            "out": "İlk ışıkta aşağıdaki açık su mavileşiyor. Düz kayaya dizdiğin koyu taşlar üstten daha net seçiliyor."
          },
          {
            "label": "Parıltının yerini aklında tut, gün doğunca koyu izleyerek feneri ara",
            "out": "Sabah aşağı inerken parıltının geldiği tarafta, adanın burnuna yapılmış beyaz feneri seçiyorsun."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Dumanı Gören Tekne",
        "place": "Dumanlı kayalık kıyı",
        "scene": "Servis motoru kayalığın rüzgâr almayan tarafına yanaşıyor. Başındaki görevli yukarıyı gösterip «Dumanı gemiden gördük» diye bağırıyor. Cevaben elini indirip geride bıraktığın sığda bağlı sandala bakıyorsun."
      },
      "aaab": {
        "title": "Tekneye Açılan Bir Yol",
        "place": "Geniş kumsalın sığ ucu",
        "scene": "Tekne koyu taşa doğru dönerken iki kolunla güvenli açıklığı işaret ediyorsun. Sana uzatılan ip kumsalda ıslak bir çizgi bırakıyor; motor, ilk kez ayağının değdiği sığ sudan geri dönüyor."
      },
      "aaba": {
        "title": "Güneşteki Kıvılcım",
        "place": "Kayalık işaret noktası",
        "scene": "Kapağı son kez oynattığında küreklerden biri havaya kalkıyor. Teknedekiler seni gördüklerini göstermek için beyaz bir bez sallıyor. Kapağı dizlerinin üstüne indiriyorsun; artık parıltıya ihtiyacın yok."
      },
      "aabb": {
        "title": "SOS'ta Buluşma",
        "place": "Taş SOS işareti, kumsal",
        "scene": "Küreklerin sesi işaretin önünde kesiliyor. Bir gemici, koyu taşların üzerinden geçmeden yanına dolaşıyor. Güneş işaretini fark eden tekneye nerede buluşacağını bu kez kumsaldaki harfler gösteriyor."
      },
      "abaa": {
        "title": "Turuncu Nokta",
        "place": "Kuru kumsal, SOS taşları",
        "scene": "Bir balıkçı teknesi önce turuncu şamandıranın hizasında yavaşlıyor. Gemicinin gözü şamandıradan SOS taşlarına, oradan sana gidiyor. Barınaktaki eşyalarını alıp tekneye gelirken kullandığın işareti kumsalda bırakıyorsun."
      },
      "abab": {
        "title": "Adada Bir Sabah Daha",
        "place": "Kaynak oluğu ve barınak",
        "scene": "Kaynak oluğunun çevresi tuz kokmuyor. Boş şişeni alıp barınakla suyun arasındaki yolu öğreniyorsun. Motor bir daha duyulmuyor; kurtulmadın ama SOS işareti ayakta ve bir sonraki yağmuru açıkta geçirmeyeceksin."
      },
      "abba": {
        "title": "Vadinin Getirdiği Şans",
        "place": "Meyveli vadinin kıyı çıkışı",
        "scene": "Çakmağı yerden aldığın sırada vadinin öbür ucunda birinin sepetini yere bıraktığını görüyorsun. Buraya meyve toplamaya gelen komşu ada sakini seni dinliyor ve kıyıya inerken sandığının olduğu yeri sormak için yolunu değiştiriyor."
      },
      "abbb": {
        "title": "Barınağın Işığı",
        "place": "Tahtadan kıyı barınağı",
        "scene": "Kapalı sandığın başında uyandığında barınağın girişini aydınlatan bir el feneri görüyorsun. Önceki gün motorunu duyduğun balıkçı, rüzgâr dinince koya geri dönmüş. İpi ve suyu sakladığın sandık ayağının dibinde; bu kez onu yalnız bırakmıyorsun."
      },
      "baaa": {
        "title": "Ağların Kuruduğu Yer",
        "place": "Kurutma çardağı",
        "scene": "Tuzlu rüzgâr oltalık sırıkların ucundaki ağı sallıyor. Çardağın sahibi kıyıya yanaşıp seni orada görünce elinden tasını düşürüyor. Oluk, yalnızca suya değil, adaya düzenli uğrayan birine de çıkmış oluyor."
      },
      "baab": {
        "title": "Branda Altındaki Ekip",
        "place": "Araştırma kumsalı",
        "scene": "Brandanın yanında otururken tepeden iki araştırmacı iniyor. Biri çantasındaki telsizi çıkarıp açıkta onları bekleyen botu çağırıyor. Derenin kıyısındaki gölcüğü haritalarında işaretleyip seni de dönüşe alıyorlar."
      },
      "baba": {
        "title": "Ağın Sahibine Denk Geldin",
        "place": "Korunaklı koyun ağ kazıkları",
        "scene": "Balıkçı kazıklara yanaşırken ağın püsküllerini eliyle yokluyor. Sana yönelip açılmış avucunu görünce küreği bırakıyor ve kayığı sabitliyor. Onu adaya getiren kendi ağı; seni gördüğü yer de beklediğin kazıkların yanı."
      },
      "babb": {
        "title": "Sarı Şamandıra",
        "place": "Koy ağzındaki kayalık çıkıntı",
        "scene": "Kayaların üstündeki sarı renk, koyu gölgelerin içinde açıkça seçiliyor. Geçen kıyı devriyesi hızını kesip önce yüzdürücüyü, sonra hemen yanındaki seni görüyor. Çıkıntıya yanaşamadıkları için sana koyun içinden dolaşıyorlar."
      },
      "bbaa": {
        "title": "Çekekte Bir Ayak Sesi",
        "place": "Ahşap çekek",
        "scene": "Bir tahta inliyor: koya giren kayık burnunu çekeğe değdirmiş. İçindeki adam kıyıda duran metal feneri görüp halatı atıyor. Ağını almaya gelen bu tekneyle adadan ayrılabileceğini nihayet anlıyorsun."
      },
      "bbab": {
        "title": "Közleri Sönmemiş Ev",
        "place": "Koydaki balıkçı yapısı",
        "scene": "Kapıya dokunduğunda içeriden bir sandalye çekiliyor. Ocağının başındaki balıkçı önce ıslak gömleğine bakıyor, sonra kuru battaniyeyi uzatıyor. Gölcüye inmeden önce burada dinlenip onunla ilk sabah teknesini bekliyorsun."
      },
      "bbba": {
        "title": "Yüksek Kaya, Açık Deniz",
        "place": "Ufka bakan kaya sahanlığı",
        "scene": "Bir gezi teknesinin güvertesindeki biri koyu taşları fark edip dürbününü yukarı kaldırıyor. Sen çıkıntının ucundan iki kolunu açınca tekne kıyıyı dolaşıp daha güvenli bir yer arıyor. Gece kalmayı seçtiğin yükseklik bu sabah seni görünür kılıyor."
      },
      "bbbb": {
        "title": "Fenerin Kapısı",
        "place": "Beyaz burun feneri",
        "scene": "Kayaların arasından çıkınca akşam gördüğün üç parıltının kaynağını buluyorsun. Fenerin küçük kapısında bakım yapan görevli seni içeri alıp kıyıya telsizle haber veriyor. Sabah yürümeyi seçtiğin hat, denizde kaybolmadan yardım istemeni sağlıyor."
      }
    },
    "version": 1
  },
  "hazine": {
    "nodes": {
      "": {
        "text": "Sahildeki eski fener kararmak üzere. Dedenin haritasındaki kırmızı çarpı tam burada. Kilitli kapının yanında kırık pencere var; bekçinin kulübesinde ise ışık yanıyor.",
        "opts": [
          {
            "label": "Kırık pencereden içeri gir",
            "out": "Tozlu duvarda, seninkinden daha yeni bir harita asılı. Çarpı, sığdaki bir batığı işaret ediyor.",
            "art": "hazine-1-a"
          },
          {
            "label": "Bekçinin kulübesine git, izin iste",
            "out": "Bekçi sana çay uzatıyor. Dedenin adını duyunca gülümseyip eski bir çekmeceyi açıyor.",
            "art": "hazine-1-b"
          }
        ]
      },
      "a": {
        "text": "İkinci haritanın köşesinde “yalnızca düşük su” yazıyor. Fenerden rıhtıma indiğinde deniz henüz çekilmemiş.",
        "opts": [
          {
            "label": "Balıkçıdan tekne ve ekipman kirala",
            "out": "Balıkçı seni bekleyeceğini söylüyor. Tekneye ekipman alınırken sığlığın sınırını gösteriyor.",
            "art": "hazine-2-a"
          },
          {
            "label": "Deniz çekilince sığlığı şnorkelle gözle",
            "out": "Güneş alçalırken su berraklaşıyor; yüzeyden batığın güvertesini ve kıç tarafındaki siyah demiri seçiyorsun.",
            "art": "hazine-2-b"
          }
        ]
      },
      "b": {
        "text": "Çekmeceden katlı bir karalama ve eski bir fotoğraf çıkıyor. Bekçi, bu izleri dedenle birlikte aradığını ama karanlık çöktüğü için geri döndüklerini anlatıyor.",
        "opts": [
          {
            "label": "Bekçinin anılarını kulübede kayda al",
            "out": "Halat işaretlerinin bir yükü değil, fenerin eski ikmal rotasını anlattığını öğreniyorsun."
          },
          {
            "label": "Fotoğrafı al, bekçiyle fenerin terasına çık",
            "out": "Bekçi anahtarı çıkarıyor. Fotoğrafı aynı açıya tutunca bugünkü kıyıda iki yapının yeri belli oluyor."
          }
        ]
      },
      "aa": {
        "text": "Tekne sabit. Su altındaki kasanın yanında, kayalığa açılan kemerden yansıyan yeşil ışık görülüyor. Yardımcın kasanın bağlandığı halatın yeni olduğunu fark ediyor.",
        "opts": [
          {
            "label": "Kemerli oyuğu dışarıdan görüntüle",
            "out": "Suyun yüzeyinden çektiğin kayıtta, parıltının ardında yapıya işlenmiş bir tarih beliriyor.",
            "art": "hazine-3-a"
          },
          {
            "label": "Kasayı oynatmadan üstündeki işareti kayda al",
            "out": "Birlikte eğilip fotoğraf çekiyorsunuz. Kasadaki işaret, haritada feneri çevreleyen halkanın aynısı."
          }
        ]
      },
      "ab": {
        "text": "Sığlıkta artık yalnızca şnorkelin ve haritan var. Batığın yanında bir kürek sesi duyuluyor; küçük tekne kıyıda, yardımcısı yok.",
        "opts": [
          {
            "label": "Kıyıdan eski taş basamakları say",
            "out": "Saydığın on iki basamak, haritadaki küçük çentiklerin sayısıyla örtüşüyor."
          },
          {
            "label": "Fenerin iki ışık izini karşı kıyıdan fotoğrafla",
            "out": "Kıyıya dönüp çektiğin karelerde suda yansıyan iki çizginin kesiştiği nokta ortaya çıkıyor."
          }
        ]
      },
      "ba": {
        "text": "Bekçinin kaydında yükçülerin eskiden bir bakır çan taşıdığı geçiyor. İstediğin kadar soru sorabilirsin ama kulübedeki kayıt cihazının pili bitiyor.",
        "opts": [
          {
            "label": "Rotayı bekçiyle kâğıda geçir",
            "out": "Bekçi üç koyu farklı kalemle gösteriyor. En küçük koyun yanında “dönüş” yazıyor."
          },
          {
            "label": "Rıhtımdaki eski kapı numaralarını onunla karşılaştır",
            "out": "Kapılardaki işaretlerin harita ölçeği olmadığını, yüklerin hangi ailenin olduğunu gösterdiğini anlıyorsun."
          }
        ]
      },
      "bb": {
        "text": "Fener terasındaki açı, fotoğraftaki küçük yapının bir depo olduğunu gösteriyor. Yan duvarda kullanılmayan bir su sarnıcının giriş levhası var.",
        "opts": [
          {
            "label": "Eski depoyu dışarıdan fotoğraflayıp adresini not al",
            "out": "Eski fotoğraftaki saçak, depodakiyle birebir örtüşüyor. Kapıda restorasyon ekibinin telefonu yazıyor."
          },
          {
            "label": "Teras taşındaki işareti bekçiye göster",
            "out": "Bekçi bunun sarnıç değil, fenerin yağını koruyan eski bir mahzen işareti olduğunu söylüyor."
          }
        ]
      },
      "aaa": {
        "text": "Kemer kaydındaki tarih belirgin. Rıhtımda takım elbiseli biri görüntüyü satın almak istiyor; kayıtta hassas konumu açık eden bir kadraj var.",
        "opts": [
          {
            "label": "Ham kaydı satmadan müzeye ver",
            "out": "Müze görevlisi görüntünün orijinalini alıp içindeki konum bilgisini kapalı tutacağını söylüyor."
          },
          {
            "label": "Gazeteye konumu gizlenmiş bir kareyle öyküyü ver",
            "out": "Muhabir, feneri gösteren güvenli kareyi kullanmayı ve koyun adını yayımlamamayı kabul ediyor."
          }
        ]
      },
      "aab": {
        "text": "Kasaya dokunmadan dönüyorsun. Fotoğrafın üzerinde hem simge hem de halatta yeni bir düğüm var. İskelede müzeye giden ekip ve fotoğrafı isteyen liman arşivcisi bekliyor.",
        "opts": [
          {
            "label": "Kasadaki simgeyi müzenin arşivinde karşılaştır",
            "out": "Arşivci ekranı çeviriyor: aynı simge, fener mühürlerinde üç kez geçiyor."
          },
          {
            "label": "Kasanın yeni halatını görevlilere bildir",
            "out": "Liman görevlisi fotoğrafın saatini not alıyor; kasanın bulunduğu noktayı halka açık listesine yazmıyor."
          }
        ]
      },
      "aba": {
        "text": "On iki taş adımı haritaya aktardın. Son adım suya değiyor; gelgit dönüyor, sahilde bir müze teknisyeni ölçü alıyor.",
        "opts": [
          {
            "label": "Çentik ölçüsünü teknisyene teslim et",
            "out": "Teknisyen eski ve yeni kıyı planını üst üste koyuyor. Merdivenin sonu aslında eski rıhtım çizgisiymiş."
          },
          {
            "label": "Aynı basamakları ertesi gün güvenli kıyıdan belgelemeye karar ver",
            "out": "Haritayı ıslatmadan sarıyorsun. Yükselen su, az önce gördüğün basamakları tek tek örtüyor."
          }
        ]
      },
      "abb": {
        "text": "Işık çizgilerinin kesişimini buldun. Yerini yalnız başına açığa çıkarmak yerine hangi fotoğrafı kalıcı kayıt yapacağına karar vermen gerekiyor.",
        "opts": [
          {
            "label": "İki kareyi yan yana koyup bekçinin adını yaz",
            "out": "Bekçi kendi eski fenerinin ışıklarını görünce bunun iki işaret fenerinin ortak sinyali olduğunu doğruluyor."
          },
          {
            "label": "Sadece kesişimi gösteren görüntüyü kapalı müze kaydına bırak",
            "out": "Görevli paftaya “konum halka kapalı” notu ekliyor; fotoğrafın hikâyesini başlığın altına yazıyor."
          }
        ]
      },
      "baa": {
        "text": "Kâğıttaki “dönüş” sözcüğü bir kıyı rotasına işaret ediyor. Bekçi rota defterine kendi adının geçmesini istemiyor.",
        "opts": [
          {
            "label": "Çizimi bağışlarken bekçinin adını sakla",
            "out": "Görevli çizimin altına “yerel tanıklık, kimlik gizli” kaydını düşüyor."
          },
          {
            "label": "Çizimin kopyasını kulübede bırak ve aslı sende kalsın",
            "out": "Bekçi kopyayı yıllardır boş duran çerçeveye koyuyor; kendi küçük kayıt odası oluyor."
          }
        ]
      },
      "bab": {
        "text": "Kapıdaki aile simgelerinden birini dedenin defterinde de görmüştün. Mahalle derneği arşivde aynı kapının eski kaydını saklıyor.",
        "opts": [
          {
            "label": "Kapı kaydını mahalle arşivine bağla",
            "out": "Arşivin rafında dedenin soyadı, bir yük teslim fişinde ilk kez yazıyla karşına çıkıyor."
          },
          {
            "label": "Kapı sahibinden simgenin hikâyesini dinle",
            "out": "Kapı açılıyor; ev sahibi, aynı simgenin evin bakır çanına da işlendiğini söylüyor."
          }
        ]
      },
      "bba": {
        "text": "Depo dışarıdan eski fotoğrafla uyumlu. Restorasyon ekibi yapıyı yarın kontrol edecek; fotoğrafı herkese yaymadan nasıl paylaşabilirsin?",
        "opts": [
          {
            "label": "Eski ve yeni fotoğrafı gizli dosya olarak ekibe ilet",
            "out": "Mimar iki saçak çizgisini çakıştırıp yarınki açıklamaya tarihi yapının korunması notunu alıyor."
          },
          {
            "label": "Bekçiyle beraber aile albümüne iki açıyı da koy",
            "out": "Bekçi fotoğrafı zarfa koyup, dedenin çektiği siyah beyaz karenin yanına yeni bir yer açıyor."
          }
        ]
      },
      "bbb": {
        "text": "Yağ mahzeninin işaretini ancak terastaki taşın aşınmış yüzünde okuyabiliyorsun. Bekçi o taşı yıllardır temizlemeden bırakmış.",
        "opts": [
          {
            "label": "İşareti kazımadan gün ışığıyla belgeye dönüştür",
            "out": "Güneş taşın kenarından sıyrılınca çizgiler çıkıyor. Temizlemeden alınan kare, işaretin ilk düzgün kaydı oluyor."
          },
          {
            "label": "Fenerin eski bakım defterinde işareti ara",
            "out": "Defterin son sayfasındaki çizim, taşta kaybolmuş bir ikinci halkayı da gösteriyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Kemerin Tarihi",
        "place": "Müzenin kayıt odası",
        "scene": "Fotoğraf ekranda ağır ağır büyüyor. Parıltı geriye çekilince tarih okunuyor; görevli arşiv dosyasına yeni bir satır açıyor. Sen kıyıyı işaret eden haritayı kapatıyorsun."
      },
      "aaab": {
        "title": "Kıyının Haberi",
        "place": "Rıhtım gazetesi",
        "scene": "Sabah, gazetenin kapağında eski fener ve haritanın güvenli bir köşesi var. Balıkçı kahvesinde insanlar senin koyun nerede olduğunu anlamadan keşfi konuşuyor.",
        "art": "hazine-4-b"
      },
      "aaba": {
        "title": "Eski Mühür",
        "place": "Müzenin mühür arşivi",
        "scene": "Arşivci bir çekmeceden küçük bir mühür çıkarıyor. Fotoğraftaki halkayı metalde görünce, batıktaki kasanın neden burada olduğunu ilk kez anlıyorsun."
      },
      "aabb": {
        "title": "Korunan Kasa",
        "place": "Liman görevlisinin odası",
        "scene": "Islak halatın fotoğrafı panoya asılıyor. Görevli kıyı ekibine bir işaret gönderirken camın öbür yanında akıntı, aydınlanan iskeleye sessizce vuruyor."
      },
      "abaa": {
        "title": "Suyun Eski Sınırı",
        "place": "Taş rıhtımın başı",
        "scene": "Teknisyen yeni planı eski kâğıdın üzerine koyuyor. On iki adım, bir iskele ucuna dönüşüyor; o çizginin hemen altında dedeninkiyle aynı çarpı görülüyor."
      },
      "abab": {
        "title": "Ertesi Gelgit",
        "place": "Taş merdivenin üst başı",
        "scene": "Son iki basamak suya karışıyor. Haritayı cebine koyup çekiliyorsun; ertesi sabah güvenli yerden çekeceğin kareyi artık tam biliyorsun."
      },
      "abba": {
        "title": "Çift Işık",
        "place": "Bekçinin kulübesi",
        "scene": "Bekçi fotoğrafları aynı boyda kesip yan yana koyuyor. Pencereden gelen gerçek ışık masadaki iki çizginin ucuna düşünce iki eski fener bir kez daha buluşuyor."
      },
      "abbb": {
        "title": "Saklı Kesişim",
        "place": "Müzenin kapalı arşivi",
        "scene": "Dosya çekmecede kapanırken görevli kapağına “İki ışığın kesişimi” yazıyor. Fener fotoğrafı dışarıda kalıyor; kesişimin adresi değil."
      },
      "baaa": {
        "title": "Adsız Tanık",
        "place": "Müze kayıt masası",
        "scene": "Görevli ilk kaydı oynatıyor, sonra bekçinin adının duyulduğu kısmı halka açık kopyadan çıkarıyor. Çekmecenin kâğıt kokusu arasında rota güvenle dosyaya giriyor."
      },
      "baab": {
        "title": "Kulübenin Duvarı",
        "place": "Fener bekçisinin kulübesi",
        "scene": "Bekçi duvara küçük bir çivi çakıyor. Çay buharı dağılırken kopya harita eğri bir çerçevede asılı kalıyor; aslı senin çantanda evine dönüyor."
      },
      "baba": {
        "title": "Teslim Fişi",
        "place": "Mahalle arşivi",
        "scene": "Arşivci sarı fişi sana çeviriyor. Dedenin soyadının altında bir çan ve tek bir kış tarihi var. Parmakların kâğıda değmeden bir süre aynı satırda bekliyorsun."
      },
      "babb": {
        "title": "Bakır Çan",
        "place": "Rıhtım sokağındaki ev",
        "scene": "Ev sahibi kapı arkasındaki çana bir kez dokunuyor. Kısa ses sokakta dolaşırken kapıdaki işaretin yıllarca neden hiç silinmediğini öğreniyorsun."
      },
      "bbaa": {
        "title": "Depo Yerinde Kalıyor",
        "place": "Eski kıyı deposu",
        "scene": "Ertesi sabah mimar işçilerin çizdiği söküm işaretini silip kapıya yeni bir etiket asıyor. Fotoğrafları iskele duvarına dayayıp aynı saçağa bir kez daha bakıyorsun."
      },
      "bbab": {
        "title": "Aynı Pencere",
        "place": "Fenerin aile albümü masası",
        "scene": "Yeni fotoğraf eski karenin yanına oturuyor. Albüm kapanmadan önce iki farklı senenin aynı taş pencerede buluştuğu görülüyor."
      },
      "bbba": {
        "title": "Gün Işığının Kaydı",
        "place": "Fener terası",
        "scene": "Güneş bir an taşın oyuklarını ince çizgilerle aydınlatıyor. Deklanşöre basıp bekçiye ekranı uzatıyorsun. Taşa hiç dokunmadan işaretin bütün hatları kayda geçiyor."
      },
      "bbbb": {
        "title": "Eksik Halka",
        "place": "Fenerin bakım masası",
        "scene": "Eski defter açılınca taşta eksik olan ikinci halka kâğıtta beliriyor. Bekçi, gözlüğünü yukarı itip “Deden de bunu aramıştı” diyor."
      }
    },
    "version": 1
  },
  "kosk": {
    "nodes": {
      "": {
        "text": "Köşkün giriş kapısı rüzgârla aralanıyor. Arkadaşlarına burada sabahlayacağını söyledin. İçeriden üç piyano notası geliyor; fenerin yalnız giriş duvarına kadar vuruyor.",
        "opts": [
          {
            "label": "Sesin geldiği salona gir",
            "out": "Piyano tuşlarına sırayla basan bir kara kedi var. Seni görünce klavyeden inip açık koridora kaçıyor.",
            "art": "kosk-1-a"
          },
          {
            "label": "Girişte kal, fenerle duvarı incele",
            "out": "Fotoğrafların hepsinde aynı kadın var; bazısında genç, bazısında saçları bembeyaz.",
            "art": "kosk-1-b"
          }
        ]
      },
      "a": {
        "text": "Kedinin kuyruğu piyano salonundan çıkan koridorun ucunda kayboluyor. İçeride bir gramofon plak kılıfı yerde, merdiven tarafında ise ahşap gıcırdıyor.",
        "opts": [
          {
            "label": "Koridorda kediyi takip et",
            "out": "Kedi kapısı yarım açık kömürlükte durup üzeri örtülü küçük bir kapıya bakıyor."
          },
          {
            "label": "Yerdeki kılıfı lambanın altına taşı",
            "out": "Üzerindeki eski fotoğrafta bir piyanist var. Arkasında aynı üç nota elle yazılmış."
          }
        ]
      },
      "b": {
        "text": "Fotoğraflardan birinin çerçevesinde “Sevda” yazıyor. Üst katta tahta gıcırdıyor. Çürük ana merdivenin altında küçük bir servis zili ve ona bağlı ip var.",
        "opts": [
          {
            "label": "Aşağıdan seslen: “Kim var orada?”",
            "out": "Gıcırtı bitiyor; üst kattaki bir kapı kimse görünmeden kapanıyor.",
            "art": "kosk-2-a"
          },
          {
            "label": "Servis zilini bir kere çek, yerinde kal",
            "out": "Duvardan ince bir ses çıkıyor; alt koridordaki camın arkasında bir fener yanıyor."
          }
        ]
      },
      "aa": {
        "text": "Kömürlükteki küçük kapı kedinin sığabileceği kadar açık. Önünde birkaç tüy ve üst kata uzanan, üzerinde temiz ayak izleri olan servis basamakları var.",
        "opts": [
          {
            "label": "Kedi için kömürlük kapısını açık tut",
            "out": "Kedi içeriden çıkıp köşeye kıvrılıyor. Açılan kapının ardındaki eski mama kâsesi yeni doldurulmuş."
          },
          {
            "label": "Temiz servis basamaklarından üst sahanlığa çık",
            "out": "Sahanlığa vardığında kilitli bir odanın önünde koyu renkli bir anahtar buluyorsun."
          }
        ]
      },
      "ab": {
        "text": "Plak kılıfındaki üç nota piyanodan duydukların. Kılıfın içinden dışarı doğru katlanmış bir program ve kenarda küçük bir mektup çıkıyor.",
        "opts": [
          {
            "label": "Programı salondaki boş nota sehpasına koy",
            "out": "Programda bir tarih ve son parça var. Kedi sehpaya sürtününce uzun süredir açılmayan ikinci sayfa ortaya çıkıyor."
          },
          {
            "label": "Mektubu açmadan üstündeki soyadına bak",
            "out": "Alıcı, programdaki piyanistle aynı soyadı taşıyor. Zarfın arkasında köşkün misafir defteri numarası yazıyor."
          }
        ]
      },
      "ba": {
        "text": "Üst kapı kapanınca duvardaki bir çerçeve titriyor. Çerçeve eğilirken arka yüzündeki kısa yazı görünür oluyor. İlerideki camdan avlu seçiliyor.",
        "opts": [
          {
            "label": "Çerçeveyi indirmeden arkadaki yazıyı oku",
            "out": "“Bahçe odası, ilk resital” yazıyor. Fotoğraftaki pencerenin kemeri, avlu camından görülenle aynı."
          },
          {
            "label": "Girişten ayrılmadan avluya göz at",
            "out": "Kemerli odanın camında bir perde kıpırdıyor; sonra içerde soluk bir lamba yanıyor."
          }
        ]
      },
      "bb": {
        "text": "Camın arkasındaki fener bir süre sabit duruyor. Servis koridoru avluya ve mutfağa ayrılıyor; dipte bir kaşık tabağa vuruyor.",
        "opts": [
          {
            "label": "Feneri izleyip aydınlık mutfak eşiğine git",
            "out": "Mutfakta yaşlı bekçi var. Çayı taşırmamak için kaşığı kenara çekip sana dönüyor."
          },
          {
            "label": "Avluya çıkıp giriş kapısını aralık bırak",
            "out": "Köşke geri dönmek için yolu açık tutuyorsun. Avludaki upuzun gölge, dama çıkmış bir teleskobun ayağına ait."
          }
        ]
      },
      "aaa": {
        "text": "Kedi boşluğa doğru bakmayı bırakıp tertemiz kâsenin yanında oturuyor. Alt koridordan adım sesleri tekrar geliyor; bu kez sesler kediyi ürkütmüyor.",
        "opts": [
          {
            "label": "Mama kâsesinin yanında bir süre bekle",
            "out": "Yaşlı bekçi kâseyi doldurmak için geliyor. Kedinin geceleri tuşlara çıkıp kendisini de uyandırdığını anlatıyor."
          },
          {
            "label": "Kediyi rahatsız etmeden girişte günün doğmasını izle",
            "out": "Kedi seni girişe kadar takip edip pencerenin altında yatıyor. Gölgeler yavaş yavaş kısalıyor."
          }
        ]
      },
      "aab": {
        "text": "Anahtar, sahanlıktaki kilide uyuyor. Kapının ardından dağılmış bir plak sesi geliyor; yan odanın kapısı zaten aralık.",
        "opts": [
          {
            "label": "Anahtarla odayı aç",
            "out": "İçeride eski mektuplar ve yavaş dönen bir gramofon var. Sesin nereden geldiği artık belli.",
            "art": "kosk-3-a"
          },
          {
            "label": "Anahtarı cebine koy, bu kapıyı açma",
            "out": "Kilit olduğu gibi kalıyor. Uzakta gıcırdayan tahta sesi azaldıkça misafir odasına geri dönüyorsun.",
            "art": "kosk-3-b"
          }
        ]
      },
      "aba": {
        "text": "Programın ikinci sayfasında ilk parçanın adı çizilip “Sevda’nın üç notası” yazılmış. Boş salonda piyanonun kapağı açık.",
        "opts": [
          {
            "label": "Üç notayı usulca tekrar et",
            "out": "Son notadan sonra odanın ahşabı uzun süre titreşiyor; merdivende değil, kuyruklu piyanonun gövdesinde yankı var."
          },
          {
            "label": "Nota yaprağını şeffaf kılıfa geri koy",
            "out": "Toza dokunmadan yaprağı koruyorsun. Sabah bekçi geldiğinde programı ilk hâliyle görüyor."
          }
        ]
      },
      "abb": {
        "text": "Zarf 23 numaralı misafire ait. Misafir defteri salondaki mermer masada. Zarfı açmadan adını kayda bağlayabilirsin.",
        "opts": [
          {
            "label": "Misafir defterinde 23 numarayı bul",
            "out": "İmza, girişteki fotoğrafların ve programdaki “Sevda”nın aynı kişiye ait olduğunu gösteriyor."
          },
          {
            "label": "Mektubu bekçi için defterin yanında bırak",
            "out": "Zarfı kapalı hâlde masaya koyuyorsun. Bekçi geldiğinde üstündeki soyadını hemen tanıyor."
          }
        ]
      },
      "baa": {
        "text": "Bahçe odasındaki kemerin aynısını buldun. Avluya bakan kapı içeriden kilitli; girişteki fotoğrafın açıdan bir kopyası alınabilir.",
        "opts": [
          {
            "label": "Aynı kemeri perdeden yansıyan ışıkta karşılaştır",
            "out": "Feneri indirince fotoğraftaki kadının durduğu çizgi, avlunun taşlarına tam oturuyor."
          },
          {
            "label": "Fotoğrafı çerçeveye geri çevirip sahibine not bırak",
            "out": "Kenarına hiçbir şey yapıştırmadan bir kâğıda sadece “Bahçe odası bulundu” yazıyorsun."
          }
        ]
      },
      "bab": {
        "text": "Avlu perdesi bir kez daha kıpırdıyor. Karşı camda, lambanın hemen yanında bir taş duvar ve kuru bir yaprak yığını var.",
        "opts": [
          {
            "label": "Pencereyi eşiği geçmeden iki açıdan izle",
            "out": "İkinci açıda perdeyi üfleyen havalandırma boşluğunu görüyorsun. Arkada insan gölgesi yok."
          },
          {
            "label": "Lambanın yanmasını bekleyip saati not et",
            "out": "Aynı dakikada lamba tekrar yanınca otomatik zamanlayıcıyı fark ediyorsun."
          }
        ]
      },
      "bba": {
        "text": "Bekçi çayını alıp pencereden dama bakıyor. Sana ister istemez köşkün eski müzik gecelerini açıyor; masanın alt rafında açık bir aile albümü var.",
        "opts": [
          {
            "label": "Çayı kabul edip müzik gecesini dinle",
            "out": "Sevda’nın burada her cuma çaldığını, gramofonun onun prova kaydı olduğunu öğreniyorsun."
          },
          {
            "label": "İzin alıp albümde fotoğrafların yaş sıralamasını bul",
            "out": "Albümde ilk fotoğrafın tarihi yazıyor. Genç ve yaşlı Sevda fotoğrafları böylece doğru sıraya giriyor."
          }
        ]
      },
      "bbb": {
        "text": "Damdaki gölgenin teleskoba ait olduğunu fark ettin. Avlunun bir ucunda sağlam dış merdiven var; giriş kapısı hâlâ aralık.",
        "opts": [
          {
            "label": "Sağlam dış merdivenden çıkıp bekçiye damda katıl",
            "out": "Damdaki bekçi teleskobun arkasından çekilip sana yer açıyor.",
            "art": "kosk-4-b"
          },
          {
            "label": "Dama çıkmadan avludan aynı yıldıza bak",
            "out": "Bekçinin gösterdiği doğrultuyu izliyorsun. Aynı yıldızı avlu duvarının üzerindeki açıklıkta buluyorsun."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Gece Vardiyası",
        "place": "Kömürlük eşiği",
        "scene": "Bekçi seramik kâseyi yere bırakınca kedi hiç tereddüt etmeden yanına gidiyor. Bekçi kapıyı senin açık bıraktığın aralıkta tutuyor; yukarıdaki gıcırtı bir daha geldiğinde ikiniz de yerinizden kalkmıyorsunuz."
      },
      "aaab": {
        "title": "Penceredeki İlk Işık",
        "place": "Köşkün giriş salonu",
        "scene": "İlk ışık tahta zeminde ince bir yol açıyor. Kedi o aydınlıkta uyumaya devam ediyor; arkadaşlarına kapıyı açtığında gösterdiğin tek şey sabahın içeri vurduğu an oluyor.",
        "art": "kosk-4-a"
      },
      "aaba": {
        "title": "Çalan Mektuplar",
        "place": "Sahanlıktaki müzik odası",
        "scene": "Gramofonun plak sesi ansızın cızırdıyor. İğne durunca üstteki mektupta şarkının tarihi kalıyor. Kapıyı kapatırken bir notanın odadaki yokluğunu ilk kez duyuyorsun."
      },
      "aabb": {
        "title": "Kapalı Kalan Oda",
        "place": "Üst kat misafir odası",
        "scene": "Anahtarı çıkıştaki güvenli anahtarlığa asıp misafir odasının kapısını çekiyorsun. Kilitli odadan cızırtı bir kez daha geliyor. Bu kez odanın sınırını bozmadan bekliyorsun."
      },
      "abaa": {
        "title": "Üç Notanın Yankısı",
        "place": "Piyano salonu",
        "scene": "Üçüncü nota bittiğinde elin tuştan kalkıyor ama ses sürüyor. Avize değil, piyanonun kendi gövdesi çok hafif titreşiyor. Son titreşim sönünce salon ilk kez gerçekten sessiz."
      },
      "abab": {
        "title": "Sayfa Yerine Döndü",
        "place": "Nota sehpasının önü",
        "scene": "Bekçi sabah sayfayı parmak uçlarıyla kaldırıyor. Kâğıdın yırtığını görünce onu yerinden oynatmadığın için sana teşekkür ediyor. Sen tek bir notayı bile değiştirmeden gecenin izini korudun."
      },
      "abba": {
        "title": "Yirmi Üç Numaralı Misafir",
        "place": "Mermer misafir masası",
        "scene": "Defterde 23’ün yanındaki imza biraz dağılmış. Feneri yana çevirince soyadının ilk harfi netleşiyor. Zarfı açmadan fotoğraftaki piyanisti bulduğun an bu."
      },
      "abbb": {
        "title": "Kapalı Mektup",
        "place": "Giriş salonundaki defter",
        "scene": "Bekçi zarfı lambaya doğru kaldırıp mührün sağlam olduğunu görüyor. “Bunu uzun zamandır arıyordum” diyor. Zarfı açmaya tenezzül etmeden içeriye götürüyor."
      },
      "baaa": {
        "title": "Fotoğrafın Açısı",
        "place": "Avlu kemeri",
        "scene": "Telefonu fotoğrafın açısında tutunca kemer iki görüntüde de tam aynı yerde beliriyor. Gerideki zemin çizgisi Sevda’nın resital öncesi hangi kapıda durduğunu gösteriyor."
      },
      "baab": {
        "title": "Bahçe Odası Bulundu",
        "place": "Girişteki fotoğraf duvarı",
        "scene": "Çerçeveyi düzeltip notu masaya bırakıyorsun. Bekçi sabah onu okuyunca eski fotoğrafın yanına avlu anahtarını koyuyor; odaya bu kez bir davetle gidilebilecek."
      },
      "baba": {
        "title": "Havanın Gölgesi",
        "place": "Avlu camının yanı",
        "scene": "Bir esinti boşluktan giriyor, perde baştan sona geriliyor. Aynı gölge tekrar oluşunca feneri söndürüp hareketi çıplak gözle izliyorsun. Gizem kendi kendine açılıyor."
      },
      "babb": {
        "title": "Bir Dakika Arayla",
        "place": "Avlunun ışıklı penceresi",
        "scene": "Dakikanın son saniyesinde lamba tam vaktinde yanıyor. Küçük, beyaz zamanlayıcıda bir gösterge dönüyor. Köşkün korkutucu saati sonunda anlaşılır bir saate dönüşüyor."
      },
      "bbaa": {
        "title": "Cuma Provası",
        "place": "Bekçinin mutfağı",
        "scene": "Bekçi son çaydan önce prova plağını bir kez çalıyor. Eski kayıtta üçüncü notadan sonra kısa bir kahkaha var; az önce duyduğun ses, boş bir evin değil gerçek bir gecenin kaydı."
      },
      "bbab": {
        "title": "Yıllar Yan Yana",
        "place": "Mutfak masasında açık albüm",
        "scene": "Genç Sevda’nın görüntüsünü yaşlı portresinin yanına koyuyorsun. İki kare arasında kalan onca yıl, fotoğraf duvarında ilk kez tek bir hayat gibi görünüyor."
      },
      "bbba": {
        "title": "Teleskoptaki Nokta",
        "place": "Köşkün damı",
        "scene": "Bekçi teleskobu milim çeviriyor. Gözünü dayadığında tek parlak noktanın yanında daha küçük bir nokta beliriyor. Buraya gelmenin ödülü bir hayalet değil; göz görüyor diye her şeyin hemen anlaşılmaması.",
        "art": "kosk-4-b"
      },
      "bbbb": {
        "title": "Aynı Gökyüzü",
        "place": "Köşkün açık avlusu",
        "scene": "Bekçinin eli damda karanlığın içine doğru uzanıyor. Başını kaldırıp avlu duvarının üstünden aynı yıldızı buluyorsun. İkiniz de aynı yere bakıp hiçbir şey söylemiyorsunuz."
      }
    },
    "version": 1
  },
  "kasaba": {
    "nodes": {
      "": {
        "text": "Tatilden dönünce kasabanın sokaklarını boş buldun. Yağmur ince ince sürüyor; köşe başındaki bir gölge durup hiç hareket etmiyor. Evde pilli bir radyo, karşı kaldırımda açık bir market var.",
        "opts": [
          {
            "label": "Eve gir, perdeleri çek ve radyoyu aç",
            "out": "Oda dışarıya kapanıyor. Mutfak dolabı neredeyse boş; radyoda aralıklı üç kısa ses duyuluyor.",
            "art": "kasaba-1-a"
          },
          {
            "label": "Markete girip çantana birkaç erzak koy",
            "out": "Çantana su ve konserve koyarken vitrinden sokaktaki gölgeyi görüyorsun. Dönünce, tartının yanında ıslak bir not bırakıldığını fark ediyorsun.",
            "art": "kasaba-1-b"
          }
        ]
      },
      "a": {
        "text": "Üç kısa sesin ardında bir kadın “okul” diyor; sonra yayın kesiliyor. Yağmurdan sonra sokak lambaları da söndü.",
        "opts": [
          {
            "label": "Arka bahçelerden okula doğru yürü",
            "out": "Karanlıkta arka bahçelerden ilerliyorsun; bir çitin arkasında küçük bir köpek havlıyor.",
            "art": "kasaba-2-a"
          },
          {
            "label": "Sabaha kadar evde kalıp sonra ana sokağa çık",
            "out": "Sabah yağmur durduğunda yol açılıyor. Kaldırımda bir yığın ıslak çanta ve yola çizilmiş oklar var.",
            "art": "kasaba-2-b"
          }
        ]
      },
      "b": {
        "text": "Market notunda “su dağıtımı arka avluda” yazıyor. Tarih bugüne ait. Çantanın ağırlığıyla hızlı yürümek zor ama marketin üst katından bir el sallanıyor.",
        "opts": [
          {
            "label": "Suyu yanına alıp arka avludaki dağıtım yerine git",
            "out": "Avluda iki katlanır masa ve boş bidonlar var. Masanın üstünde ıslak bir telsiz duruyor."
          },
          {
            "label": "Yukarıdaki el işaretini takip edip merdiven girişine bak",
            "out": "Üst katta market sahibinin kızı var. Akşamdan beri sokakların su bastığı için kapalı olduğunu söylüyor."
          }
        ]
      },
      "aa": {
        "text": "Çitin öbür yanında köpek su birikintisine basmamak için dar bir tahta üzerinde bekliyor. Okulun camları aydınlık ama ön kapı görünmüyor.",
        "opts": [
          {
            "label": "Köpeği bulunduğu yerde bırakıp dar geçitten devam et",
            "out": "Okul duvarının önüne tek başına varıyorsun. Havlama bir süre sonra arka bahçede kalıyor.",
            "art": "kasaba-3-a"
          },
          {
            "label": "Çitin alçak geçidini açıp köpeği yanına al",
            "out": "Köpek başını uzatıp geçiyor ve okul duvarına kadar peşinden geliyor.",
            "art": "kasaba-3-b"
          }
        ]
      },
      "ab": {
        "text": "Gün doğunca yerdeki okların mavi boya olduğunu görüyorsun. Çantalar su almış; içlerinden bir çocuk eldiveni çıkmış.",
        "opts": [
          {
            "label": "Mavi okları takip edip belediye panosuna git",
            "out": "Pano önünde acil toplanma yerleri listelenmiş. Okulun yanında eski spor salonu da açık görünüyor."
          },
          {
            "label": "Eldiveni alıp çantaları bankın üstüne diz",
            "out": "Çantaların biri kuru tarafta. İçindeki servis kartında okulun yan kapısı yazıyor."
          }
        ]
      },
      "ba": {
        "text": "Telsiz yalnız tiz bir ses çıkarıyor. Avlu kapısında içi dolu tek bidon, duvarda dünden kalan okul zili tablosu var.",
        "opts": [
          {
            "label": "Bidonu komşunun üst katına çıkar",
            "out": "Yaşlı komşu suyu alıyor ve sana kahverengi bir okul kartı gösteriyor. Dün bazı öğrencileri o taşımış."
          },
          {
            "label": "Telsizi kurulayarak görevli masasının yanında bırak",
            "out": "Telsizi açmadan masaya koyuyorsun. Arkadan gelen bir gönüllü cihazı tanıyıp pil kutusunu çıkarıyor."
          }
        ]
      },
      "bb": {
        "text": "Market sahibinin kızı, çatıdan okulun ışığını gördüğünü söylüyor. Ön kapıdan gölgeler geçiyor; arka tarafta marketin güvenli servis çıkışı var.",
        "opts": [
          {
            "label": "Kızla beraber arka servis çıkışından okula yürü",
            "out": "Marketin etrafından çıkınca yan yana yürüyorsunuz. Kız okulun güvenli kapısını daha önce görmüş."
          },
          {
            "label": "Marketin üst penceresinden kasabaya bakıp gördüklerini not et",
            "out": "İki yavaş gölgenin reflektörlü battaniyeye sarılmış insan olduğunu görüyorsun. Daha geridekini yağmur saklıyor."
          }
        ]
      },
      "aaa": {
        "text": "Okulun ön duvarına yalnız geldin. İçeri geçen zemindeki ayak izleri çatıya çıkan dış merdivenin dibine kadar ulaşıyor; servis kapağında zayıf bir lamba var.",
        "opts": [
          {
            "label": "Dış merdiveni çık, lamba görünen kapağa yaklaş",
            "out": "Çatıdakiler kapağı açıyor; merdivenin üst tarafında bir el sana tutunacak yer gösteriyor.",
            "art": "kasaba-4-a"
          },
          {
            "label": "Aşağıdan seslen, okulun güvenli merdivenini sor",
            "out": "Yukarıdakiler başlarını uzatıp duvarın ardındaki basamakları işaret ediyor.",
            "art": "kasaba-4-b"
          }
        ]
      },
      "aab": {
        "text": "Köpek okul duvarında durup kartonla örtülmüş bir boşluğa burun sokuyor. İçeride ılık hava ve yemek kokusu var.",
        "opts": [
          {
            "label": "Köpeğin kaldığı boşluğun üstüne kuru örtü bırak",
            "out": "Köpek örtünün yanına kıvrılıyor. İçeride bir gönüllü camı açıp su kabı uzatıyor."
          },
          {
            "label": "Köpekle birlikte yan kapının zilini çal",
            "out": "Kapı aralanıyor. Okul görevlisi seni tanımıyor ama köpeğin tasmasındaki kırmızı halkayı görünce adını söylüyor."
          }
        ]
      },
      "aba": {
        "text": "Pano, okul dolunca ikinci toplanma noktasının spor salonu olduğunu gösteriyor. Salon kapısına asılmış liste yağmurdan dağılmış.",
        "opts": [
          {
            "label": "Spor salonundaki listenin sağlam kısmını görevliye göster",
            "out": "Görevli eksik kâğıdı kurutuyor. Salondaki iki aile, katılacağı grubu eski listeden buluyor."
          },
          {
            "label": "Okulun ışığını görünce panonun fotoğrafıyla oraya ilerle",
            "out": "Pano fotoğrafını okulun girişindeki tablete gönderiyorsun; görevli ikinci yerin adını yeni listeye yazıyor."
          }
        ]
      },
      "abb": {
        "text": "Kuru çantadan okulun yan kapısını buldun. Eldivenin içinde kırmızı ip var. Kapının ardında iki çocuk renkli bantları ayırıyor.",
        "opts": [
          {
            "label": "Eldiveni çocuklardan birine sorup sahibini bul",
            "out": "Kırmızı ipi görünce küçük bir çocuk elini uzatıyor; öbür elinde aynı eldivenin eşi var."
          },
          {
            "label": "Çantayı kayıp eşya masasına teslim et",
            "out": "Görevli kartı çantaya kapatıyor. Çantanın bulunduğu yeri herkesin görebileceği kayda geçiriyor."
          }
        ]
      },
      "baa": {
        "text": "Komşu kartı sana verip suyu iki eşit şişeye dolduruyor. Duvarda okuldan arayan bir numara ve yanında komşunun iki torununun isimleri var.",
        "opts": [
          {
            "label": "Komşuyla okul çağrısını geri ara",
            "out": "Öğretmen iki çocuğun da spor salonunda olduğunu söylüyor. Komşu az önce sıkıca tuttuğu kartı masaya bırakıyor."
          },
          {
            "label": "Komşunun kartını alıp okulun kayıt masasını kontrol et",
            "out": "Okulun görevlisi kartın üzerindeki numarayı tanıyor; iki öğrencinin farklı odalarda ama iyi olduğunu buluyor."
          }
        ]
      },
      "bab": {
        "text": "Gönüllü telsizin pillerini çıkarınca altından kuru bir iletişim kartı çıkıyor. Masada boş bir işaret levhası var.",
        "opts": [
          {
            "label": "Gönüllüyle dağıtım yönünü gösteren levha as",
            "out": "Levha avlu kapısına taşınıyor. Islak sokaktan gelen iki kişi bu kez yönünü kaybetmiyor."
          },
          {
            "label": "İletişim kartını okulun görevli listesine ekle",
            "out": "Kartı götürdüğünde okul görevlisi avludaki su noktasını doğrulayıp listeye yazıyor."
          }
        ]
      },
      "bba": {
        "text": "Arka çıkış, okulun mutfak kapısına açılan üst sokağa çıkıyor. Kızın telefonu az şarjlı; çantada açılmamış iki konserve var.",
        "opts": [
          {
            "label": "Konserveleri mutfaktaki tencereye teslim et",
            "out": "Mutfak gönüllüsü konserveleri alıp sabah masasına ayırıyor. Kız ailesini aramak için şarj prizi buluyor."
          },
          {
            "label": "Kızın ailesini araması için kayıt masasını bul",
            "out": "Okula girdiğinizde görevlinin telefonu boş. Kız, marketin üst katında kaldığını ve iyi olduğunu haber veriyor."
          }
        ]
      },
      "bbb": {
        "text": "Yukarıdan görünen iki siluet sıradan insanlar. Sokak lambaları yerine gölgeleri ayıran şey, battaniyelerindeki reflektör şeritleri.",
        "opts": [
          {
            "label": "Pencereden seslenip iki kişiyi üst kata davet et",
            "out": "İnsanlar başlarını kaldırıp su dizlerine varmadan marketin güvenli girişine geçiyor."
          },
          {
            "label": "Üst pencereden okulu işaret edip açık güzergâhı göster",
            "out": "İkisi de gösterdiğin yönde suyun çekildiği geniş kaldırıma çıkıyor. Belirgin şeritleri okul kapısına ulaşınca kayboluyor."
          }
        ]
      }
    },
    "endings": {
      "aaaa": {
        "title": "Çatıdaki El",
        "place": "Okulun servis kapağı",
        "scene": "Çatıdaki el son basamakta bileğini kavramadan önüne bir tutamak uzatıyor. İçeri adım atınca seni ilk kez halkın konuşma sesi karşılıyor. Az önce boş sandığın kasabanın yarısı bu çatı altında."
      },
      "aaab": {
        "title": "Duvarın Ardındaki Merdiven",
        "place": "Okulun dış güvenli merdiveni",
        "scene": "Yukarıdakilerin gösterdiği basamaklara dönüyorsun. Son sahanlıkta sana kuru havlu uzatılıyor. Geçtiğin yol çatıya daha kısa değil ama ayağının altındaki her taş sağlam."
      },
      "aaba": {
        "title": "Pencere Altındaki Örtü",
        "place": "Okulun yan penceresi",
        "scene": "Köpek kuru örtüye yatar yatmaz başını su kâsesine eğiyor. Cam açılıyor, gönüllü seni de içeri çağırıyor. Havlama artık bir yardım çağrısı değil."
      },
      "aabb": {
        "title": "Kırmızı Tasma Halkası",
        "place": "Okulun yan kapısı",
        "scene": "Kapıdaki görevli köpeğe adıyla sesleniyor. Köpek senin yanından ayrılıp ona gidiyor; gölgeni bıraksa da arka bahçeden birlikte çıkarak geri döndüğü belli."
      },
      "abaa": {
        "title": "Kurtarılan Liste",
        "place": "Spor salonu giriş masası",
        "scene": "Görevli ıslak kâğıdı plastik örtüye bastırıyor. İki aile adını aynı satırda okuyup birbirini buluyor. Senin getirdiğin yarım sayfa, salonun kapısında bu kez tam bir işe yarıyor."
      },
      "abab": {
        "title": "İkinci Açık Kapı",
        "place": "Okulun kayıt panosu",
        "scene": "Görevli panonun köşesine “Spor salonu açık” yazıyor. Fotoğrafı senin elinden alıp orada gösteriyor. Ana girişe gelenlerin sıra beklemeden gidebileceği bir yer daha var."
      },
      "abba": {
        "title": "Eldivenin Eşi",
        "place": "Okulun yan giriş holü",
        "scene": "Çocuk iki eldiveni yan yana koyunca kırmızı iplerin uçları birleşiyor. Bir gülümsemeyle ikisini de takıyor. Islak bankta bıraktığın çantalar için görevliye yer tarif ediyorsun."
      },
      "abbb": {
        "title": "Kayıp Eşya Sırası",
        "place": "Kayıp eşya masası",
        "scene": "Görevli kuru çantayı numaralayıp diğerlerinin yanına koyuyor. Kartın arkasına bulunan sokak işleniyor. Çantanın sahibi geldiğinde çıkış yolunu gösteren kartı da geri alacak."
      },
      "baaa": {
        "title": "Telefondaki İki Ses",
        "place": "Komşunun üst katı",
        "scene": "Hoparlörden önce bir, sonra ikinci çocuk konuşuyor. Komşu su şişelerinden birini pencere önüne koyuyor. Karanlıkta aradığı iki ses birden aynı telefondan gelmiş oluyor."
      },
      "baab": {
        "title": "İki Ayrı Sınıf",
        "place": "Okulun kayıt odası",
        "scene": "Kayıt görevlisi iki ismi farklı sınıflarda bulup komşuya iletmen için kapı numaralarını kâğıda yazıyor. Kağıdı eline alınca eldivenlerinin hâlâ kuru olduğunu fark ediyorsun."
      },
      "baba": {
        "title": "Yeni Yön Levhası",
        "place": "Marketin arka avlusu",
        "scene": "Levha son vidada yerini buluyor. Su getiren ilk kişi bu kez ikinci kapıyı çalmadan doğru avluya giriyor. Boş sandığın masalardan birinde fincanlar dizilmeye başlıyor."
      },
      "babb": {
        "title": "Avlu Listede",
        "place": "Okulun görevli masası",
        "scene": "Görevli karttaki numarayı arayıp su noktasını teyit ediyor. Kalemi durunca listede marketin avlusu da açık. Yolda yalnız gördüğün ıslak telsizin yolu burada bir sonuca çıkmış."
      },
      "bbaa": {
        "title": "Sabah Tenceresi",
        "place": "Okul mutfağı",
        "scene": "Gönüllü dolaptaki tencereye kapağını koyuyor. Senin çantandan çıkan iki konserve, sabah hazırlığına ayrılıyor. Market sahibinin kızı, prize taktığı telefon ilk kez yanınca nefesini bırakıyor."
      },
      "bbab": {
        "title": "Eve Haber",
        "place": "Okulun kayıt holü",
        "scene": "Kız telefonu kapatmadan sana teşekkür etmek için başını çeviriyor. Kayıt fişindeki ilk sözcük kayıp değil, “ulaşıldı”. Arka çıkıştan birlikte yürümek buna yetmiş."
      },
      "bbba": {
        "title": "Yağmurdan Gelenler",
        "place": "Marketin üst merdiven sahanlığı",
        "scene": "Battaniyeli iki kişi içeri girince yere bir sıra damla düşüyor. Karanlıkta gölge sandığın şeyin üstünde şimdi ıslak bir battaniye var. Marketin ışığını siz kapatmıyorsunuz."
      },
      "bbbb": {
        "title": "Kaldırımın Sonu",
        "place": "Marketin üst penceresi",
        "scene": "İki reflektör şeridi okul ışığının altında bir an parlıyor, sonra kapıdan içeri geçiyor. Pencereyi indirirken, arkada yağmurdan gelen üçüncü gölge hâlâ belirsiz; doğru yol artık belli."
      }
    },
    "version": 1
  }
};
