/* YZEAnket · Arena ana sayfa.
   1) Sahnede günün ikilemi: gun/gunler.js'teki bugünkü soru. Oy, Günün ikilemi sayfasıyla aynı kayda ve aynı sayaca gider
      (yze-gun, yze-herkes-oy, yze-oy sunucusu), yani burada oy veren o sayfada da oy vermiş sayılır.
   2) Sayılar: konu, ikilem, turnuva ve test sayıları sitedeki gerçek veriden sayılır. */
(function () {
  var API = "https://yze-oy.yapayzekanineserleri.workers.dev";
  var ILK = Date.UTC(2026, 11, 29) / 864e5, SAAT3 = 3 * 36e5, KAYIT = "yze-gun", VERILEN = "yze-herkes-oy";
  var $ = function (id) { return document.getElementById(id); };
  var oku = function (k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  var yaz = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function istek(yol, govde) {
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 5000), o = { signal: c.signal };
    if (govde) { o.method = "POST"; o.headers = { "Content-Type": "application/json" }; o.body = JSON.stringify(govde); }
    return fetch(API + yol, o).then(function (r) { clearTimeout(t); if (!r.ok) throw 0; return r.json(); }, function (e) { clearTimeout(t); throw e; });
  }

  var vs = $("arVs");
  if (vs && typeof GUNLER !== "undefined" && GUNLER.length) {
    var g = Math.floor((Date.now() + SAAT3) / 864e5);
    var s = GUNLER[(((g - ILK) % GUNLER.length) + GUNLER.length) % GUNLER.length];
    var kim = s[0], A = vs.querySelector(".ar-taraf.a"), B = vs.querySelector(".ar-taraf.b"), durum = $("arDurum");
    $("arSoru").textContent = s[1];
    $("arTarih").textContent = new Date(g * 864e5).toLocaleDateString("tr-TR", { timeZone: "UTC", day: "numeric", month: "long", weekday: "long" });
    [[A, s[2], s[4]], [B, s[3], s[5]]].forEach(function (x) {
      x[0].querySelector("img").src = "images/" + x[2];
      x[0].querySelector(".ar-ad").textContent = x[1];
      x[0].setAttribute("aria-label", x[1]);
    });

    var goster = function (h, sayi) {
      vs.classList.add("oylandi");
      A.classList.toggle("benim", h === "a"); B.classList.toggle("benim", h === "b");
      A.disabled = B.disabled = true;
      var n = sayi ? sayi.a + sayi.b : 0;
      if (!n) { vs.style.setProperty("--sol", h === "a" ? "62%" : "38%"); durum.textContent = "Seçimin kaydedildi. Sonucu Günün ikilemi sayfasında da görebilirsin."; return; }
      var ya = Math.round(sayi.a / n * 100), yb = 100 - ya, p = h === "a" ? ya : yb;
      A.querySelector(".ar-yuzde").textContent = "%" + ya; B.querySelector(".ar-yuzde").textContent = "%" + yb;
      vs.style.setProperty("--sol", Math.max(30, Math.min(70, ya)) + "%");
      durum.textContent = n < 5 ? "İlk seçenlerdensin. Akşam uğra, sayılar değişecek." : p >= 50 ? "Çoğunluktasın. Seninle aynı düşünen: %" + p : "Azınlıktasın. Seninle aynı düşünen: %" + p;
    };
    var konfeti = function (e) {
      if (azHareket) return;
      var r = vs.getBoundingClientRect(), x = (e.clientX || r.left + r.width / 2) - r.left, y = (e.clientY || r.top + r.height / 2) - r.top, renk = ["#FFD43B", "#FF6A13", "#14C98A", "#fff"];
      for (var i = 0; i < 18; i++) {
        var p = document.createElement("i"), a = Math.random() * 6.28, m = 60 + Math.random() * 110;
        p.className = "ar-parca"; p.style.left = x + "px"; p.style.top = y + "px"; p.style.background = renk[i % 4];
        p.style.setProperty("--x", Math.cos(a) * m + "px"); p.style.setProperty("--y", Math.sin(a) * m + "px");
        vs.appendChild(p); setTimeout(p.remove.bind(p), 1000);
      }
    };
    var sec = function (h, e) {
      var G = oku(KAYIT); if (G[g]) return;
      G[g] = h; Object.keys(G).forEach(function (k) { if (k < g - 60) delete G[k]; }); yaz(KAYIT, G);
      konfeti(e); goster(h, null);
      var v = oku(VERILEN), eski = v[kim];
      var is = eski === h ? istek("/v1/oylar?q=" + encodeURIComponent(kim)).then(function (r) { return r.oylar[kim]; })
        : istek("/v1/oy", eski ? { q: kim, s: h, eski: eski } : { q: kim, s: h }).then(function (r) { v[kim] = h; yaz(VERILEN, v); return r; });
      is.then(function (sayi) { goster(h, sayi); }, function () {});
    };
    A.onclick = function (e) { sec("a", e); };
    B.onclick = function (e) { sec("b", e); };
    var onceki = oku(KAYIT)[g];
    if (onceki) { goster(onceki, null); istek("/v1/oylar?q=" + encodeURIComponent(kim)).then(function (r) { goster(onceki, r.oylar[kim]); }, function () {}); }
  }

  var devam = $("arDevam");
  if (devam) devam.addEventListener("click", function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); location.hash = "anket-oyna";
    setTimeout(function () { if (typeof start === "function") start(null); }, 40);
  });

  /* Sayılar: gerçek veriden */
  function koy(id, n) { var b = $(id); if (b && n) { b.dataset.n = n; b.textContent = n.toLocaleString("tr-TR"); } }
  try {
    var kutu = $("arSayilar"), bs = kutu ? kutu.querySelectorAll("b") : [];
    if (typeof ALL !== "undefined" && bs[0]) { bs[0].dataset.n = ALL.length; bs[0].textContent = ALL.length.toLocaleString("tr-TR"); }
    if (typeof CATS !== "undefined" && bs[1]) { bs[1].dataset.n = CATS.length; bs[1].textContent = CATS.length; }
    if (typeof TURNUVA !== "undefined") koy("arTurnuva", TURNUVA.length);
    if (typeof TESTLER !== "undefined") koy("arTest", TESTLER.length);
    if (typeof ALL !== "undefined" && typeof CATS !== "undefined" && $("arAnketSay")) $("arAnketSay").textContent = CATS.length + " konuda " + ALL.length.toLocaleString("tr-TR") + " ikilem";
    if (kutu && !azHareket && "IntersectionObserver" in window) {
      bs.forEach(function (b) { b.textContent = "0"; });
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return; io.disconnect();
          bs.forEach(function (b) {
            var n = +b.dataset.n || 0, t0 = performance.now();
            (function adim(t) { var p = Math.max(0, Math.min(1, (t - t0) / 1100)); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString("tr-TR"); if (p < 1) requestAnimationFrame(adim); })(t0);
          });
        });
      }, { threshold: .3 });
      io.observe(kutu);
    }
  } catch (e) {}
})();
