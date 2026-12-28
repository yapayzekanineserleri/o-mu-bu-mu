/* YZEAnket · Günün ikilemi. Her gün (İstanbul saatiyle gece yarısı) sıradaki soru. Oylar ana sayfadaki "Herkes ne seçti?" sayacına eklenir. */
(() => {
const API = "https://yze-oy.yapayzekanineserleri.workers.dev";
const ILK = Date.UTC(2026, 11, 29) / 864e5, SAAT3 = 3 * 36e5; // Türkiye yıl boyu UTC+3
const VERILEN = "yze-herkes-oy", KAYIT = "yze-gun", $ = document.getElementById("ekran");
const el = (t, c, ...x) => { const e = document.createElement(t); if (c) e.className = c; e.append(...x.filter(y => y != null && y !== false)); return e; };
const oku = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } }, yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const gunNo = () => Math.floor((Date.now() + SAAT3) / 864e5), soru = g => GUNLER[(((g - ILK) % GUNLER.length) + GUNLER.length) % GUNLER.length];
const tarih = g => new Date(g * 864e5).toLocaleDateString("tr-TR", { timeZone: "UTC", day: "numeric", month: "long", weekday: "long" });
async function istek(yol, govde) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 5000);
  try { const r = await fetch(API + yol, { signal: c.signal, ...(govde && { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(govde) }) }); if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(t); }
}
const yuzde = s => { const n = s ? s.a + s.b : 0; if (!n) return null; const a = Math.round(s.a / n * 100); return { a, b: 100 - a, n }; };
const seri = (G, g) => { let n = 0, x = G[g] ? g : g - 1; while (G[x]) { n++; x--; } return n; };

const g = gunNo(), [kim, baslik, A, B, ga, gb] = soru(g);
function yan(h, metin, gorsel) {
  const i = el("img"); i.src = "../images/" + gorsel; i.alt = "";
  const b = el("button", "yan", i, el("span", "sec", "Senin seçimin"), el("span", "oran", ""), el("span", "", metin)); b.type = "button"; b.dataset.h = h; b.onclick = () => sec(h); return b;
}
const a = yan("a", A, ga), b = yan("b", B, gb), ikili = el("div", "ikili", a, b), sonuc = el("section", "sonuc"), alt = el("section", "alt"); sonuc.setAttribute("aria-live", "polite");
const seriYaz = el("span", "");
$.append(el("p", "ust", el("span", "", "Günün ikilemi · " + tarih(g)), seriYaz), el("h1", "", baslik), ikili, sonuc, alt);

function goster(h, s) {
  ikili.classList.add("bitti"); for (const x of [a, b]) { x.disabled = true; x.classList.toggle("benim", x.dataset.h === h); }
  const y = yuzde(s), p = y && y[h];
  if (y) { a.querySelector(".oran").textContent = "%" + y.a; b.querySelector(".oran").textContent = "%" + y.b; }
  const cumle = !y ? "Seçimin kaydedildi." : y.n < 5 ? "İlk seçenlerdensin. Akşam uğra, sayılar değişecek." : p >= 50 ? `Çoğunluktasın. Seninle aynı düşünen: %${p}` : p >= 30 ? `Azınlıktasın. Seninle aynı düşünen: %${p}` : `Aykırı bir seçim. Seninle aynı düşünen yalnızca %${p}`;
  const g2 = Object.assign(el("button", "dug ana", "Arkadaşına sor"), { type: "button" });
  g2.onclick = async () => { const url = "https://yzeanket.com/gun/", m = `Bugünün ikilemi: ${baslik}\nSen hangisini seçerdin?`; if (navigator.share) return navigator.share({ text: m + "\n" + url }).catch(() => {}); try { await navigator.clipboard.writeText(m + "\n" + url); g2.textContent = "Kopyalandı"; setTimeout(() => g2.textContent = "Arkadaşına sor", 1600); } catch { prompt("Kopyala:", m + "\n" + url); } };
  const kalan = el("p", "", ""), say = () => { const d = Math.max(0, (g + 1) * 864e5 - SAAT3 - Date.now()), s = Math.floor(d / 36e5), dk = Math.floor(d / 6e4) % 60; kalan.textContent = d ? `Yarının ikilemine ${s ? s + " saat " : ""}${dk} dakika var.` : "Yeni ikilem hazır, sayfayı yenile."; };
  say(); setInterval(say, 30000);
  sonuc.replaceChildren(...[el("p", "buyuk", cumle), kalan, el("div", "sira", g2, Object.assign(el("a", "dug", "Rastgele 10 ikilem çöz"), { href: "../#anket-oyna" }))]);
}
async function sec(h) {
  const G = oku(KAYIT); if (G[g]) return; G[g] = h; for (const k of Object.keys(G)) if (k < g - 60) delete G[k]; yaz(KAYIT, G);
  goster(h, null); altYaz();
  const v = oku(VERILEN), eski = v[kim];
  try { let s; if (eski === h) s = (await istek("/v1/oylar?q=" + encodeURIComponent(kim))).oylar[kim]; else { s = await istek("/v1/oy", { q: kim, s: h, ...(eski && { eski }) }); v[kim] = h; yaz(VERILEN, v); } goster(h, s); } catch {}
}
let dunSayi = null;
function altYaz() {
  const G = oku(KAYIT), n = seri(G, g), U = el("ul", "gunler"), ad = ["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"];
  for (let x = g - 6; x <= g; x++) { const l = el("li", (G[x] ? "dolu " : "") + (x === g ? "bugun" : ""), ad[(x + 4) % 7]); l.setAttribute("aria-label", tarih(x) + (G[x] ? ", cevapladın" : ", boş")); U.append(l); }
  seriYaz.replaceChildren(...(n > 1 ? [el("b", "", n + " gündür"), " buradasın"] : []));
  const d = soru(g - 1), y = yuzde(dunSayi), benim = G[g - 1];
  const dun = g > ILK ? el("div", "", el("h2", "", "Dün: " + d[1]), y ? el("ul", "dun", ...["a", "b"].map(h => el("li", "", el("b", "", "%" + y[h]), el("span", "", d[h === "a" ? 2 : 3], benim === h ? el("small", "", " · sen bunu seçtin") : null)))) : el("p", "", "Dünün sonucu şu an alınamadı."), y ? (() => { const c = el("div", "cubuk", el("i"), el("i")); c.children[0].style.flexGrow = y.a; c.children[1].style.flexGrow = y.b; return c; })() : null)
    : el("div", "", el("h2", "", "Her gün yeni bir ikilem"), el("p", "", "Yarın buraya bugünün sonucunu da yazacağız: herkes hangisini seçti, sen hangi taraftaydın?"));
  alt.replaceChildren(dun, el("div", "", el("h2", "", "Son yedi günün"), U, el("p", "", n > 1 ? `Üst üste ${n} gün cevapladın. Yarın da uğra, serin bozulmasın.` : "Her gün cevapla, günler dolsun. Kaydın yalnızca bu tarayıcıda durur.")));
}
altYaz();
const eskiSecim = oku(KAYIT)[g]; if (eskiSecim) { goster(eskiSecim, null); istek("/v1/oylar?q=" + encodeURIComponent(kim)).then(r => goster(eskiSecim, r.oylar[kim]), () => {}); }
if (g > ILK) { const k = soru(g - 1)[0]; istek("/v1/oylar?q=" + encodeURIComponent(k)).then(r => { dunSayi = r.oylar[k]; altYaz(); }, () => {}); }
// Sayfa gece yarısı açık kalırsa ertesi günün sorusu gelsin
document.addEventListener("visibilitychange", () => { if (!document.hidden && gunNo() !== g) location.reload(); });
})();
