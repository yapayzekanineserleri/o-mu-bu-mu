/* YZEAnket · bütün oyunlar için ortak hesap (Gmail ya da e-posta koduyla giriş).
   Dosya Açık ile aynı hesap ve aynı oturum: birinde giriş yapan hepsinde girişli sayılır.
   Kullanım:
   - <script src="/oyun-hesap.js" data-kapi="1"></script>  → sayfa açılınca giriş yoksa giriş penceresi çıkar, oyun ardında bekler.
   - <script src="/oyun-hesap.js" data-davet="1"></script> → giriş isteğe bağlı: ilk açılışta kapatılabilir pencere çıkar, "Girişsiz oyna" ile geçilir, bir daha sorulmaz.
   - YZEHesap.iste(fn)  → girişliyse fn hemen çalışır, değilse önce giriş penceresi açılır.
   - YZEHesap.kullanici(), YZEHesap.cikis() */
(function () {
  var API = 'https://dosya-acik-api.yapayzekanineserleri.workers.dev';
  var GCID = '61544177006-ess1drp5li9257o9poc0ne3cqqtt7p5o.apps.googleusercontent.com';
  var T = 'dosya-acik-token', U = 'dosya-acik-user';
  var me = document.currentScript;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function user() { try { return JSON.parse(get(U) || 'null'); } catch (e) { return null; } }
  function api(path, body) {
    var h = {}, t = get(T);
    if (t) h.authorization = 'Bearer ' + t;
    if (body) h['content-type'] = 'application/json';
    return fetch(API + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw { msg: j.hata || 'Bağlantı sorunu, tekrar dene.', st: r.status }; return j; }); },
            function () { throw { msg: 'Bağlantı sorunu, tekrar dene.' }; });
  }
  var css = '.yh-bg{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:18px;background:rgba(8,10,20,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-family:Onest,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;animation:yhf .25s ease-out}' +
    '@keyframes yhf{from{opacity:0}}' +
    '.yh-box{position:relative;width:min(400px,100%);background:#15132b;color:#f1eefc;border:1px solid #9fe1cb40;border-radius:18px;padding:26px 22px 20px;box-shadow:0 30px 80px #000a;text-align:left;animation:yhp .3s ease-out}' +
    '@keyframes yhp{from{transform:translateY(14px) scale(.97);opacity:0}}' +
    '.yh-box h2{margin:0 0 10px;font:800 32px/1 "Bricolage Grotesque",Onest,system-ui,sans-serif;letter-spacing:-.035em}.yh-box p{margin:0 0 16px;color:#b9b4d6;font-size:14px;line-height:1.5}' +
    '.yh-g{display:flex;justify-content:flex-start;min-height:44px;margin-bottom:12px}' +
    '.yh-or{display:flex;align-items:center;gap:10px;color:#8a85ad;font-size:12px;margin:4px 0 12px}.yh-or:before,.yh-or:after{content:"";flex:1;height:1px;background:#ffffff1f}' +
    '.yh-row{display:flex;gap:8px}.yh-row input{flex:1;min-width:0;padding:12px 12px;border-radius:10px;border:1px solid #ffffff2a;background:#0d0b1e;color:#fff;font-size:16px}' +
    '.yh-row button,.yh-x{padding:12px 14px;border-radius:10px;border:0;background:#9fe1cb;color:#0d0b1e;font-weight:700;font-size:15px;cursor:pointer}.yh-row button:disabled{opacity:.6}' +
    '.yh-msg{min-height:20px;margin:10px 0 0!important;font-size:13px!important;color:#ffb4a8!important}.yh-msg.ok{color:#9fe1cb!important}' +
    '.yh-back{display:inline-block;margin-top:12px;color:#b9b4d6;font-size:13px;text-decoration:none}.yh-back:hover{color:#fff}' +
    '.yh-misafir{display:block;width:100%;margin-top:12px;padding:12px 14px;border-radius:10px;border:1px solid #ffffff33;background:transparent;color:#f1eefc;font-weight:700;font-size:15px;cursor:pointer}.yh-misafir:hover{border-color:#9fe1cb;color:#9fe1cb}' +
    '.yh-close{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:0;background:#ffffff14;color:#fff;font-size:18px;cursor:pointer}';
  var bg = null, waiting = [];
  function done(r) {
    set(T, r.token); set(U, JSON.stringify(r.kullanici));
    close(); var w = waiting; waiting = []; w.forEach(function (f) { try { f(r.kullanici); } catch (e) {} });
    try { window.dispatchEvent(new CustomEvent('yzehesap', { detail: r.kullanici })); } catch (e) {}
  }
  function close() { if (bg) { bg.remove(); bg = null; } }
  var D = 'yze-giris-davet';
  function open(kapi, davet) {
    if (bg) return;
    if (!document.getElementById('yh-css')) { var s = document.createElement('style'); s.id = 'yh-css'; s.textContent = css; document.head.appendChild(s); }
    bg = document.createElement('div'); bg.className = 'yh-bg'; bg.setAttribute('role', 'dialog'); bg.setAttribute('aria-modal', 'true');
    bg.innerHTML = '<div class="yh-box">' + (kapi ? '' : '<button class="yh-close" type="button" aria-label="Kapat">×</button>') +
      '<h2>Oyunlara giriş</h2><p>' + (davet ? 'Giriş isteğe bağlı. Tek hesapla bütün oyunlar: Son Sefer, Son Kayıt ve Dosya Açık. İstersen hemen girişsiz de oynayabilirsin.' : 'Tek hesapla bütün oyunlar: Son Sefer, Son Kayıt ve Dosya Açık. Puanların ve ilerlemen hesabına kaydedilir.') + '</p>' +
      '<div class="yh-g" id="yh-g"></div><div class="yh-or">ya da e-posta ile</div>' +
      '<div class="yh-row" id="yh-m1"><input id="yh-mail" type="email" autocomplete="email" inputmode="email" placeholder="e-posta adresin" aria-label="E-posta adresin"><button type="button" id="yh-kod">Kod gönder</button></div>' +
      '<div class="yh-row" id="yh-m2" hidden><input id="yh-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6 haneli kod" aria-label="E-postana gelen kod"><button type="button" id="yh-gir">Giriş</button></div>' +
      '<p class="yh-msg" aria-live="polite"></p>' + (davet ? '<button class="yh-misafir" type="button">Girişsiz oyna</button>' : '') + (kapi ? '<a class="yh-back" href="/#oyunlar">← YZEAnket oyunlarına dön</a>' : '') + '</div>';
    document.body.appendChild(bg);
    var $ = function (id) { return document.getElementById(id); };
    var msg = function (t, ok) { var m = bg && bg.querySelector('.yh-msg'); if (m) { m.textContent = t || ''; m.className = 'yh-msg' + (ok ? ' ok' : ''); } };
    if (davet) { var gm = bg.querySelector('.yh-misafir'); gm.onclick = function () { set(D, '1'); waiting = []; close(); }; }
    if (!kapi) { bg.querySelector('.yh-close').onclick = function () { if (davet) set(D, '1'); waiting = []; close(); }; bg.onclick = function (e) { if (e.target === bg) { if (davet) set(D, '1'); waiting = []; close(); } }; }
    $('yh-kod').onclick = function () {
      var m = $('yh-mail').value.trim(); if (!m) { msg('E-posta adresini yaz.'); return; }
      var b = this; b.disabled = true; msg('Kod gönderiliyor…', true);
      api('/giris/kod-iste', { email: m }).then(function () {
        $('yh-m1').hidden = true; $('yh-m2').hidden = false; $('yh-code').focus();
        msg('Kod ' + m + ' adresine gönderildi. Gelmediyse spam klasörüne bak.', true);
      }, function (e) { msg(e.msg); }).then(function () { b.disabled = false; });
    };
    $('yh-gir').onclick = function () { api('/giris/kod-dogrula', { email: $('yh-mail').value.trim(), kod: $('yh-code').value }).then(done, function (e) { msg(e.msg); }); };
    $('yh-mail').onkeydown = function (e) { if (e.key === 'Enter') $('yh-kod').click(); };
    $('yh-code').onkeydown = function (e) { if (e.key === 'Enter') $('yh-gir').click(); };
    var g = $('yh-g');
    function go() {
      try {
        google.accounts.id.initialize({ client_id: GCID, ux_mode: 'popup', callback: function (res) { api('/giris/google', { credential: res.credential }).then(done, function (e) { msg(e.msg); }); } });
        google.accounts.id.renderButton(g, { theme: 'filled_black', size: 'large', text: 'continue_with', shape: 'pill', locale: 'tr', width: Math.min(300, g.clientWidth || 300) });
      } catch (e) { g.textContent = ''; }
    }
    if (window.google && google.accounts) go();
    else { var s2 = document.createElement('script'); s2.src = 'https://accounts.google.com/gsi/client'; s2.async = true; s2.onload = go; document.head.appendChild(s2); }
  }
  window.YZEHesap = {
    kullanici: user,
    girisli: function () { return !!get(T); },
    iste: function (fn) { if (get(T)) { fn && fn(user()); return; } if (fn) waiting.push(fn); open(false); },
    cikis: function () { api('/cikis', {}).catch(function () {}); set(T, null); set(U, null); try { window.dispatchEvent(new CustomEvent('yzehesap', { detail: null })); } catch (e) {} }
  };
  // Oturum hâlâ geçerli mi? Süresi dolmuşsa sil.
  if (get(T)) api('/ben').then(function (r) { set(U, JSON.stringify(r.kullanici)); }, function (e) { if (e.st === 401) { set(T, null); set(U, null); if (me && me.dataset.kapi) open(true); } });
  if (me && me.dataset.davet && !me.dataset.kapi && !get(T) && !get(D)) {
    if (document.body) open(false, true); else document.addEventListener('DOMContentLoaded', function () { open(false, true); });
  }
  if (me && me.dataset.kapi && !get(T)) {
    if (document.body) open(true); else document.addEventListener('DOMContentLoaded', function () { open(true); });
  }
})();
