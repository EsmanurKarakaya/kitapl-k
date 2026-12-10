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
    baslik: "İnsanın Anlam Arayışı",
    yazar: "Viktor E. Frankl",
    tur: "Psikoloji",
    sayfa: 160,
    bitis: "2026-05-12",
    puan: 5,
    renk: "#4a6b5d",
    ozet:
      "Psikiyatr Viktor Frankl, Nazi toplama kamplarında yaşadıklarını anlatır ve en zor koşullarda bile " +
      "insanı ayakta tutan şeyin 'anlam' olduğunu savunur. Kitabın ikinci bölümünde, bu görüşten doğan " +
      "logoterapi yaklaşımını kısaca açıklar.",
    notlar: [
      "Koşulları seçemesek de onlara nasıl yanıt vereceğimizi seçebiliriz.",
      "Anlam duygusu, zor zamanlarda insanın en büyük dayanağı.",
      "Psikoloji ve sosyal hizmet okuyanlar için çok öğretici."
    ]
  },
  {
    baslik: "Şeker Portakalı",
    yazar: "José Mauro de Vasconcelos",
    tur: "Roman",
    sayfa: 184,
    bitis: "2026-02-20",
    puan: 5,
    renk: "#d9822b",
    ozet:
      "Küçük Zezé, yoksul bir ailenin yaramaz ama çok duyarlı çocuğudur. Bahçedeki şeker portakalı " +
      "ağacı Minguinho ile konuşarak hayal gücüne sığınır ve yaşlı komşusu Portuga ile derin bir " +
      "dostluk kurar. Kitap, çocukluğun masumiyetini ve sevgisizliğin bıraktığı izleri anlatır.",
    notlar: [
      "Çocuklara şiddet yerine anlayışla yaklaşmanın önemi.",
      "Hayal gücü, Zezé için bir sığınak.",
      "Gülümseten ama sonunda ağlatan bir kitap."
    ]
  },
  {
    baslik: "Cesur Yeni Dünya",
    yazar: "Aldous Huxley",
    tur: "Distopya",
    sayfa: 288,
    bitis: "2026-07-27",
    puan: 4,
    renk: "#2f6f8f",
    ozet:
      "İnsanların laboratuvarda üretildiği, doğumdan itibaren sınıflara ayrıldığı ve 'soma' adlı " +
      "hapla mutlu tutulduğu bir gelecek toplumu anlatılır. Bu düzene uyum sağlayamayan Bernard ve " +
      "'vahşi' John, sistemin sorgulanmasına yol açar. Kitap, haz ve tüketimle kontrol edilen bir " +
      "toplumun uyarısıdır.",
    notlar: [
      "Baskı yerine haz ile kontrol etme fikri ürkütücü.",
      "1984 ile birlikte okununca iki farklı distopya görülüyor.",
      "Özgürlük ile mutluluk arasındaki gerilim çok güçlü."
    ]
  },
  {
    baslik: "Yüzyıllık Yalnızlık",
    yazar: "Gabriel García Márquez",
    tur: "Roman",
    sayfa: 424,
    bitis: "2026-11-28",
    puan: 5,
    renk: "#b5532f",
    ozet:
      "Buendía ailesinin yedi kuşağı boyunca, hayali Macondo kasabasının kuruluşunu, yükselişini ve " +
      "yok oluşunu anlatır. Aşklar, savaşlar ve olağanüstü olaylar gerçekle iç içe geçer. Kitap, " +
      "yalnızlığın ve tekrarlayan hataların bir ailenin kaderi olabileceğini gösterir.",
    notlar: [
      "Aynı isimlerin tekrar etmesi başta karıştırıyor, soy ağacına bakmak yardımcı oluyor.",
      "Büyülü gerçekçilik çok doğal işlenmiş.",
      "Zaman döngüsel akıyor ve tarih kendini tekrar ediyor."
    ]
  },
  {
    baslik: "Dava",
    yazar: "Franz Kafka",
    tur: "Klasik",
    sayfa: 272,
    bitis: "2026-09-21",
    puan: 4,
    renk: "#4b4b55",
    ozet:
      "Bankada çalışan Josef K., otuzuncu yaş gününde nedenini bilmediği bir suçlamayla tutuklanır. " +
      "Karşısındaki mahkeme anlaşılmaz, ulaşılmaz ve sonu gelmeyen bir bürokrasidir. Kitap, bireyin " +
      "kendini anlayamadığı bir sistem karşısındaki çaresizliğini anlatır.",
    notlar: [
      "Suçun ne olduğu hiç söylenmiyor, bu da gerilimi artırıyor.",
      "Bürokrasi karşısında bireyin küçüklüğü.",
      "Yarım kalmış olması da kitabın havasına uyuyor."
    ]
  },
  {
    baslik: "Kuyucaklı Yusuf",
    yazar: "Sabahattin Ali",
    tur: "Roman",
    sayfa: 208,
    bitis: "2026-03-05",
    puan: 4,
    renk: "#6e5a3c",
    ozet:
      "Bir kuyunun başında bulunan Yusuf, evlat edinilir ve sonradan hayatın acımasızlığıyla " +
      "yüzleşir. Güçlü kişilerin baskısı, yoksulluk ve toplumsal adaletsizlik, kendisini ve sevdiği " +
      "insanları trajik bir sona götürür.",
    notlar: [
      "Toplumsal eşitsizliklerin bireyin kaderini nasıl belirlediği çok net.",
      "Sabahattin Ali'nin sade ama etkili anlatımı.",
      "Kürk Mantolu Madonna'dan çok farklı bir hava taşıyor."
    ]
  },
  {
    baslik: "İnce Memed",
    yazar: "Yaşar Kemal",
    tur: "Roman",
    sayfa: 436,
    bitis: "2026-10-14",
    puan: 5,
    renk: "#7a6a2f",
    ozet:
      "Toroslar'da yaşayan genç Memed, ağa Abdi'nin zulmüne dayanamayarak dağa çıkar ve eşkıya olur. " +
      "Köylülerin yoksulluğu, ağalık düzeni ve Memed'in Hatçe'ye olan sevgisi, hikâyeyi hem sert hem " +
      "şiirsel kılar.",
    notlar: [
      "Doğa betimlemeleri çok canlı.",
      "Adaletsizliğe karşı direnişin insani yanı.",
      "Bir halk destanı tadı veriyor."
    ]
  },
  {
    baslik: "Huzur",
    yazar: "Ahmet Hamdi Tanpınar",
    tur: "Roman",
    sayfa: 384,
    bitis: "2026-08-12",
    puan: 4,
    renk: "#5a7a8a",
    ozet:
      "İkinci Dünya Savaşı öncesi İstanbul'unda geçen romanda Mümtaz, Nuran'a duyduğu aşk ve " +
      "geçmiş ile gelecek arasında sıkışmış bir toplumun huzursuzluğu arasında gider gelir. Eserde " +
      "İstanbul, müzik ve zaman temaları iç içe işlenir.",
    notlar: [
      "İstanbul betimlemeleri kitabın en güçlü yanı.",
      "Doğu ile Batı arasında kalmışlık teması öne çıkıyor.",
      "Yavaş akıyor, sakin okunması gereken bir kitap."
    ]
  },
  {
    baslik: "Atomik Alışkanlıklar",
    yazar: "James Clear",
    tur: "Kişisel Gelişim",
    sayfa: 320,
    bitis: "2026-04-25",
    puan: 4,
    renk: "#3f8f6b",
    ozet:
      "Küçük alışkanlıkların zamanla büyük sonuçlar doğurduğunu savunan kitap, alışkanlık oluşturmak " +
      "için dört basit kural önerir: fark edilir, çekici, kolay ve tatmin edici kılmak. Kitap, hedeflerden " +
      "çok sistemlere ve kimlik değişimine odaklanır.",
    notlar: [
      "Her gün yüzde bir iyileşmek zamanla büyük fark yaratıyor.",
      "Ortamı düzenlemek motivasyondan daha etkili.",
      "Uygulaması kolay, örnekleri güçlü."
    ]
  },
  {
    baslik: "Körlük",
    yazar: "José Saramago",
    tur: "Roman",
    sayfa: 320,
    bitis: "2026-06-09",
    puan: 4,
    renk: "#7a7a6a",
    ozet:
      "Bir şehirde insanlar birbiri ardına ani bir körlüğe yakalanır ve hastalar tecrit edilir. " +
      "Karantina alanında düzen çökerken, bir kadın tek görebilen kişi olarak çevresindekilere göz " +
      "olur. Kitap, kriz anında insanlığın hem en kötü hem en iyi yanını gösterir.",
    notlar: [
      "Uzun cümleler ve diyalog işaretlerinin olmaması başta zorluyor ama sonra alışılıyor.",
      "Düzen çöktüğünde ahlakın ne kadar kırılgan olduğunu gösteriyor.",
      "Dayanışma ve empati temaları çok güçlü."
    ]
  }
];
