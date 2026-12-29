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
    { a: "En düşük düzeyde olsun", sid: 0 }, { a: "Biraz olabilir", sid: 1 }, { a: "Sorun değil", sid: 2 }] },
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
const turYazi = o => (o.t === "f" ? "Film" : "Dizi") + " · " + (o.yerli ? "Yerli" : "Yabancı") + (yilOf(o) ? " · " + yilOf(o) : "") + (uzunluk(o) ? " · "+uzunluk(o) : "");

// Tek sekmede tüm keşif ekranlarının ortak yapım tercihi.
let bicim='';
try { const b=sessionStorage.getItem('yze-bicim'); if(b==='f'||b==='d')bicim=b } catch {}
const uygun=o=>!bicim||o.t===bicim;
function bicimSec(v){
 bicim=v;
 try {sessionStorage.setItem('yze-bicim',v)} catch {}
}
function bicimBar(yenile){
 const bar=el('div','bicim');
 bar.setAttribute('role','group');bar.setAttribute('aria-label','Yapım türü');
 for(const [v,ad] of [['','Tümü'],['f','Filmler'],['d','Diziler']]){
  const btn=dugme(ad,'',()=>{
   if(bicim===v)return;
   bicimSec(v);
   for(const x of bar.children)x.setAttribute('aria-pressed',String(x===btn));
   yenile();
   ekran.querySelector('.bicim [aria-pressed=true]')?.focus({preventScroll:true});
  });
  btn.setAttribute('aria-pressed',String(v===bicim));bar.append(btn);
 }
 return bar;
}
function uzunluk(o){
 const m=bilgi(o);
 return o.t==='f'?(m.min?m.min+' dk':''):[m.seasons&&m.seasons+' sezon',m.episodes&&m.episodes+' bölüm'].filter(Boolean).join(' · ');
}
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
  k.dataset.tip=o.t; k.dataset.b = buyuk ? "1" : "";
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
const ruhUygun = o => uygun(o)&&(!ruh || RUH_ID[ruh][3](o));
function ruhSec(id) { ruh = ruh === id ? "" : id; try { sessionStorage.setItem("yze-ruh", ruh); } catch {} }
function ruhSerit(sonra) {
  return el("div", "ruh",
    el("p", "ruh-baslik", "Bu akşam ruh hâlin nasıl?"),
    el("div", "ruh-cipler", ...RUH.map(r => { const b = dugme(r[2], "cip" + (ruh === r[0] ? " secili" : ""), () => { ruhSec(r[0]); sonra(); }); b.setAttribute("aria-pressed", String(ruh === r[0])); return b; }),
      bag("10 soruluk testi çöz", "#test", "cip test-cip")));
}
function konular() {
  document.body.dataset.e = "konular";
  const ara = el("input"); ara.type = "search"; ara.placeholder = "Yapım, oyuncu veya yönetmen ara"; ara.setAttribute("aria-label", "Film ya da dizi ara");
  const sonuclar = el("div", "izgara");
  const izgara = el("div", "konular", ...KONU.filter(k=>konuListesi(k).length).map(konuKarti));
  const kucult = s => s.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
  ara.addEventListener("focus", () => iliskiYukle().then(() => { if (ara.value) ara.oninput(); }), { once: true });
  ara.oninput = () => {
    const q = kucult(ara.value.trim());
    if (q.length < 2) { sonuclar.replaceChildren(); izgara.hidden = false; return; }
    const tq = temizle(q), yakin = o => { const a = temizle(o.ad + " " + (o.oz || "")); return a.startsWith(tq) ? 0 : a.includes(tq) ? 1 : 2; };
    const bul = [...CEKIRDEK, ...EKSTRA].filter(o => uygun(o)&&o.ara.includes(tq)).map(o => [yakin(o), o]).sort((a, b) => a[0] - b[0] || (b[1].n || 0) - (a[1].n || 0)).slice(0, 48).map(x => x[1]);
    izgara.hidden = true;
    sonuclar.replaceChildren(...(bul.length ? bul.map(kart) : [el("p", null, "Bu adla bir yapım bulamadım.")]));
  };
  const ruhAlan = el("div", "ruh-sonuc");
  if (ruh) {
    const l = puanSirasi([...CEKIRDEK, ...EKSTRA].filter(ruhUygun));
    let sayfa = 1; const iz = el("div", "izgara"), daha = el("div", "sira");
    const ciz = () => { iz.replaceChildren(...l.slice(0, sayfa * 24).map(kart)); daha.replaceChildren(...(l.length > sayfa * 24 ? [dugme("Daha fazla göster (" + (l.length - sayfa * 24).toLocaleString("tr-TR") + ")", "", () => { sayfa++; ciz(); })] : [])); };
    ciz();
    ruhAlan.append(el("h2", "ara-baslik", RUH_ID[ruh][2] + ": " + l.length.toLocaleString("tr-TR") + " yapım"), iz, daha,
      el("h2", "ara-baslik ust-bosluk", "Bu ruh hâline uyan konular"));
    izgara.replaceChildren(...KONU.filter(k => konuListesi(k).length).map(konuKarti));
  }
  goster(bag("← Ne izlesem?", "#", "geri-ic"), el("h1", "orta", "Konular"), bicimBar(()=>{const q=ara.value;konular();const a=ekran.querySelector("input");a.value=q;a.oninput()}), ruhSerit(konular), el("div", "ara", ara), sonuclar, ruhAlan, izgara);
}
function konu(id) {
  const k = KONU_ID[id];
  if (!k) return konular();
  document.body.dataset.e = "konu";
  let yer = "", sayfa = 1;
  let liste = puanSirasi(konuListesi(k));
  const izgara = el("div", "izgara"), daha = el("div", "sira");
  const ciz = () => {
    const l = liste.filter(o => (yer === "" || o.yerli === (yer === "1")));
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
    el("h1", "orta", k[1]),
    el("p", "buyuk", k[3]),
    ruh ? el("p", "ruh-not", "Ruh hâli filtresi açık: " + RUH_ID[ruh][2] + " ", dugme("Kaldır", "yazi", () => { ruhSec(ruh); konu(id); })) : null,
    bicimBar(()=>{liste=puanSirasi(konuListesi(k));sayfa=1;ciz()}),el("div", "filtre", secici([["Hepsi", ""], ["Yerli", "1"], ["Yabancı", "0"]], v => yer = v)),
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
      const b = dugme(c.a, "sik" + ((n===0?(c.tur||"")===bicim:cevap[n]===i) ? " secili" : ""), () => { cevap[n] = i; if(n===0)bicimSec(c.tur||""); n + 1 < SORU.length ? test(n + 1) : hesapla(); });
      return b;
    }))
  );
  ekran.querySelector(".cubuk i").style.width = ((n) / SORU.length * 100) + "%";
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

// İzleyeceğim: bu hafta izleme listesine girer
let IZ_HAVUZ = null;
const izHavuz = () => IZ_HAVUZ || (IZ_HAVUZ = [...CEKIRDEK, ...EKSTRA.slice(0, 160)].filter(o => uid(o)));
const izAnahtar = u => "iz-" + b36(haftaNo()) + ":" + u;

function detayAc(o) {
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
    havuzda ? izDug : null, havuzda ? el("p", "kucuk-not", "İzleyeceğim dediklerin, bu haftanın izleme listesine sayılır.") : null,
    OY_ACIK ? null : kapaliNot(), mesaj, link, ekstraDetay(o,d))));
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
const filmHavuz = () => katalog.filter(o => o.t === "f" && kapakOf(o) && uid(o));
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
  const havuz = [...CEKIRDEK, ...EKSTRA.slice(0, 400)].filter(o=>uygun(o)&&varKapak(o));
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
// ——— Türkiye ne izliyor: bu hafta en çok "izleyeceğim" denenler
async function gundem() {
  document.body.dataset.e = "gundem";
  const bas = [bag("← Ne izlesem?", "#", "geri-ic"), el("p", "ust", "Bu hafta"), el("h1", "orta", "YZEAnket’te bu hafta"),
    el("p", "buyuk", "Haftalık seçkide site kullanıcılarının bu hafta en çok “izleyeceğim” dediği yapımlar. Bir yapımın kartına dokun, İzleyeceğim de, listeye sen de katıl.")];
  goster(...bas, el("p", null, "Yükleniyor…"));
  const H = izHavuz().filter(uygun);
  let O = {}, hata = !OY_ACIK;
  if (OY_ACIK) try { O = await oyOku(H.map(o => izAnahtar(uid(o)))); } catch { hata = true; }
  if (location.hash !== "#gundem") return;
  const sirali = H.map(o => ({ o, n: (O[izAnahtar(uid(o))] || { a: 0 }).a })).filter(x => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 20);
  const govde = sirali.length
    ? el("ol", "gundem", ...sirali.map((x, i) => el("li", null, el("span", "sira-no", String(i + 1)), kart(x.o), el("p", "kucuk-not", x.n.toLocaleString("tr-TR") + " kişi izleyeceğim dedi"))))
    : el("div", "bos-kutu", el("p", null, hata ? "Liste site yayına alınınca dolmaya başlayacak." : "Bu hafta henüz kimse seçmedi. İlk sen ol!"), bag("Konulara göz at", "#konular", "dugme"));
  goster(...bas,bicimBar(gundem), govde);
}

// ——— yönlendirme
function yol() {
  const h = location.hash.slice(1);
  document.querySelectorAll("dialog.detay").forEach(d => d.remove());
  if(Object.hasOwn(ekranlar,h))return ekranlar[h]();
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
  for (const o of EKSTRA) { const s = v[o.t + o.id]; if (typeof s === "string") o.ozet = s; }
  if (katalog.length) hazir();
  document.querySelectorAll("p.cumle[data-oz]").forEach(p => { const s = v[p.dataset.oz]; if (typeof s === "string" && s) p.textContent = s; else p.hidden = true; p.removeAttribute("data-oz"); });
}
function afisYukle(v) {
  if (!v || typeof v !== "object") return;
  AFIS = v;
  if (TMDB && TMDB.cekirdek) for (const [k, c] of Object.entries(TMDB.cekirdek)) if (c && !c.p && c.id) c.p = afisYolu(v[k[0] + c.id]);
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
// Katalog ve açıklanabilir sıralama
let db={}, katalog=[], bolumler=[], sonCark, geriDon;
const kod=o=>o.t+(tmdbIdOf(o)||':'+o.ad), bilgi=o=>db[kod(o)]||{};
const temizle=s=>String(s||'').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,' ').trim();
const turler={28:'aksiyon',12:'macera',16:'animasyon',35:'komedi',80:'suc',99:'belgesel',18:'dram',10751:'aile',14:'fantastik',36:'tarih',27:'korku',10402:'muzik',9648:'gizem',10749:'romantik',878:'bilimkurgu',53:'gerilim',10752:'savas',37:'western',10759:'aksiyon',10765:'fantastik',10768:'savas'};
const isim={absurt:'Absürt mizah',dram:'Dram',gerilim:'Gerilim',suc:'Suç',aksiyon:'Aksiyon',komedi:'Komedi',ask:'Aşk',romantik:'Romantik',aile:'Aile',tarih:'Tarih',gizem:'Gizem',polisiye:'Polisiye',macera:'Macera',bilimkurgu:'Bilim kurgu',korku:'Korku',animasyon:'Animasyon',fantastik:'Fantastik',savas:'Savaş',belgesel:'Belgesel',muzik:'Müzik',ihanet:'İhanet',intikam:'İntikam',mafya:'Organize suç',plan:'Strateji',dost:'Dostluk',kimlik:'Gizli kimlik',zaman:'Zaman oyunları',hafiza:'Hafıza',uzay:'Uzay',spor:'Spor',soygun:'Soygun',distopya:'Distopya',mahkeme:'Adalet',genc:'Gençlik',sasirt:'Ters köşe',sicak:'İç ısıtan',ilham:'İlham',akil:'Zihin oyunları',hizli:'Hızlı tempo',yavas:'Ağır tempo',agir:'Yoğun dram',hafif:'Hafif anlatım',gercek:'Gerçek olaylar',hayat:'Hayatta kalma',karanlik:'Kara mizah',okul:'Okul',yol:'Yolculuk',sanat:'Sanat',teknoloji:'Teknoloji',iktidar:'İktidar mücadelesi',bilim:'Bilim',kacis:'Kaçış',sorusturma:'Soruşturma',ailebag:'Aile bağları',askengel:'İmkânsız aşk',donus:'Geçmişle yüzleşme',meslek:'Meslek hayatı',koy:'Taşra',dogal:'Doğa',futbol:'Futbol',deniz:'Deniz',buyu:'Büyü',western:'Western'};
const desen={
absurt:/absurt|absurd|surreal comedy/,karanlik:/dark comedy|black comedy|kara mizah/,
ihanet:/ihanet|betray|aldat|double cross/,intikam:/intikam|revenge|vengeance|hesap sorm/,mafya:/mafya|gangster|mafia|organize crime|suc orgutu|kartel|cete/,plan:/strateji|mastermind|con artist|heist|buyuk plan|dolandirici/,dost:/dostlu|arkadas|friendship|best friend/,kimlik:/kimlig|kimlik|undercover|secret identity|gizli ajan/,zaman:/time travel|time loop|zamanda|zaman yolcu|zaman dongu/,hafiza:/hafiza|bellek|amnesia|memory loss|anilar/,uzay:/uzay|gezegen|space|alien|astronaut|astronot/,spor:/sporcu|sport|basketbol|boks|sampiyon|olimpiyat|futbol/,soygun:/soygun|heist|robbery/,distopya:/distopya|dystopia|kiyamet|apocalyp/,mahkeme:/avukat|mahkeme|courtroom|lawyer|yargic/,genc:/teenag|ergenlik|lise ogrenci|coming of age/,hayat:/hayatta kal|surviv/,okul:/okul|school|ogretmen|ogrenci/,yol:/road trip|yolculuk|journey/,teknoloji:/artificial intelligence|yapay zeka|hacker|robot|sanal gercek/,iktidar:/iktidar|taht|throne|power struggle/,bilim:/bilim insan|scientist|laboratuvar|physicist/,kacis:/hapisten|prison escape|firar|escape from/,sorusturma:/dedektif|detective|sorustur|investigation|cinayet/,ailebag:/babas|annes|kardes|family relationship|mother daughter|father son/,askengel:/yasak ask|forbidden love|imkansiz ask|star crossed/,donus:/gecmisi|yillar sonra|return home|eve don/,meslek:/is yeri|ofis|workplace|hospital|hastane/,koy:/kasaba|koyunde|small town|village/,futbol:/futbol|soccer/,deniz:/okyanus|gemi|shipwreck|ocean/,buyu:/buyucu|magic|wizard/,muzik:/muzik|sarkici|musician/,gercek:/based on true|gercek bir olay|gercek bir hikaye/,romantik:/asik ol|ask hikaye|love story/,gizem:/gizem|mystery/,suc:/cinayet|suc orgut|crime/,dram:/dram|trajedi/,dogal:/wildlife|nature documentary|buzul|vahsi doga|gezegenimiz|yaban hayat/};
const diziTemalari={
 'Sen Çal Kapımı':'meslek romantik','Hercai':'intikam ailebag askengel',"Fatmagül'ün Suçu Ne?":'mahkeme dram','Kadın':'ailebag dram','Muhteşem Yüzyıl: Kösem':'iktidar tarih plan','Sadakatsiz':'ihanet ailebag','Kızım':'ailebag dram','İstanbullu Gelin':'ailebag askengel','Aşk 101':'okul dost genc','Siyah Beyaz Aşk':'mafya askengel','Börü':'aksiyon dost','Zeytin Ağacı':'dost donus','50M²':'kimlik mafya','Erkenci Kuş':'meslek romantik','Terzi':'meslek ailebag gizem','Yakamoz S-245':'deniz hayat bilim','Sen Anlat Karadeniz':'ailebag kacis','Masum':'sorusturma ailebag','Fatma':'suc donus','Şahmaran':'fantastik askengel','Vatanım Sensin':'kimlik tarih ailebag','Pera Palas’ta Gece Yarısı':'zaman gizem','Anne':'ailebag kacis','İşler Güçler':'meslek dost absurt','Sıcak Kafa':'distopya hayat','Kardeş Payı':'teknoloji ailebag absurt','Kiralık Aşk':'meslek romantik','Kuş Uçuşu':'meslek iktidar plan','Avlu':'hayat ailebag','Uzak Şehir':'ailebag iktidar','Yaratılan':'bilim fantastik','Kara Para Aşk':'mafya sorusturma','Yargı':'mahkeme sorusturma','Eşref Rüya':'mafya askengel','Kübra':'teknoloji gizem','Adını Feriha Koydum':'kimlik askengel','Cesur ve Güzel':'intikam askengel','Medcezir':'genc askengel','Gibi':'dost absurt'
};
const ozel={
 Ezel:'ihanet intikam plan kimlik mafya askengel donus dost',
 'Kurtlar Vadisi':'mafya kimlik plan iktidar','İçerde':'kimlik ailebag mafya ihanet','Çukur':'mafya ailebag intikam','Kuzey Güney':'ailebag askengel donus','Aşk-ı Memnu':'askengel ihanet','Şahsiyet':'hafiza intikam sorusturma','Behzat Ç.':'sorusturma','Leyla ile Mecnun':'dost askengel','Avrupa Yakası':'meslek ailebag','Eşkıya':'ihanet askengel donus','Oldboy':'intikam gizem','The Prestige':'plan intikam','The Godfather':'mafya ailebag iktidar','Peaky Blinders':'mafya iktidar plan','Prison Break':'kacis plan ailebag','Sherlock':'plan sorusturma','Dark':'zaman ailebag','Interstellar':'uzay zaman ailebag','Memento':'hafiza intikam','Inception':'plan soygun','La Casa de Papel':'soygun plan','Parasite':'ailebag plan','Before Sunrise':'yol romantik','The Office':'meslek','Friends':'dost','Succession':'iktidar ailebag','Severance':'meslek hafiza','Shutter Island':'sorusturma gizem','The Truman Show':'kimlik','Whiplash':'muzik sanat','Ted Lasso':'futbol spor','Kabadayı':'mafya ailebag','Hercai':'intikam askengel'};
const gizli=new Set(['sasirt','ihanet','kimlik','intikam','hafiza']);
const seciliTemalar={
 ailebag:[5,6,7,8,9,12,14,15,20,22,23,28,34,36,38,44,49,50,53,54,61,63,64,66,70,71,75,80,83,89,93,94,105,111,112,113,122,127,129,135,137,139,140,143,146,153,156,165,182,194,198,207,213,216,220,221,227],
 dost:[1,2,13,32,39,41,42,46,47,55,57,60,68,70,86,87,88,90,98,104,114,121,124,126,133,141,142,147,155,171,172,189,201,214,222],
 plan:[0,4,5,27,28,33,42,61,64,65,69,72,73,76,85,89,108,115,126,127,128,130,135,146,156,160,202,203,224],
 meslek:[1,3,21,24,30,31,46,57,65,67,77,78,86,91,92,94,102,123,145,181,190,212,223,226],
 iktidar:[4,5,7,10,11,27,66,75,76,80,93,97,101,111,115,127,143,176,192],
 askengel:[2,6,9,12,14,25,29,34,47,58,99,110,148,149,150,151,152,208,209,210],
 sorusturma:[1,16,24,28,52,69,77,78,79,86,109,114,119,125,156,157,158,159,162,212,226,227],
 absurt:[2,13,26,27,31,33,39,40,43,51,56,61,118,124,142,155,188,194],
 zaman:[40,71,118,129,153,169,188,193,204],hayat:[60,73,83,90,100,101,165,167,168,174,177,178,204,205,216,225],
 genc:[32,63,70,84,85,104,110,113,120,121,136,140,172,196,200,207,221],
 teknoloji:[19,41,81,92,96,134,144,181,210,224],bilim:[74,87,91,106,129,168,180,193,205,223,224],
 kimlik:[4,28,33,64,92,108,125,130,196,202],yol:[29,37,44,52,99,138,171,174,208,216,222],
 ilham:[30,48,85,88,102,126,145,147,182,185,186,200,201,221,223],
 sanat:[26,41,46,47,57,59,148,183,184,199,207,211],koy:[9,35,41,45,48,52,53,62,71,109,119,122,199],
 dogal:[106,137],mafya:[4,7,28,37,42,61,76,79,80,127,132,175],
 spor:[85,88,185,186],mahkeme:[49,65,102,220],okul:[32,48,70,84,120,121,172,200,221],uzay:[39,82,129,144,167,170,192,205],
 intikam:[0,7,16,37,108,175,176,217],kacis:[89,126,174,216],buyu:[66,107,136,171,172,213],hafiza:[16,161,209]
};
const takma={126:'Esaretin Bedeli',127:'Baba',128:'Başlangıç',129:'Yıldızlararası',130:'Kara Şövalye',131:'Dövüş Kulübü',132:'Ucuz Roman',135:'Parazit',136:'Ruhların Kaçışı',138:'Yukarı Bak',140:'Ters Yüz',141:'Oyuncak Hikâyesi',143:'Aslan Kral',146:'Evde Tek Başına',147:'Can Dostum',148:'Aşıklar Şehri',149:'Titanik',150:'Not Defteri',151:'Aşk ve Gurur',153:'Zamanda Aşk',156:'Bıçaklar Çekildi',157:'Yedi',158:'Kuzuların Sessizliği',159:'Zindan Adası',160:'Prestij',161:'Akıl Defteri',162:'Kayıp Kız',165:'Sessiz Bir Yer',169:'Geleceğe Dönüş',170:'Yıldız Savaşları',171:'Yüzüklerin Efendisi',172:'Harry Potter ve Felsefe Taşı',174:'Çılgın Max Öfkeli Yollar',176:'Gladyatör',177:'Er Ryanı Kurtarmak',179:'Schindlerin Listesi',182:'Umudunu Kaybetme',193:'Geliş',197:'Yeşil Yol',198:'Hayat Güzeldir',200:'Ölü Ozanlar Derneği',202:'Sıkıysa Yakala',205:'Marslı',208:'Gün Doğmadan',209:'Sil Baştan',210:'Aşk',216:'Zombi Ekspresi',227:'Tutsak'};
function hazir(){
 for(const [k,ids] of Object.entries(seciliTemalar))for(const i of ids)CEKIRDEK[i]?.etiket.add(k);
 katalog=[...CEKIRDEK,...EKSTRA];
 for(const o of katalog){
 const m=bilgi(o);
 o.ara=temizle(o.ad+' '+(o.oz||'')+' '+(takma[o.i]||'')+' '+(m.cast||[]).join(' ')+' '+(m.director||[]).join(' '));
 const txt=temizle((o.ozet||o.cumle)+' '+(m.kw||[]).join(' '));
 o.etiket=new Set([...(o.etiket||[]),...o.k,...o.h,...(m.genres||[]).map(x=>turler[x]).filter(Boolean),...(m.et||[]),o.yerli?'yerli':'yabanci']);
 if(!o.cekirdek)o.sid=null;
 for(const [k,re] of Object.entries(desen))if(re.test(txt))o.etiket.add(k);
 for(const k of (o.cekirdek?ozel[o.ad]||'':o.yerli&&o.t==='d'?diziTemalari[o.ad]||'':'').split(' '))if(k)o.etiket.add(k);
 if(m.min&&o.t==='f'&&!o.cekirdek&&m.min<=90)o.k.push('kisa');
 if(m.episodes&&o.t==='d'&&!o.cekirdek&&m.episodes<=10)o.k.push('mini');
 if(m.episodes>36&&o.t==='d'&&!o.cekirdek)o.k.push('uzun');
 if(m.min&&o.t==='f')o.etiket.add('f:'+(m.min<=90?'k':m.min<=130?'o':'u'));
 if(m.episodes&&o.t==='d')o.etiket.add('d:'+(m.episodes<=10?'m':m.episodes<=36?'o':'u'));
 if(o.etiket.has('sorusturma'))o.etiket.add('polisiye');
 if(!o.cekirdek){o.k=[...new Set([...o.k,...[...o.etiket].filter(k=>KONU_ID[k]&&k!=='aile')])];o.cumle=[...o.etiket].filter(k=>isim[k]&&!gizli.has(k)).slice(0,3).map(k=>isim[k]).join(' · ')}
 }
}
const izlendi=o=>!!bolum('bitti')[kod(o)];
function puan(o,w){
 let total=0,hits=[];
 for(const [k,v] of Object.entries(w))if(o.etiket.has(k)){total+=v;if(v>0&&isim[k])hits.push(k)}
 hits.sort((a,b)=>w[b]-w[a]);
 return {o,p:total,hits,neden:hits.length?['Öne çıkan ortak özellikler · '+hits.slice(0,3).map(k=>isim[k]).join(' · ')]:[]};
}
function sirala(a){
 return a.sort((x,y)=>y.p-x.p||(y.o.skor||0)-(x.o.skor||0)||renk(x.o.ad)-renk(y.o.ad)||x.o.ad.localeCompare(y.o.ad,'tr'));
}
function sun(a,baslik,back,not=''){
 geriDon=back;sonuc={liste:sirala(a.filter(r=>!izlendi(r.o))),bas:0,baslik,kaynak:'kesif',not};sonucGoster();
}
const dagit=()=>katalog.filter(o=>!izlendi(o));
function hesapla(){
 const sec=cevap.map((v,i)=>SORU[i].c[v]),[t,z,,,a,y,,,s]=sec;
 const list=dagit().filter(o=>(!('yerli'in y)||o.yerli===!!y.yerli)&&(!a.aile||o.k.includes('aile')&&o.sid===0)&&(s.sid===2||o.sid!=null&&o.sid<=s.sid));
 const rows=list.map(o=>{
 let p=0,why=[];
 for(const c of sec){
 const r=puan(o,c.p||{});p+=r.p;
 if(c.n&&r.p>0)why.push([r.p,c.n+(r.hits.length?' ('+r.hits.slice(0,2).map(k=>isim[k]).join(', ')+')':'')]);
 }
 return {o,p,neden:why.sort((a,b)=>b[0]-a[0]).slice(0,2).map(x=>x[1])};
 });
 sun(rows,'Bu akşam için seçtiklerin',()=>test(0),'Tür, ülke ve içerik sınırların korundu. Süre bir tercihtir. Şiddet sınırı varsa değerlendirilmemiş yapımlar gösterilmez.');
}
function sonucGoster(){
 document.body.dataset.e='sonuc';
 const {bas,baslik,not}=sonuc,liste=bicim?sonuc.liste.filter(r=>uygun(r.o)):sonuc.liste,uc=liste.slice(bas,bas+3);
 goster(bag('← Ne izlesem?','#','geri-ic'),el('p','ust','SENİN SEÇKİN'),el('h2',null,baslik),bicimBar(()=>{sonuc.bas=0;sonucGoster()}),not&&el('p','kucuk-not',not),
 !uc.length?el('p','bos-kutu','Bu tercihlerle eşleşen izlenmemiş yapım bulamadım. Bir tercihi değiştirerek yeniden deneyebilirsin.'):el('div','oneriler',...uc.map((r,i)=>el('article','oneri',kapak(r.o,true),el('div','oneri-yazi',el('span','sira-no',String(bas+i+1)),el('h3',null,r.o.ad),el('p','meta',turYazi(r.o)),el('p','neden',el('b',null,'Neden bu? '),r.neden.length?r.neden.join(' · '):'Temel filtrelerine uyuyor. Tema eşleşmesi zayıf.'),el('p','cumle',r.o.cumle),dugme('Ayrıntılar','kucuk',()=>detay(r.o)))))),
 el('div','sira',bas?dugme('Öncekiler','',()=>{sonuc.bas-=3;sonucGoster()}):null,bas+3<liste.length?dugme('Başka öner','ana',()=>{sonuc.bas+=3;sonucGoster()}):null,dugme('Seçimi değiştir','',geriDon||(()=>test(0)))));
}

// Sahne metinleri özgün kurgu. Kapaklar temsili, olay örgüsü aktarılmaz.
const sahneler=`
0 Yıllar sonra başka bir adla eski dostlarının masasına oturuyorsun.|ihanet intikam kimlik dost
1 Ankara’da sabahın dördünde tek bir tanığın ifadesi değişiyor.|sorusturma polisiye suc
2 Bir vapuru kaçırıyorsun ve karşı kıyıda bambaşka bir hayat başlıyor.|romantik fantastik komedi
3 Bir derginin son baskısı öncesi herkes aynı sırrı saklıyor.|meslek komedi ailebag
4 Bir suç örgütüne sızmak için en yakınlarına bile yalan söylemelisin.|kimlik mafya plan
5 Sarayda bir mühür el değiştiriyor, üç kardeş sıraya giriyor.|iktidar tarih ihanet
6 Kalabalık bir aile sofrasında iki kişi göz göze gelmekten kaçınıyor.|askengel ailebag romantik
7 Mahallenin tek çıkışını kapatmışlar. İçeride ailenden biri var.|mafya ailebag aksiyon
8 Bayram için eve dönüyorsun. Çocukluk odan boşaltılmış.|ailebag donus dram
10 Bir oba kış bastırmadan önce yeni bir yurt bulmak zorunda.|tarih macera hayat
12 İki kardeşin hayali aynı, ödemeye hazır oldukları bedel farklı.|ailebag dram ihanet
13 Sıradan bir apartman toplantısı üç saatlik bir prestij savaşına dönüşüyor.|komedi absurt dost
16 Emekli bir adam her sabah kendine mühürlü bir zarf bırakıyor.|hafiza gizem intikam
17 Aynı otobüste karşılaşan iki yabancının hayatları kesişiyor.|dram ailebag
18 Bir kazıda bulunan desen çocukluğundan beri defterinde.|gizem fantastik donus
20 Eski bir gece kulübünde son şarkı sana ithaf ediliyor.|muzik tarih donus
22 Sokakta tek televizyonu olan evin önüne sandalyeler diziliyor.|ailebag sicak komedi
25 Yıllar sonra gelen düğün davetiyesinin arkasında bir adres var.|askengel romantik donus
27 Tahta geçmesi en az beklenen kişi sabah kral olarak uyanıyor.|iktidar komedi tarih
28 İki ayrı tarafta çalışan kardeşler aynı dosyanın peşinde.|kimlik ailebag sorusturma
30 Nöbetin son dakikasında kimsenin tanımadığı bir hasta geliyor.|meslek dram gizem
32 Yatılı okulda gece yarısı bütün sınıf tek kişiyi kurtarmaya çalışıyor.|okul dost komedi
33 İki aile aynı konağa talip. İkisi de sahte bir misafir çağırmış.|komedi kimlik tarih
34 Bir yol ayrımında aşkın ve yılların emeği arasında kalıyorsun.|romantik dram ailebag
36 Ayrı büyüyen kardeşler eski bir dükkânda yeniden buluşuyor.|ailebag komedi sicak
37 Uzun bir ayrılığın ardından döndüğün sokakta seni kimse tanımıyor.|donus ihanet suc
38 Küçük bir çocuk, babasının hiç anlatmadığı köyüne gidiyor.|ailebag koy dram
39 Galaksinin en uzak pazarında Türkçe pazarlık sesi duyuyorsun.|uzay komedi bilimkurgu
41 Kasabaya yeni bir cihaz geliyor. Akşama kadar herkes uzman oluyor.|koy komedi teknoloji
42 Bir dolandırıcı yanlışlıkla kendi kurduğu tuzağa düşüyor.|plan soygun komedi
44 Cephede kaybolmuş bir çocuk elini bırakmıyor.|savas gercek ailebag
45 Kar yolları kapatıyor. Otelde yıllardır ertelenen bir konuşma başlıyor.|yavas dram ailebag
47 İki genç şair son kâğıtlarını aynı yarışmaya ayırıyor.|sanat dost tarih
50 İlk kez tanışan iki aileye aynı hikâyenin farklı sürümleri anlatılmış.|komedi ailebag kimlik
52 Bir konvoy gece boyunca bozkırda isimsiz bir yer arıyor.|sorusturma yavas gizem
53 İlk kitabınla kasabana dönüyorsun. Baban seni istasyonda bekliyor.|koy ailebag donus
58 Bir sahafın rafında iki yabancı aynı plağa uzanıyor.|romantik muzik dram
59 Kalabalık salon susuyor. İlk notada çocukluğunun sokağına dönüyorsun.|muzik gercek donus
60 Dağda telsiz kesiliyor. Ekibinle şafaktan önce karar vermelisin.|savas hayat aksiyon
61 Aile işletmesinin bodrumunda kimsenin bilmemesi gereken bir kapı var.|karanlik ailebag suc
64 Bir öğretmenin ikinci işi ailesinden sakladığı bir suç düzenine dönüşüyor.|suc ailebag kimlik
65 Genç bir avukat ilk büyük davasında kendi kurallarını sorguluyor.|mahkeme meslek suc
66 Kalede cenaze sürerken üç ayrı varis ordu topluyor.|iktidar fantastik ihanet
67 Ofiste herkesin sıradan davrandığı tek gün kameraların kurulduğu gün.|meslek komedi
68 Arkadaşların bir kafede sana hiç beklemediğin bir ev arkadaşı buluyor.|dost komedi sicak
69 Kilitli odada tek ipucu ters çalışan bir saat.|sorusturma gizem akil
70 Kasabanın elektriği kesiliyor. Telsizden kayıp arkadaşının sesi geliyor.|gizem bilimkurgu dost
71 Çocukluğunun fotoğrafında henüz doğmamış biri var.|zaman ailebag gizem
72 Kasaya ulaşmak için önce içerideki herkesin güvenini kazanmalısın.|soygun plan gerilim
73 Bir çocuk oyununun kuralları açıklanıyor. Kaybeden geri dönemiyor.|hayat gerilim distopya
74 Bir mühendis alarmı duyuyor ama kimse binayı boşaltmak istemiyor.|gercek tarih bilim
75 Taç giyme töreninden önceki gece aile içinde bir oylama yapılıyor.|iktidar tarih ailebag
76 Eski bir fabrikada kentin geleceği bir aile toplantısına bağlı.|mafya iktidar tarih
77 Yirmi yıl önce kapanmış bir dosyadan yeni bir parmak izi çıkıyor.|sorusturma suc donus
78 Bir sorgu odasında suçlunun hangi soruyu beklediğini çözmeye çalışıyorsun.|sorusturma polisiye akil
80 Gündüz suç dünyasını yöneten biri akşam aile terapisine yetişiyor.|mafya ailebag dram
81 Yeni bir uygulama arkadaşlarının senin hakkındaki düşüncelerini satıyor.|teknoloji distopya bilimkurgu
83 Terk edilmiş bir şehirde tek erzak çantanı bir yabancıyla paylaşıyorsun.|hayat distopya yol
85 Şampiyonun karşısında ilk hamle sırası sende. Salon sessiz.|plan spor ilham
88 Küme düşmek üzere olan bir takıma hiç deneyimi olmayan bir koç geliyor.|futbol spor sicak
89 Hapishanenin duvarındaki çizimin aslında bir plan olduğunu fark ediyorsun.|kacis plan gerilim
90 Issız adada sabah sisin içinden çalışan bir telefon sesi geliyor.|hayat gizem macera
91 Doktorlar aynı belirtilerden üç farklı sonuca varıyor.|meslek gizem sorusturma
92 İş çıkışında cebinden kendi el yazınla yazılmış yabancı bir not çıkıyor.|hafiza meslek teknoloji
93 Bir medya devinin çocukları babalarının koltuğu için pazarlığa oturuyor.|iktidar ailebag dram
94 Restoranın açılışına on dakika kala bütün siparişler karışıyor.|meslek ailebag dram
96 Bilgisayarında sana ait olmayan bir banka hesabı açılıyor.|teknoloji suc gerilim
98 Siperden çıkan bir mektubu sahibine ulaştırmak için gün batımına kadar vaktin var.|savas tarih dost
100 Boş bir metropolde bütün tabelalar aynı geri sayımı gösteriyor.|hayat distopya gizem
106 Buzulların altında daha önce hiç kaydedilmemiş bir ses duyuluyor.|belgesel dogal bilim
108 Müzayedenin en değerli parçası herkes bakarken kayboluyor.|soygun plan gizem
114 Apartmandaki üç komşu üst kattaki sesleri araştırmak için ekip kuruyor.|sorusturma komedi gizem
119 Küçük kasabanın gündelik düzenini kıyıya vuran bir sır bozuyor.|koy gizem sorusturma
126 Bir hücrede yıllarca sürecek bir dostluğun ilk cümlesi kuruluyor.|dost kacis dram
127 Aile düğününe gelen biri senden geri çeviremeyeceğin bir iyilik istiyor.|mafya ailebag iktidar
128 Birinin rüyasına girdiğinde çıkış kapısını unuttuğunu fark ediyorsun.|akil bilimkurgu plan
129 Uzaydaki bir saatlik görev dünyada yıllara mal olacak.|uzay zaman bilimkurgu
134 Şehrin aynı dakikayı ikinci kez yaşadığını sadece sen biliyorsun.|teknoloji bilimkurgu akil
135 Bir malikânenin kapısından giren iki aile farklı dünyalar görüyor.|ailebag karanlik gerilim
139 Eski bir gitar aile albümünde eksik olan sayfayı hatırlatıyor.|muzik ailebag animasyon
144 Boş bir gezegende çalışan robot ilk kez bir çiçek görüyor.|uzay animasyon teknoloji
148 İki müzisyen son tren kalkana kadar birlikte çalıyor.|muzik romantik sanat
149 Bir yolcu gemisinde hiç karşılaşmaması gereken iki insan tanışıyor.|deniz romantik tarih
153 Bir günü yeniden yaşayabilsen sadece bir cümleyi değiştirirdin.|zaman romantik sicak
156 Vasiyet okunduğunda odadaki herkes şüpheli oluyor.|sorusturma ailebag gizem
160 İki rakip aynı gösterinin sırrına ulaşmak için yıllarını veriyor.|plan gizem sanat
165 Bir çıtırtı bütün ailenin yerini ele verebilir.|hayat korku gerilim
167 Terk edilmiş uzay istasyonunda hareket sensörü yanıyor.|uzay korku bilimkurgu
169 Eski bir garajda çalışan araç seni doğumundan öncesine götürüyor.|zaman macera bilimkurgu
171 Tek bir emaneti taşımak için yurdunu terk ediyorsun.|fantastik yol dost
175 Emekli bir tetikçinin telefonu yıllar sonra yeniden çalıyor.|intikam aksiyon suc
180 Bir araştırma ekibi keşiflerinin sonuçları konusunda ikiye bölünüyor.|bilim tarih gercek
183 Konser provasında tek bir vuruşu yüzüncü kez tekrarlıyorsun.|muzik meslek dram
185 Hiç kimsenin şans vermediği bir sporcu final için ringe çıkıyor.|spor ilham dram
188 Her sabah radyoda aynı haberle uyanıyorsun.|zaman komedi fantastik
193 Dünyaya gelen ilk yabancı mesajı çevirmek sana düşüyor.|uzay bilim bilimkurgu
200 Öğretmenin ilk derste kitabı kapatıp pencereyi açmanı istiyor.|okul ilham dram
203 Bir gecede üç kasayı açmak için eski ekibi topluyorsun.|soygun plan dost
205 Başka bir gezegende ekebileceğin son tohum elinde.|uzay hayat bilim
208 Avrupa’da bir gece trenden hiç tanımadığın biriyle iniyorsun.|romantik yol yavas
209 Hatırlamak istediğin tek anı bir makine silmek üzere.|hafiza romantik bilimkurgu
216 Hareket eden trenin son vagonunda kimseye açılmaması gereken bir kapı var.|hayat korku aksiyon
224 Savaş sırasında çözülemeyen bir mesajı okumak için ekip topluyorsun.|bilim gercek tarih
226 Küçük bir gazete haberi yıllardır süren bir sessizliği bozuyor.|sorusturma gercek meslek
227 Bir çocuğun kaybolduğu sokakta hiç kimse aynı şeyi anlatmıyor.|sorusturma gerilim ailebag
`.trim().split('\n').map(line=>{
 const [a,b]=line.split('|'),i=a.indexOf(' ');
 return {ornek:CEKIRDEK[+a.slice(0,i)],ad:a.slice(i+1),tags:b.split(' ')};
});
function sahne(){
 const d=new Set(),s=[];
 for(const x of karistir(sahneler,Date.now()%100000)){
 if(d.has(x.tags[0]))continue;
 d.add(x.tags[0]);s.push(x);if(s.length===4)break;
 }
 sayfa('Bir sahne seç','Hangi hikâyeye girmek isterdin?',bicimBar(()=>{}),el('div','scenes',...s.map(x=>{
 const b=dugme(el('b',null,x.ad),'still',()=>sahneSonuc(x));b.prepend(foto(x.ornek));return b;
 })),dugme('Başka sahneler göster','',sahne),el('p','kucuk-not','Sahneler bu test için yazıldı. Görseller atmosferi temsil eder.'));
}
function sahneSonuc(x){
 const w=Object.fromEntries(x.tags.map((k,i)=>[k,i===0?6:4]));
 const aday=dagit().map(o=>puan(o,w));
 const guclu=new Set(aday.filter(r=>r.hits.length>=2).map(r=>r.o.t));
 const a=aday.filter(r=>r.hits.length>=2||(!guclu.has(r.o.t)&&r.hits.includes(x.tags[0])));
 sun(a,x.ad,sahne,'Sahnenin temaları · '+x.tags.map(k=>isim[k]||k).join(' / '));
}
const konularTR={
 sanat:'Bir sanatçının üretme mücadelesi',okul:'Okulun içinde kurulan dünya',genc:'Büyürken kendini bulmak',teknoloji:'Teknolojinin hayatı değiştirmesi',koy:'Küçük bir yerde iç içe geçen hayatlar',bilim:'Bilimsel keşifler ve sorular',kacis:'Çıkış yolu arayan karakterler',spor:'Rekabet ve antrenman',mahkeme:'Adalet arayışı',yol:'Yol boyunca değişen insanlar',absurt:'Gündelik hayatın saçmalaşması',ilham:'Engellere rağmen devam etmek',
ihanet:'Güvenin sarsılması',intikam:'Hesaplaşma ve intikam',plan:'Rakibinden bir adım önde olan karakterler',kimlik:'Çifte hayat ve gizlenen kimlik',donus:'Geçmişin bugüne etkisi',mafya:'Yeraltı dünyasındaki güç dengeleri',ailebag:'Aile bağlarının sınanması',askengel:'Önünde engeller olan bir aşk',dost:'Dostların birbirine sahip çıkması',akil:'İpuçlarını birleştirmek',zaman:'Zamanla oynayan kurgu',bilimkurgu:'Geleceğe dair fikirler',meslek:'İş ortamındaki ilişkiler',gizem:'Sırların parça parça açılması',iktidar:'İktidarın el değiştirmesi',hafiza:'Belleğe güvenememek',sorusturma:'Adım adım ilerleyen soruşturma',karanlik:'Ciddi olaylardaki kara mizah',hayat:'Zor koşullarda hayatta kalma'};
const odak={
 Ezel:[['Dostların ihaneti ve intikam','ihanet intikam'],['Ramiz Dayı’nın stratejik hamleleri','plan akil'],['Ezel ile Eyşan’ın imkânsız aşkı','askengel romantik'],['Geçmişteki sırların yavaşça çözülmesi','donus gizem'],['Yeraltı dünyasındaki güç mücadelesi','mafya iktidar']],
 'Breaking Bad':[['Sıradan birinin suça yaklaşması','suc kimlik'],['Aileden gizlenen ikinci hayat','ailebag kimlik'],['Kartellerle pazarlık','mafya plan']],
 'Leyla ile Mecnun':[['Mahalledeki dostluklar','dost sicak'],['Absürt mizah','komedi absurt'],['Kavuşması güç iki insan','askengel romantik']],
 'Interstellar':[['Bir ebeveynle çocuğunun bağı','ailebag dram'],['Zamanın farklı akması','zaman bilimkurgu'],['Uzayda hayatta kalmak','uzay hayat']],
 'Game of Thrones':[['Hanedanlar arası çekişme','iktidar ailebag'],['İttifaklar ve ihanet','ihanet plan'],['Büyü ve fantastik dünyalar','buyu fantastik']],
 'Dark':[['Ailelerin birbirine bağlanması','ailebag gizem'],['Zaman döngüleri','zaman bilimkurgu'],['Küçük kasaba sırları','koy gizem']]
};
const metin=k=>konularTR[k]||isim[k];
function sayfa(ust,bas,...ic){
 document.body.dataset.e='kesif';
 goster(bag('← Ne izlesem?','#','geri-ic'),el('p','ust',ust),el('h1','orta',bas),...ic);
}
function foto(o,big=false){
 const img=new Image(),b=bilgi(o).b;
 img.alt=''; img.className='fon';img.decoding='async';img.loading=big?'eager':'lazy';
 if(big)img.fetchPriority='high';
 if(b&&/^\/[\w.-]+$/.test(b))img.src=RESIM+(big?'w1280':'w780')+b;
 else if(kapakOf(o))img.src=RESIM+'w500'+kapakOf(o);
 else img.hidden=true;
 img.onerror=()=>{img.onerror=()=>img.hidden=true;if(b&&kapakOf(o))img.src=RESIM+'w500'+kapakOf(o);else img.hidden=true};
 return img;
}
function serit(ad,list){
 if(!list.length)return null;
 return el('section','raf',el('h2',null,ad),el('div','posterler',...list.map(o=>dugme(el('span',null,kapak(o),el('b',null,o.ad),el('small',null,turYazi(o))),'poster',()=>detay(o)))));
}
function benzer(){
 if(!ILISKI)return iliskiBekle(benzer);
 const q=el('input');q.type='search';q.placeholder='Ezel, Dark, Interstellar…';q.setAttribute('aria-label','Sevdiğin yapımı ara');
 const box=el('div','bulunan');
 q.oninput=()=>{
 const term=temizle(q.value);
 const a=term?katalog.filter(o=>uygun(o)&&o.ara.includes(term)).sort((a,b)=>a.ara.indexOf(term)-b.ara.indexOf(term)).slice(0,24):[0,64,129,2,71,16,72,148].map(i=>CEKIRDEK[i]).filter(uygun);
 box.replaceChildren(...a.map(o=>dugme(el('span',null,el('b',null,o.ad),el('small',null,turYazi(o))),'sik',()=>nedenSevdin(o))));
 if(!a.length)box.append(el('p',null,'Eşleşme bulunamadı. Tümü seçeneğini veya özgün adı dene.'));
 };
 q.oninput();sayfa('Sevdiğinden yola çık','En son neyi sevdin?',bicimBar(q.oninput),el('div','ara',q),box);
}
function nedenSevdin(o){
 if(!ILISKI)return iliskiBekle(()=>nedenSevdin(o));
 const a=(o.cekirdek&&odak[o.ad])||[...o.etiket].filter(k=>isim[k]).sort((a,b)=>Number(!!konularTR[b])-Number(!!konularTR[a])).slice(0,5).map(k=>[metin(k),k]);
 const m=bilgi(o);
 const sec=a.map(([text,t])=>dugme(text,'sik',()=>yaklastir(o,text,t.split(' '))));
 const yon=m.director?.find(ad=>katalog.some(b=>o!==b&&bilgi(b).director?.includes(ad)));
 if(yon)sec.push(dugme((o.t==='f'?'Yönetmen':'Yaratıcı')+' · '+yon,'sik',()=>yaklastir(o,yon,[],null,yon)));
 const oyuncu=m.cast?.find(ad=>katalog.some(b=>o!==b&&bilgi(b).cast?.includes(ad)));
 if(oyuncu)sec.push(dugme('Oyuncu · '+oyuncu,'sik',()=>yaklastir(o,oyuncu,[],oyuncu)));
 sec.push(dugme('Genel havası ve dönemi','sik',()=>yaklastir(o,'Genel benzerlik',[])));
 sayfa(o.ad,'En çok neyi sevdin?',el('div','odak',kapak(o),el('div','siklar',...sec)),dugme('Başka yapım seç','yazi',benzer));
}
function yaklastir(o,title,keys,actor,yon){
 if(!ILISKI)return iliskiBekle(()=>yaklastir(o,title,keys,actor,yon));
 const ref=bilgi(o), kelime=new Set(ref.kw||[]);
 const w={};for(const k of o.etiket)if(isim[k])w[k]=1;
 keys.forEach(k=>w[k]=12);
 const list=[];
 for(const b of dagit()){
 if(kod(b)===kod(o))continue;
 const r=puan(b,w),es=keys.filter(k=>b.etiket.has(k));
 if(actor&&!bilgi(b).cast?.includes(actor))continue;
 if(keys.length&&!es.length)continue;
 const m=bilgi(b);
 if(yon&&!m.director?.includes(yon))continue;
 const ortak=(m.kw||[]).filter(k=>kelime.has(k)).length;
 if(!actor&&!yon&&!keys.length&&!r.p&&!ortak)continue;
 r.p+=Math.min(7,ortak*2.5);
 if(ortak)r.neden.push(ortak+' ortak TMDB anahtar sözcüğü');
 if(!keys.length&&ref.director?.some(d=>m.director?.includes(d)))r.p+=3;
 if(b.t===o.t)r.p+=1;
 if(b.yerli===o.yerli)r.p+=1.5;
 if(b.yerli&&o.yerli&&b.t===o.t)r.p+=1.5;
 const yakin=yilOf(b)&&yilOf(o)&&Math.abs(yilOf(b)-yilOf(o))<=5;
 if(yakin)r.p+=.5;
 if(yon)r.neden=['Ortak imza · '+yon];
 else if(actor)r.neden=['Ortak oyuncu · '+actor];
 else if(!r.neden.length)r.neden=[(b.t==='f'?'Film':'Dizi')+(yakin?' · Aynı dönemde çekilmiş':'')+' · Tema bilgisi sınırlı'];
 list.push(r);
 }
 sun(list,title,()=>nedenSevdin(o),'Çıkış noktan · '+o.ad);
}
const izleKaydi=Object.create(null);
const yayinci={'atv':'www.atv.com.tr','Kanal D':'www.kanald.com.tr','Show TV':'www.showtv.com.tr','TRT 1':'www.trt1.com.tr','Star TV':'www.startv.com.tr','TV8':'www.tv8.com.tr','NOW':'www.nowtv.com.tr','teve2':'www.tv2.com.tr','tabii':'www.tabii.com','puhutv':'puhutv.com','YouTube':'www.youtube.com','Apple TV':'itunes.apple.com'};
const izleMetni={bolum:'1. bölümü izle',film:'Filmi izle',arsiv:'Bölümler',yapim:'Yapımı aç',kirala:'Kirala',satin:'Satın al',magaza:'Kirala veya satın al'};
function izleDugmeleri(o,filtre=''){
 const grup=el('div','izle-dis');
 for(const [ad,[url,tur]] of Object.entries(izleKaydi[kod(o)]||{})){
  if(filtre&&filtre!==ad)continue;
  const a=dis(ad+' · '+izleMetni[tur],url);
  a.setAttribute('aria-label',o.ad+' · '+a.textContent+' (yeni sekme)');
  grup.append(a);
 }
 return grup;
}
function dis(ad,url){
 const a=bag(ad,url,'dugme');a.target='_blank';a.rel='noopener noreferrer';return a;
}
function yorumlar(o){
 const div=el('section','yorum',el('h3',null,'İzleyenlerin notları'),el('p','kucuk-not','Öyküyü ele vermeden bir izlenim bırak. Her satırda bir seçim yapabilirsin.'));
 const id=uid(o);if(!id)return null;
 const oylar=[['Hızlı akıyor','Ağır ilerliyor'],['Tekrar izlerim','Bir kez yeter'],['Oyunculuk öne çıkıyor','Görsellik öne çıkıyor'],['İlk dakikada sarıyor','Sonradan açılıyor']];
 const q=oylar.map((_,i)=>'yorum'+i+':'+id),store=bolum('izlenim');
 const alan=el('div'),mesaj=el('small');div.append(alan,mesaj);
 function ciz(data){
 alan.replaceChildren(...oylar.map((ikili,i)=>el('div','ikili',...ikili.map((y,j)=>{
 const k=q[i],s=j?'b':'a',v=store[k],n=data?.[k]?.[s]||0;
 const b=dugme(y+(data?' · '+n:''),v===s?'secili':'',async()=>{
 const buttons=b.parentElement.querySelectorAll('button');buttons.forEach(x=>x.disabled=true);
 try{await oyVer(k,s,v);store[k]=s;kaydet();const current=data[k]||{a:0,b:0};current[s]++;if(v)current[v]=Math.max(0,current[v]-1);data[k]=current;ciz(data);mesaj.textContent='İzlenimin kaydedildi.'}
 catch{mesaj.textContent='Gönderilemedi. Tekrar deneyebilirsin.';ciz(data)}
 });b.disabled=!data||s===v;b.setAttribute('aria-pressed',String(s===v));return b;
 }))));
 }
 ciz(null);if(OY_ACIK)oyOku(q).then(ciz).catch(()=>mesaj.textContent='İzlenimler şu an yüklenemedi.');else mesaj.textContent='Önizlemede oy gönderilmez.';
 return div;
}
const platformlar={flatrate:'Abonelik',free:'Ücretsiz',ads:'Reklamlı',rent:'Kiralama',buy:'Satın alma'};
function ekstraDetay(o,d){
 const m=bilgi(o),box=el('section','bilgi'),url='https://www.themoviedb.org/'+(o.t==='d'?'tv':'movie')+'/'+tmdbIdOf(o);
 const satir=(ad,val)=>{if(val)box.append(el('p',null,el('strong',null,ad+' · '),val))};
 satir('Tür ve tema',[...o.etiket].filter(k=>isim[k]&&!gizli.has(k)).slice(0,6).map(k=>isim[k]).join(' · '));
 if(m.min)satir(o.t==='d'?'Bölüm süresi (yaklaşık)':'Süre',m.min+' dk');
 if(m.seasons)satir('Dizi',m.seasons+' sezon · '+m.episodes+' bölüm');
 if(m.count&&typeof m.vote==='number')satir('TMDB',m.vote.toLocaleString('tr-TR',{maximumFractionDigits:1})+' / 10 · '+m.count.toLocaleString('tr-TR')+' oy');
 satir(o.t==='d'?'Yaratıcı':'Yönetmen',m.director?.join(', '));satir('Oyuncular',m.cast?.join(', '));
 if(m.director?.length||m.cast?.length){
 const ortak=katalog.filter(b=>uygun(b)&&b!==o&&!izlendi(b)&&m.director?.some(x=>bilgi(b).director?.includes(x)));
 if(ortak.length)box.append(el('p',null,'Aynı imzadan · '+ortak.slice(0,3).map(b=>b.ad).join(' / ')));
 }
 satir('Türkiye yaş işareti',m.age||'Bilgi yok');
 satir('Şiddet ve korku',o.sid==null?'Değerlendirilmedi':['Düşük','Orta','Yüksek'][o.sid]+' · editoryal tahmin');
 satir('Yetişkin temaları','Ayrıntılı içerik uyarısı doğrulanmadı.');
 if(m.trailer&&/^[\w-]{11}$/.test(m.trailer))box.append(dis('Fragmanı izle','https://www.youtube.com/watch?v='+m.trailer));
 box.append(el('h3',null,'Türkiye’de nerede izlenir?'));
 const p=m.providers||{},varMi=Object.values(p).some(x=>x?.length);
 if(izleKaydi[kod(o)])box.append(izleDugmeleri(o),el('small',null,'29 Aralık 2026’da kontrol edildi. Yayıncı üyelik veya ücret isteyebilir.'));
 for(const [k,y] of Object.entries(platformlar))satir(y,p[k]?.join(', '));
 if(!varMi&&!izleKaydi[kod(o)])box.append(el('p',null,'Türkiye için doğrulanmış platform bilgisi yok.'));
 if(varMi&&m.at&&Date.now()-m.at>8*86400000)box.append(el('p',null,'Bu bilgiler bir haftadan eski. İzlemeden önce platformu kontrol et.'));
 if(varMi&&m.at)box.append(el('small',null,'JustWatch verileri · TMDB üzerinden '+new Date(m.at).toLocaleDateString('tr-TR')+' tarihinde alındı. Kataloglar değişebilir.'));
 if(tmdbIdOf(o))box.append(dis('TMDB’de kontrol et',url+'/watch?locale=TR'));
 const actions=el('div','sira');
 for(const [k,a,b] of [['liste','Listeme ekle','Listemden çıkar'],['bitti','İzledim','İzlendi işaretini kaldır']]){
 const h=bolum(k),id=kod(o),btn=dugme(h[id]?b:a,'kucuk',()=>{if(h[id])delete h[id];else h[id]=Date.now();kaydet();btn.textContent=h[id]?b:a;btn.setAttribute('aria-pressed',String(!!h[id]));if(location.hash==='#listem')listem()});actions.append(btn);
 }
 actions.append(dugme('Benzerini bul','ana',()=>{d.close();nedenSevdin(o)}));
 box.append(actions);
 const y=yorumlar(o);if(y)box.append(y);
 return box;
}
function listem(){
 const getir=k=>katalog.filter(o=>uygun(o)&&bolum(k)[kod(o)]).sort((a,b)=>bolum(k)[kod(b)]-bolum(k)[kod(a)]);
 const a=getir('liste'),b=getir('bitti');
 sayfa('Bu cihazda','Listem',bicimBar(listem),el('p',null,'İzledim dediklerin kişisel önerilerden çıkarılır.'),serit('İzlemek istediklerim',a),serit('İzlediklerim',b),!a.length&&!b.length?el('p',null,'Bir yapımın ayrıntılarına girerek ilk seçimini yapabilirsin.'):null,bag('Kataloğa git','#konular'));
}
const tercih=[['Komedi','komedi'],['Suç','suc'],['Romantik','romantik'],['Bilim kurgu','bilimkurgu'],['Aksiyon','aksiyon'],['Dram','dram'],['Korku','korku'],['Gizem','gizem'],['Animasyon','animasyon'],['Tarih','tarih'],['Her tür','']];
function secim(ad,liste,fn){
 const s=el('select');s.setAttribute('aria-label',ad);
 liste.forEach(([t,v])=>{const a=el('option',null,t);a.value=v;s.append(a)});s.onchange=fn;return el('label','sec',ad,s);
}
function cark(hizli=false){
 const tur=secim('Tür',[...tercih.slice(-1),...tercih.slice(0,-1)]),ulke=secim('Yapım',[['Tümü',''],['Yerli','yerli'],['Yabancı','yabanci']]),sure=secim('En fazla',[['Sınırsız',''],...[60,75,90,105,120,150,180].map(n=>[n+' dakika',n])]),platform=secim('Türkiye aboneliği',[['Hepsi',''],...[...new Set(katalog.flatMap(o=>bilgi(o).providers?.flatrate||[]))].sort().map(x=>[x,x])]);
 const val=e=>e.lastChild.value,area=el('div'),disk=el('div','disk','?');
 if(hizli)sure.lastChild.value='90';
 let turns=0;
 const b=dugme(hizli?'Süreye göre bul':'Çarkı çevir','ana',()=>{
 const a=dagit().filter(o=>uygun(o)&&(!val(tur)||o.etiket.has(val(tur)))&&(!val(ulke)||o.etiket.has(val(ulke)))&&(!val(sure)||bilgi(o).min>0&&bilgi(o).min<=Number(val(sure)))&&(!val(platform)||bilgi(o).providers?.flatrate?.includes(val(platform))));
 if(!a.length){area.replaceChildren(el('p',null,'Bu filtrelerle doğrulanmış yapım yok. Süreyi veya türü değiştir.'));return}
 const list=karistir(a,Math.floor(Math.random()*1e8)).slice(0,hizli?12:1);
 const secilen=bicim;turns+=720+Math.random()*360;disk.style.transform='rotate('+turns+'deg)';
 b.disabled=true;area.replaceChildren();
 setTimeout(()=>{b.disabled=false;if(secilen!==bicim)return;area.replaceChildren(el('p','ust',a.length+' uygun yapım'),el('div','izgara',...list.map(o=>el('div',null,kart(o),o.t==='d'&&bilgi(o).min?el('p','meta','Bölüm başına '+bilgi(o).min+' dk'):null))));area.scrollIntoView({block:'nearest'})},hizli?0:800);
 });
 sayfa('Yapım seçimi',hizli?'Ne kadar vaktin var?':'Ne izlesem çarkı',bicimBar(()=>{area.replaceChildren();turns+=1}),hizli?el('p',null,'Dizilerde tek bölümün süresi esas alınır. Yalnızca süresi bilinen yapımlar gösterilir.'):disk,el('div','bulunan',tur,ulke,sure,platform),b,area);
}
function esles(){
 const kriter=[['Yerellik',[['Fark etmez',''],['Yerli','yerli'],['Yabancı','yabanci']]],['Sevdiğin tür',[...tercih.slice(-1),...tercih.slice(0,-1)]],['İstemediğin tür',[['Yok',''],...tercih.slice(0,-1)]],['Şiddet ve korku',[['Sınır yok','2'],['Az','1'],['En düşük','0']]]];
 function adim(n,ilk){
 const c=kriter.map(([ad,a])=>secim(ad,a));
 const msg=el('p','not');
 sayfa('Aynı telefonda iki kişi',n+'. izleyici',bicimBar(()=>{}),el('p',null,'Tercihlerini seç. İkinizden birinin istemediği tür elenir.'),el('div','bulunan',...c),msg,dugme(n===1?'Telefonu ikinci kişiye ver':'Ortak önerileri bul','ana',()=>{
 const a=c.map(e=>e.lastChild.value);if(a[1]&&a[1]===a[2]){msg.textContent='Aynı türü hem sevip hem dışarıda bırakamazsın.';return}
 if(!ilk)return adim(2,a);
 const l=dagit().filter(o=>[ilk,a].every(([y,t,h,s])=>(!y||o.etiket.has(y))&&(!h||!o.etiket.has(h))&&(s==='2'||o.sid!=null&&o.sid<=Number(s))));
 sun(l.map(o=>{const hits=[ilk,a].filter(v=>v[1]&&o.etiket.has(v[1]));return {o,p:hits.length,neden:[hits.length?'Eşleşen tercihler · '+[...new Set(hits.map(v=>isim[v[1]]))].join(', '):'Ortak sınırlarınıza uygun']}}),'İkiniz için',esles);
 }));
 }adim(1);
}
function oyunHavuz(){return karistir(katalog.filter(o=>o.t==='f'&&kapakOf(o)),Math.floor(Math.random()*1e8))}
function turnuva(){
 function baslat(n){
 let a=oyunHavuz().slice(0,n),next=[],i=0;
 function es(){
 if(a.length===1)return sayfa('Film turnuvası','Şampiyonun',el('div','kazanan',kart(a[0])),dugme('Tekrar oyna','ana',turnuva));
 function sec(o){next.push(o);i+=2;if(i===a.length){a=next;next=[];i=0}es()}
 sayfa(a.length===2?'Final':a.length+' film · '+(i/2+1)+' / '+a.length/2,'Hangisi kalsın?',el('div','yaris',...a.slice(i,i+2).map(o=>dugme(el('span',null,kapak(o),o.ad),'poster',()=>sec(o)))));
 }es();
 }
 sayfa('Film turnuvası','Kaç film yarışsın?',el('div','sira',...[16,32,64].map(n=>dugme(n+' film','',()=>baslat(n)))));
}
function sil(){
 const a=karistir(filmHavuz(),gunNo()+73).slice(0,4),id='sil'+gunNo().toString(36),key=i=>id+':'+i,area=el('div','dort'),status=el('p',null,'Yükleniyor…');
 sayfa('Günün seçimi','Hangisini sinema tarihinden silerdin?',area,status);
 function render(data){
 const total=a.reduce((s,_,i)=>s+(data[key(i)]?.a||0),0);
 area.replaceChildren(...a.map((o,i)=>{
 const b=dugme(el('span',null,kapak(o),o.ad,el('small',null,total?yuzdeYaz(100*(data[key(i)]?.a||0)/total):'')),'poster',async()=>{
 area.querySelectorAll('button').forEach(x=>x.disabled=true);
 try{await oyVer(key(i),'a');bolum('sil')[id]=i;kaydet();data[key(i)]={a:(data[key(i)]?.a||0)+1};render(data)}catch{render(data);status.textContent='Oy gönderilemedi.'}
 });b.disabled=!OY_ACIK||id in bolum('sil');return b;
 }));status.textContent=OY_ACIK?total+' oy · Günde bir seçim':'Önizlemede oy gönderilmez.';
 }
 render({});if(OY_ACIK)oyOku(a.map((_,i)=>key(i))).then(render).catch(()=>status.textContent='Oylar yüklenemedi.');
}
const roller=[
 ['Bir arkadaşın haksız yere suçlandı. İlk adımın?','Tanıkları dinlerim','Kanıtları sessizce toplarım','Yanında durup moral veririm','İkisini aynı masaya oturturum'],
 ['Bir plan aksadı. Ekip senden ne bekler?','Açık bir karar','Yedek plan','Gerginliği dağıtmamı','Görevleri paylaşmamı'],
 ['Yeni bir mahallede ilk nereye gidersin?','Karakolun önündeki hareketliliğe','Sokağı gören sakin masaya','En kalabalık kahveye','Komşularla tanışmaya'],
 ['Bir sır öğrendin. Ne zaman konuşursun?','Yanlışı görür görmez','Bütün parçalar birleşince','En yakın dostum sorunca','Herkes dinlemeye hazır olunca'],
 ['Bir tartışma büyüyor. Ne yaparsın?','Doğrudan itiraz ederim','Karşı tarafın açığını beklerim','Bir espri yaparım','İki tarafı sırayla dinlerim'],
 ['Hangi görev için gönüllüsün?','Kayıp birini aramak','Karmaşık bir planı çözmek','Bir dosta sürpriz yapmak','Dağılan bir grubu toplamak'],
 ['Final sahnen nerede geçsin?','Gece boş bir sokakta','Sessiz bir iskelede','Dostlarla dolu bir masada','Yeniden açılan aile evinde']];
function karakter(){
 const tip=[['Behzat Ç.',1,'Doğrudan harekete geçmeyi seçtin.'],['Ezel',0,'Karar vermeden önce bağlantıları kurmayı seçtin.'],['İsmail Abi',2,'Dostlarının yanında olmayı seçtin.'],['Burhan Altıntop',3,'Grupta sözü alıp işleri düzenlemeyi seçtin.']];
 let a=[];
 function run(){
 if(a.length===roller.length){
 const rank=tip.map((v,i)=>[v,a.filter(x=>x===i).length,i]).sort((x,y)=>y[1]-x[1]),max=rank[0][1];
 return sayfa('Eğlencelik karakter testi',rank.filter(x=>x[1]===max).map(x=>x[0][0]).join(' / '),...rank.filter(x=>x[1]===max).map(([[n,index,why],p,i])=>el('div','blok',el('p',null,why+' '+p+' / 7'),el('p',null,a.map((v,j)=>v===i?roller[j][i+1]:null).filter(Boolean).join(' · ')),dugme(CEKIRDEK[index].ad+' hakkında','',()=>detay(CEKIRDEK[index])))),dugme('Yeniden çöz','ana',karakter));
 }
 const [q,...ops]=roller[a.length];
 sayfa('Hangi Türk dizi karakterisin? · '+(a.length+1)+' / 7',q,el('div','siklar',...ops.map((v,i)=>dugme(v,'sik',()=>{a.push(i);run()}))),a.length?dugme('Geri','yazi',()=>{a.pop();run()}):null);
 }run();
}
function karo(path,ad,info,index){
 if(bicim==='d'&&['duello','sil','turnuva'].includes(path))return null;
 const a=bag(el('span',null,el('b',null,ad),el('small',null,info)),'#'+path,'still giris '+path);
 a.prepend(foto(CEKIRDEK[index]));return a;
}
function anasayfa(){
 document.body.dataset.e='ana';
 const vitrin=[0,129,71,41,148,16,156,203,85,128,44,64].map(i=>CEKIRDEK[i]).filter(uygun);
 const sec=el('section','vitrin');let i=gunNo()%vitrin.length;
 const ileri=d=>{i=(i+d+vitrin.length)%vitrin.length;bas()};
 function bas(){
 const o=vitrin[i],m=bilgi(o);
 const once=dugme('‹','',()=>ileri(-1)),sonra=dugme('›','',()=>ileri(1));
 once.setAttribute('aria-label','Önceki yapım');sonra.setAttribute('aria-label','Sonraki yapım');
 sec.replaceChildren(foto(o,true),el('div','hero-copy',el('p','ust','BU AKŞAMIN SEÇKİSİ'),el('h2',null,o.ad),el('small',null,turYazi(o)+(m.vote?' · TMDB '+m.vote.toFixed(1).replace('.',','):'')),el('p',null,o.cumle),
 el('div','sira',dugme('İncele','ana',()=>detay(o)),m.trailer&&/^[\w-]{11}$/.test(m.trailer)?dis('Fragman','https://www.youtube.com/watch?v='+m.trailer):dugme('Benzerini bul','',()=>nedenSevdin(o)))),el('div','gecis',once,sonra));
 }
 bas();
 const nav=el('nav','cin-nav',bag('Ara ve keşfet','#konular'),bag('Platformlar','#yayin'),bag('İzleme bağlantıları','#izle','dugme izle-nav'),bag('Listem','#listem'),bag('90 dakikam var','#sure'));
 const say=el('p','kucuk-not',katalog.filter(uygun).length.toLocaleString('tr-TR')+(bicim==='d'?' dizi':bicim==='f'?' film':' film ve dizi')+' · TMDB');
 const top=el('div','ustsatir',el('h1',null,'Ne izlesem?'),nav);
 const kaynak=dagit().filter(uygun);
 const yuksek=kaynak.filter(o=>bilgi(o).vote>=7&&bilgi(o).count>=100&&bilgi(o).count<1800).sort((a,b)=>bilgi(b).vote-bilgi(a).vote);
 const k=ruh;ruh='';
 const one=['gerilim','komedi','agla','akil','yerlidizi','mini','romantik','bilimkurgu'].filter(id=>konuListesi(KONU_ID[id]).length).map(id=>konuKarti(KONU_ID[id]));ruh=k;
 const edit=idx=>idx.map(i=>CEKIRDEK[i]).filter(o=>uygun(o)&&!izlendi(o));
 goster(top,bicimBar(anasayfa),sec,
 el('div','scenes launch',karo('sahne','Sahneni seç','Dört kareden birine gir',192),karo('benzer','Bunu sevdiysen…','Seni neyin etkilediğini söyle',0),karo('test','Ruh hâlime göre','10 soruda öneri al',140),karo('esles','İki kişilik seçim','Ortak zevkinize göre',208)),say,
 serit('İlk 10 dakikada içine çekenler',edit([128,130,174,156,204,165,193,157,72,73,70,225])),
 el('h2','ara-baslik','Bu akşamın oyunları'),el('div','scenes',karo('gundem','Haftanın listesi','YZEAnket kullanıcılarının seçimleri',130),karo('sure','90 dakikam var','Süre ve platforma göre bul',42),karo('duello','Film düellosu','Günün galibini seç',176),karo('tahmin','Afişi tanı','Netleşmeden önce bil',160),karo('cark','Ne izlesem çarkı','Platformunu ve süreni seç',144),karo('sil','Hangisini silerdin?','Dört film, tek karar',169),karo('turnuva','Film turnuvası','16, 32 veya 64 film',185),karo('karakter','Hangi karakter sensin?','Türk dizilerinden bir rol',2)),
 serit('Sonunu tahmin etmek zor',edit([159,161,162,160,135,156,131,209,217,71,16])),
 serit('Daha az oy almış yüksek puanlı yapımlar',karistir(yuksek.slice(0,60),gunNo()).slice(0,12)),
 el('h2','ara-baslik','Türler ve duygular'),el('div','konular',...one),bag('Bütün konuları keşfet →','#konular','yazi'),
 serit('Bu topraklardan',karistir(kaynak.filter(o=>o.yerli),gunNo()).slice(0,16)),
 bicim==='d'?null:gununFilmiBolum());
}
function konuKarti(k){
 const a=bag(el('span',null,el('b',null,k[1]),el('small',null,konuListesi(k).length.toLocaleString('tr-TR')+' yapım')),'#konu/'+k[0],'still konu');
 let o=CEKIRDEK[[157,32,38,128,160,0,41,33,127,129,171,165,148,208,206,139,180,5,178,74,46,64,174,69,203,61,182,138,67,68,83,183,84,99][KONU.indexOf(k)]];
 if(o&&!uygun(o))o=konuListesi(k)[0];
 if(o)a.prepend(foto(o));return a;
}
function yayin(dogrudan=false){
 const tip=secim('Nasıl izlersin?',[...Object.entries(platformlar).map(([k,v])=>[v,k]),['İzleme bağlantıları','izle']],degis);
 if(dogrudan===true)tip.lastChild.value='izle';
 const servis=secim('Türkiye platformu',[],yenile);
 const format=bicimBar(yenile);
 const tur=secim('Tür',[...tercih.slice(-1),...tercih.slice(0,-1)],yenile);
 const alan=el('div'),deger=x=>x.lastChild.value;
 const kayit=o=>deger(tip)==='izle'?Object.keys(izleKaydi[kod(o)]||{}):bilgi(o).providers?.[deger(tip)]||[];
 function degis(){
 const adlar=[...new Set(katalog.flatMap(kayit))].sort((a,b)=>a.localeCompare(b,'tr'));
 servis.lastChild.replaceChildren(new Option('Tüm platformlar',''),...adlar.map(a=>new Option(a,a)));
 yenile();
 }
 function yenile(){
 let l=dagit().filter(o=>uygun(o)&&(!deger(tur)||o.etiket.has(deger(tur)))&&kayit(o).length&&(!deger(servis)||kayit(o).includes(deger(servis))));
 l.sort((a,b)=>bilgi(b).vote*Math.log(1+bilgi(b).count)-bilgi(a).vote*Math.log(1+bilgi(a).count));
 if(deger(tip)==='izle'){
  const gorulen=new Set();
  l=l.filter(o=>{
   const anahtar=JSON.stringify([o.ad,o.t,Object.values(izleKaydi[kod(o)]).map(v=>v[0]).sort()]);
   if(gorulen.has(anahtar))return false;
   gorulen.add(anahtar);return true;
  });
 }
 const kartlar=el('div','izgara'),devam=dugme('Devamını göster','kucuk',ekle);
 let n=0;
 function ekle(){
 for(const o of l.slice(n,n+18))kartlar.append(el('div',null,kart(o),deger(tip)==='izle'?izleDugmeleri(o,deger(servis)):el('p','meta',kayit(o).join(' · '))));
 n+=18;devam.hidden=n>=l.length;
 }
 alan.replaceChildren(el('p','ust',deger(tip)==='izle'&&!Object.keys(izleKaydi).length?'Bağlantılar yüklenemedi. Sayfayı yenile.':l.length?l.length.toLocaleString('tr-TR')+' yapım':'Bu seçimle eşleşen yayın kaydı yok'),kartlar,devam);ekle();
 }
 sayfa('Türkiye','Nerede izlerim?',el('p','kucuk-not','İzleme bağlantıları yayıncıda açılır. Üyelik veya ücret gerekebilir. Diğer platform bilgileri JustWatch’tan TMDB üzerinden alınır.'),format,el('div','bulunan',tip,servis,tur),alan);
 degis();
}
const ekranlar={izle:()=>yayin(true),yayin,benzer,sahne,esles,cark:()=>cark(),sure:()=>cark(true),turnuva,sil,karakter,listem};
// ——— Ayrıntılar parça parça: açılışta yalnızca süre, bölüm, etiket ve platformlar gelir (ayrinti.json).
// Bir yapımın tam ayrıntısı (oyuncular, fragman, yaş işareti…) açılınca kendi parçası yüklenir (ayrinti/NN.json).
// Oyuncu, yönetmen ve anahtar kelimeler (iliski.json) yalnızca arama ve "Bunu sevdiysen" için yüklenir.
let AYRINTI_PARCA=0,ILISKI=null,iliskiSozu=null;const parcaSoz={};
function ayrintiCoz(m){
 if(!m||m.surum!==2)return m||{};
 const tip=['flatrate','free','ads','rent','buy'],out={};
 for(const [k,v] of Object.entries(m.cekirdek||{}))out[k]=v;
 for(const [k,a] of Object.entries(m.ek||{})){
  if(!Array.isArray(a))continue;
  const [min,ep,et,pr]=a,r={et:typeof et==='string'&&et?et.split(' '):[]};
  if(min)r.min=min;if(ep)r.episodes=ep;
  if(pr){r.providers={};for(const p of String(pr).split(';')){const [t,ids]=p.split(':');if(tip[t]&&ids)r.providers[tip[t]]=ids.split(',').map(i=>m.pl[i]).filter(x=>typeof x==='string')}}
  out[k]=r;
 }
 AYRINTI_PARCA=Number(m.parca)||0;
 return out;
}
const parcaNo=k=>{let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;return h%AYRINTI_PARCA};
function ayrintiYukle(o){
 const k=kod(o);if(!AYRINTI_PARCA||!/^[fd]\d+$/.test(k))return Promise.resolve();
 const n=parcaNo(k);
 return parcaSoz[n]||(parcaSoz[n]=fetch('ayrinti/'+String(n).padStart(2,'0')+'.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null).then(v=>{
  if(v&&typeof v==='object')for(const [kk,rec] of Object.entries(v))if(rec&&typeof rec==='object')db[kk]=Object.assign(db[kk]||{},rec);
 }));
}
function detay(o){
 let acildi=false;const ac=()=>{if(!acildi){acildi=true;detayAc(o)}};
 ayrintiYukle(o).then(ac);setTimeout(ac,2500);
}
function iliskiYukle(){
 return iliskiSozu||(iliskiSozu=fetch('iliski.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null).then(v=>{
  if(v&&v.x&&Array.isArray(v.kw)){
   for(const [k,a] of Object.entries(v.x)){
    if(!Array.isArray(a))continue;const m=db[k]||(db[k]={});
    if(!m.cast)m.cast=a[0];if(!m.director)m.director=a[1];if(!m.kw)m.kw=(a[2]||[]).map(i=>v.kw[i]).filter(Boolean);
   }
   for(const o of katalog){const m=bilgi(o);o.ara=temizle(o.ad+' '+(o.oz||'')+' '+(takma[o.i]||'')+' '+(m.cast||[]).join(' ')+' '+(m.director||[]).join(' '))}
  }
  ILISKI=v||{};
 }));
}
function iliskiBekle(f){
 goster(bag('← Ne izlesem?','#','geri-ic'),el('p','buyuk','Benzerlik bilgileri yükleniyor…'));
 iliskiYukle().then(f);
}
async function baslat(){
 const get=async name=>{try{const r=await fetch(name,{cache:'no-cache'});return r.ok?await r.json():null}catch{return null}};
 const [v,m,arsiv]=await Promise.all([get('tmdb.json'),get('ayrinti.json'),get('izle.json')]);
 for(const [id,kanallar] of Object.entries(arsiv?.yapimlar||{})){
  for(const [ad,kayit] of Object.entries(kanallar||{})){
   if(!Array.isArray(kayit))continue;
   const [url,tur]=kayit;
   try{
    const u=new URL(url);
    if(u.protocol==='https:'&&u.hostname===yayinci[ad]&&!u.username&&!u.password&&Object.hasOwn(izleMetni,tur)){
     (izleKaydi[id]??={})[ad]=[u.href,tur];
    }
   }catch{}
  }
 }
 // Ek yapımlar dosyada kısa satırlar olarak durur; burada nesneye çevrilir.
 if(v&&Array.isArray(v.ekstraSira)&&Array.isArray(v.ekstra)){const s=v.ekstraSira;v.ekstra=v.ekstra.map(x=>Array.isArray(x)?Object.fromEntries(s.map((k,i)=>[k,x[i]])):x);delete v.ekstraSira}
 // 2017 animasyonu ile 2021 Türk dizisi eski katalogda aynı adla eşleştirilmişti.
 const eski=v?.cekirdek?.['d:Gibi'],yer=v?.ekstra?.findIndex(x=>x.t==='d'&&x.id===115678);
 if(eski?.id===291481&&yer>=0){
 const {id,p,y,v:puan,n}=v.ekstra[yer];v.cekirdek['d:Gibi']={id,p,y,v:puan,n};
 v.ekstra[yer]={...eski,t:'d',ad:'Gibi',yerli:false,k:['animasyon'],o:''};
 }
 tmdbYukle(v);db=ayrintiCoz(m);
 for(const o of EKSTRA){const r=db[kod(o)];if(r&&r.vote==null){r.vote=o.v;r.count=o.n}}
 hazir();
 if(!v)return yol();
 afisSozu=get('tmdb-afis.json').then(afisYukle);
 if(AFISLI.test(location.hash.slice(1))){goster(el('p','buyuk','Afişler yükleniyor…'));afisSozu.then(yol)}else yol();
 afisSozu.then(()=>get('tmdb-ozet.json')).then(ozetYukle);
}
baslat();
})();
