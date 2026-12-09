const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const yildiz = (p) => "★".repeat(p) + "☆".repeat(5 - p);
const tarih = (t) => new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
const AYLAR = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

// Kalıcı durum (tarayıcıda saklanır)
let durum = { eklenen: [], fav: [], okunacak: [], alinti: [], hedef: 12, tema: "" };
try { Object.assign(durum, JSON.parse(localStorage.getItem("kitaplik") || "{}")); } catch {}
const kaydet = () => { try { localStorage.setItem("kitaplik", JSON.stringify(durum)); } catch {} };
const tumu = () => [...KITAPLAR, ...durum.eklenen];

// Tema
const temaUygula = () => {
  document.documentElement.dataset.tema =
    durum.tema || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
};
$("#tema").onclick = () => {
  durum.tema = document.documentElement.dataset.tema === "dark" ? "light" : "dark";
  kaydet(); temaUygula();
};
temaUygula();

// Sekmeler
document.querySelectorAll(".sekmeler button").forEach((b) => (b.onclick = () => {
  document.querySelectorAll(".sekmeler button").forEach((x) => x.classList.toggle("aktif", x === b));
  ["kitaplar", "okunacak", "alinti"].forEach((id) => ($("#" + id).hidden = id !== b.dataset.sekme));
}));

// İstatistik, hedef ve aylık grafik
function ozet() {
  const L = tumu(), yil = new Date().getFullYear();
  const sayfa = L.reduce((t, k) => t + k.sayfa, 0);
  const ort = L.length ? L.reduce((t, k) => t + k.puan, 0) / L.length : 0;
  $("#istatistik").innerHTML = `
    <div><strong>${L.length}</strong><span>kitap</span></div>
    <div><strong>${sayfa.toLocaleString("tr-TR")}</strong><span>sayfa</span></div>
    <div><strong>${ort.toFixed(1)}</strong><span>ort. puan</span></div>`;

  const buYil = L.filter((k) => k.bitis.startsWith(yil));
  $("#hedef-input").value = durum.hedef;
  $("#hedef-metin").textContent = `${yil}: ${buYil.length} / ${durum.hedef} kitap`;
  $("#hedef-bar").style.width = Math.min(100, (buYil.length / durum.hedef) * 100) + "%";

  const say = Array(12).fill(0);
  buYil.forEach((k) => say[+k.bitis.slice(5, 7) - 1]++);
  const en = Math.max(1, ...say);
  $("#grafik").innerHTML = say.map((n, i) =>
    `<div class="sutun" title="${AYLAR[i]}: ${n} kitap"><i style="height:${(n / en) * 100}%"></i><span>${AYLAR[i]}</span></div>`).join("");
}
$("#hedef-input").onchange = (e) => { durum.hedef = Math.max(1, +e.target.value || 12); kaydet(); ozet(); };

// Filtre / liste doldurma
function listeleriDoldur() {
  const turler = [...new Set(tumu().map((k) => k.tur))].sort((a, b) => a.localeCompare(b, "tr"));
  const secili = $("#tur").value;
  $("#tur").innerHTML = `<option value="">Tüm türler</option>` + turler.map((t) => `<option>${esc(t)}</option>`).join("");
  $("#tur").value = turler.includes(secili) ? secili : "";
  $("#tur-listesi").innerHTML = turler.map((t) => `<option value="${esc(t)}">`).join("");
  $("#kitap-listesi").innerHTML = tumu().map((k) => `<option value="${esc(k.baslik)} — ${esc(k.yazar)}">`).join("");
}

function kartHtml(k) {
  const fav = durum.fav.includes(k.baslik);
  const kapakStil = `--renk:${esc(k.renk)}` + (k.kapak ? `;background-image:linear-gradient(transparent 40%,rgba(0,0,0,.7)),url('${esc(k.kapak)}');background-size:cover` : "");
  return `<article class="kart-sar">
    <button class="kart" data-b="${esc(k.baslik)}">
      <div class="kapak" style="${kapakStil}">
        <span class="kapak-baslik">${esc(k.baslik)}</span><span class="kapak-yazar">${esc(k.yazar)}</span>
      </div>
      <div class="kart-bilgi">
        <span class="etiket">${esc(k.tur)}</span><span class="yildiz" title="${k.puan}/5">${yildiz(k.puan)}</span>
        <p>${esc(k.ozet.slice(0, 110))}…</p>
      </div>
    </button>
    <button class="fav ${fav ? "acik" : ""}" data-f="${esc(k.baslik)}" aria-label="Favori" aria-pressed="${fav}">${fav ? "♥" : "♡"}</button>
  </article>`;
}

function goster() {
  const q = $("#arama").value.trim().toLocaleLowerCase("tr"), tur = $("#tur").value;
  const grup = $("#grupla").value === "yazar";
  const liste = tumu().filter((k) =>
    (!tur || k.tur === tur) && (!$("#favSadece").checked || durum.fav.includes(k.baslik)) &&
    (k.baslik + " " + k.yazar).toLocaleLowerCase("tr").includes(q)
  ).sort((a, b) => {
    if (grup) { const y = a.yazar.localeCompare(b.yazar, "tr"); if (y) return y; }
    switch ($("#sirala").value) {
      case "puan": return b.puan - a.puan;
      case "baslik": return a.baslik.localeCompare(b.baslik, "tr");
      case "sayfa": return b.sayfa - a.sayfa;
      default: return b.bitis.localeCompare(a.bitis);
    }
  });
  $("#bos").hidden = liste.length > 0;
  let son = "", html = "";
  liste.forEach((k) => {
    if (grup && k.yazar !== son) { son = k.yazar; html += `<h2 class="grup">${esc(son)}</h2>`; }
    html += kartHtml(k);
  });
  $("#raf").innerHTML = html;
}

$("#raf").onclick = (e) => {
  const f = e.target.closest("[data-f]");
  if (f) {
    const i = durum.fav.indexOf(f.dataset.f);
    i < 0 ? durum.fav.push(f.dataset.f) : durum.fav.splice(i, 1);
    kaydet(); return goster();
  }
  const b = e.target.closest("[data-b]");
  if (b) ac(tumu().find((k) => k.baslik === b.dataset.b));
};

function ac(k) {
  $("#detay-icerik").innerHTML = `
    <div class="detay-ust" style="--renk:${esc(k.renk)}"><h2>${esc(k.baslik)}</h2><p>${esc(k.yazar)}</p></div>
    <div class="detay-govde">
      <div class="meta"><span class="etiket">${esc(k.tur)}</span><span>${k.sayfa} sayfa</span>
        <span>Bitirdim: ${tarih(k.bitis)}</span><span class="yildiz">${yildiz(k.puan)}</span></div>
      <h3>Özet</h3><p>${esc(k.ozet)}</p>
      <h3>Notlarım</h3><ul>${(k.notlar || []).map((n) => `<li>${esc(n)}</li>`).join("") || "<li>Henüz not yok.</li>"}</ul>
      ${k.eklenen ? `<button class="tehlike" id="kitap-sil">Bu kitabı sil</button>` : ""}
    </div>`;
  const sil = $("#kitap-sil");
  if (sil) sil.onclick = () => {
    durum.eklenen = durum.eklenen.filter((x) => x !== k && x.baslik !== k.baslik);
    kaydet(); $("#detay").close(); yenile();
  };
  $("#detay").showModal();
}

// Kitap ekleme
let okunduIndex = null;
const ekle = $("#ekle");
$("#ekle-ac").onclick = () => { okunduIndex = null; $("#ekle-form").reset(); ekle.showModal(); };
$("#ekle-iptal").onclick = () => ekle.close();
$("#ekle-form").onsubmit = (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  durum.eklenen.push({
    baslik: f.baslik.trim(), yazar: f.yazar.trim(), tur: f.tur.trim(), sayfa: +f.sayfa, bitis: f.bitis,
    puan: +f.puan, renk: f.renk, kapak: f.kapak.trim(), ozet: f.ozet.trim(),
    notlar: f.notlar.split("\n").map((n) => n.trim()).filter(Boolean), eklenen: true,
  });
  if (okunduIndex !== null) durum.okunacak.splice(okunduIndex, 1);
  kaydet(); ekle.close(); yenile();
};

// Okunacaklar
function okunacakCiz() {
  $("#okunacak-liste").innerHTML = durum.okunacak.map((k, i) => `
    <li><span><strong>${esc(k.baslik)}</strong> — ${esc(k.yazar)}</span>
    <span><button data-oku="${i}">Okudum ✓</button> <button data-sil="${i}">Sil</button></span></li>`).join("")
    || `<li class="soluk">Okumak istediğin kitapları buraya ekle.</li>`;
}
$("#okunacak-form").onsubmit = (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  durum.okunacak.push({ baslik: f.baslik.trim(), yazar: f.yazar.trim() });
  e.target.reset(); kaydet(); okunacakCiz();
};
$("#okunacak-liste").onclick = (e) => {
  const sil = e.target.dataset.sil, oku = e.target.dataset.oku;
  if (sil !== undefined) { durum.okunacak.splice(+sil, 1); kaydet(); okunacakCiz(); }
  if (oku !== undefined) {
    const k = durum.okunacak[+oku];
    $("#ekle-form").reset(); okunduIndex = +oku;
    $("#ekle-form").baslik.value = k.baslik; $("#ekle-form").yazar.value = k.yazar;
    $("#ekle-form").bitis.value = new Date().toISOString().slice(0, 10);
    ekle.showModal();
  }
};

// Alıntılar
function alintiCiz() {
  $("#alinti-liste").innerHTML = durum.alinti.map((a, i) => `
    <blockquote><p>“${esc(a.metin)}”</p><footer>${esc(a.kaynak || "Kaynak belirtilmedi")}
    <button data-asil="${i}" aria-label="Sil">✕</button></footer></blockquote>`).join("")
    || `<p class="bos">Henüz alıntı yok.</p>`;
}
$("#alinti-form").onsubmit = (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  durum.alinti.unshift({ metin: f.metin.trim(), kaynak: f.kaynak.trim() });
  e.target.reset(); kaydet(); alintiCiz();
};
$("#alinti-liste").onclick = (e) => {
  if (e.target.dataset.asil) { durum.alinti.splice(+e.target.dataset.asil, 1); kaydet(); alintiCiz(); }
};

function yenile() { ozet(); listeleriDoldur(); goster(); }
$("#detay").addEventListener("click", (e) => { if (e.target === $("#detay")) $("#detay").close(); });
[$("#arama"), $("#tur"), $("#sirala"), $("#grupla"), $("#favSadece")].forEach((el) => el.addEventListener("input", goster));
yenile(); okunacakCiz(); alintiCiz();
