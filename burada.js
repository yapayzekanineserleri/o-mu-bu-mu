/* YZEAnket · Anlık ziyaretçi sayısı. Açık ve görünür sekme dakikada bir "buradayım" der.
   Numara rastgeledir, sekme kapanınca silinir. Sunucu: tools/oy-sunucu. */
(function () {
  if (!/(^|\.)yzeanket\.com(\.tr)?$/.test(location.hostname) || !window.crypto || !window.fetch) return;
  var yol = location.pathname.split("/")[1], bolum = ["oneri", "gun", "tani", "canli", "set"].indexOf(yol) > -1 ? yol : "ana";
  // Numara sekme kapanana kadar aynı kalır: site içinde gezen kişi tek kişi sayılır.
  var i = "";
  try { i = sessionStorage.getItem("yze-burada") || ""; } catch (e) {}
  if (!/^[0-9a-f]{16}$/.test(i)) {
    i = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(8)), function (n) { return ("0" + n.toString(16)).slice(-2); }).join("");
    try { sessionStorage.setItem("yze-burada", i); } catch (e) {}
  }
  // Yeni giriş: bu tarayıcıda siteye en az 30 dakikadır bakılmamışsa. Tarayıcıda yalnızca son bakılan saat durur.
  var SAAT = "yze-son-ziyaret", ARA = 30 * 60000;
  function yeniMi() {
    try {
      var t = Number(localStorage.getItem(SAAT)) || 0, simdi = Date.now();
      localStorage.setItem(SAAT, String(simdi));
      return !(t <= simdi && simdi - t < ARA);
    } catch (e) { return !document.referrer; } // depolama kapalıysa yaklaşık say
  }
  var son = 0, adet = 0;
  function de() {
    if (document.hidden || adet >= 60 || Date.now() - son < 55000) return; // bir sekme en çok 60 kez bildirir
    son = Date.now(); adet++;
    var g = { i: i, b: bolum }; if (yeniMi()) g.y = 1;
    fetch("https://yze-oy.yapayzekanineserleri.workers.dev/v1/burada", { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(g), keepalive: true }).catch(function () {});
  }
  setTimeout(de, 1500); setInterval(de, 60000); document.addEventListener("visibilitychange", de);
})();
