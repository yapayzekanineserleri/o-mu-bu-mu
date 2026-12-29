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
    var mekan = {"para:z6afzg":["gol","bogaz"],"okul:1e5mfux":["ev","ofis"]}[kim];
    if(mekan) vs.classList.add("mekan");
    [[A, s[2], s[4]], [B, s[3], s[5]]].forEach(function (x) {
      x[0].querySelector("img").src = mekan ? "images/anasayfa/sakin-" + mekan[x[0]===A?0:1] + ".webp" : "images/" + x[2];
      x[0].querySelector(".ar-ad").textContent = x[1];
      x[0].setAttribute("aria-label", x[1]);
    });

    // Oy verdikten sonra sahne ölü kalmasın: görsellere ya da bağlantıya dokununca Günün ikilemi sayfası açılır.
    var yazDurum = function (m) { durum.textContent = m + " "; var l = document.createElement("a"); l.href = "gun/"; l.textContent = "Sonuçlar ve dünün sorusu"; durum.appendChild(l); };
    var goster = function (h, sayi) {
      vs.classList.add("oylandi");
      A.classList.toggle("benim", h === "a"); B.classList.toggle("benim", h === "b");
      A.setAttribute("aria-label", A.querySelector(".ar-ad").textContent + ". Sonuçları aç"); B.setAttribute("aria-label", B.querySelector(".ar-ad").textContent + ". Sonuçları aç");
      var n = sayi ? sayi.a + sayi.b : 0;
      if (!n) { vs.style.setProperty("--sol", h === "a" ? "62%" : "38%"); yazDurum("Seçimin kaydedildi."); return; }
      var ya = Math.round(sayi.a / n * 100), yb = 100 - ya, p = h === "a" ? ya : yb;
      A.querySelector(".ar-yuzde").textContent = "%" + ya; B.querySelector(".ar-yuzde").textContent = "%" + yb;
      vs.style.setProperty("--sol", Math.max(30, Math.min(70, ya)) + "%");
      yazDurum(n < 5 ? "İlk seçenlerdensin. Akşam uğra, sayılar değişecek." : p >= 50 ? "Çoğunluktasın. Seninle aynı düşünen: %" + p : "Azınlıktasın. Seninle aynı düşünen: %" + p);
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
      var G = oku(KAYIT); if (G[g] || vs.classList.contains("oylandi")) { location.href = "gun/"; return; }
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

  /* Üst vitrin: kaydırmalı kartlar. Dokunmatikte tarayıcının kendi kaydırması; fareyle sürükleme, oklar, noktalar ve klavye de çalışır. */
  var kayan = $("arKayan");
  if (kayan) (function () {
    var sl = [].slice.call(kayan.querySelectorAll(".ar-slayt")), nk = $("arNokta"), geri = $("arGeri"), ileri = $("arIleri"), aktif = 0, nokta = [];
    sl.forEach(function (s, i) {
      var b = document.createElement("button"), t = s.querySelector(".ar-baslik");
      b.type = "button"; b.className = "ar-n"; b.setAttribute("aria-label", (i + 1) + ". kart" + (t ? ": " + t.textContent : ""));
      b.onclick = function () { git(i); }; nk.appendChild(b); nokta.push(b);
    });
    kayan.querySelectorAll("img").forEach(function (im) { im.draggable = false; });
    var bas0 = function (i) { return sl[i].offsetLeft - sl[0].offsetLeft; };
    function git(i) { i = Math.max(0, Math.min(sl.length - 1, i)); kayan.scrollTo({ left: bas0(i), behavior: azHareket ? "auto" : "smooth" }); }
    function guncelle() {
      var x = kayan.scrollLeft, en = 0, fark = 1e9;
      sl.forEach(function (s, i) { var d = Math.abs(bas0(i) - x); if (d < fark) { fark = d; en = i; } });
      if (x >= kayan.scrollWidth - kayan.clientWidth - 4) en = sl.length - 1;
      aktif = en;
      nokta.forEach(function (b, i) { b.classList.toggle("on", i === en); if (i === en) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      geri.disabled = en === 0; ileri.disabled = en === sl.length - 1;
    }
    var bekle = 0;
    kayan.addEventListener("scroll", function () { if (!bekle) bekle = requestAnimationFrame(function () { bekle = 0; guncelle(); }); }, { passive: true });
    addEventListener("resize", guncelle);
    geri.onclick = function () { git(aktif - 1); };
    ileri.onclick = function () { git(aktif + 1); };
    kayan.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); git(aktif + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); git(aktif - 1); }
    });
    // Fareyle sürükleme: bırakınca en yakın karta oturur; sürüklemeden sonra gelen tıklama yutulur.
    var bas = null, surukledi = false;
    kayan.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      bas = { x: e.clientX, s: kayan.scrollLeft, i: aktif }; surukledi = false;
    });
    addEventListener("pointermove", function (e) {
      if (!bas) return;
      var dx = e.clientX - bas.x;
      if (!surukledi && Math.abs(dx) > 6) { surukledi = true; kayan.classList.add("surukle"); }
      if (surukledi) kayan.scrollLeft = bas.s - dx;
    });
    addEventListener("pointerup", function (e) {
      if (!bas) return;
      var dx = e.clientX - bas.x, i = bas.i; bas = null;
      if (!surukledi) return;
      git(dx < -50 ? i + 1 : dx > 50 ? i - 1 : i);
      setTimeout(function () { kayan.classList.remove("surukle"); }, azHareket ? 0 : 450);
    });
    kayan.addEventListener("click", function (e) { if (surukledi) { e.preventDefault(); e.stopPropagation(); surukledi = false; } }, true);
    kayan.addEventListener("dragstart", function (e) { e.preventDefault(); });
    guncelle();
  })();

  /* Sayılar: gerçek veriden */
  function koy(id, n) { var b = $(id); if (b && n) { b.dataset.n = n; b.textContent = n.toLocaleString("tr-TR"); } }
  try {
    var kutu = $("arSayilar"), bs = kutu ? kutu.querySelectorAll("b") : [];
    // İkilem = konu ikilemleri + hızlı seçim eşleşmeleri; turnuva = Turnuvalar sayfasındaki liste (BRACKETS).
    var ikilem = (typeof ALL !== "undefined" ? ALL.length : 0) + (typeof QALL !== "undefined" ? QALL.length : 0);
    var konu = typeof CATS !== "undefined" ? CATS.length : 0, hizli = typeof QCATS !== "undefined" ? QCATS.length : 0;
    var turnuva = typeof BRACKETS !== "undefined" ? BRACKETS.length : (typeof TURNUVA !== "undefined" ? TURNUVA.length : 0);
    if (ikilem && bs[0]) { bs[0].dataset.n = ikilem; bs[0].textContent = ikilem.toLocaleString("tr-TR"); }
    if (konu && bs[1]) { bs[1].dataset.n = konu; bs[1].textContent = konu; }
    koy("arTurnuva", turnuva);
    if (typeof TESTLER !== "undefined") koy("arTest", TESTLER.length);
    if (ikilem && $("arSlAnket")) $("arSlAnket").textContent = ikilem.toLocaleString("tr-TR");
    if (konu && hizli && $("arSlAnketAlt")) $("arSlAnketAlt").textContent = konu + " konu ve " + hizli + " hızlı seçim listesi";
    if (turnuva && $("arSlTurnuva")) $("arSlTurnuva").textContent = turnuva;
    if (ikilem && konu && $("arAnketSay")) $("arAnketSay").textContent = ikilem.toLocaleString("tr-TR") + " ikilem, " + konu + " konu";
    if (kutu && !azHareket && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return; io.disconnect();
          bs.forEach(function (b) {
            var n = +b.dataset.n || 0, t0 = performance.now(); if (!n) return;
            (function adim(t) { var p = Math.max(0, Math.min(1, (t - t0) / 1100)); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString("tr-TR"); if (p < 1) requestAnimationFrame(adim); })(t0);
          });
        });
      }, { threshold: .3 });
      io.observe(kutu);
    }
  } catch (e) {}
})();
