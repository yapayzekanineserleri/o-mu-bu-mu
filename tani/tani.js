/* YZEAnket · Beni ne kadar tanıyorsun? Hazırlama, çözme ve sonuç ekranları. Sunucu: tools/tani-sunucu */
(() => {
const API = /^(localhost|127\.)/.test(location.hostname) ? "http://127.0.0.1:8787" : "https://yze-tani.yapayzekanineserleri.workers.dev";
const EN_AZ = 10, EN_COK = 10, KAYIT = "yze-tani";
// Ağaçtaki süs yerleri (yüzde) ve asılma sırası; son nokta yıldız. Görseller 3B ağaçtan aynı kamerayla çıktı.
const YER = [[23.86,78.11],[50,79.78],[78.02,77.37],[20.89,66.31],[40.01,65.75],[67.09,66.54],[34.87,53.16],[56.84,52.12],[47.81,40.08],[58.94,35.65],[50,11.78]];
const SIRA = [4,7,2,8,0,5,6,1,9,3], YILDIZ = 10;
const $ = id => document.getElementById(id), ekran = $("ekran"), agac = $("agac");
const el = (t, c, ...x) => { const e = document.createElement(t); if (c) e.className = c; e.append(...x.filter(y => y != null && y !== false)); return e; };
const dug = (y, c, f) => { const b = el("button", c, y); b.type = "button"; b.onclick = () => f(b); return b; };
const oku = () => { try { return JSON.parse(localStorage.getItem(KAYIT)) || {}; } catch { return {}; } };
const yaz = o => { try { localStorage.setItem(KAYIT, JSON.stringify({ ...oku(), ...o })); } catch {} };
const adres = (kod, anahtar) => location.href.split("#")[0] + "#" + kod + (anahtar ? "/" + anahtar : "");

// Fareyle üstüne gelme rengi yalnızca fare gerçekten kıpırdayınca açılır: yeni soruda hiçbir şık işaretli görünmez.
addEventListener("pointermove", e => { if (e.pointerType === "mouse" && (e.movementX || e.movementY)) document.documentElement.classList.add("fare"); });

const kat = YER.map(([x, y], i) => ["asili", "yanik"].map(t => {
  const k = el("i", t), r = i === YILDIZ ? (t === "asili" ? 9 : 17) : t === "asili" ? 5.4 : 9.5;
  const m = `radial-gradient(circle ${r}cqw at ${x}% ${y}%,#000 ${t === "asili" ? 88 : 52}%,transparent)`;
  k.style.webkitMaskImage = m; k.style.maskImage = m; agac.append(k); return k;
}));
function sus(durum, yildiz) { // durum: her soru için 0 yok, 1 asılı, 2 yanık
  const d = Array(11).fill(0); durum.forEach((v, i) => d[SIRA[i]] = v); d[YILDIZ] = yildiz || 0;
  kat.forEach(([a, y], i) => { a.classList.toggle("gor", d[i] > 0); y.classList.toggle("gor", d[i] === 2); });
}
// Kardan adam: bilinen her soruda bir parça eklenir (0–10). Görseller ağaçla aynı ışıkta çizildi.
const KARDAN = ["Bir avuç kar", "Kar topu", "Kocaman bir kar topu", "Başsız kardan adam", "Gözlerini arayan kardan adam", "Burnunu kaybetmiş kardan adam", "Sessiz kardan adam", "Üşüyen kardan adam", "Sarılamayan kardan adam", "Şapkasını arayan kardan adam", "Eksiksiz bir kardan adam"];
const asama = (p, n) => Math.max(0, Math.min(10, Math.round(p / n * 10))), kardanSrc = k => `../images/kardan/${k}.webp`;
const adam = el("img", "kardan"); adam.alt = ""; adam.hidden = true; agac.append(adam);
function kardan(k) { adam.hidden = k == null; if (k == null) return; adam.src = kardanSrc(k); if (adam.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) adam.animate([{ transform: "scale(.96,1.05)" }, { transform: "scale(1.03,.97)" }, { transform: "none" }], { duration: 340, easing: "ease-out" }); }
function kardanlar(X, n, tikla) { // yan yana dizilen kardan adamlar
  const U = el("ul", "kardanlar"); X.forEach((k, i) => { const g = el("img"); g.src = kardanSrc(asama(k.puan, n)); g.alt = KARDAN[asama(k.puan, n)]; g.width = 120; g.height = 160; g.loading = "lazy"; if (i % 2) g.className = "ters";
    const ic = [g, k.not ? el("span", "mektup", "not") : null, el("b", "", k.ad + (k.ben ? " (sen)" : "")), el("span", "", `${k.puan}/${n}`)].filter(Boolean); const li = el("li", k.ben ? "ben" : ""); if (tikla) { const b = el("button", "", ...ic); b.type = "button"; b.onclick = () => tikla(k); li.append(b); } else li.append(...ic); U.append(li); });
  requestAnimationFrame(() => { const b = U.querySelector(".ben"); if (b) U.scrollLeft = b.offsetLeft - U.clientWidth / 2 + b.offsetWidth / 2; }); return U;
}
const KABA = "Burada uygunsuz bir kelime var. Başka türlü yazar mısın?";
function goster(tur, ...x) { document.body.dataset.e = tur; kardan(null); document.documentElement.classList.remove("fare"); ekran.replaceChildren(...x.filter(Boolean)); scrollTo(0, 0); }
async function api(yol, metot, govde, anahtar) {
  let r; try { r = await fetch(API + "/v1/test" + yol, { method: metot || "GET", headers: { ...(govde && { "Content-Type": "application/json" }), ...(anahtar && { "X-Anahtar": anahtar }) }, body: govde && JSON.stringify(govde) }); }
  catch { throw Error("Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene."); }
  const j = await r.json().catch(() => ({})); if (!r.ok) throw Error(j.hata || "Bir sorun oldu, yeniden dene."); return j;
}
async function kopyala(b, m) { const e = b.textContent; try { await navigator.clipboard.writeText(m); b.textContent = "Kopyalandı"; } catch { prompt("Kopyala:", m); } setTimeout(() => b.textContent = e, 1600); }
function gonder(b, metin, url) { navigator.share ? navigator.share({ text: metin + "\n" + url }).catch(() => {}) : kopyala(b, metin + "\n" + url); }

// Bilgi toplanan her yerde kısa bilgilendirme ve ayrıntıya bağlantı
function bilgi(m) { const a = el("a", "", "Gizlilik ve KVKK"); a.href = "../gizlilik.html#tani"; a.target = "_blank"; a.rel = "noopener"; a.style.color = "inherit"; return el("p", "kucuk", m + " Gerçek adını yazman gerekmez. ", a); }

/* ---------- Giriş ---------- */
function giris(hata) {
  sus(Array(10).fill(2), 2); const benim = oku().testler || [];
  const k = el("input"); k.id = "kod"; k.maxLength = 7; k.placeholder = "Örn. K7M2PX"; k.autocomplete = "off";
  const l = el("label", "", "Kodun mu var?"); l.htmlFor = "kod";
  const f = el("form", "kod", el("div", "", l, k), el("button", "", "Aç")); f.onsubmit = e => { e.preventDefault(); const v = k.value.toUpperCase().replace(/[^A-Z0-9]/g, ""); if (v) location.hash = v; };
  const L = el("ul", "liste"); benim.slice(0, 5).forEach(t => { const a = el("a", "satir", el("span", "no", "★"), el("span", "ad", t.kod + " · " + t.n + " soru"), el("span", "", "Sonuçlar")); a.href = "#" + t.kod + "/" + t.anahtar; a.style.color = "inherit"; a.style.textDecoration = "none"; L.append(el("li", "", a)); });
  goster("giris", el("h1", "", "Beni ne kadar tanıyorsun?"),
    el("p", "buyuk", "Kendinle ilgili 10 soru seç ya da kendin yaz, bağlantını gönder. Arkadaşların bildikçe ağacın süsleri yansın."),
    hata && el("p", "hata", hata),
    el("div", "sira", dug("Testimi hazırla", "ana", () => { location.hash = "hazirla"; })),
    benim.length ? el("div", "", el("h2", "", "Testlerin"), L) : null, f);
  if (benim.length) ekran.querySelector("h2").style.marginTop = "34px";
}

/* ---------- Hazırlama ---------- */
let H = null;
function hazirla() {
  const t = oku().taslak; H = t && t.sorular ? t : { ad: "", sorular: [] }; if (!mevsim) H.tur = "normal"; H.sorular.length && H.ad && H.tur ? soruSec() : adSor();
}
const taslak = () => yaz({ taslak: { ad: H.ad, tur: H.tur, sorular: H.sorular } });
function adSor() {
  sus([], 0); const i = el("input"); i.id = "ad"; i.maxLength = 24; i.value = H.ad; i.placeholder = "Örn. bir lakap"; i.autocomplete = "off";
  const l = el("label", "", "Arkadaşların seni hangi adla tanısın?"); l.htmlFor = "ad"; const h = el("p", "hata"); h.hidden = true;
  const f = el("form", "", el("h1", "", "Önce bir ad"), l, i, bilgi("Yazdığın ad, soruların ve doğru cevapların 30 gün saklanır, sonra silinir."), h, el("div", "sira", el("button", "ana", "Sorulara geç")));
  f.onsubmit = e => { e.preventDefault(); H.ad = i.value.trim(); if (kabaMi(H.ad)) { H.ad = ""; h.hidden = false; h.textContent = KABA; return i.focus(); } if (!H.ad) { h.hidden = false; h.textContent = "Bir ad yaz."; return i.focus(); } taslak(); mevsim ? turSor() : soruSec(); };
  goster("ad", f); i.focus({ preventScroll: true });
}
// Yılbaşı soruları 1 Aralık–10 Ocak arasında sunulur; kalan zamanda yalnızca normal sorular vardır.
const bugun = new Date(), mevsim = bugun.getMonth() === 11 || (bugun.getMonth() === 0 && bugun.getDate() <= 10);
function turSor() {
  agacH(); const S = (t, b, a) => { const d = dug("", "sik tur", () => { H.tur = t; H.gecti = []; taslak(); soruSec(); }); d.append(el("b", "", b), el("span", "", a)); return d; };
  goster("ad", el("h1", "", "Hangi sorular?"), el("div", "siklar", S("yilbasi", "Yılbaşı soruları", "Yılbaşı gecesi, hediyeler, yeni yıl dilekleri"), S("normal", "Normal sorular", "Huyların, zevklerin, alışkanlıkların")),
    el("p", "kucuk", "Arada tür değiştirebilir ya da kendi sorunu yazabilirsin."));
}
function sonraki() { const HZ = HAZIR[H.tur] || HAZIR.normal; const v = new Set(H.sorular.map(q => q.s)); let L = HZ.filter(q => !v.has(q.s) && !(H.gecti || []).includes(q.s)); if (!L.length) { H.gecti = []; L = HZ.filter(q => !v.has(q.s)); }
  const n = H.sorular.length; return n < 2 && !(H.gecti || []).length ? L[n ? 1 + Math.floor(Math.random() * 3) : 0] || L[0] : L[Math.floor(Math.random() * L.length)]; }
const agacH = () => sus(H.sorular.map(() => 2), H.sorular.length === EN_COK ? 2 : 0);
function ust() { const n = H.sorular.length; return el("div", "adim", el("span", "", `${n + 1} / ${EN_COK}`), n > 0 && dug("Öncekini geri al", "yazi", () => { H.sorular.pop(); taslak(); soruSec(); })); }
function as(q) { H.sorular.push(q); taslak(); agacH(); H.sorular.length >= EN_COK ? bitir() : setTimeout(soruSec, 420); }
function soruSec(q) {
  agacH(); if (H.sorular.length >= EN_COK) return bitir(); q = q && q.s ? q : sonraki(); let kilit = false;
  const S = el("div", "siklar"); q.o.forEach((o, i) => S.append(dug(o, "sik", b => { if (kilit) return; kilit = true; b.classList.add("secili"); as({ s: q.s, o: q.o, d: i }); })));
  goster("soru", ust(), el("h2", "", q.s), S,
    el("div", "sira", dug("Başka soru", "", () => { (H.gecti ||= []).push(q.s); soruSec(); }), dug("Kendi sorumu yaz", "", () => kendi()),
      mevsim && dug(H.tur === "yilbasi" ? "Normal sorulara geç" : "Yılbaşı sorularına geç", "yazi", () => { H.tur = H.tur === "yilbasi" ? "normal" : "yilbasi"; H.gecti = []; taslak(); soruSec(); })));
}
function kendi() {
  let d = -1; const s = el("textarea"); s.rows = 2; s.maxLength = 120; s.placeholder = "Örn. En sevdiğim şarkı hangisi?"; s.id = "soru"; const l = el("label", "", "Sorun"); l.htmlFor = "soru";
  const h = el("p", "hata"); h.hidden = true; const G = [], B = [], K = el("div");
  for (let i = 0; i < 4; i++) { const g = el("input"); g.maxLength = 60; g.placeholder = i < 2 ? `${i + 1}. şık` : `${i + 1}. şık, istersen`; g.setAttribute("aria-label", `${i + 1}. şık`);
    const b = dug("✓", "", () => { d = i; B.forEach((x, j) => x.setAttribute("aria-pressed", j === d)); }); b.setAttribute("aria-pressed", "false"); b.setAttribute("aria-label", `${i + 1}. şık doğru`); G.push(g); B.push(b); K.append(el("div", "yaz", b, g)); }
  goster("yaz", ust(), el("h2", "", "Kendi sorun"), l, s, Object.assign(el("p", "kucuk", "Şıkları yaz, doğru olanın yanındaki yuvarlağa dokun. Soyadı, telefon, adres, sağlık ya da inanç gibi özel bilgileri yazma."), {}), K, h,
    el("div", "sira", dug("Süsü as", "ana", () => {
      const dolu = G.map((g, i) => [g.value.trim(), i]).filter(x => x[0]), yeni = dolu.findIndex(x => x[1] === d), soru = s.value.trim();
      const e = !soru ? "Sorunu yaz." : dolu.length < 2 ? "En az iki şık yaz." : new Set(dolu.map(x => x[0].toLocaleLowerCase("tr"))).size < dolu.length ? "Aynı şık iki kez yazılmış." : yeni < 0 ? "Doğru şıkkın yanındaki yuvarlağa dokun." : kabaMi([soru, ...dolu.map(x => x[0])].join(" ")) ? KABA : "";
      if (e) { h.hidden = false; h.textContent = e; return; } as({ s: soru, o: dolu.map(x => x[0]), d: yeni });
    }), dug("Hazır sorulara dön", "", () => soruSec())));
}
function bitir() {
  agacH(); const h = el("p", "hata"); h.hidden = true, L = el("ul", "liste");
  H.sorular.forEach((q, i) => { const s = dug("Sil", "yazi", () => { H.sorular.splice(i, 1); taslak(); H.sorular.length ? bitir() : soruSec(); }); const r = el("div", "satir", el("span", "no", String(i + 1)), el("div", "", el("div", "", q.s), Object.assign(el("div", "", q.o[q.d]), { style: "color:var(--altin);font-size:15px;font-weight:600" })), s); r.style.cursor = "default"; r.style.padding = "10px 0"; r.style.fontSize = "16px"; L.append(el("li", "", r)); });
  goster("bitir", el("h1", "", "Ağacın hazır"), el("p", "", "Doğru cevaplarına son kez bak. Bağlantıyı oluşturunca değiştiremezsin."), L, h,
    el("div", "sira", dug("Bağlantımı oluştur", "ana", async b => {
      if (H.sorular.length < EN_AZ) { h.hidden = false; h.textContent = `En az ${EN_AZ} soru gerekli.`; return; }
      b.disabled = true; b.textContent = "Oluşturuluyor…";
      try { const r = await api("", "POST", { ad: H.ad, sorular: H.sorular }); yaz({ taslak: null, testler: [{ kod: r.kod, anahtar: r.anahtar, n: H.sorular.length }, ...(oku().testler || [])].slice(0, 20) }); location.hash = r.kod + "/" + r.anahtar; }
      catch (e) { h.hidden = false; h.textContent = e.message; b.disabled = false; b.textContent = "Bağlantımı oluştur"; }
    }), H.sorular.length < EN_COK && dug("Soru ekle", "", () => soruSec())));
}

/* ---------- Sahibinin sayfası: paylaş ve sonuçlar ---------- */
let saat = null;
async function sahip(kod, anahtar) {
  let onceki = "";
  const ciz = async ilk => {
    let r; try { r = await api("/" + kod + "/sonuclar", "GET", null, anahtar); } catch (e) { if (ilk) giris(e.message); return; }
    if (location.hash.slice(1) !== kod + "/" + anahtar) return clearInterval(saat);
    const iz = JSON.stringify(r.kisiler); if (!ilk && iz === onceki) return; onceki = iz;
    const T = oku().testler || []; if (!T.some(t => t.kod === kod)) yaz({ testler: [{ kod, anahtar, n: r.sorular.length }, ...T].slice(0, 20) });
    const n = r.sorular.length, K = r.kisiler, oran = r.sorular.map((q, i) => K.filter(k => k.c[i] === q.d).length);
    sus(r.sorular.map((_, i) => K.length ? oran[i] * 2 >= K.length ? 2 : 1 : 2), 2);
    const acik = new Set([...ekran.querySelectorAll("details[open]")].map(d => d.dataset.k)), L = el("ul", "liste"); let son = null, no = 0;
    K.forEach((k, i) => { if (k.puan !== son) { no = i + 1; son = k.puan; } const D = el("details", "", el("summary", "", el("span", "no", String(no)), el("span", "ad", k.ad), el("span", "p", `${k.puan}/${n}`)),
      el("div", "cevap", ...r.sorular.map((q, j) => el("div", "", el("span", "", q.s), el("b", k.c[j] === q.d ? "ok" : "yok", q.o[k.c[j]]), k.c[j] !== q.d ? " Doğrusu: " + q.o[q.d] : ""))));
      D.dataset.k = k.ad + k.zaman; D.open = acik.has(D.dataset.k);
      D.querySelector(".cevap").append(dug("Bu kişiyi listeden sil", "yazi", async b => { if (!b.dataset.emin) { b.dataset.emin = 1; b.textContent = "Emin misin? Silmek için yeniden dokun"; return; } try { await api("/" + kod + "/cevap/" + k.id, "DELETE", null, anahtar); ciz(false); } catch (e) { b.textContent = e.message; } }));
      L.append(el("li", "", D, k.not && el("p", "not", k.not))); });
    const y = scrollY, zor = K.length > 1 ? oran.indexOf(Math.min(...oran)) : -1, url = adres(kod);
    goster("sahip", el("h1", "", K.length ? "Seni kim ne kadar tanıyor?" : "Ağacın hazır, sıra onlarda"),
      el("div", "kutu", el("b", "kodu", kod), el("p", "", "Kodunu söyle ya da bağlantını gönder.")),
      el("div", "sira", dug("Bağlantımı gönder", "ana", b => gonder(b, "Beni ne kadar tanıyorsun? Bildiğin her soruda ağacımda bir süs yanacak:", url)), dug("Bağlantıyı kopyala", "", b => kopyala(b, url))),
      Object.assign(el("h2", "", K.length ? `${K.length} kişi çözdü` : "Sonuçlar burada görünecek"), { style: "margin-top:38px" }),
      K.length ? kardanlar(K, n, k => { const D = [...L.querySelectorAll("details")].find(d => d.dataset.k === k.ad + k.zaman); if (D) { D.open = true; D.scrollIntoView({ behavior: "smooth", block: "center" }); } }) : null,
      K.length ? L : el("p", "", "Biri testini bitirince adı, kaç bildiği ve sana bıraktığı not bu sayfaya kendiliğinden düşer. Sayfaya sonra Testler, “Beni ne kadar tanıyorsun?” içinden dönebilirsin."),
      zor >= 0 ? el("p", "", `En çok zorlayan: “${r.sorular[zor].s}” ${oran[zor]} kişi bildi.`) : null,
      el("p", "kucuk", `Bu sayfa yalnızca sende açılır. Test ${new Date(r.bitis).toLocaleDateString("tr-TR", { day: "numeric", month: "long" })} günü kendiliğinden silinir.`),
      dug("Başka cihazdan bakmak için sayfayı kopyala", "yazi", b => kopyala(b, location.href)), el("br"),
      dug("Testi ve sonuçları sil", "yazi", async b => { if (!b.dataset.emin) { b.dataset.emin = 1; b.textContent = "Emin misin? Silmek için yeniden dokun"; return; } try { await api("/" + kod, "DELETE", null, anahtar); yaz({ testler: (oku().testler || []).filter(t => t.kod !== kod) }); location.hash = ""; } catch (e) { b.textContent = e.message; } }));
    if (!ilk) scrollTo(0, y);
  };
  await ciz(true); clearInterval(saat); saat = setInterval(() => { if (!document.hidden) ciz(false); }, 15000);
}

/* ---------- Çözme ---------- */
async function coz(kod) {
  sus([], 0); goster("ad", el("p", "", "Test açılıyor…")); let T; try { T = await api("/" + kod); } catch (e) { return giris(e.message); }
  if (location.hash.slice(1).toUpperCase() !== kod) return;
  const n = T.sorular.length, c = []; sus(T.sorular.map(() => 1), 1);
  const i = el("input"); i.id = "ad"; i.maxLength = 24; i.placeholder = "Adın ya da lakabın"; i.autocomplete = "off"; i.value = oku().ad || ""; const l = el("label", "", "Sen kimsin?"); l.htmlFor = "ad"; const h = el("p", "hata"); h.hidden = true;
  const f = el("form", "", el("h1", "", `${T.ad} soruyor: Beni ne kadar tanıyorsun?`), el("p", "buyuk", `${n} soru var. Bildiğin her soruda bir süs yanacak, kardan adamın da tamamlanacak.`), l, i, h, el("div", "sira", el("button", "ana", "Başla")),
    bilgi(`Adını ve kaç bildiğini bu testi bitirenler, cevaplarını ise yalnızca ${T.ad} görür. 30 gün içinde silinir.`)); f.querySelector("h1").style.fontSize = "clamp(34px,4.2vw,60px)";
  f.onsubmit = e => { e.preventDefault(); if (!i.value.trim()) { h.hidden = false; h.textContent = "Adını yaz ki kimin bildiği belli olsun."; return i.focus(); } if (kabaMi(i.value)) { h.hidden = false; h.textContent = KABA; return i.focus(); } yaz({ ad: i.value.trim() }); soru(); }; goster("ad", f);
  function soru() {
    const k = c.length, q = T.sorular[k]; if (k === n) return yolla(); let kilit = false; const S = el("div", "siklar");
    q.o.forEach((o, j) => S.append(dug(o, "sik", b => { if (kilit) return; kilit = true; b.classList.add("secili"); setTimeout(() => { c.push(j); soru(); }, 380); })));
    goster("soru", el("div", "adim", el("span", "", `${k + 1} / ${n}`), k > 0 && dug("Önceki soru", "yazi", () => { c.pop(); soru(); })), el("h2", "", q.s), S);
  }
  function siralama(X) {
    if (!X || !X.length) return null;
    return el("div", "blok", el("h2", "", "Kim kaç bildi?"), kardanlar(X, n));
  }
  function notBirak(r) {
    if (!r.jeton) return null; const t = el("textarea"); t.id = "not"; t.rows = 3; t.maxLength = 200; t.placeholder = "Örn. Bunu nasıl bilemedim, kahve benden!"; const l = el("label", "buyukl", `${T.ad} için bir not bırak`); l.htmlFor = "not"; const h = el("p", "hata"); h.hidden = true;
    const B = el("form", "blok", l, t, h, el("div", "sira", el("button", "", "Notumu gönder")), el("p", "kucuk", `Notunu yalnızca ${T.ad} görür.`)), g = B.querySelector("button");
    B.onsubmit = async e => { e.preventDefault(); const m = t.value.trim(); if (!m) { h.hidden = false; h.textContent = "Önce bir şey yaz."; return t.focus(); } if (kabaMi(m)) { h.hidden = false; h.textContent = KABA; return t.focus(); } g.disabled = true;
      try { await api("/" + kod + "/not", "POST", { cevap: r.cevap, jeton: r.jeton, metin: m }); B.replaceChildren(el("h2", "", "Notun iletildi"), el("p", "not", m)); }
      catch (x) { h.hidden = false; h.textContent = x.message; g.disabled = false; } };
    return B;
  }
  async function yolla() {
    goster("soru", el("h2", "", "Süsler kontrol ediliyor…"));
    try { const r = await api("/" + kod + "/cevap", "POST", { ad: oku().ad || i.value.trim(), c }); bitti(r); }
    catch (e) { goster("soru", el("h2", "", "Cevapların gönderilemedi"), el("p", "hata", e.message), el("div", "sira", dug("Yeniden dene", "ana", yolla))); }
  }
  async function bitti(r) {
    const d = T.sorular.map(() => 1), az = matchMedia("(prefers-reduced-motion: reduce)").matches, say = el("p", "puan", "0", el("small", "", ` / ${n}`)); goster("sonuc", say); let p = 0;
    for (let k = 0; k <= asama(r.puan, n); k++) new Image().src = kardanSrc(k); kardan(0);
    for (let k = 0; k < n; k++) { if (c[k] === r.dogru[k]) { d[k] = 2; p++; sus(d, 1); say.firstChild.data = String(p); kardan(asama(p, n)); if (!az) await new Promise(z => setTimeout(z, 420)); } }
    const o = r.puan / n; if (o >= .8) sus(d, 2);
    const baslik = o === 1 ? "Kusursuz. Bütün ağaç yandı!" : o >= .8 ? "Yıldız da yandı, onu çok iyi tanıyorsun" : o >= .5 ? "Fena değil, ağaç ışıl ışıl" : o > 0 ? "Biraz daha sohbet lazım" : "Hiç süs yanmadı, yeniden tanışın";
    const kar = KARDAN[asama(r.puan, n)], kart = await resim(T.ad, r.puan, n, d, o >= .8), D = el("details", "", el("summary", "yazi", "Cevapları gör"), el("div", "cevap", ...T.sorular.map((q, j) => el("div", "", el("span", "", q.s), el("b", c[j] === r.dogru[j] ? "ok" : "yok", q.o[c[j]]), c[j] !== r.dogru[j] ? " Doğrusu: " + q.o[r.dogru[j]] : "")))); D.querySelector(".cevap").style.paddingLeft = 0; D.querySelector("summary").style.cursor = "pointer";
    ekran.append(el("h2", "", baslik), el("p", "karin", "Kardan adamın: ", el("b", "", kar)), el("p", "", r.kaydedildi ? `${r.kisi > 1 ? `${r.kisi} kişi arasında ${r.sira}. sıradasın. ` : "İlk çözen sensin. "}Sonucun ${T.ad} için kaydedildi, o da görüyor.` : "Bu test çok kişi tarafından çözüldüğü için sonucun listeye eklenmedi."),
      siralama(r.liste), notBirak(r), kart, el("div", "sira", dug("Sonucumu paylaş", "ana", b => paylas(b, kart, `${T.ad} testinde ${n} sorunun ${r.puan} tanesini bildim, kardan adamım: ${kar}. Seninki ne olacak?`, adres(kod))), dug("Ben de hazırlayayım", "", () => { location.hash = "hazirla"; })), D);
  }
}
const yukle = s => new Promise((a, b) => { const i = new Image; i.onload = () => a(i); i.onerror = b; i.src = s; });
async function resim(ad, p, n, d, yildiz) { // 9:16 hikâye kartı
  const C = el("canvas", "kart"); C.width = 1080; C.height = 1920; C.setAttribute("role", "img"); C.setAttribute("aria-label", `${p} / ${n}`);
  try {
    const x = C.getContext("2d"), [B, A, Y] = await Promise.all(["bos", "asili", "yanik"].map(k => yukle(`../images/agac/${k}.webp`))), ty = 420; await document.fonts.load('800 100px "Bricolage Grotesque"', "İğş");
    const g = x.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, "#141d4a"); g.addColorStop(1, "#1a2553"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    const M = document.createElement("canvas"); M.width = 1080; M.height = 1440; const m = M.getContext("2d"); m.drawImage(B, 0, 0, 1080, 1440);
    const D = Array(11).fill(0); d.forEach((v, i) => D[SIRA[i]] = v); D[YILDIZ] = yildiz ? 2 : 1;
    D.forEach((v, i) => { for (const [r, k, s] of [[i === 10 ? 9 : 5.4, A, .88], ...(v === 2 ? [[i === 10 ? 17 : 9.5, Y, .52]] : [])]) { if (!v) return; const t = document.createElement("canvas"); t.width = 1080; t.height = 1440; const q = t.getContext("2d"), cx = YER[i][0] * 10.8, cy = YER[i][1] * 14.4, R = r * 10.8, e = q.createRadialGradient(cx, cy, 0, cx, cy, R); e.addColorStop(s, "#000"); e.addColorStop(1, "#0000"); q.fillStyle = e; q.fillRect(cx - R, cy - R, 2 * R, 2 * R); q.globalCompositeOperation = "source-in"; q.drawImage(k, 0, 0, 1080, 1440); m.drawImage(t, 0, 0); } });
    m.globalCompositeOperation = "destination-in"; const u = m.createLinearGradient(0, 0, 0, 220); u.addColorStop(0, "#0000"); u.addColorStop(1, "#000"); m.fillStyle = u; m.fillRect(0, 0, 1080, 1440); x.drawImage(M, 0, ty); x.drawImage(M, 0, 1436, 1080, 3, 0, ty + 1438, 1080, 1920 - ty - 1438); x.drawImage(await yukle(kardanSrc(asama(p, n))), 24, 1185, 510, 680);
    x.textAlign = "center"; x.fillStyle = "#fdf8ee"; const F = (t, s, y, max, r) => { x.font = `800 ${s}px "Bricolage Grotesque"`; const w = x.measureText(t).width; if (w > max) x.font = `800 ${s * max / w}px "Bricolage Grotesque"`; x.fillStyle = r; x.fillText(t, 540, y); };
    F(`${ad} · Beni ne kadar tanıyorsun?`, 58, 210, 940, "#c3cbe6"); F(`${p} / ${n}`, 250, 430, 900, "#f7cf72"); F("yzeanket.com/tani", 52, 1876, 900, "#1a2553");
  } catch { C.hidden = true; }
  return C;
}
function paylas(b, C, metin, url) {
  if (C.hidden || !navigator.canShare) return gonder(b, metin, url);
  C.toBlob(async z => { const f = new File([z], "agacim.png", { type: "image/png" }), v = { files: [f], text: metin + "\n" + url }; if (navigator.canShare(v)) navigator.share(v).catch(() => {}); else gonder(b, metin, url); });
}

function yol() {
  clearInterval(saat); const h = decodeURIComponent(location.hash.slice(1)), m = h.match(/^([A-Za-z0-9]{6})(?:\/([0-9a-f]{32}))?$/);
  if (h === "hazirla") return hazirla(); if (m) return m[2] ? sahip(m[1].toUpperCase(), m[2]) : coz(m[1].toUpperCase());
  giris(h ? "Kod 6 harf ya da rakamdan oluşur." : "");
}
addEventListener("hashchange", yol); yol();
})();
