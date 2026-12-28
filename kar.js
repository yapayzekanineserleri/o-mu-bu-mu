/* Hafif kar yağışı. Hareketi azalt ayarı açıksa ya da sekme arkadaysa çizmez. */
(function () {
  var c = document.getElementById("kar"); if (!c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var x = c.getContext("2d"), W, H, P = [], d = Math.min(devicePixelRatio || 1, 1.5), son = 0;
  function boy() { W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; var n = Math.min(90, W * H / 11000 | 0); while (P.length < n) P.push({ x: Math.random(), y: Math.random(), r: .8 + Math.random() * 2.2, f: Math.random() * 6.3 }); P.length = n; }
  function ciz(t) {
    requestAnimationFrame(ciz); if (document.hidden || !c.offsetParent && getComputedStyle(c).display === "none" || t - son < 32) return;
    var dt = Math.min(60, t - son) / 1000; son = t; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); x.fillStyle = "#fff";
    for (var i = 0; i < P.length; i++) { var p = P[i]; p.y += dt * (.022 + p.r * .016); if (p.y > 1.02) { p.y = -.02; p.x = Math.random(); } x.globalAlpha = .25 + p.r * .2; x.beginPath(); x.arc(p.x * W + Math.sin(t / 1600 + p.f) * 14, p.y * H, p.r, 0, 7); x.fill(); }
  }
  addEventListener("resize", boy); boy(); requestAnimationFrame(ciz);
})();
