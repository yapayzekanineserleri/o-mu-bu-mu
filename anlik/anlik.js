/* Yönetici sayfası: anahtar adresin # bölümünden gelir, sonra bu tarayıcıda hatırlanır. */
(() => {
const AD = { ana: "Ana sayfa, anketler ve testler", oneri: "Ne izlesem?", gun: "Günün ikilemi", tani: "Beni ne kadar tanıyorsun?", canli: "Canlı oda", set: "Kendi setin" }, YER = "yze-anlik-anahtar";
const $ = id => document.getElementById(id);
let k = location.hash.slice(1);
try { if (k) localStorage.setItem(YER, k); else k = localStorage.getItem(YER) || ""; } catch {}
try { if (location.hash) history.replaceState(null, "", location.pathname); } catch {}
$("kopya").onclick = async () => {
  try { await navigator.clipboard.writeText(location.origin + location.pathname + "#" + k); $("kopya").textContent = "Kopyalandı. Kimseyle paylaşma."; }
  catch { $("kopya").textContent = "Kopyalanamadı, yeniden dene"; }
};
async function bak() {
  if (document.hidden) return;
  if (!k) { $("durum").textContent = "Bu sayfa yalnızca yönetici bağlantısıyla açılır."; return; }
  try {
    const r = await fetch("https://yze-oy.yapayzekanineserleri.workers.dev/v1/anlik", { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ k }) });
    if (r.status === 403) { $("durum").textContent = "Bağlantı geçersiz."; return; }
    if (!r.ok) throw 0;
    const v = await r.json(); $("kopya").hidden = false;
    $("sayi").textContent = v.toplam.toLocaleString("tr-TR");
    $("bugun").textContent = v.bugun.toLocaleString("tr-TR"); $("hepsi").textContent = v.hepsi.toLocaleString("tr-TR");
    $("durum").textContent = "Son güncelleme: " + new Date().toLocaleTimeString("tr-TR");
    $("bolumler").replaceChildren(...Object.entries(v.bolum).sort((a, b) => b[1] - a[1]).map(([b, n]) => {
      const l = document.createElement("li"), s = document.createElement("span"), t = document.createElement("b");
      s.textContent = AD[b] || b; t.textContent = n; l.append(s, t); return l;
    }));
  } catch { $("durum").textContent = "Şu an bağlanılamadı, birazdan yeniden denenecek."; }
}
bak(); setInterval(bak, 15000); document.addEventListener("visibilitychange", bak);
})();
