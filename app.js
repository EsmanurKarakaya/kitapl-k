const raf = document.getElementById("raf");
const arama = document.getElementById("arama");
const turSecimi = document.getElementById("tur");
const sirala = document.getElementById("sirala");
const bos = document.getElementById("bos");
const detay = document.getElementById("detay");
const detayIcerik = document.getElementById("detay-icerik");

const yildiz = (puan) => "★".repeat(puan) + "☆".repeat(5 - puan);
const tarih = (t) =>
  new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

// Tür seçeneklerini doldur
const turler = [...new Set(KITAPLAR.map((k) => k.tur))].sort((a, b) => a.localeCompare(b, "tr"));
turSecimi.innerHTML =
  `<option value="">Tüm türler</option>` +
  turler.map((t) => `<option value="${t}">${t}</option>`).join("");

// İstatistikler
const toplamSayfa = KITAPLAR.reduce((t, k) => t + k.sayfa, 0);
const ortPuan = KITAPLAR.reduce((t, k) => t + k.puan, 0) / KITAPLAR.length;
document.getElementById("istatistik").innerHTML = `
  <div><strong>${KITAPLAR.length}</strong><span>kitap</span></div>
  <div><strong>${toplamSayfa.toLocaleString("tr-TR")}</strong><span>sayfa</span></div>
  <div><strong>${ortPuan.toFixed(1)}</strong><span>ort. puan</span></div>`;

function goster() {
  const q = arama.value.trim().toLocaleLowerCase("tr");
  const tur = turSecimi.value;

  const liste = KITAPLAR.filter(
    (k) =>
      (!tur || k.tur === tur) &&
      (k.baslik + " " + k.yazar).toLocaleLowerCase("tr").includes(q)
  ).sort((a, b) => {
    switch (sirala.value) {
      case "puan": return b.puan - a.puan;
      case "baslik": return a.baslik.localeCompare(b.baslik, "tr");
      case "sayfa": return b.sayfa - a.sayfa;
      default: return b.bitis.localeCompare(a.bitis);
    }
  });

  bos.hidden = liste.length > 0;
  raf.innerHTML = "";
  liste.forEach((k) => {
    const kart = document.createElement("button");
    kart.className = "kart";
    kart.innerHTML = `
      <div class="kapak" style="--renk:${k.renk}">
        <span class="kapak-baslik">${k.baslik}</span>
        <span class="kapak-yazar">${k.yazar}</span>
      </div>
      <div class="kart-bilgi">
        <span class="etiket">${k.tur}</span>
        <span class="yildiz" title="${k.puan}/5">${yildiz(k.puan)}</span>
        <p>${k.ozet.slice(0, 110)}…</p>
      </div>`;
    kart.addEventListener("click", () => ac(k));
    raf.appendChild(kart);
  });
}

function ac(k) {
  detayIcerik.innerHTML = `
    <div class="detay-ust" style="--renk:${k.renk}">
      <h2>${k.baslik}</h2>
      <p>${k.yazar}</p>
    </div>
    <div class="detay-govde">
      <div class="meta">
        <span class="etiket">${k.tur}</span>
        <span>${k.sayfa} sayfa</span>
        <span>Bitirdim: ${tarih(k.bitis)}</span>
        <span class="yildiz">${yildiz(k.puan)}</span>
      </div>
      <h3>Özet</h3>
      <p>${k.ozet}</p>
      <h3>Notlarım</h3>
      <ul>${k.notlar.map((n) => `<li>${n}</li>`).join("")}</ul>
    </div>`;
  detay.showModal();
}

detay.addEventListener("click", (e) => { if (e.target === detay) detay.close(); });
[arama, turSecimi, sirala].forEach((el) => el.addEventListener("input", goster));
goster();
