// Okuduğum kitaplar.
// Yeni bir kitap eklemek için aşağıdaki listeye bir nesne daha ekle.
// puan: 1-5 arası, bitis: "YYYY-AA-GG" biçiminde.
const KITAPLAR = [
  {
    baslik: "Kürk Mantolu Madonna",
    yazar: "Sabahattin Ali",
    tur: "Roman",
    sayfa: 160,
    bitis: "2026-01-14",
    puan: 5,
    renk: "#8b3a3a",
    ozet:
      "Ankara'da sıradan bir memur olan Raif Efendi, sessiz ve kimsenin fark etmediği bir adamdır. " +
      "Ölümünden önce bıraktığı defter, gençliğinde Berlin'de tanıştığı ressam Maria Puder'e duyduğu " +
      "aşkı anlatır. Kitap, içine kapanık bir insanın iç dünyasını ve hiç söylenemeyen duyguları anlatır.",
    notlar: [
      "Dışarıdan sıkıcı görünen insanların içinde koca bir hikâye olabilir.",
      "Yalnızlık ve iletişimsizlik kitabın ana teması.",
      "Kısa ama etkisi uzun süren bir kitap."
    ]
  },
  {
    baslik: "Simyacı",
    yazar: "Paulo Coelho",
    tur: "Roman",
    sayfa: 188,
    bitis: "2026-02-03",
    puan: 4,
    renk: "#c08a2e",
    ozet:
      "Endülüslü çoban Santiago, tekrar tekrar gördüğü bir rüyanın peşine düşerek Mısır piramitlerine " +
      "doğru yola çıkar. Yolculuk boyunca bir kral, bir İngiliz ve bir simyacıyla tanışır. Asıl hazinenin " +
      "yolculuğun kendisi ve insanın kendi 'kişisel menkıbesi'ni izlemesi olduğunu öğrenir.",
    notlar: [
      "Hayallerin peşinden gitmek cesaret ister.",
      "İşaretlere dikkat etmek ve sabırlı olmak.",
      "Basit dilli, bir oturuşta okunabilir."
    ]
  },
  {
    baslik: "1984",
    yazar: "George Orwell",
    tur: "Distopya",
    sayfa: 352,
    bitis: "2026-03-22",
    puan: 5,
    renk: "#3c4a5c",
    ozet:
      "Winston Smith, her şeyin 'Büyük Birader' tarafından izlendiği totaliter bir devlette yaşar ve " +
      "Gerçek Bakanlığı'nda geçmişi yeniden yazmakla görevlidir. Julia ile yasak bir ilişki yaşar ve " +
      "rejime karşı içten içe başkaldırır. Kitap, gözetim, propaganda ve dilin düşünceyi nasıl " +
      "sınırladığını gösterir.",
    notlar: [
      "'Yenisöz' fikri: kelimeler azalırsa düşünce de azalır.",
      "Geçmişi kontrol eden, geleceği de kontrol eder.",
      "Bugün hâlâ çok güncel geliyor."
    ]
  },
  {
    baslik: "Küçük Prens",
    yazar: "Antoine de Saint-Exupéry",
    tur: "Masal",
    sayfa: 112,
    bitis: "2026-04-10",
    puan: 5,
    renk: "#3d7a8c",
    ozet:
      "Çölde uçağı arızalanan bir pilot, başka bir gezegenden gelen Küçük Prens'le tanışır. Prens, " +
      "gezegenindeki gülünü ve yolculuğunda uğradığı, her biri farklı bir yetişkin takıntısını temsil eden " +
      "gezegenleri anlatır. Bir tilkiyle dostluğu, sevginin ve sorumluluğun anlamını öğretir.",
    notlar: [
      "Yetişkinler sayılara, çocuklar özüne bakar.",
      "Bir şeyi değerli kılan, ona ayırdığın zamandır.",
      "Her yaşta yeniden okunmalı."
    ]
  },
  {
    baslik: "Suç ve Ceza",
    yazar: "Fyodor Dostoyevski",
    tur: "Klasik",
    sayfa: 687,
    bitis: "2026-06-01",
    puan: 4,
    renk: "#5a4a7a",
    ozet:
      "Petersburg'da yoksul bir öğrenci olan Raskolnikov, 'olağanüstü insanların' ahlak kurallarının " +
      "üstünde olduğuna inanır ve bir tefeci kadını öldürür. Cinayetten sonra vicdan azabı ve paranoya " +
      "onu yavaş yavaş tüketir. Sonya'nın sevgisi ve inancı, onu itirafa ve kurtuluşa götürür.",
    notlar: [
      "Asıl ceza, insanın kendi içinde yaşadığı azap.",
      "Psikolojik gerilim çok güçlü anlatılmış.",
      "Uzun ama sabrı ödüllendiren bir kitap."
    ]
  },
  {
    baslik: "Hayvan Çiftliği",
    yazar: "George Orwell",
    tur: "Distopya",
    sayfa: 152,
    bitis: "2026-06-18",
    puan: 5,
    renk: "#6b7f3a",
    ozet:
      "Bir çiftlikteki hayvanlar, çiftçi Bay Jones'u kovup yönetimi kendi ellerine alır ve herkesin eşit " +
      "olacağı bir düzen kurmaya çalışır. Zamanla domuzlar iktidarı ele geçirir ve ilkeler sinsice değiştirilir. " +
      "Kitap, devrimlerin nasıl yozlaşabileceğini ve iktidarın gerçeği nasıl çarpıttığını anlatan bir alegoridir.",
    notlar: [
      "\"Bazı hayvanlar diğerlerinden daha eşittir.\" cümlesi her şeyi özetliyor.",
      "Propaganda ve dil üzerinden yapılan manipülasyon çok çarpıcı.",
      "Küçük bir masal gibi görünüp çok büyük şeyler söylüyor."
    ]
  },
  {
    baslik: "Yabancı",
    yazar: "Albert Camus",
    tur: "Roman",
    sayfa: 120,
    bitis: "2026-07-05",
    puan: 4,
    renk: "#c9a54a",
    ozet:
      "Cezayir'de yaşayan Meursault, annesinin cenazesinde hiç ağlamaz ve olaylara karşı hep kayıtsız kalır. " +
      "Daha sonra bir plajda bir Arap'ı öldürür ve yargılanır. Mahkemede suçundan çok duygusuz görünmesi " +
      "aleyhine kullanılır; kitap, saçmalık ve toplumun beklentileri üzerine düşündürür.",
    notlar: [
      "Toplum duygularını beklenen biçimde göstermeyeni yargılıyor.",
      "Sade ve soğuk anlatım, konuyu daha da etkili yapıyor.",
      "Absürt felsefesine kısa ve güzel bir giriş."
    ]
  },
  {
    baslik: "Dönüşüm",
    yazar: "Franz Kafka",
    tur: "Klasik",
    sayfa: 80,
    bitis: "2026-07-19",
    puan: 4,
    renk: "#5c4b3a",
    ozet:
      "Gregor Samsa bir sabah uyandığında kendini dev bir böceğe dönüşmüş bulur. Ailesini geçindiren kişi " +
      "artık bir yük olarak görülmeye başlanır ve zamanla ailesi ondan uzaklaşır. Kitap yabancılaşmayı, " +
      "yalnızlığı ve insanın değerinin ürettiği şeye bağlanmasını anlatır.",
    notlar: [
      "Gregor'un derdi böcek olması değil, işe gidememesi; bu çok çarpıcı.",
      "Aile bağlarının ne kadar şarta bağlı olabileceğini gösteriyor.",
      "Kısa ama insanı rahatsız eden bir hikâye."
    ]
  },
  {
    baslik: "Satranç",
    yazar: "Stefan Zweig",
    tur: "Klasik",
    sayfa: 80,
    bitis: "2026-08-02",
    puan: 5,
    renk: "#2f4858",
    ozet:
      "Newyork'tan Buenos Aires'e giden bir yolcu gemisinde, dünya satranç şampiyonu Czentovic ile esrarengiz " +
      "Dr. B. karşı karşıya gelir. Dr. B.'nin Nazilerin elinde tek başına hapsedildiği sırada satrançla nasıl " +
      "ayakta kaldığı ve aklını nasıl yitirmeye yaklaştığı yavaş yavaş anlaşılır.",
    notlar: [
      "Tecrit ve baskının insan zihnine etkisi çok iyi anlatılmış.",
      "Bir oturuşta bitiyor ama günlerce aklımdan çıkmadı.",
      "Son sayfalarda gerilim gerçekten artıyor."
    ]
  },
  {
    baslik: "Fahrenheit 451",
    yazar: "Ray Bradbury",
    tur: "Distopya",
    sayfa: 200,
    bitis: "2026-08-23",
    puan: 4,
    renk: "#b5483a",
    ozet:
      "Kitapların yasak olduğu bir gelecekte itfaiyeciler yangın söndürmez, bulunan kitapları yakar. " +
      "İtfaiyeci Montag, genç komşusu Clarisse'le tanıştıktan sonra yaptığı işi sorgulamaya başlar. " +
      "Kitap, ekranlara gömülmüş, düşünmeyi bırakmış bir toplumu eleştirir.",
    notlar: [
      "Toplumu kitapları yasaklamak değil, insanların okumayı bırakması bitirir.",
      "Ekran bağımlılığı bölümleri bugünü anlatıyor gibi.",
      "Montag'ın değişimi yavaş ve inandırıcı."
    ]
  },
  {
    baslik: "Sineklerin Tanrısı",
    yazar: "William Golding",
    tur: "Roman",
    sayfa: 240,
    bitis: "2026-09-09",
    puan: 4,
    renk: "#3f7a5a",
    ozet:
      "Uçak kazasından sonra ıssız bir adada mahsur kalan bir grup çocuk kendi düzenini kurmaya çalışır. " +
      "Ralph düzen ve kurtarılma umudunu, Jack ise avı ve gücü temsil eder. Zamanla kurallar çöker ve " +
      "çocuklar şiddete sürüklenir; kitap, medeniyetin ne kadar kırılgan olduğunu gösterir.",
    notlar: [
      "Piggy'nin gözlükleri aklın ve düzenin sembolü gibi.",
      "Korku ve grup psikolojisi çok iyi işlenmiş.",
      "Sonu insanı sarsıyor."
    ]
  },
  {
    baslik: "Bülbülü Öldürmek",
    yazar: "Harper Lee",
    tur: "Roman",
    sayfa: 376,
    bitis: "2026-10-01",
    puan: 5,
    renk: "#7a6a4a",
    ozet:
      "1930'ların Alabama'sında küçük Scout'un gözünden anlatılır. Babası, avukat Atticus Finch, haksız yere " +
      "tecavüzle suçlanan siyah bir adamı savunmayı kabul eder. Kasabadaki önyargılarla yüzleşen Scout ve " +
      "ağabeyi Jem, adaletin ve cesaretin gerçek anlamını öğrenir.",
    notlar: [
      "Bir insanı anlamak için onun ayakkabılarıyla yürümek gerek.",
      "Atticus'un sakin ve ilkeli duruşu çok etkileyici.",
      "Çocuk bakışı ağır konuları daha da dokunaklı yapıyor."
    ]
  },
  {
    baslik: "Saatleri Ayarlama Enstitüsü",
    yazar: "Ahmet Hamdi Tanpınar",
    tur: "Klasik",
    sayfa: 408,
    bitis: "2026-10-27",
    puan: 4,
    renk: "#8a6a3a",
    ozet:
      "Hayri İrdal'ın hayat hikâyesi üzerinden Osmanlı'dan Cumhuriyet'e geçiş dönemindeki Türk toplumu " +
      "anlatılır. Doktor Ramiz, Halit Ayarcı ve Dr. Nuri gibi karakterlerle Hayri İrdal, Saatleri Ayarlama " +
      "Enstitüsü'nü kurar. Kitap, zaman, modernleşme ve bürokrasiyi ince bir mizahla eleştirir.",
    notlar: [
      "Zaman kavramı kitabın her yerinde var.",
      "Mizah ve hüzün iç içe geçmiş.",
      "Dili ağır ama tadı çok güzel."
    ]
  },
  {
    baslik: "Sapiens: Hayvanlardan Tanrılara",
    yazar: "Yuval Noah Harari",
    tur: "Tarih",
    sayfa: 480,
    bitis: "2026-11-15",
    puan: 4,
    renk: "#4a7a9a",
    ozet:
      "Homo sapiens'in yaklaşık 70 bin yıl önceki bilişsel devrimden günümüze uzanan hikâyesini anlatır. " +
      "Tarım devrimi, para, imparatorluklar, din ve bilimsel devrim gibi dönüm noktalarını ele alır. " +
      "İnsanın başarısını ortak hayallere ve hikâyelere inanabilme yeteneğine bağlar.",
    notlar: [
      "Para, devlet ve şirket gibi şeylerin ortak inanç olduğu fikri etkileyici.",
      "Tarım devriminin her zaman ilerleme olmadığı görüşü ilginç.",
      "Bazı yerlerde iddialı, bu yüzden eleştirel okumak lazım."
    ]
  },
  {
    baslik: "Tutunamayanlar",
    yazar: "Oğuz Atay",
    tur: "Roman",
    sayfa: 724,
    bitis: "2026-12-05",
    puan: 5,
    renk: "#9a4a5a",
    ozet:
      "Turgut Özben, intihar eden arkadaşı Selim Işık'ın neden öldüğünü anlamak için onun izini sürer. " +
      "Bu araştırma boyunca Selim'in çevresindeki insanlarla ve kendi iç dünyasıyla yüzleşir. Kitap, " +
      "topluma uyum sağlayamayan 'tutunamayan' insanların yalnızlığını geniş ve oyunbaz bir dille anlatır.",
    notlar: [
      "Uzun ama her bölümde farklı bir ses ve anlatım var.",
      "Mizah ile hüzün birbirine çok yakın duruyor.",
      "Kendimden çok şey bulduğum bir kitap."
    ]
  }
];
