# 📚 Kitaplık

Okuduğum kitapların kısa özetlerini, puanlarımı ve notlarımı tuttuğum basit bir web sayfası.

## Özellikler

- Kitapları kapak kartları hâlinde listeler
- Kitap / yazar adına göre arama
- Türe göre filtreleme
- Son okunan, puan, başlık veya sayfa sayısına göre sıralama
- Karta tıklayınca özet ve notların olduğu detay penceresi
- Toplam kitap, sayfa ve ortalama puan istatistikleri
- Yıllık okuma hedefi, ilerleme çubuğu ve aylara göre okunan kitap grafiği
- ♥ Favoriler ve favorilere göre filtreleme
- "Okunacaklar" listesi (tek tıkla "Okudum" ile kitaplığa taşıma)
- Tarayıcıdan kitap ekleme / silme formu (kapak rengi veya kapak görseli URL'si)
- Yazara göre gruplama
- Alıntılar bölümü
- Açık / koyu tema

## Çalıştırma

Kurulum gerekmez. `index.html` dosyasını tarayıcıda açman yeterli.

## Yeni kitap ekleme

`data/kitaplar.js` dosyasındaki `KITAPLAR` listesine yeni bir nesne ekle:

```js
{
  baslik: "Kitabın adı",
  yazar: "Yazarın adı",
  tur: "Roman",
  sayfa: 250,
  bitis: "2026-12-07",   // bitirdiğin tarih
  puan: 4,                // 1-5
  renk: "#4a6a8a",        // kapak rengi
  ozet: "Kitabın kısa özeti…",
  notlar: ["Aklımda kalan bir fikir", "Bir başka not"]
}
```

## Veriler nerede saklanıyor?

Formdan eklediğin kitaplar, favoriler, okunacaklar, alıntılar, hedef ve tema seçimi **tarayıcının localStorage'ında** tutulur; yani sadece o tarayıcıda görünür. Kitabın herkese görünmesini istiyorsan `data/kitaplar.js` dosyasına ekle. İstersen kapak görseli için nesneye `kapak: "https://…/kapak.jpg"` alanını da yazabilirsin.

## GitHub Pages ile yayınlama

1. Depoda **Settings → Pages** bölümüne gir.
2. *Source* olarak **Deploy from a branch**, branch olarak `main` ve `/ (root)` seç.
3. Birkaç dakika sonra site `https://esmanurkarakaya.github.io/kitapl-k/` adresinde yayında olur.
