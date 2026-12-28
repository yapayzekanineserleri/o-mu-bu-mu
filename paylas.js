/* YZEAnket · Story'lik sonuç kartı.
   Sonuç ekranındaki "Sonucu paylaş" düğmesi 1080×1920 bir görsel hazırlar.
   Telefon destekliyorsa paylaşım menüsü açılır (Instagram, WhatsApp...), desteklemiyorsa görsel indirilir ve metin kopyalanır. */
(function () {
  var W = 1080, H = 1920, SITE = "yzeanket.com";
  function $(id) { return document.getElementById(id); }
  function metin(el) { return el ? (el.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function satirlar(ctx, t, max) {
    var w = t.split(" "), out = [], cur = "";
    for (var i = 0; i < w.length; i++) {
      var dene = cur ? cur + " " + w[i] : w[i];
      if (ctx.measureText(dene).width > max && cur) { out.push(cur); cur = w[i]; } else cur = dene;
    }
    if (cur) out.push(cur);
    return out;
  }
  function kisalt(ctx, t, max) {
    if (ctx.measureText(t).width <= max) return t;
    while (t.length > 1 && ctx.measureText(t + "…").width > max) t = t.slice(0, -1);
    return t + "…";
  }
  function resim(src) {
    return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; });
  }
  function bulut(ctx, x, y, r, renk, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, renk.replace("A", a)); g.addColorStop(1, renk.replace("A", 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  function yuvarlak(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  async function ciz() {
    var F = "Onest, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
    try { await Promise.all([document.fonts.load("800 80px Onest"), document.fonts.load("500 40px Onest")]); } catch (e) {}
    var c = document.createElement("canvas"); c.width = W; c.height = H;
    var ctx = c.getContext("2d");
    ctx.fillStyle = "#0d0b1e"; ctx.fillRect(0, 0, W, H);
    bulut(ctx, 120, 260, 900, "rgba(127,119,221,A)", .55);
    bulut(ctx, 1020, 900, 800, "rgba(29,158,117,A)", .42);
    bulut(ctx, 300, 1800, 900, "rgba(212,83,126,A)", .38);
    var pad = 90, y = 150;
    var testImage = document.querySelector("#result .question-result-photo[data-test-title]");
    var portrait = testImage && await resim(testImage.src);
    var topAligned = testImage && /beta29\/(osmanli|yesilcam|muzik|mahalle|tatil)-yeni/.test(testImage.src);
    var logo = await resim("images/logo/robot-256.webp");
    if (logo) {
      ctx.save(); ctx.beginPath(); ctx.arc(pad + 56, y + 56, 56, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(logo, pad, y, 112, 112); ctx.restore();
      ctx.lineWidth = 5; ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.beginPath(); ctx.arc(pad + 56, y + 56, 58, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = "#ffffff"; ctx.font = "800 46px " + F; ctx.textBaseline = "middle";
    ctx.fillText("O mu, bu mu?", pad + 140, y + 38);
    ctx.fillStyle = "#b9b4d6"; ctx.font = "500 32px " + F; ctx.fillText(SITE, pad + 140, y + 86);
    ctx.textBaseline = "alphabetic";
    y = portrait ? 365 : 420;
    var kas = metin($("rEyebrow"));
    if (kas) { ctx.fillStyle = "#9fe1cb"; ctx.font = "700 38px " + F; satirlar(ctx, kas, W - 2 * pad).slice(0, 2).forEach(function (s) { ctx.fillText(s, pad, y); y += 52; }); y += 30; }
    var bas = portrait ? testImage.dataset.testTitle : metin($("rTitle")) || "Sonucum";
    var boy = bas.length > 22 ? 104 : bas.length > 12 ? 132 : 168;
    ctx.font = "800 " + boy + "px " + F; ctx.fillStyle = "#ffffff";
    if (portrait) {
      boy = 100;
      while (boy > 48) {
        ctx.font = "800 " + boy + "px " + F;
        if (ctx.measureText(bas.toLocaleUpperCase("tr")).width <= W - 2 * pad) break;
        boy -= 2;
      }
    }
    var bs = satirlar(ctx, bas.toLocaleUpperCase("tr"), W - 2 * pad).slice(0, 3);
    bs.forEach(function (s) { y += boy * .92; ctx.fillText(s, pad, y); });
    y += 70;
    if (portrait) {
      var pw = W - 2 * pad, ph = 595;
      var scale = Math.max(pw / portrait.width, ph / portrait.height);
      ctx.save();
      yuvarlak(ctx, pad, y - 24, pw, ph, 38); ctx.clip();
      ctx.drawImage(portrait, (W - portrait.width * scale) / 2, y - 24 + (ph - portrait.height * scale) * (topAligned ? .05 : .38), portrait.width * scale, portrait.height * scale);
      ctx.restore();
      y += ph + 52;
    }
    var acik = portrait ? testImage.dataset.summary : metin($("rDesc"));
    if (acik) { ctx.fillStyle = "#e6e2f7"; ctx.font = "500 40px " + F; satirlar(ctx, acik, W - 2 * pad).slice(0, portrait ? 6 : 4).forEach(function (s) { ctx.fillText(s, pad, y); y += 56; }); y += 30; }
    var olgu = [].slice.call(document.querySelectorAll("#rFacts .fact")).slice(0, 2);
    if (olgu.length && y + 170 < H - 275) {
      var kw = (W - 2 * pad - 24 * (olgu.length - 1)) / olgu.length;
      olgu.forEach(function (f, i) {
        var x = pad + i * (kw + 24);
        ctx.fillStyle = "rgba(255,255,255,.08)"; yuvarlak(ctx, x, y, kw, 170, 28); ctx.fill();
        ctx.fillStyle = "#b9b4d6"; ctx.font = "600 28px " + F; ctx.fillText(kisalt(ctx, metin(f.querySelector("small")), kw - 56), x + 28, y + 56);
        ctx.fillStyle = "#ffffff";
        var value = metin(f.querySelector("b")), size = 58;
        ctx.font = "800 " + size + "px " + F;
        if (portrait) {
          while (size > 34 && ctx.measureText(value).width > kw - 56) {
            size -= 2; ctx.font = "800 " + size + "px " + F;
          }
        }
        var lines = portrait ? satirlar(ctx, value, kw - 56) : [value];
        lines.slice(0, 2).forEach(function (line, index) {
          ctx.fillText(kisalt(ctx, line, kw - 56), x + 28, y + (lines.length > 1 ? 103 + index * 40 : 128));
        });
      });
      y += 210;
    }
    var sat = [].slice.call(document.querySelectorAll("#rRows li"));
    var yer = Math.max(0, Math.floor((H - 330 - y) / 78));
    sat.slice(0, portrait ? 0 : Math.min(6, yer)).forEach(function (li) {
      var m = metin(li.querySelector(".m")), t = metin(li).replace(m, "").trim();
      ctx.fillStyle = "rgba(255,255,255,.07)"; yuvarlak(ctx, pad, y, W - 2 * pad, 64, 18); ctx.fill();
      ctx.font = "500 34px " + F; ctx.fillStyle = "#ffffff";
      ctx.fillText(m, pad + 22, y + 44);
      ctx.fillText(kisalt(ctx, t, W - 2 * pad - 110), pad + 84, y + 44);
      y += 78;
    });
    // alt bant
    ctx.fillStyle = "#9fe1cb"; yuvarlak(ctx, pad, H - 250, W - 2 * pad, 120, 60); ctx.fill();
    ctx.fillStyle = "#0d0b1e"; ctx.font = "800 46px " + F; ctx.textAlign = "center";
    ctx.fillText("Sen de oyna → " + SITE, W / 2, H - 174);
    ctx.fillStyle = "#b9b4d6"; ctx.font = "600 32px " + F;
    var h = (typeof HANDLE === "function" ? HANDLE() : "@yapayzekanineserleri");
    ctx.fillText(h, W / 2, H - 80);
    ctx.textAlign = "left";
    return new Promise(function (ok) { c.toBlob(function (b) { ok(b); }, "image/png"); });
  }
  function yazi() {
    var t = (typeof lastText === "string" && lastText) ? lastText : metin($("rTitle"));
    return t.indexOf(SITE) >= 0 || t.indexOf(location.host) >= 0 ? t : t + "\nSen de oyna: https://" + SITE;
  }
  function indir(blob) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "yzeanket-sonucum.png";
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }
  async function paylas(b) {
    var eski = b.textContent; b.disabled = true; b.textContent = "Hazırlanıyor…";
    try {
      var blob = await ciz();
      var dosya = blob && typeof File === "function" ? new File([blob], "yzeanket-sonucum.png", { type: "image/png" }) : null;
      if (dosya && navigator.canShare && navigator.canShare({ files: [dosya] })) {
        try { await navigator.share({ files: [dosya], text: yazi() }); b.textContent = "Paylaşıldı"; }
        catch (e) { b.textContent = e && e.name === "AbortError" ? eski : "Paylaşılamadı"; }
      } else {
        if (blob) indir(blob);
        try { await navigator.clipboard.writeText(yazi()); b.textContent = "Görsel indirildi, metin kopyalandı"; }
        catch (e) { b.textContent = "Görsel indirildi"; }
      }
    } catch (e) { b.textContent = "Hazırlanamadı"; }
    b.disabled = false;
    setTimeout(function () { b.textContent = eski; }, 2400);
  }
  function kur() {
    var b = $("copy"); if (!b || b.dataset.paylas) return;
    b.dataset.paylas = "1"; b.textContent = "Story'de paylaş"; b.classList.add("paylas-btn");
    b.addEventListener("click", function () { paylas(b); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kur); else kur();
  window.YZEPaylas = { gorsel: ciz };
})();
