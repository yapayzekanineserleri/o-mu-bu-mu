/* Oyun bölümünün bakım anahtarı. Oyunları yeniden açmak için aşağıdaki true değerini false yap; başka bir yere dokunmak gerekmez.
   Site sahibi bakım sırasında oyunları görmek için yzeanket.com/?gelistirici=ac adresini, kapatmak için ?gelistirici=kapa adresini açar.
   Bu bir güvenlik önlemi değildir, yalnızca ziyaretçiyi yarım oyunlardan uzak tutar. */
(function () {
  var BAKIM = true, m = /[?&]gelistirici=(ac|kapa)/.exec(location.search), acik = false;
  try {
    if (m) m[1] === "ac" ? localStorage.setItem("yze-gelistirici", "1") : localStorage.removeItem("yze-gelistirici");
    acik = localStorage.getItem("yze-gelistirici") === "1";
  } catch (e) { acik = !!m && m[1] === "ac"; }
  if (!BAKIM || acik) return;
  document.documentElement.classList.add("oyun-bakim");
  if (/\/(son-kayit|son-sefer|dosya-acik)\//.test(location.pathname)) location.replace("/#oyunlar");
})();
