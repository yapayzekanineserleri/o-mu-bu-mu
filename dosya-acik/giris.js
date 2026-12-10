/* Dosya Açık · ana sayfadaki hesap kutusu (oyuna girmeden giriş / çıkış) */
(function () {
  var API = 'https://dosya-acik-api.yapayzekanineserleri.workers.dev';
  var GCID = '61544177006-ess1drp5li9257o9poc0ne3cqqtt7p5o.apps.googleusercontent.com';
  var RUT = { caylak: 'Çaylak', komiser_yrd: 'Komiser Yardımcısı', komiser: 'Komiser', baskomiser: 'Başkomiser', mudur: 'Emniyet Müdürü' };
  var box = document.getElementById('case-hesap');
  if (!box) return;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function user() { try { return JSON.parse(get('dosya-acik-user') || 'null'); } catch (e) { return null; } }
  function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function api(path, body) {
    var h = {}, t = get('dosya-acik-token');
    if (t) h.authorization = 'Bearer ' + t;
    if (body) h['content-type'] = 'application/json';
    return fetch(API + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw { msg: j.hata || 'Bağlantı sorunu, tekrar dene.', st: r.status }; return j; }); },
            function () { throw { msg: 'Bağlantı sorunu, tekrar dene.' }; });
  }
  function msg(t, ok) { var m = box.querySelector('.hs-msg'); if (m) { m.textContent = t || ''; m.className = 'hs-msg' + (ok ? ' ok' : ''); } }
  function done(r) { set('dosya-acik-token', r.token); set('dosya-acik-user', JSON.stringify(r.kullanici)); draw(); }

  function draw() {
    var u = user();
    if (u) {
      box.innerHTML = '<span class="case-label">Hesabın</span>' +
        (u.ad ? '<strong>' + esc(u.ad) + ' · ' + (RUT[u.rutbe] || 'Çaylak') + '</strong>' :
          '<strong>Rumuzunu seç</strong><div class="hs-row"><input id="hs-ad" maxlength="20" placeholder="ör. Komiser Kedi" aria-label="Rumuz"><button type="button" id="hs-adk">Kaydet</button></div>') +
        '<p>' + esc(u.email) + ' · ' + (u.xp || 0) + ' puan</p><p class="hs-msg"></p><button type="button" class="hs-link" id="hs-out">Çıkış yap</button>';
      document.getElementById('hs-out').onclick = function () { api('/cikis', {}).catch(function () {}); set('dosya-acik-token', null); set('dosya-acik-user', null); draw(); };
      var k = document.getElementById('hs-adk');
      if (k) k.onclick = function () { api('/ben', { ad: document.getElementById('hs-ad').value }).then(function (r) { set('dosya-acik-user', JSON.stringify(r.kullanici)); draw(); }, function (e) { msg(e.msg); }); };
      return;
    }
    box.innerHTML = '<span class="case-label">Hesap</span><strong>Oyuna başlamadan giriş yap</strong>' +
      '<div id="hs-g" class="hs-g"></div>' +
      '<div id="hs-m1" class="hs-row"><input id="hs-mail" type="email" autocomplete="email" inputmode="email" placeholder="ya da e-posta adresin" aria-label="E-posta adresin"><button type="button" id="hs-kod">Kod gönder</button></div>' +
      '<div id="hs-m2" class="hs-row" hidden><input id="hs-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6 haneli kod" aria-label="E-postana gelen kod"><button type="button" id="hs-gir">Giriş</button></div>' +
      '<p class="hs-msg"></p>';
    document.getElementById('hs-kod').onclick = function () {
      var m = document.getElementById('hs-mail').value.trim(); if (!m) { msg('E-posta adresini yaz.'); return; }
      this.disabled = true; var b = this; msg('Kod gönderiliyor…', true);
      api('/giris/kod-iste', { email: m }).then(function () {
        document.getElementById('hs-m1').hidden = true; document.getElementById('hs-m2').hidden = false; document.getElementById('hs-code').focus();
        msg('Kod ' + m + ' adresine gönderildi. Gelmediyse spam klasörüne bak.', true);
      }, function (e) { msg(e.msg); }).then(function () { b.disabled = false; });
    };
    document.getElementById('hs-gir').onclick = function () {
      api('/giris/kod-dogrula', { email: document.getElementById('hs-mail').value.trim(), kod: document.getElementById('hs-code').value }).then(done, function (e) { msg(e.msg); });
    };
    document.getElementById('hs-mail').onkeydown = function (e) { if (e.key === 'Enter') document.getElementById('hs-kod').click(); };
    document.getElementById('hs-code').onkeydown = function (e) { if (e.key === 'Enter') document.getElementById('hs-gir').click(); };
    google_();
  }
  function google_() {
    var g = document.getElementById('hs-g'); if (!g) return;
    function go() {
      try {
        google.accounts.id.initialize({ client_id: GCID, ux_mode: 'popup', callback: function (res) { api('/giris/google', { credential: res.credential }).then(done, function (e) { msg(e.msg); }); } });
        google.accounts.id.renderButton(g, { theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', locale: 'tr', width: Math.min(300, g.clientWidth || 300) });
      } catch (e) { g.textContent = ''; }
    }
    if (window.google && google.accounts) go();
    else { var s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = go; document.head.appendChild(s); }
  }
  draw();
  if (get('dosya-acik-token')) api('/ben').then(function (r) { set('dosya-acik-user', JSON.stringify(r.kullanici)); draw(); }, function (e) { if (e.st === 401) { set('dosya-acik-token', null); set('dosya-acik-user', null); draw(); } });
})();
