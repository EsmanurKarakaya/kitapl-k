# 📚 Kitaplık

Okuduğum kitapların kısa özetlerini, puanlarımı ve notlarımı tuttuğum basit bir web sayfası.

## Özellikler

- Kitapları kapak kartları hâlinde listeler
- Kitap / yazar adına göre arama
- Türe göre filtreleme
- Son okunan, puan, başlık veya sayfa sayısına göre sıralama
- Karta tıklayınca özet ve notların olduğu detay penceresi
- Toplam kitap, sayfa ve ortalama puan istatistikleri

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
