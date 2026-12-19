/* YZEAnket · "Herkes ne seçti?" — seçimden sonra diğer oyuncuların yüzdesini gösterir.
   Sunucu: tools/oy-sunucu (yze-oy). Sunucu yoksa ya da cevap vermezse hiçbir şey görünmez, oyun aynen sürer.
   Gönderilen tek bilgi: soru kimliği ve seçilen şık (a/b). Kimlik, hesap ya da çerez yok. */
(function () {
  var API = "https://yze-oy.yapayzekanineserleri.workers.dev";
  var VERILEN = "yze-herkes-oy"; // bu tarayıcının hangi soruya ne oy verdiği (tekrar saymamak için)
  var kapali = false, son = 0;
  function oku() { try { return JSON.parse(localStorage.getItem(VERILEN) || "{}") || {}; } catch (e) { return {}; } }
  function yaz(o) { try { localStorage.setItem(VERILEN, JSON.stringify(o)); } catch (e) {} }
  // Soru metninden kısa ve kararlı bir kimlik: soru değişirse sayaç sıfırdan başlar.
  function kimlik(q) {
    var s = (q.a && q.a.x || "") + "|" + (q.b && q.b.x || ""), h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return String(q.cat && q.cat.id || "x").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40) + ":" + h.toString(36);
  }
  function $(id) { return document.getElementById(id); }
  function goster(q, sayi, benim) {
    var story = $("story");
    if (!story || !sayi || typeof G === "undefined" || !G || G.deck[G.pos] !== q) return;
    var a = sayi.a || 0, b = sayi.b || 0, n = a + b;
    if (n < 1) return;
    var pa = Math.round(a / n * 100), pb = 100 - pa;
    $("pctA").textContent = "%" + pa; $("pctB").textContent = "%" + pb;
    $("cntA").textContent = "herkesin"; $("cntB").textContent = "herkesin";
    story.classList.add("herkes");
    $("halfA").classList.toggle("lead", a > b); $("halfB").classList.toggle("lead", b > a);
    if (benim) {
      var p = benim === "a" ? pa : pb, h = $("hint");
      var ek = document.createElement("span"); ek.className = "herkes-not";
      ek.textContent = n < 5 ? " İlk seçenlerdensin." : p >= 50 ? " Herkesin %" + p + "'i seninle aynı." : " Azınlıktasın: herkesin yalnız %" + p + "'i böyle seçti.";
      if (h && !h.querySelector(".herkes-not")) h.appendChild(ek);
    }
  }
  function istek(yol, govde) {
    if (kapali) return Promise.reject();
    var c = typeof AbortController === "function" ? new AbortController() : null;
    var t = c && setTimeout(function () { c.abort(); }, 4000);
    return fetch(API + yol, govde ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(govde), signal: c && c.signal } : { signal: c && c.signal })
      .then(function (r) { clearTimeout(t); if (!r.ok) throw r; return r.json(); })
      .catch(function (e) { clearTimeout(t); if (!(e && e.status)) kapali = true; throw e; }); // sunucuya hiç ulaşılamıyorsa bu oturumda bir daha deneme
  }
  window.herkesTemizle = function (q, oncekiSecim) {
    var story = $("story"); if (story) story.classList.remove("herkes");
    if (!q || !oncekiSecim || G.mode === "crowd") return;
    var id = kimlik(q), my = ++son;
    istek("/v1/oylar?q=" + encodeURIComponent(id)).then(function (r) { if (my === son) goster(q, r.oylar && r.oylar[id], oncekiSecim); }, function () {});
  };
  window.herkesOy = function (q, side) {
    if (!q || (side !== "a" && side !== "b")) return;
    var id = kimlik(q), v = oku(), eski = v[id], my = ++son;
    if (eski === side) { istek("/v1/oylar?q=" + encodeURIComponent(id)).then(function (r) { if (my === son) goster(q, r.oylar && r.oylar[id], side); }, function () {}); return; }
    var govde = { q: id, s: side }; if (eski) govde.eski = eski;
    istek("/v1/oy", govde).then(function (r) { v = oku(); v[id] = side; yaz(v); if (my === son) goster(q, r, side); }, function () {});
  };
})();
