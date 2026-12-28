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
let EKSTRA = [], TMDB = null;

const anahtar = o => o.t + ":" + o.oz;
const yilOf = o => (o.cekirdek ? TMDB && TMDB.cekirdek && TMDB.cekirdek[anahtar(o)] && TMDB.cekirdek[anahtar(o)].y : o.y) || "";
const kapakOf = o => (o.cekirdek ? TMDB && TMDB.cekirdek && TMDB.cekirdek[anahtar(o)] && TMDB.cekirdek[anahtar(o)].p : o.p) || "";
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
function goster(...ic) { ekran.replaceChildren(...ic); window.scrollTo(0, 0); ekran.focus({ preventScroll: true }); }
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
  } else k.classList.add("bos");
  const h = renk(o.ad);
  k.style.setProperty("--h1", h); k.style.setProperty("--h2", (h + 50) % 360);
  k.append(el("span", "kad", o.ad), el("span", "ktur", o.t === "f" ? "FİLM" : "DİZİ"));
  return k;
}
function kart(o) {
  const tmdb = tmdbIdOf(o);
  const k = el("article", "kart", kapak(o), el("h3", null, o.ad), el("p", "meta", turYazi(o)), o.cumle ? el("p", "cumle", o.cumle) : null);
  if (tmdb) { const a = bag("TMDB'de gör", "https://www.themoviedb.org/" + (o.t === "f" ? "movie/" : "tv/") + tmdb, "yazi"); a.target = "_blank"; a.rel = "noopener"; k.append(a); }
  return k;
}

// ——— ekranlar
function anasayfa() {
  document.body.dataset.e = "ana";
  const one = ["gerilim", "komedi", "agla", "akil", "yerlidizi", "mini"].map(id => konuKarti(KONU_ID[id]));
  goster(
    el("p", "ust", "YZEAnket · İzleme önerileri"),
    el("h1", null, "Ne izlesem?"),
    el("p", "buyuk", "Ya 10 soruda ruh hâline göre seçelim ya da konulara göz at. " + toplamSayi() + " film ve dizi seni bekliyor."),
    el("div", "kapilar",
      bag(el("span", null, el("b", null, "Ruh hâlime göre bul"), el("small", null, "10 soru, sonunda 3 öneri")), "#test", "kapi ana-kapi"),
      bag(el("span", null, el("b", null, "Konulara göz at"), el("small", null, KONU.length + " konu, her zevke göre")), "#konular", "kapi")),
    el("h2", "ara-baslik", "Popüler konular"),
    el("div", "konular", ...one),
    bag("Bütün konular →", "#konular", "yazi")
  );
}
function toplamSayi() { return (CEKIRDEK.length + EKSTRA.length).toLocaleString("tr-TR"); }
function konuListesi(k) { return [...CEKIRDEK.filter(k[4]), ...EKSTRA.filter(o => o.k.includes(k[0]))]; }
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
    const bul = [...CEKIRDEK, ...EKSTRA].filter(o => kucult(o.ad + " " + (o.oz || "")).includes(q)).slice(0, 48);
    izgara.hidden = true;
    sonuclar.replaceChildren(...(bul.length ? bul.map(kart) : [el("p", null, "Bu adla bir yapım bulamadım.")]));
  };
  goster(bag("← Ne izlesem?", "#", "geri-ic"), el("h1", "orta", "Konular"), el("div", "ara", ara), sonuclar, izgara);
}
function konu(id) {
  const k = KONU_ID[id];
  if (!k) return konular();
  document.body.dataset.e = "konu";
  let tur = "", yer = "", sayfa = 1;
  const liste = konuListesi(k);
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
  sonuc = { liste: sirali, bas: 0, gevsek };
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
    el("h2", null, bas ? "Bunlara da bir bak" : "Sana üç önerim var"),
    gevsek ? el("p", "not", gevsek === 1 ? "Seçimlerine tam uyan az yapım vardı, yerli ya da yabancı ayrımını biraz esnettim." : "Seçimlerine tam uyan az yapım vardı, şiddet sınırını biraz esnettim.") : null,
    el("div", "oneriler", ...uc.map((r, i) => el("article", "oneri",
      kapak(r.o, true),
      el("div", "oneri-yazi",
        el("span", "sira-no", String(bas + i + 1)),
        el("h3", null, r.o.ad),
        el("p", "meta", turYazi(r.o)),
        el("p", "neden", el("b", null, "Neden bu? "), nedenYazi(r)),
        el("p", "cumle", r.o.cumle))))),
    el("div", "sira",
      kalan > 0 ? dugme("Başka öner", "ana", () => { sonuc.bas += 3; sonucGoster(); }) : dugme("Baştan başla", "ana", () => { sonuc.bas = 0; sonucGoster(); }),
      dugme("Testi yeniden çöz", "", () => test(0)),
      bag("Konulara göz at", "#konular"))
  );
}

// ——— yönlendirme
function yol() {
  const h = location.hash.slice(1);
  if (h === "test") return test(0);
  if (h === "konular") return konular();
  if (h.startsWith("konu/")) return konu(decodeURIComponent(h.slice(5)));
  if (h === "sonuc" && sonuc) return sonucGoster();
  anasayfa();
}
window.addEventListener("hashchange", yol);

// ——— TMDB verisi (varsa)
function tmdbYukle(v) {
  if (!v || typeof v !== "object") return;
  TMDB = v;
  const temiz = x => typeof x === "string" ? x : "";
  const yol = p => /^\/[A-Za-z0-9_.-]+\.(jpg|png|webp)$/.test(p || "") ? p : "";
  const varolan = new Set(Object.values(v.cekirdek || {}).map(x => x && x.id));
  if (v.cekirdek) for (const x of Object.values(v.cekirdek)) if (x) x.p = yol(x.p);
  EKSTRA = (Array.isArray(v.ekstra) ? v.ekstra : []).filter(x => x && (x.t === "f" || x.t === "d") && x.ad && !varolan.has(x.id)).map(x => ({
    id: Number(x.id) || "", t: x.t, ad: temiz(x.ad), oz: temiz(x.oz), y: temiz(String(x.y || "")), p: yol(x.p),
    yerli: !!x.yerli, k: Array.isArray(x.k) ? x.k.filter(k => KONU_ID[k]) : [], cumle: temiz(x.o), sid: 2
  }));
  document.querySelectorAll(".tmdb").forEach(e => e.hidden = false);
  document.querySelectorAll(".tmdb-yok").forEach(e => e.hidden = true);
}
fetch("tmdb.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : null).catch(() => null).then(v => { tmdbYukle(v); yol(); });
})();
