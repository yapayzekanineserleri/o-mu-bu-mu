/* Ne izlesem? · konulara göre öneriler ve ruh hâline göre 10 soruluk test.
   Çekirdek liste liste.js'te. tmdb.json varsa (GitHub'daki otomatik güncelleme yazar) kapaklar,
   yıllar ve binlerce ek yapım oradan gelir. Yoksa sayfa kapaksız da tam çalışır. */
(() => {
"use strict";
const $ = s => document.querySelector(s);
const ekran = $("#ekran");
const RESIM = "https://image.tmdb.org/t/p/";

// ——— veri
const CEKIRDEK = ONERI.map((r, i) => ({
  i, ad: r[0], oz: r[1], t: r[2], yerli: !!r[3], yil0: r[4], sure: r[5],
  k: r[6].split(" "), h: r[7].split(" "), sid: r[8], cumle: r[9], cekirdek: true
}));
CEKIRDEK.forEach(o => {
  o.etiket = new Set([...o.k, ...o.h, o.t + ":" + o.sure, o.yerli ? "yerli" : "yabanci"]);
  if (/[\u0600-\u06ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(o.oz)) o.etiket.add("asya");
});
let EKSTRA = [], TMDB = null, OZET = null, AFIS = null;
CEKIRDEK.forEach(o => { o.v = 0; o.n = 0; o.skor = 7; });
// Ağırlıklı puan: az oylanan yapım tek başına zirveye çıkmasın (puan sınırı yok, sadece sıralama).
const skorla = (v, n) => n > 0 ? (v * n + 6.8 * 150) / (n + 150) : 6.8;

const anahtar = o => o.t + ":" + o.oz;
const yilOf = o => (o.cekirdek ? TMDB && TMDB.cekirdek && TMDB.cekirdek[anahtar(o)] && TMDB.cekirdek[anahtar(o)].y : o.y) || "";
const kapakOf = o => (o.cekirdek ? TMDB && TMDB.cekirdek && TMDB.cekirdek[anahtar(o)] && TMDB.cekirdek[anahtar(o)].p : o.p || (AFIS && afisYolu(AFIS[o.t + o.id]))) || "";
// Ek yapımların hepsinin afişi var (afiş dosyası arkadan gelir); havuzlar buna göre kurulur ki herkes aynı adayları görsün.
const varKapak = o => o.cekirdek ? !!kapakOf(o) : true;
const afisYolu = s => typeof s === "string" && /^[A-Za-z0-9_-]{10,60}$/.test(s) ? "/" + s + ".jpg" : "";
const tmdbIdOf = o => (o.cekirdek ? TMDB && TMDB.cekirdek && TMDB.cekirdek[anahtar(o)] && TMDB.cekirdek[anahtar(o)].id : o.id) || "";

// ——— konular
const KONU = [
  ["gerilim", "Gerilim ve suç", "🔪", "Nefesini tutarak izleyeceğin işler", o => /gerilim|suc|polisiye/.test(o.k.join(" "))],
  ["komedi", "Kahkaha garantili", "😂", "Gülmek için açılacak yapımlar", o => o.k.includes("komedi")],
  ["agla", "Mendil hazırla", "🥲", "Duygulandıran, ağlatan hikâyeler", o => o.k.includes("agla")],
  ["akil", "Kafa yakanlar", "🌀", "Bitince bir daha düşüneceklerin", o => o.k.includes("akil")],
  ["sasirt", "Sonu şaşırtanlar", "😮", "Ağzını açık bırakan dönüşler", o => o.h.includes("sasirt")],
  ["yerlidizi", "Türk dizilerinin efsaneleri", "📺", "Herkesin konuştuğu yerli diziler", o => o.yerli && o.t === "d"],
  ["yerlifilm", "Yerli filmler", "🎞️", "Yeşilçam'dan bugüne yerli sinema", o => o.yerli && o.t === "f"],
  ["yesilcam", "Yerli klasikler", "📼", "Eskimeyen yerli yapımlar", o => o.yerli && o.k.includes("klasik")],
  ["klasik", "Eskimeyen klasikler", "🏛️", "Yıllar geçse de izlenenler", o => o.k.includes("klasik")],
  ["bilimkurgu", "Bilim kurgu ve uzay", "🚀", "Gelecek, uzay ve teknoloji", o => /bilimkurgu|uzay/.test(o.k.join(" "))],
  ["fantastik", "Fantastik dünyalar", "🐉", "Büyü, ejderhalar ve başka âlemler", o => o.k.includes("fantastik")],
  ["korku", "Korku", "👻", "Işıkları kapatmadan önce düşün", o => o.k.includes("korku")],
  ["romantik", "Aşk hikâyeleri", "💘", "Kalbi hızlandıran yapımlar", o => o.k.includes("romantik")],
  ["sevgili", "Sevgiliyle izlenecekler", "🍿", "İki kişilik akşamlar için", o => o.h.includes("sevgili")],
  ["aile", "Ailecek izlenecekler", "👨‍👩‍👧", "Çocuklarla da rahatça açabileceğin işler", o => o.k.includes("aile")],
  ["animasyon", "Animasyon", "✏️", "Çizgiyle anlatılan büyük hikâyeler", o => o.k.includes("animasyon")],
  ["gercek", "Gerçek hikâyeler", "📰", "Yaşanmış olaylardan uyarlananlar", o => o.k.includes("gercek")],
  ["tarih", "Tarih ve dönem", "⚔️", "Geçmiş zamanlara yolculuk", o => o.k.includes("tarih")],
  ["savas", "Savaş", "🎖️", "Cephede geçen hikâyeler", o => o.k.includes("savas")],
  ["mini", "Bir hafta sonunda biter", "⏳", "Kısa, tek nefeste bitecek diziler", o => o.t === "d" && o.sure === "m"],
  ["kisa", "Tek oturuşluk filmler", "⏱️", "Kısa sürede bitecek filmler", o => o.t === "f" && o.sure === "k"],
  ["uzun", "Uzun soluklu diziler", "🛋️", "Aylarca seninle kalacak diziler", o => o.t === "d" && o.sure === "u"],
  ["aksiyon", "Aksiyon ve macera", "💥", "Hızlı, heyecanlı, bol hareketli", o => /aksiyon|macera/.test(o.k.join(" "))],
  ["polisiye", "Dedektifler ve gizem", "🔍", "Çözülmeyi bekleyen davalar", o => /polisiye|gizem/.test(o.k.join(" "))],
  ["soygun", "Soygun ve dolandırıcılar", "💰", "Büyük planlar, kurnaz ekipler", o => o.k.includes("soygun") || (o.k.includes("suc") && o.k.includes("komedi"))],
  ["karanlik", "Kara mizah", "🖤", "Gülerken ürperten işler", o => o.k.includes("karanlik")],
  ["ilham", "İlham verenler", "✨", "Sonunda ayağa kalkıp bir şey yapmak isteyeceksin", o => o.k.includes("ilham")],
  ["sicak", "İçini ısıtanlar", "☕", "Battaniye ve çay eşliğinde", o => o.h.includes("sicak")],
  ["hafif", "Kafa dinlemelik", "🧘", "Yorgun akşamlar için hafif işler", o => o.h.includes("hafif")],
  ["arkadas", "Arkadaşlarla izlemelik", "🎉", "Kalabalık akşamların yapımları", o => o.h.includes("arkadas")],
  ["distopya", "Distopya ve hayatta kalma", "☢️", "Çöken dünyalarda mücadele", o => o.k.includes("distopya")],
  ["muzik", "Müzik ve spor", "🎸", "Sahnede ve sahada geçen hikâyeler", o => /muzik|spor/.test(o.k.join(" "))],
  ["genc", "Gençlik ve okul", "🎒", "Okul koridorlarında geçen hikâyeler", o => o.k.includes("genc")],
  ["asya", "Uzak Doğu'dan", "🏮", "Kore ve Japonya'dan yapımlar", o => o.etiket.has("asya")]
];
const KONU_ID = Object.fromEntries(KONU.map(k => [k[0], k]));

// ——— test
const SORU = [
  { s: "Bu akşam ne izliyoruz?", c: [
    { a: "Film", tur: "f" }, { a: "Dizi", tur: "d" }, { a: "Fark etmez" }] },
  { s: "Ne kadar vaktin var?", c: [
    { a: "Bir buçuk saat kadar", p: { "f:k": 4, "f:o": 1, "d:m": 1 }, n: "az vaktin olduğunu söyledin" },
    { a: "Bütün akşam benim", p: { "f:o": 3, "f:u": 3, "d:m": 2 }, n: "bütün akşamın boş" },
    { a: "Hafta sonu boyunca", p: { "d:m": 4, "d:o": 1, "f:u": 2 }, n: "hafta sonun boş" },
    { a: "Aylarca sürecek bir dizi arıyorum", p: { "d:u": 4, "d:o": 3, "f:u": 1 }, n: "uzun soluklu bir şey aradın" }] },
  { s: "Bu akşam ne hissetmek istiyorsun?", c: [
    { a: "Gülmek", p: { komedi: 5, absurt: 2, karanlik: 1, hafif: 1 }, n: "gülmek istedin" },
    { a: "Duygulanmak, belki ağlamak", p: { agla: 5, sicak: 2, romantik: 1 }, n: "duygulanmak istedin" },
    { a: "Gerilmek", p: { gerilim: 5, suc: 2, korku: 2, polisiye: 2, soygun: 2 }, n: "gerilmek istedin" },
    { a: "Kafamı çalıştırmak", p: { akil: 5, dusun: 2, sasirt: 2, gizem: 2 }, n: "kafanı çalıştırmak istedin" }] },
  { s: "Şu an nasılsın?", c: [
    { a: "Yorgunum, kafa dinlemek istiyorum", p: { hafif: 3, sicak: 2, agir: -3 }, n: "kafa dinlemek istiyorsun" },
    { a: "Sıkıldım, biraz heyecan lazım", p: { hizli: 3, aksiyon: 3, macera: 2, soygun: 2, yavas: -2 }, n: "biraz heyecan arıyorsun" },
    { a: "Biraz hüzünlüyüm", p: { sicak: 3, ilham: 2, komedi: 1, agir: -2 }, n: "biraz hüzünlüsün" },
    { a: "Keyfim yerinde, her şeye açığım", p: { macera: 1, romantik: 1, komedi: 1 } }] },
  { s: "Kiminle izliyorsun?", c: [
    { a: "Tek başıma", p: { dusun: 1, akil: 1, agir: 1 } },
    { a: "Sevgilimle", p: { sevgili: 4, romantik: 2 }, n: "sevgilinle izleyeceksin" },
    { a: "Ailecek, çocuklar da var", aile: true, p: { aile: 3 }, n: "ailecek izleyeceksiniz" },
    { a: "Arkadaşlarla", p: { arkadas: 4, komedi: 1, korku: 1 }, n: "arkadaşlarınla izleyeceksin" }] },
  { s: "Yerli mi, yabancı mı?", c: [
    { a: "Yerli", yerli: 1 }, { a: "Yabancı", yerli: 0 }, { a: "Fark etmez" }] },
  { s: "Hangi dünya seni çekiyor?", c: [
    { a: "Bildiğim hayat: sokaklar, insanlar", p: { dram: 2, suc: 1, polisiye: 1, komedi: 1, fantastik: -2, bilimkurgu: -2 }, n: "gerçek hayatın içinden bir şey dedin" },
    { a: "Başka dünyalar, gelecek, uzay", p: { bilimkurgu: 4, fantastik: 4, uzay: 2, animasyon: 1 }, n: "başka dünyalara gitmek istedin" },
    { a: "Geçmiş zamanlar", p: { tarih: 4, savas: 2, klasik: 2 }, n: "geçmiş zamanları seçtin" },
    { a: "Gerçekten yaşanmış hikâyeler", p: { gercek: 5 }, n: "gerçek bir hikâye istedin" }] },
  { s: "Tempo nasıl olsun?", c: [
    { a: "Yavaş yavaş demlensin", p: { yavas: 3, hizli: -1 }, n: "sakin bir tempo istedin" },
    { a: "Nefes aldırmasın", p: { hizli: 3, yavas: -2 }, n: "hızlı bir tempo istedin" },
    { a: "Fark etmez" }] },
  { s: "Şiddet ve korku ne kadar olabilir?", c: [
    { a: "Hiç olmasın", sid: 0 }, { a: "Biraz olabilir", sid: 1 }, { a: "Sorun değil", sid: 2 }] },
  { s: "Bittiğinde nasıl hissetmek istersin?", c: [
    { a: "İçim ısınsın", p: { sicak: 3, ilham: 2 }, n: "sonunda için ısınsın istedin" },
    { a: "Ağzım açık kalsın", p: { sasirt: 5 }, n: "şaşırtan bir son istedin" },
    { a: "Uzun uzun düşüneyim", p: { dusun: 4, akil: 1 }, n: "düşündüren bir şey istedin" },
    { a: "Gülerek kalkayım", p: { komedi: 3, hafif: 2 }, n: "gülerek bitirmek istedin" }] }
];
let cevap = [], sonuc = null;

// ——— yardımcılar
function el(etiket, sinif, ...ic) {
  const e = document.createElement(etiket);
  if (sinif) e.className = sinif;
  for (const x of ic) if (x != null) e.append(x);
  return e;
}
function dugme(yazi, sinif, fn) { const b = el("button", sinif, yazi); b.type = "button"; b.onclick = fn; return b; }
function bag(yazi, href, sinif) { const a = el("a", sinif || "dugme", yazi); a.href = href; return a; }
function renk(s) { let h = 0; for (const c of s) h = (h * 31 + c.codePointAt(0)) % 360; return h; }
let zaman = 0;
function goster(...ic) { clearInterval(zaman); clearTimeout(zaman); ekran.replaceChildren(...ic.filter(x => x != null)); window.scrollTo(0, 0); ekran.focus({ preventScroll: true }); }
const turYazi = o => (o.t === "f" ? "Film" : "Dizi") + " · " + (o.yerli ? "Yerli" : "Yabancı") + (yilOf(o) ? " · " + yilOf(o) : "");

function kapak(o, buyuk) {
  const p = kapakOf(o);
  const k = el("div", "kapak" + (buyuk ? " buyuk" : ""));
  if (p) {
    const img = new Image();
    img.src = RESIM + (buyuk ? "w500" : "w342") + p;
    img.alt = o.ad + " afişi";
    img.loading = "lazy"; img.decoding = "async"; img.referrerPolicy = "no-referrer";
    img.onerror = () => { img.remove(); k.classList.add("bos"); };
    k.append(img);
  } else { k.classList.add("bos"); if (!o.cekirdek && !AFIS && o.id) k.dataset.af = o.t + o.id; }
  k.dataset.b = buyuk ? "1" : "";
  const h = renk(o.ad);
  k.style.setProperty("--h1", h); k.style.setProperty("--h2", (h + 50) % 360);
  k.append(el("span", "kad", o.ad), el("span", "ktur", o.t === "f" ? "FİLM" : "DİZİ"));
  return k;
}
function kart(o) {
  const tmdb = tmdbIdOf(o);
  const ac = dugme(kapak(o), "kart-ac", () => detay(o));
  ac.append(el("h3", null, o.ad)); ac.setAttribute("aria-label", o.ad + ", ayrıntılar ve puan");
  const c = el("p", "cumle", o.cumle || "");
  if (!o.cumle) { if (o.cekirdek || OZET) c.hidden = true; else c.dataset.oz = o.t + tmdb; }
  return el("article", "kart", ac, el("p", "meta", turYazi(o)), c);
}

// ——— ekranlar
function anasayfa() {
  document.body.dataset.e = "ana";
  const r0 = ruh; ruh = "";
  const one = ["gerilim", "komedi", "agla", "akil", "yerlidizi", "mini"].map(id => konuKarti(KONU_ID[id]));
  ruh = r0;
  goster(
    el("p", "ust", "YZEAnket · İzleme önerileri"),
    el("h1", null, "Ne izlesem?"),
    el("p", "buyuk", "Ya 10 soruda ruh hâline göre seçelim ya da konulara göz at. " + toplamSayi() + " film ve dizi seni bekliyor."),
    el("div", "kapilar",
      bag(el("span", null, el("b", null, "Ruh hâlime göre bul"), el("small", null, "10 soru, sonunda 3 öneri")), "#test", "kapi ana-kapi"),
      bag(el("span", null, el("b", null, "Konulara göz at"), el("small", null, KONU.length + " konu, her zevke göre")), "#konular", "kapi")),
    gununFilmiBolum(),
    el("h2", "ara-baslik", "Oyna, oy ver"),
    el("div", "oyunlar",
      bag(el("span", null, el("i", null, "⚔️"), el("b", null, "Film düellosu"), el("small", null, "Her gün iki film karşı karşıya. Kazanan ertesi gün yeni rakibe çıkar.")), "#duello", "oyun"),
      bag(el("span", null, el("i", null, "🖼️"), el("b", null, "Kapak tahmini"), el("small", null, "Bulanık afiş yavaş yavaş netleşir. Ne kadar erken bilirsen o kadar puan.")), "#tahmin", "oyun"),
      bag(el("span", null, el("i", null, "🎬"), el("b", null, "Sahneni seç"), el("small", null, "Üç sahneden içinden geleni seç, ona yakın yapımları getireyim.")), "#sahne", "oyun"),
      bag(el("span", null, el("i", null, "📈"), el("b", null, "Türkiye ne izliyor?"), el("small", null, "Site kullanıcılarının bu hafta en çok izleyeceğim dediği yapımlar.")), "#gundem", "oyun")),
    el("h2", "ara-baslik", "Popüler konular"),
    el("div", "konular", ...one),
    bag("Bütün konular →", "#konular", "yazi")
  );
}
function toplamSayi() { return (CEKIRDEK.length + EKSTRA.length).toLocaleString("tr-TR"); }
function konuListesi(k) { return [...CEKIRDEK.filter(k[4]), ...EKSTRA.filter(o => o.k.includes(k[0]))].filter(ruhUygun); }
const puanSirasi = l => l.sort((a, b) => b.skor - a.skor);
// ——— ruh hâli filtresi (konuların üstünde)
const RUH = [
  ["gul", "😂", "Gülmek istiyorum", o => o.k.includes("komedi") && !o.k.includes("korku")],
  ["agla", "🥲", "Ağlamak istiyorum", o => o.k.includes("agla") || (o.cekirdek && o.k.includes("dram") && o.h.includes("agir") && !o.k.includes("suc"))],
  ["geril", "🔪", "Gerilmek istiyorum", o => /gerilim|suc|polisiye|korku|soygun/.test(o.k.join(" "))],
  ["dusun", "🌀", "Kafam çalışsın", o => o.k.includes("akil") || o.h.includes("dusun") || (!o.cekirdek && o.k.includes("bilimkurgu") && o.k.includes("gerilim"))],
  ["dinlen", "🧘", "Kafa dinlemek istiyorum", o => o.h.includes("hafif") || o.h.includes("sicak") || (!o.cekirdek && (o.k.includes("komedi") || o.k.includes("animasyon")) && !/korku|gerilim|savas/.test(o.k.join(" ")))],
  ["heyecan", "💥", "Heyecan lazım", o => /aksiyon|macera|soygun/.test(o.k.join(" ")) || o.h.includes("hizli")],
  ["ask", "💘", "Aşk istiyorum", o => o.k.includes("romantik") || o.h.includes("sevgili")],
  ["aile", "👨‍👩‍👧", "Ailecek izleyeceğiz", o => o.k.includes("aile")]
];
const RUH_ID = Object.fromEntries(RUH.map(r => [r[0], r]));
let ruh = (() => { try { return RUH_ID[sessionStorage.getItem("yze-ruh")] ? sessionStorage.getItem("yze-ruh") : ""; } catch { return ""; } })();
const ruhUygun = o => !ruh || RUH_ID[ruh][3](o);
function ruhSec(id) { ruh = ruh === id ? "" : id; try { sessionStorage.setItem("yze-ruh", ruh); } catch {} }
function ruhSerit(sonra) {
  return el("div", "ruh",
    el("p", "ruh-baslik", "Bu akşam ruh hâlin nasıl?"),
    el("div", "ruh-cipler", ...RUH.map(r => { const b = dugme(r[1] + " " + r[2], "cip" + (ruh === r[0] ? " secili" : ""), () => { ruhSec(r[0]); sonra(); }); b.setAttribute("aria-pressed", String(ruh === r[0])); return b; }),
      bag("🧭 10 soruluk testi çöz", "#test", "cip test-cip")));
}
function konuKarti(k) {
  const a = bag(el("span", "emo", k[2]), "#konu/" + k[0], "konu");
  a.style.setProperty("--h1", renk(k[0]));
  a.append(el("b", null, k[1]), el("small", null, konuListesi(k).length.toLocaleString("tr-TR") + " yapım"));
  return a;
}
function konular() {
  document.body.dataset.e = "konular";
  const ara = el("input"); ara.type = "search"; ara.placeholder = "Bir film ya da dizi ara"; ara.setAttribute("aria-label", "Film ya da dizi ara");
  const sonuclar = el("div", "izgara");
  const izgara = el("div", "konular", ...KONU.map(konuKarti));
  const kucult = s => s.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
  ara.oninput = () => {
    const q = kucult(ara.value.trim());
    if (q.length < 2) { sonuclar.replaceChildren(); izgara.hidden = false; return; }
    const bul = [...CEKIRDEK, ...EKSTRA].filter(o => kucult(o.ad + " " + (o.oz || "")).includes(q)).sort((a, b) => b.n - a.n).slice(0, 48);
    izgara.hidden = true;
    sonuclar.replaceChildren(...(bul.length ? bul.map(kart) : [el("p", null, "Bu adla bir yapım bulamadım.")]));
  };
  const ruhAlan = el("div", "ruh-sonuc");
  if (ruh) {
    const l = puanSirasi([...CEKIRDEK, ...EKSTRA].filter(ruhUygun));
    let sayfa = 1; const iz = el("div", "izgara"), daha = el("div", "sira");
    const ciz = () => { iz.replaceChildren(...l.slice(0, sayfa * 24).map(kart)); daha.replaceChildren(...(l.length > sayfa * 24 ? [dugme("Daha fazla göster (" + (l.length - sayfa * 24).toLocaleString("tr-TR") + ")", "", () => { sayfa++; ciz(); })] : [])); };
    ciz();
    ruhAlan.append(el("h2", "ara-baslik", RUH_ID[ruh][1] + " " + RUH_ID[ruh][2] + ": " + l.length.toLocaleString("tr-TR") + " yapım"), iz, daha,
      el("h2", "ara-baslik ust-bosluk", "Bu ruh hâline uyan konular"));
    izgara.replaceChildren(...KONU.filter(k => konuListesi(k).length).map(konuKarti));
  }
  goster(bag("← Ne izlesem?", "#", "geri-ic"), el("h1", "orta", "Konular"), ruhSerit(konular), el("div", "ara", ara), sonuclar, ruhAlan, izgara);
}
function konu(id) {
  const k = KONU_ID[id];
  if (!k) return konular();
  document.body.dataset.e = "konu";
  let tur = "", yer = "", sayfa = 1;
  const liste = puanSirasi(konuListesi(k));
  const izgara = el("div", "izgara"), daha = el("div", "sira");
  const ciz = () => {
    const l = liste.filter(o => (!tur || o.t === tur) && (yer === "" || o.yerli === (yer === "1")));
    izgara.replaceChildren(...(l.length ? l.slice(0, sayfa * 48).map(kart) : [el("p", null, "Bu seçimde yapım yok, başka bir filtre dene.")]));
    daha.replaceChildren(...(l.length > sayfa * 48 ? [dugme("Daha fazla göster (" + (l.length - sayfa * 48).toLocaleString("tr-TR") + ")", "", () => { sayfa++; ciz(); })] : []));
  };
  const secici = (secenek, al) => {
    const g = el("div", "secici");
    secenek.forEach(([yazi, deger], i) => {
      const b = dugme(yazi, i ? "" : "secili", () => { g.querySelectorAll("button").forEach(x => x.classList.remove("secili")); b.classList.add("secili"); sayfa = 1; al(deger); ciz(); });
      g.append(b);
    });
    return g;
  };
  goster(
    bag("← Konular", "#konular", "geri-ic"),
    el("h1", "orta", k[2] + " " + k[1]),
    el("p", "buyuk", k[3]),
    ruh ? el("p", "ruh-not", "Ruh hâli filtresi açık: " + RUH_ID[ruh][1] + " " + RUH_ID[ruh][2] + " ", dugme("Kaldır", "yazi", () => { ruhSec(ruh); konu(id); })) : null,
    el("div", "filtre", secici([["Hepsi", ""], ["Film", "f"], ["Dizi", "d"]], v => tur = v), secici([["Hepsi", ""], ["Yerli", "1"], ["Yabancı", "0"]], v => yer = v)),
    izgara, daha
  );
  ciz();
}
function test(n) {
  document.body.dataset.e = "soru";
  if (n === 0) cevap = [];
  const q = SORU[n];
  goster(
    el("div", "adim", el("span", null, (n + 1) + " / " + SORU.length), n ? dugme("← Geri", "yazi", () => test(n - 1)) : bag("Vazgeç", "#", "yazi")),
    el("div", "cubuk", el("i")),
    el("h2", null, q.s),
    el("div", "siklar", ...q.c.map((c, i) => {
      const b = dugme(c.a, "sik" + (cevap[n] === i ? " secili" : ""), () => { cevap[n] = i; n + 1 < SORU.length ? test(n + 1) : hesapla(); });
      return b;
    }))
  );
  ekran.querySelector(".cubuk i").style.width = ((n) / SORU.length * 100) + "%";
}
function hesapla() {
  const sec = cevap.map((i, n) => SORU[n].c[i]);
  const tur = sec.find(c => c.tur) && sec.find(c => c.tur).tur;
  const yerliC = sec.find(c => "yerli" in c);
  const sidC = sec.find(c => "sid" in c);
  const aile = sec.some(c => c.aile);
  let maxSid = sidC ? sidC.sid : 2;
  if (aile) maxSid = 0;
  const uygun = (o, gevsek) => (!tur || o.t === tur) && (!aile || o.k.includes("aile")) &&
    (gevsek > 1 || o.sid <= maxSid) && (gevsek > 0 || !yerliC || o.yerli === !!yerliC.yerli);
  let gevsek = 0, aday = CEKIRDEK.filter(o => uygun(o, 0));
  if (aday.length < 6) { gevsek = 1; aday = CEKIRDEK.filter(o => uygun(o, 1)); }
  if (aday.length < 6 && !aile) { gevsek = 2; aday = CEKIRDEK.filter(o => uygun(o, 2)); }
  const puanla = o => {
    let p = 0; const neden = [];
    sec.forEach(c => {
      if (!c.p) return;
      let x = 0;
      for (const [t, w] of Object.entries(c.p)) if (o.etiket.has(t)) x += w;
      p += x;
      if (x > 0 && c.n) neden.push([x, c.n]);
    });
    if (yerliC && o.yerli === !!yerliC.yerli) p += 2;
    neden.sort((a, b) => b[0] - a[0]);
    return { o, p: p + Math.random() * 1.5, neden: neden.slice(0, 2).map(x => x[1]) };
  };
  const sirali = aday.map(puanla).sort((a, b) => b.p - a.p);
  sonuc = { liste: sirali, bas: 0, gevsek, kaynak: "test" };
  sonucGoster();
}
function nedenYazi(r) {
  if (!r.neden.length) return "Seçimlerine genel olarak uyuyor.";
  const s = r.neden.join(" ve ");
  return s.charAt(0).toLocaleUpperCase("tr-TR") + s.slice(1) + ".";
}
function sonucGoster() {
  document.body.dataset.e = "sonuc";
  const { liste, bas, gevsek } = sonuc;
  const uc = liste.slice(bas, bas + 3);
  const kalan = liste.length - (bas + 3);
  goster(
    el("p", "ust", bas ? "Başka öneriler" : "Hazır"),
    el("h2", null, bas ? "Bunlara da bir bak" : sonuc.baslik || "Sana üç önerim var"),
    gevsek ? el("p", "not", gevsek === 1 ? "Seçimlerine tam uyan az yapım vardı, yerli ya da yabancı ayrımını biraz esnettim." : "Seçimlerine tam uyan az yapım vardı, şiddet sınırını biraz esnettim.") : null,
    el("div", "oneriler", ...uc.map((r, i) => el("article", "oneri",
      kapak(r.o, true),
      el("div", "oneri-yazi",
        el("span", "sira-no", String(bas + i + 1)),
        el("h3", null, r.o.ad),
        el("p", "meta", turYazi(r.o)),
        el("p", "neden", el("b", null, "Neden bu? "), nedenYazi(r)),
        el("p", "cumle", r.o.cumle),
        dugme("Puan ver, izleyeceğim de", "kucuk", () => detay(r.o)))))),
    el("div", "sira",
      kalan > 0 ? dugme("Başka öner", "ana", () => { sonuc.bas += 3; sonucGoster(); }) : dugme("Baştan başla", "ana", () => { sonuc.bas = 0; sonucGoster(); }),
      sonuc.kaynak === "sahne" ? dugme("Başka sahne seç", "", () => sahne()) : dugme("Testi yeniden çöz", "", () => test(0)),
      bag("Konulara göz at", "#konular"))
  );
}

// ——— site kullanıcılarının oyları (YZEAnket'in "Herkes ne seçti?" sayacı: yalnızca toplamlar tutulur, kim oy verdi saklanmaz)
const API = "https://yze-oy.yapayzekanineserleri.workers.dev";
const OY_ACIK = /(^|\.)yzeanket\.com(\.tr)?$/.test(location.hostname);
const SAAT3 = 3 * 36e5;
const gunNo = () => Math.floor((Date.now() + SAAT3) / 864e5);
const haftaNo = () => Math.floor((gunNo() + 3) / 7);
const b36 = n => Number(n).toString(36);
const sayi = x => Math.max(0, Math.floor(Number(x) || 0));
const hafiza = (() => { try { const v = JSON.parse(localStorage.getItem("yze-izle")); return v && typeof v === "object" ? v : {}; } catch { return {}; } })();
const kaydet = () => { try { localStorage.setItem("yze-izle", JSON.stringify(hafiza)); } catch {} };
const bolum = k => (hafiza[k] && typeof hafiza[k] === "object") ? hafiza[k] : (hafiza[k] = {});
async function istek(yolu, govde) {
  if (!OY_ACIK) throw new Error("kapali");
  const c = new AbortController(), t = setTimeout(() => c.abort(), 6000);
  try {
    const r = await fetch(API + yolu, { signal: c.signal, ...(govde && { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(govde) }) });
    if (!r.ok) throw new Error(String(r.status));
    return await r.json();
  } finally { clearTimeout(t); }
}
async function oyOku(anahtarlar) {
  const u = [...new Set(anahtarlar)], cikti = {};
  for (let i = 0; i < u.length; i += 40) {
    const r = await istek("/v1/oylar?q=" + u.slice(i, i + 40).join(","));
    const o = r && r.oylar && typeof r.oylar === "object" ? r.oylar : {};
    for (const [k, v] of Object.entries(o)) if (v) cikti[k] = { a: sayi(v.a), b: sayi(v.b) };
  }
  return cikti;
}
const oyVer = (q, s, eski) => istek("/v1/oy", eski ? { q, s, eski } : { q, s });
const uid = o => { const id = Number(tmdbIdOf(o)); return id > 0 ? o.t + b36(id) : ""; };
const yuzdeYaz = n => "%" + Math.round(n);
const kapaliNot = () => el("p", "kucuk-not", "Oylama site yayına alınınca açılacak. Bu önizlemede oy gönderilmez.");

// 1-10 puan: her yapım için beş sayaç, her sayaçta iki puan (a = tek, b = çift)
const CIFT = ["12", "34", "56", "78", "9t"];
const puanAnahtar = (u, v) => "p-" + u + ":" + CIFT[Math.floor((v - 1) / 2)];
function puanHesap(u, O) {
  let n = 0, t = 0;
  CIFT.forEach((c, i) => { const x = O["p-" + u + ":" + c]; if (!x) return; n += x.a + x.b; t += x.a * (2 * i + 1) + x.b * (2 * i + 2); });
  return n ? { ort: t / n, n } : null;
}
const puanYaz = p => p.ort.toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " / 10";

// İzleyeceğim: bu hafta Türkiye ne izliyor listesine girer
let IZ_HAVUZ = null;
const izHavuz = () => IZ_HAVUZ || (IZ_HAVUZ = [...CEKIRDEK, ...EKSTRA.slice(0, 160)].filter(o => uid(o)));
const izAnahtar = u => "iz-" + b36(haftaNo()) + ":" + u;

function detay(o) {
  const u = uid(o), d = el("dialog", "detay");
  const kapat = dugme("✕", "kapat", () => d.close()); kapat.setAttribute("aria-label", "Kapat");
  const puanYer = el("p", "site-puan", OY_ACIK ? "Site puanı yükleniyor…" : "Site puanı yayında görünecek.");
  const puanlar = el("div", "puanla"), mesaj = el("p", "kucuk-not");
  const benim = () => sayi(bolum("puan")[u]);
  const cizPuan = () => {
    puanlar.replaceChildren(...Array.from({ length: 10 }, (_, i) => {
      const v = i + 1, b = dugme(String(v), benim() === v ? "secili" : "", () => puanVer(v));
      b.disabled = !OY_ACIK || !u || !!benim(); b.setAttribute("aria-label", v + " puan"); return b;
    }));
    if (benim()) mesaj.textContent = "Senin puanın: " + benim() + ". Teşekkürler!";
  };
  const yenile = async () => { if (!OY_ACIK || !u) return; try { const O = await oyOku(CIFT.map(c => "p-" + u + ":" + c)); const p = puanHesap(u, O); puanYer.replaceChildren(...(p ? [el("b", null, "Site puanı " + puanYaz(p)), " · " + p.n.toLocaleString("tr-TR") + " oy"] : ["Henüz puan verilmedi. İlk puanı sen ver."])); } catch { puanYer.textContent = "Site puanı şu an okunamadı."; } };
  async function puanVer(v) {
    if (benim()) return;
    bolum("puan")[u] = v; kaydet(); cizPuan();
    try { await oyVer(puanAnahtar(u, v), v % 2 ? "a" : "b"); yenile(); }
    catch { delete bolum("puan")[u]; kaydet(); cizPuan(); mesaj.textContent = "Puanın gönderilemedi, birazdan yeniden dene."; }
  }
  const izKey = haftaNo() + ":" + u, izVar = () => !!bolum("iz")[izKey];
  const izDug = dugme("", "iz", async () => {
    if (!OY_ACIK) return;
    const acik = izVar(); izDug.disabled = true;
    try { await (acik ? oyVer(izAnahtar(u), "b", "a") : oyVer(izAnahtar(u), "a")); if (acik) delete bolum("iz")[izKey]; else bolum("iz")[izKey] = 1; kaydet(); }
    catch { mesaj.textContent = "Gönderilemedi, birazdan yeniden dene."; }
    izDug.disabled = false; izCiz();
  });
  const izCiz = () => { izDug.textContent = izVar() ? "✓ İzleyeceğim listende" : "＋ İzleyeceğim"; izDug.classList.toggle("secili", izVar()); izDug.disabled = !OY_ACIK; };
  const havuzda = u && izHavuz().some(x => uid(x) === u);
  const tmdb = tmdbIdOf(o);
  const link = tmdb ? bag("Oyuncular, fragman ve daha fazlası", "https://www.themoviedb.org/" + (o.t === "f" ? "movie/" : "tv/") + tmdb, "yazi") : null;
  if (link) { link.target = "_blank"; link.rel = "noopener"; }
  d.append(kapat, el("div", "detay-ic", kapak(o, true), el("div", "detay-yazi",
    el("h2", null, o.ad), el("p", "meta", turYazi(o)), o.cumle ? el("p", null, o.cumle) : null,
    puanYer, el("p", "ara-not", "Sen kaç verirsin?"), puanlar,
    havuzda ? izDug : null, havuzda ? el("p", "kucuk-not", "İzleyeceğim dediklerin, bu haftanın Türkiye ne izliyor listesine sayılır.") : null,
    OY_ACIK ? null : kapaliNot(), mesaj, link)));
  d.addEventListener("close", () => d.remove());
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
  document.body.append(d); d.showModal();
  cizPuan(); izCiz(); yenile();
}

// tohumlu karıştırma: aynı gün herkes aynı adayları görür
function karistir(dizi, tohum) {
  const a = dizi.slice(); let s = (tohum * 2654435761) % 4294967296 || 1;
  const r = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const filmHavuz = () => CEKIRDEK.filter(o => o.t === "f" && kapakOf(o) && uid(o));
const gfAdaylar = g => karistir(filmHavuz(), g).slice(0, 3);
const gfAnahtar = (g, o) => "gf-" + b36(g) + ":" + uid(o);
const tarihYaz = g => new Date(g * 864e5).toLocaleDateString("tr-TR", { timeZone: "UTC", day: "numeric", month: "long" });

// ——— günün filmi: dünkü oylamayı kazanan film bugünün filmi olur
function gununFilmiBolum() {
  const kutu = el("section", "gunun", el("p", "ust", "Günün filmi · " + tarihYaz(gunNo())), el("p", null, "Yükleniyor…"));
  if (!filmHavuz().length) return null;
  (async () => {
    const g = gunNo(), dun = gfAdaylar(g - 1), yarin = gfAdaylar(g);
    let O = {};
    if (OY_ACIK) try { O = await oyOku([...dun, ...yarin].map((o, i) => gfAnahtar(i < 3 ? g - 1 : g, o))); } catch {}
    const say = (gg, o) => (O[gfAnahtar(gg, o)] || { a: 0 }).a;
    const dunSay = dun.map(o => say(g - 1, o)), dunTop = dunSay.reduce((a, b) => a + b, 0);
    const kaz = dunTop ? dun[dunSay.indexOf(Math.max(...dunSay))] : dun[0];
    const neden = dunTop ? "Dünkü oylamada " + dunTop.toLocaleString("tr-TR") + " oyun " + yuzdeYaz(Math.max(...dunSay) / dunTop * 100) + "'ini aldı." : "Dün oylamaya kimse katılmadı, bugünkünü ben seçtim.";
    const secim = () => bolum("gf")[g];
    const aday = el("div", "adaylar");
    const ciz = () => {
      const top = yarin.reduce((a, o) => a + say(g, o), 0);
      aday.replaceChildren(...yarin.map(o => {
        const b = dugme(kapak(o), "aday" + (secim() === uid(o) ? " secili" : ""), () => oyla(o));
        b.disabled = !OY_ACIK || !!secim();
        b.append(el("b", null, o.ad)); if (secim() && top) b.append(el("span", "oran", yuzdeYaz(say(g, o) / top * 100)));
        return b;
      }));
    };
    async function oyla(o) {
      if (secim()) return;
      bolum("gf")[g] = uid(o); kaydet(); O[gfAnahtar(g, o)] = { a: say(g, o) + 1, b: 0 }; ciz();
      try { await oyVer(gfAnahtar(g, o), "a"); } catch { delete bolum("gf")[g]; kaydet(); O[gfAnahtar(g, o)].a--; ciz(); }
    }
    ciz();
    const ac = dugme("Ayrıntılar ve puan", "kucuk", () => detay(kaz));
    kutu.replaceChildren(
      el("div", "gunun-ust", kapak(kaz, true), el("div", null,
        el("p", "ust", "Günün filmi · " + tarihYaz(g)), el("h2", null, kaz.ad), el("p", "meta", turYazi(kaz)),
        el("p", null, kaz.cumle), el("p", "kucuk-not", neden), ac)),
      el("h3", "aday-baslik", "Yarının filmini sen seç"),
      el("p", "kucuk-not", "En çok oyu alan film yarın günün filmi olur. Her gün bir oy."),
      aday, OY_ACIK ? "" : kapaliNot());
  })();
  return kutu;
}

// ——— film düellosu: şampiyon ve rakip, kazanan ertesi gün yeni rakibe çıkar
const DUELLO_ILK = Date.UTC(2026, 11, 29) / 864e5;
let DUELLO_HAVUZ = null;
const duelloHavuz = () => DUELLO_HAVUZ || (DUELLO_HAVUZ = karistir([...CEKIRDEK.filter(o => o.t === "f"), ...EKSTRA.filter(o => o.t === "f").slice(0, 150)].filter(varKapak), 7));
const duelloAnahtar = g => "duello:" + b36(g);
async function duello() {
  document.body.dataset.e = "duello";
  const H = duelloHavuz(), g = gunNo(), ilk = Math.min(DUELLO_ILK, g);
  goster(bag("← Ne izlesem?", "#", "geri-ic"), el("h1", "orta", "Film düellosu"), el("p", null, "Yükleniyor…"));
  if (H.length < 2) return;
  const gunler = []; for (let d = ilk; d < g; d++) gunler.push(d);
  let O = {};
  if (OY_ACIK) try { O = await oyOku([...gunler, g].map(duelloAnahtar)); } catch {}
  let samp = 0, sira = 1, seri = 0; const gecmis = [];
  const sonraki = () => { while (sira % H.length === samp % H.length) sira++; return sira++; };
  let rakip = sonraki();
  for (const d of gunler) {
    const x = O[duelloAnahtar(d)] || { a: 0, b: 0 };
    if (x.b > x.a) { gecmis.push([d, rakip, samp, x]); samp = rakip; seri = 1; }
    else { gecmis.push([d, samp, rakip, x]); if (x.a + x.b) seri++; }
    rakip = sonraki();
  }
  if (location.hash !== "#duello") return;
  const A = H[samp % H.length], B = H[rakip % H.length], bugun = O[duelloAnahtar(g)] || { a: 0, b: 0 };
  const secim = () => bolum("duello")[g];
  const alan = el("div", "duello");
  const ciz = () => {
    const top = bugun.a + bugun.b;
    alan.replaceChildren(...[["a", A, seri ? "Şampiyon · " + seri + " gündür yenilmedi" : "Şampiyon"], ["b", B, "Rakip"]].map(([s, o, etiket], i) => {
      const b = dugme(kapak(o, true), "duello-yan" + (secim() === s ? " secili" : ""), () => oyla(s));
      b.disabled = !OY_ACIK || !!secim();
      b.append(el("span", "etiket", etiket), el("b", null, o.ad), el("span", "meta", turYazi(o))); if (secim() && top) b.append(el("span", "oran", yuzdeYaz((s === "a" ? bugun.a : bugun.b) / top * 100)));
      return i ? [el("span", "vs", "VS"), b] : [b];
    }).flat());
  };
  async function oyla(s) {
    if (secim()) return;
    bolum("duello")[g] = s; kaydet(); bugun[s]++; ciz();
    try { await oyVer(duelloAnahtar(g), s); } catch { delete bolum("duello")[g]; kaydet(); bugun[s]--; ciz(); }
  }
  ciz();
  const gecmisListe = gecmis.slice(-7).reverse().filter(([, , , x]) => x.a + x.b).map(([d, k, y, x]) =>
    el("li", null, el("b", null, tarihYaz(d) + ": "), H[k % H.length].ad + " kazandı, " + H[y % H.length].ad + " elendi (" + (x.a + x.b).toLocaleString("tr-TR") + " oy)"));
  goster(
    bag("← Ne izlesem?", "#", "geri-ic"),
    el("p", "ust", "Film düellosu · " + tarihYaz(g)),
    el("h1", "orta", "Hangisi kalsın?"),
    el("p", "buyuk", "Her gün iki film karşı karşıya. En çok oyu alan, yarın yeni bir rakiple yeniden çıkar. Her gün bir oy."),
    alan, OY_ACIK ? null : kapaliNot(),
    gecmisListe.length ? el("h2", "ara-baslik ust-bosluk", "Önceki düellolar") : null,
    gecmisListe.length ? el("ul", "gecmis", ...gecmisListe) : null);
}

// ——— kapak tahmini: bulanık afiş yavaş yavaş netleşir
const TAHMIN_TUR = 5;
function tahmin() {
  document.body.dataset.e = "tahmin";
  const havuz = [...CEKIRDEK, ...EKSTRA.slice(0, 400)].filter(varKapak);
  if (havuz.length < 8) return goster(bag("← Ne izlesem?", "#", "geri-ic"), el("h1", "orta", "Kapak tahmini"), el("p", null, "Kapaklar henüz yüklenmedi, birazdan yeniden dene."));
  const sorulan = karistir(havuz, Date.now() % 100000).slice(0, TAHMIN_TUR);
  let n = 0, toplam = 0;
  const tur = () => {
    const o = sorulan[n];
    const yanlis = karistir(havuz.filter(x => x !== o && x.t === o.t && x.ad !== o.ad), Date.now() % 100000 + n).slice(0, 3);
    const siklar = karistir([o, ...yanlis], n + 11);
    let seviye = 5, bitti = false;
    const k = kapak(o, true); k.classList.add("bulanik", "b5");
    const puanYer = el("p", "tahmin-puan", "Şu an bilirsen: 5 puan");
    const alt = el("div", "sira");
    const sik = el("div", "siklar tahmin-sik", ...siklar.map(x => dugme(x.ad, "sik", () => cevapla(x))));
    const ayarla = () => { k.className = k.className.replace(/\bb\d\b/, "b" + seviye); puanYer.textContent = seviye ? "Şu an bilirsen: " + Math.max(1, seviye) + " puan" : "Afiş tamamen açıldı: 1 puan"; };
    function cevapla(x) {
      if (bitti) return; bitti = true; clearInterval(zaman);
      const dogru = x === o, kazan = dogru ? Math.max(1, seviye) : 0; toplam += kazan;
      seviye = 0; ayarla();
      sik.querySelectorAll("button").forEach((b, i) => { b.disabled = true; if (siklar[i] === o) b.classList.add("dogru"); else if (siklar[i] === x) b.classList.add("yanlis"); });
      puanYer.textContent = dogru ? "Bildin! +" + kazan + " puan" : "Olmadı. Doğru cevap: " + o.ad;
      alt.replaceChildren(n + 1 < TAHMIN_TUR ? dugme("Sıradaki afiş", "ana", () => { n++; tur(); }) : dugme("Sonucu gör", "ana", bitir));
    }
    goster(
      el("div", "adim", el("span", null, "Afiş " + (n + 1) + " / " + TAHMIN_TUR + " · " + toplam + " puan"), bag("Vazgeç", "#", "yazi")),
      el("div", "tahmin", el("div", "tahmin-kapak", k), el("div", null, el("h2", null, "Bu hangi yapım?"), puanYer, sik, alt)));
    const img = k.querySelector("img");
    const basla = () => { if (bitti) return; clearInterval(zaman); zaman = setInterval(() => { if (seviye > 0) { seviye--; ayarla(); } }, 2600); };
    if (!img) basla(); else if (img.complete) basla(); else { img.addEventListener("load", basla); img.addEventListener("error", basla); }
  };
  const bitir = () => {
    const en = Math.max(sayi(bolum("tahmin").en), toplam); bolum("tahmin").en = en; kaydet();
    const yorum = toplam >= 20 ? "Afiş ustasısın." : toplam >= 12 ? "Gözün iyi alışmış." : toplam >= 6 ? "Fena değil, bir tur daha?" : "Isınma turuydu, bir daha dene.";
    const paylas = dugme("Skorunu paylaş", "", async () => {
      const m = "Ne izlesem? kapak tahmininde " + toplam + " / " + TAHMIN_TUR * 5 + " puan yaptım. Sen kaç yaparsın?\nhttps://yzeanket.com/oneri/#tahmin";
      if (navigator.share) return navigator.share({ text: m }).catch(() => {});
      try { await navigator.clipboard.writeText(m); paylas.textContent = "Kopyalandı"; } catch {}
    });
    goster(el("p", "ust", "Kapak tahmini bitti"), el("h1", "orta", toplam + " / " + TAHMIN_TUR * 5 + " puan"), el("p", "buyuk", yorum + " En iyi skorun: " + en + "."),
      el("div", "sira", dugme("Yeniden oyna", "ana", tahmin), paylas, bag("Ne izlesem?", "#")));
  };
  tur();
}

// ——— sahne seçimi: üç sahneden birini seç, ona yakın yapımlar gelsin
const SAHNE = [
  ["🌧️", "Yağmurlu bir şehirde gece yarısı takibi", { gerilim: 4, suc: 3, polisiye: 3, hizli: 1 }],
  ["🏚️", "Uzak bir köyde yıllardır saklanan bir aile sırrı", { dram: 3, gizem: 3, yavas: 2, agir: 1 }],
  ["🚀", "Dünyadan çok uzakta, yapayalnız bir uzay gemisi", { uzay: 5, bilimkurgu: 3, dusun: 1 }],
  ["💒", "Her şeyin ters gittiği kaotik bir düğün", { komedi: 5, absurt: 2, aile: 1 }],
  ["☕", "Küçük bir kasabada sıcacık bir kafe", { sicak: 4, hafif: 3, romantik: 1 }],
  ["🗝️", "Saniyesine kadar planlanmış büyük bir soygun", { soygun: 5, suc: 2, hizli: 2 }],
  ["👑", "Eski bir imparatorlukta taht kavgası", { tarih: 4, fantastik: 2, savas: 2 }],
  ["🧩", "Hiçbir şeyin göründüğü gibi olmadığı bir oyun", { akil: 5, sasirt: 3, gizem: 1 }],
  ["🌲", "Ormanın ortasında terk edilmiş bir ev", { korku: 5, gerilim: 1 }],
  ["💌", "Yıllar sonra tesadüfen karşılaşan iki eski sevgili", { romantik: 5, agla: 2, sevgili: 1 }],
  ["🏆", "Kimsenin inanmadığı bir takımın final maçı", { spor: 5, ilham: 3 }],
  ["🎤", "Sahneye çıkmadan önceki son beş dakika", { muzik: 5, ilham: 2 }],
  ["🕵️", "Kapalı bir köşkte işlenmiş esrarengiz bir cinayet", { polisiye: 4, gizem: 4, klasik: 1 }],
  ["🏙️", "İstanbul'da bir mahallenin hâkimiyeti için kavga", { suc: 4, aksiyon: 2, dram: 1 }, true],
  ["🚲", "Unutulmaz bir yaz tatilinde dört arkadaş", { genc: 4, sicak: 2, macera: 2, arkadas: 2 }],
  ["☢️", "Çöken bir dünyada hayatta kalmaya çalışan bir grup", { distopya: 5, aksiyon: 1, gerilim: 1 }],
  ["🐉", "Ejderhaların uçtuğu bir krallık", { fantastik: 5, macera: 2 }],
  ["🎓", "Sert bir öğretmen ve onu değiştiren bir öğrenci", { ilham: 4, dram: 2, agla: 1 }],
  ["📰", "Gerçekten yaşanmış, inanması zor bir hikâye", { gercek: 5 }],
  ["🎨", "El çizimi, büyülü bir dünya", { animasyon: 5, aile: 1 }],
  ["🏘️", "Bir mahallede herkesin birbirini tanıdığı eski günler", { sicak: 3, komedi: 2, klasik: 2 }, true],
  ["🛳️", "Dev bir geminin son yolculuğu", { romantik: 3, agla: 3, tarih: 2 }],
  ["⚖️", "Mahkeme salonunda her şeyi değiştiren bir ifade", { dram: 3, sasirt: 3, gerilim: 1 }],
  ["🧛", "Gece çökünce başlayan tuhaf olaylar", { korku: 3, karanlik: 2, gizem: 2 }]
];
function sahne() {
  document.body.dataset.e = "sahne";
  const uc = karistir(SAHNE, Date.now() % 100000).slice(0, 3);
  goster(
    bag("← Ne izlesem?", "#", "geri-ic"),
    el("p", "ust", "Sahneni seç"),
    el("h1", "orta", "Bu akşam hangisi?"),
    el("p", "buyuk", "Üç sahneden içinden geleni seç, ona en yakın yapımları getireyim."),
    el("div", "sahneler", ...uc.map(sh => dugme(el("span", null, el("i", null, sh[0]), el("b", null, sh[1])), "sahne", () => sahneSonuc(sh)))),
    el("div", "sira", dugme("Başka sahneler göster", "", sahne)));
}
function sahneSonuc(sh) {
  const liste = CEKIRDEK.map(o => {
    let p = 0; for (const [t, w] of Object.entries(sh[2])) if (o.etiket.has(t)) p += w;
    if (sh[3] && o.yerli) p += 3;
    return { o, p: p + Math.random() * 1.5, neden: ["“" + sh[1] + "” sahnesine yakın"] };
  }).filter(r => r.p >= 3).sort((a, b) => b.p - a.p);
  sonuc = { liste, bas: 0, gevsek: 0, kaynak: "sahne", baslik: sh[0] + " " + sh[1] };
  sonucGoster();
}

// ——— Türkiye ne izliyor: bu hafta en çok "izleyeceğim" denenler
async function gundem() {
  document.body.dataset.e = "gundem";
  const bas = [bag("← Ne izlesem?", "#", "geri-ic"), el("p", "ust", "Bu hafta"), el("h1", "orta", "Türkiye ne izliyor?"),
    el("p", "buyuk", "Site kullanıcılarının bu hafta en çok “izleyeceğim” dediği yapımlar. Bir yapımın kartına dokun, İzleyeceğim de, listeye sen de katıl.")];
  goster(...bas, el("p", null, "Yükleniyor…"));
  const H = izHavuz();
  let O = {}, hata = !OY_ACIK;
  if (OY_ACIK) try { O = await oyOku(H.map(o => izAnahtar(uid(o)))); } catch { hata = true; }
  if (location.hash !== "#gundem") return;
  const sirali = H.map(o => ({ o, n: (O[izAnahtar(uid(o))] || { a: 0 }).a })).filter(x => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 20);
  const govde = sirali.length
    ? el("ol", "gundem", ...sirali.map((x, i) => el("li", null, el("span", "sira-no", String(i + 1)), kart(x.o), el("p", "kucuk-not", x.n.toLocaleString("tr-TR") + " kişi izleyeceğim dedi"))))
    : el("div", "bos-kutu", el("p", null, hata ? "Liste site yayına alınınca dolmaya başlayacak." : "Bu hafta henüz kimse seçmedi. İlk sen ol!"), bag("Konulara göz at", "#konular", "dugme"));
  goster(...bas, govde);
}

// ——— yönlendirme
function yol() {
  const h = location.hash.slice(1);
  document.querySelectorAll("dialog.detay").forEach(d => d.remove());
  if (h === "test") return test(0);
  if (h === "konular") return konular();
  if (h.startsWith("konu/")) return konu(decodeURIComponent(h.slice(5)));
  if (h === "sonuc" && sonuc) return sonucGoster();
  if (h === "duello") return duello();
  if (h === "tahmin") return tahmin();
  if (h === "sahne") return sahne();
  if (h === "gundem") return gundem();
  anasayfa();
}
window.addEventListener("hashchange", () => { if (!AFIS && afisSozu && AFISLI.test(location.hash.slice(1))) { goster(el("p", "buyuk", "Afişler yükleniyor…")); afisSozu.then(yol); } else yol(); });

// ——— TMDB verisi (varsa)
function tmdbYukle(v) {
  if (!v || typeof v !== "object") return;
  TMDB = v;
  const temiz = x => typeof x === "string" ? x : "";
  const yol = p => /^\/[A-Za-z0-9_.-]+\.(jpg|png|webp)$/.test(p || "") ? p : "";
  const varolan = new Set(Object.values(v.cekirdek || {}).map(x => x && x.id));
  if (v.cekirdek) for (const x of Object.values(v.cekirdek)) if (x) x.p = yol(x.p);
  const sira = Array.isArray(v.ekstraSira) ? v.ekstraSira : null;
  const satir = x => sira && Array.isArray(x) ? Object.fromEntries(sira.map((s, i) => [s, x[i]])) : x;
  EKSTRA = (Array.isArray(v.ekstra) ? v.ekstra : []).map(satir).filter(x => x && (x.t === "f" || x.t === "d") && x.ad && !varolan.has(x.id)).map(x => {
    const vv = Number(x.v) || 0, n = Number(x.n) || 0;
    return { id: Number(x.id) || "", t: x.t, ad: temiz(x.ad), oz: temiz(x.oz), y: temiz(String(x.y || "")), p: yol(x.p),
      yerli: !!x.yerli, k: (Array.isArray(x.k) ? x.k : temiz(x.k).split(" ")).filter(k => KONU_ID[k]), h: [], cumle: temiz(x.o), sid: 2, v: vv, n, skor: skorla(vv, n) };
  });
  CEKIRDEK.forEach(o => { const c = v.cekirdek && v.cekirdek[anahtar(o)]; if (c) { o.v = Number(c.v) || 0; o.n = Number(c.n) || 0; o.skor = c.n ? skorla(o.v, o.n) + 0.3 : 7; } });
  document.querySelectorAll(".tmdb").forEach(e => e.hidden = false);
  document.querySelectorAll(".tmdb-yok").forEach(e => e.hidden = true);
}
// Özetler ayrı dosyada: liste önce açılır, kısa özetler birkaç saniye sonra kartlara gelir.
{ const lg = document.querySelector(".tmdb-logo"); if (lg) { lg.onerror = () => lg.remove(); if (lg.complete && !lg.naturalWidth) lg.remove(); } }
function ozetYukle(v) {
  if (!v || typeof v !== "object") return;
  OZET = v;
  for (const o of EKSTRA) { const s = v[o.t + o.id]; if (!o.cumle && typeof s === "string") o.cumle = s; }
  document.querySelectorAll("p.cumle[data-oz]").forEach(p => { const s = v[p.dataset.oz]; if (typeof s === "string" && s) p.textContent = s; else p.hidden = true; p.removeAttribute("data-oz"); });
}
function afisYukle(v) {
  if (!v || typeof v !== "object") return;
  AFIS = v;
  document.querySelectorAll(".kapak[data-af]").forEach(k => {
    const p = afisYolu(v[k.dataset.af]); k.removeAttribute("data-af");
    if (!p) return;
    const img = new Image(); img.src = RESIM + (k.dataset.b ? "w500" : "w342") + p; img.alt = "";
    img.loading = "lazy"; img.decoding = "async"; img.referrerPolicy = "no-referrer";
    img.onerror = () => img.remove(); k.classList.remove("bos"); k.prepend(img);
  });
}
const json = u => fetch(u, { cache: "no-cache" }).then(r => r.ok ? r.json() : null).catch(() => null);
const AFISLI = /^(tahmin|duello)/;
let afisSozu = null;
fetch("tmdb.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : null).catch(() => null).then(v => {
  tmdbYukle(v);
  if (!v) return yol();
  afisSozu = json("tmdb-afis.json").then(afisYukle);
  if (AFISLI.test(location.hash.slice(1))) { goster(el("p", "buyuk", "Afişler yükleniyor…")); afisSozu.then(yol); } else yol();
  afisSozu.then(() => json("tmdb-ozet.json")).then(ozetYukle);
});
})();
