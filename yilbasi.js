/* 1 Aralık–10 Ocak arası alt sayfalara yılbaşı görünümünü verir. */
(function () {
  var d = new Date(), a = d.getMonth(); if (!(a === 11 || (a === 0 && d.getDate() <= 10))) return;
  document.documentElement.classList.add("yilbasi");
  var c = document.createElement("canvas"), k = document.createElement("script"); c.id = "kar"; c.className = "kar"; c.setAttribute("aria-hidden", "true");
  k.src = "../kar.js?v=1"; document.body.append(c, k);
})();
