/* YZEAnket · Anlık ziyaretçi sayısı. Açık ve görünür sekme dakikada bir "buradayım" der.
   Numara rastgeledir, yalnızca bu sayfa açıkken yaşar, tarayıcıya kaydedilmez. Sunucu: tools/oy-sunucu. */
(function () {
  if (!/(^|\.)yzeanket\.com(\.tr)?$/.test(location.hostname) || !window.crypto || !window.fetch) return;
  var yol = location.pathname.split("/")[1], bolum = ["oneri", "gun", "tani", "canli", "set"].indexOf(yol) > -1 ? yol : "ana";
  var i = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(8)), function (n) { return ("0" + n.toString(16)).slice(-2); }).join("");
  // Yeni geliş: başka yerden açılan sayfa. Site içinde gezmek ve yenilemek ayrıca sayılmaz.
  var ic = false, tur = "navigate";
  try { ic = !!document.referrer && /(^|\.)yzeanket\.com(\.tr)?$/.test(new URL(document.referrer).hostname); } catch (e) {}
  try { tur = performance.getEntriesByType("navigation")[0].type; } catch (e) {}
  var yeni = !ic && tur === "navigate";
  var son = 0, adet = 0;
  function de() {
    if (document.hidden || adet >= 60 || Date.now() - son < 55000) return; // bir sekme en çok 60 kez bildirir
    son = Date.now(); adet++;
    var g = { i: i, b: bolum }; if (yeni) { g.y = 1; yeni = false; }
    fetch("https://yze-oy.yapayzekanineserleri.workers.dev/v1/burada", { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(g), keepalive: true }).catch(function () {});
  }
  setTimeout(de, 1500); setInterval(de, 60000); document.addEventListener("visibilitychange", de);
})();
