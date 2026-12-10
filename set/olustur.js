// Kendi setin · oluşturma ve düzenleme
import { $, el, api, card, imageUrl } from './ortak.js';

const MAX_Q = 30, LS = 'yze-setlerim';
const TEMALAR = [
  ['arkadas', '👯', 'Arkadaşlar', 'Hafta sonu planından oyun gecesine 8 soru'],
  ['aile', '🏡', 'Aile', 'Pazar kahvaltısı, bayram, kumanda kavgası'],
  ['cift', '💞', 'Çiftler', 'İlk buluşmadan yıl dönümüne 8 soru'],
  ['bos', '✏️', 'Boş başla', 'Tek boş soruyla sen yaz']
];

const say = (t, bad) => { const d = $('#durum'); d.textContent = t || ''; d.classList.toggle('hata', !!bad); };
const shareMsg = (t, bad) => { const d = $('#paylasimMesaj'); d.textContent = t || ''; d.classList.toggle('hata', !!bad); };
const mine = () => { try { return JSON.parse(localStorage.getItem(LS)) || []; } catch { return []; } };
const remember = s => {
  const list = mine().filter(x => x.id !== s.id);
  list.unshift({ id: s.id, token: s.token, ad: s.ad, ts: Date.now() });
  try { localStorage.setItem(LS, JSON.stringify(list.slice(0, 50))); } catch {}
};
const forgetSet = id => { try { localStorage.setItem(LS, JSON.stringify(mine().filter(x => x.id !== id))); } catch {} };
const base = location.origin + location.pathname.replace(/[^/]*$/, '');
const shareLink = id => base + '#' + id;
const editLink = (id, token) => base + 'olustur.html#duzenle=' + id + '&anahtar=' + token;
const qid = () => Math.random().toString(36).slice(2, 10);

// ---------------- Başlangıç ----------------
let tema = 'arkadas';
function landing() {
  $('#baslangic').hidden = false; $('#duzenleyici').hidden = true; $('#kayit').hidden = true;
  $('#sablonlar').replaceChildren(...TEMALAR.map(([k, em, ad, ac]) =>
    el('button', { type: 'button', class: 'sablon', 'aria-pressed': String(k === tema), onclick: () => { tema = k; landing(); } },
      el('span', { class: 'em', 'aria-hidden': 'true', text: em }), el('b', { text: ad }), el('small', { text: ac }))));
  const list = mine();
  $('#setlerimPanel').hidden = !list.length;
  $('#setlerim').replaceChildren(...list.map(s => el('li', {},
    el('a', { href: '#duzenle=' + s.id, text: s.ad || 'Adsız set' }),
    el('span', { class: 'ince', text: new Date(s.ts).toLocaleDateString('tr-TR') }))));
}
$('#yeniForm').onsubmit = async e => {
  e.preventDefault();
  const btn = $('#olusturBtn'); if (btn.disabled) return;
  btn.disabled = true; say('Set oluşturuluyor…');
  try {
    const s = await api('/v1/set', { method: 'POST', json: { ad: $('#yeniAd').value, tema } });
    remember(s);
    history.replaceState(null, '', '#duzenle=' + s.id);
    say(''); open(s);
  } catch (err) { say(err.message, true); }
  finally { btn.disabled = false; }
};

// ---------------- Düzenleyici ----------------
let S = null, pv = 0, saveTimer = 0, saving = false, dirty = false, lastDeleted = null;
const imgs = new Map();               // gid -> görüntülenecek adres (yerel kopya)
const busy = new Set();               // yüklenen şıklar: "soruId:a"

const src = g => imgs.get(g) || imageUrl(g);

function open(s) {
  S = s; pv = 0;
  $('#baslangic').hidden = true; $('#duzenleyici').hidden = false; $('#kayit').hidden = false;
  $('#setAd').value = S.ad;
  document.title = S.ad + ' · Düzenle';
  $('#duzenLink').value = editLink(S.id, S.token);
  setStatus('ok'); drawShare(); drawList(); drawPreview();
  loadImages();
}

async function loadImages() { // paylaşım kapalıyken görseller yalnızca anahtarla gelir
  for (const q of S.sorular) for (const o of [q.a, q.b]) if (o.g && !imgs.has(o.g)) {
    try {
      const r = await fetch(imageUrl(o.g), { headers: { Authorization: 'Bearer ' + S.token } });
      if (r.ok) imgs.set(o.g, URL.createObjectURL(await r.blob()));
    } catch {}
  }
  drawList(); drawPreview();
}

function setStatus(k, text) {
  const e = $('#kayit');
  e.className = 'kayit' + (k === 'wait' ? ' bekliyor' : k === 'err' ? ' hata' : '');
  e.textContent = text || (k === 'wait' ? 'Kaydediliyor…' : k === 'err' ? 'Kaydedilemedi' : 'Kaydedildi');
}

function change(structural) {
  if (structural) drawList();
  drawPreview();
  setStatus('wait');
  clearTimeout(saveTimer); saveTimer = setTimeout(save, 900);
}

async function save() {
  clearTimeout(saveTimer);
  if (saving) { dirty = true; return; }
  saving = true; dirty = false;
  try {
    const r = await api('/v1/set/' + S.id, { method: 'PUT', token: S.token, json: { ad: S.ad, sorular: S.sorular, rev: S.rev } });
    S.rev = r.rev; S.ad = r.ad;
    remember(S);
    setStatus(dirty ? 'wait' : 'ok');
  } catch (e) {
    setStatus('err', e.code === 409 ? 'Başka yerde değişti' : 'Kaydedilemedi');
    say(e.code === 409 ? 'Bu set başka bir sekmede ya da cihazda değiştirildi. Son hâlini görmek için sayfayı yenile.' : e.message + ' Değişikliklerin bu sayfada duruyor, birazdan tekrar denenecek.', true);
    if (e.code !== 409 && e.code !== 403) saveTimer = setTimeout(save, 5000);
  } finally {
    saving = false;
    if (dirty) save();
  }
}
const flush = async () => { if (saveTimer || dirty || saving) { await save(); while (saving) await new Promise(r => setTimeout(r, 100)); } };

$('#setAd').oninput = e => { S.ad = e.target.value; document.title = (S.ad || 'Set') + ' · Düzenle'; change(false); };

function complete(q) { return (q.a.x || q.a.g) && (q.b.x || q.b.g); }

function drawList() {
  $('#soruSay').textContent = '· ' + S.sorular.length + ' / ' + MAX_Q;
  $('#soruEkle').disabled = S.sorular.length >= MAX_Q;
  $('#sorular').replaceChildren(...S.sorular.map((q, i) => {
    const optionEditor = (key, label) => {
      const o = q[key], k = q.id + ':' + key;
      const foto = busy.has(k) ? el('span', { class: 'yukleniyor', 'aria-label': 'Yükleniyor' })
        : o.g ? el('img', { src: src(o.g), alt: label + ' görseli' }) : null;
      return el('div', { class: 'sik-duzen' },
        el('span', { class: 'harf', text: label }),
        el('input', { type: 'text', maxlength: '80', value: o.x, placeholder: label === 'A ŞIKKI' ? 'Örn. Çay' : 'Örn. Kahve', 'aria-label': (i + 1) + '. soru, ' + label,
          oninput: e => { o.x = e.target.value; change(false); markIncomplete(); }, onfocus: () => focusQ(i) }),
        el('div', { class: 'foto' }, foto,
          el('div', { class: 'foto-dugmeler' },
            el('button', { type: 'button', class: 'dugme kucuk', disabled: busy.has(k), onclick: () => pickImage(q, key), text: o.g ? 'Değiştir' : '+ Fotoğraf' }),
            o.g ? el('button', { type: 'button', class: 'dugme kucuk', onclick: () => { o.g = null; change(true); }, text: 'Kaldır' }) : null)));
    };
    return el('li', { class: 'soru' + (i === pv ? ' aktif' : ''), 'data-i': i },
      el('div', { class: 'soru-ust' },
        el('span', { class: 'soru-no', text: (i + 1) + '.' }),
        el('input', { type: 'text', maxlength: '100', value: q.t, placeholder: 'Soru başlığı (isteğe bağlı), örn. Sabah içeceği', 'aria-label': (i + 1) + '. soru başlığı',
          oninput: e => { q.t = e.target.value; change(false); }, onfocus: () => focusQ(i) }),
        el('button', { type: 'button', class: 'ikon', 'aria-label': (i + 1) + '. soruyu yukarı taşı', disabled: i === 0, onclick: () => move(i, -1), text: '↑' }),
        el('button', { type: 'button', class: 'ikon', 'aria-label': (i + 1) + '. soruyu aşağı taşı', disabled: i === S.sorular.length - 1, onclick: () => move(i, 1), text: '↓' }),
        el('button', { type: 'button', class: 'ikon', 'aria-label': (i + 1) + '. soruyu sil', onclick: () => remove(i), text: '✕' })),
      el('div', { class: 'soru-siklar' }, optionEditor('a', 'A ŞIKKI'), optionEditor('b', 'B ŞIKKI')),
      el('p', { class: 'ince eksik', hidden: complete(q), text: 'Bu soru oyunda görünmez: her şıka yazı ya da fotoğraf ekle.' }));
  }));
}
function markIncomplete() {
  [...$('#sorular').children].forEach((li, i) => { const p = li.querySelector('.eksik'); if (p && S.sorular[i]) p.hidden = !!complete(S.sorular[i]); });
}
function focusQ(i) {
  if (pv === i) return;
  pv = i;
  [...$('#sorular').children].forEach((li, j) => li.classList.toggle('aktif', j === i));
  drawPreview();
}
function move(i, d) {
  const j = i + d, a = S.sorular;
  [a[i], a[j]] = [a[j], a[i]]; pv = j;
  change(true);
  $('#sorular').children[j]?.querySelector('.ikon:not(:disabled)')?.focus();
}
function remove(i) {
  lastDeleted = { q: S.sorular.splice(i, 1)[0], i };
  if (!S.sorular.length) S.sorular.push({ id: qid(), t: '', a: { x: '', g: null }, b: { x: '', g: null } });
  pv = Math.min(pv, S.sorular.length - 1);
  change(true);
  toast('Soru silindi.', 'Geri al', () => {
    if (!lastDeleted) return;
    const blank = S.sorular.length === 1 && !S.sorular[0].t && !S.sorular[0].a.x && !S.sorular[0].b.x && !S.sorular[0].a.g && !S.sorular[0].b.g;
    if (blank) S.sorular = [];
    S.sorular.splice(lastDeleted.i, 0, lastDeleted.q); pv = lastDeleted.i; lastDeleted = null; change(true);
  });
}
$('#soruEkle').onclick = () => {
  if (S.sorular.length >= MAX_Q) return;
  S.sorular.push({ id: qid(), t: '', a: { x: '', g: null }, b: { x: '', g: null } });
  pv = S.sorular.length - 1; change(true);
  const li = $('#sorular').lastElementChild; li.scrollIntoView({ behavior: 'smooth', block: 'center' });
  li.querySelector('input').focus({ preventScroll: true });
};

let toastTimer = 0;
function toast(text, action, fn) {
  document.querySelector('.toast')?.remove(); clearTimeout(toastTimer);
  const t = el('div', { class: 'toast', role: 'status' }, el('span', { text }),
    action ? el('button', { type: 'button', text: action, onclick: () => { fn(); t.remove(); } }) : null);
  document.body.append(t); toastTimer = setTimeout(() => t.remove(), 6000);
}

// ---------------- Fotoğraf ----------------
let pickTarget = null;
function pickImage(q, key) { pickTarget = [q, key]; $('#dosya').value = ''; $('#dosya').click(); }
$('#dosya').onchange = async () => {
  const file = $('#dosya').files[0]; if (!file || !pickTarget) return;
  const [q, key] = pickTarget, k = q.id + ':' + key;
  busy.add(k); drawList();
  try {
    const blob = await shrink(file);
    const r = await api('/v1/set/' + S.id + '/gorsel', { method: 'POST', token: S.token, raw: blob, type: blob.type });
    imgs.set(r.g, URL.createObjectURL(blob));
    q[key].g = r.g;
    say('');
  } catch (e) { say(e.message || 'Fotoğraf yüklenemedi.', true); }
  busy.delete(k); change(true);
};

// Fotoğrafı telefonda küçültür: en uzun kenar 1000 piksel, 350 KB altı (WebP, olmazsa JPEG).
async function shrink(file) {
  if (!file.type.startsWith('image/')) throw new Error('Lütfen bir fotoğraf seç.');
  if (file.size > 30 * 1024 * 1024) throw new Error('Bu fotoğraf çok büyük.');
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch {
    bmp = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('Bu fotoğraf açılamadı. JPEG ya da PNG dene.')); im.src = URL.createObjectURL(file); });
  }
  const w0 = bmp.width, h0 = bmp.height;
  for (const max of [1000, 800, 640]) {
    const s = Math.min(1, max / Math.max(w0, h0)), w = Math.round(w0 * s), h = Math.round(h0 * s);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(bmp, 0, 0, w, h);
    for (const qual of [0.82, 0.7, 0.58]) {
      let b = await new Promise(r => c.toBlob(r, 'image/webp', qual));
      if (!b || b.type !== 'image/webp') b = await new Promise(r => c.toBlob(r, 'image/jpeg', qual));
      if (b && b.size <= 350 * 1024) return b;
    }
  }
  throw new Error('Fotoğraf küçültülemedi. Başka bir fotoğraf dene.');
}

// ---------------- Önizleme ----------------
function previewCard(onPick) {
  const q = S.sorular[pv];
  return card(q, { index: pv, total: S.sorular.length, setName: S.ad, img: src, small: true, onPick });
}
function drawPreview() {
  if (!S) return;
  pv = Math.max(0, Math.min(pv, S.sorular.length - 1));
  const next = () => setTimeout(() => { if (pv < S.sorular.length - 1) focusQ(pv + 1); drawPreview(); }, 250);
  $('#onizleme').replaceChildren(previewCard(i => { $('#onizleme .sk:nth-of-type(' + (i + 1) + ')')?.classList.add('secili'); next(); }));
  $('#onSay').textContent = (pv + 1) + ' / ' + S.sorular.length;
  $('#onGeri').disabled = pv === 0; $('#onIleri').disabled = pv >= S.sorular.length - 1;
  const ov = document.querySelector('.onizleme-katman .telefon-ekran');
  if (ov) ov.replaceChildren(previewCard(() => next()));
}
$('#onGeri').onclick = () => focusQ(pv - 1);
$('#onIleri').onclick = () => focusQ(pv + 1);
$('#mobilOnizle').onclick = () => {
  const close = () => { layer.remove(); document.body.style.overflow = ''; };
  const layer = el('div', { class: 'onizleme-katman', role: 'dialog', 'aria-label': 'Telefon önizlemesi', onclick: e => { if (e.target === layer) close(); } },
    el('div', {},
      el('div', { class: 'telefon' }, el('div', { class: 'telefon-ekran' })),
      el('div', { class: 'onizleme-kontrol' },
        el('button', { type: 'button', class: 'ikon', 'aria-label': 'Önceki soru', onclick: () => focusQ(pv - 1), text: '←' }),
        el('button', { type: 'button', class: 'dugme kucuk', onclick: close, text: 'Kapat' }),
        el('button', { type: 'button', class: 'ikon', 'aria-label': 'Sonraki soru', onclick: () => focusQ(pv + 1), text: '→' }))));
  document.body.append(layer); document.body.style.overflow = 'hidden';
  drawPreview();
  layer.querySelector('.dugme').focus();
};

// ---------------- Paylaşım ----------------
function drawShare() {
  const on = !!S.acik;
  $('#paylasim').setAttribute('aria-checked', String(on));
  $('#paylasimDurum').textContent = on ? 'Paylaşım açık' : 'Paylaşım kapalı';
  $('#paylasimAcik').textContent = on ? 'Linki olan herkes oynayabilir. Kapatınca link hemen çalışmaz olur.' : 'Link şu an çalışmıyor. Açınca linki olan herkes oynayabilir.';
  $('#linkAlan').hidden = !on;
  $('#paylasimLink').value = shareLink(S.id);
  $('#ac').href = shareLink(S.id);
}
$('#paylasim').onclick = async () => {
  const want = !S.acik, sw = $('#paylasim');
  sw.disabled = true; shareMsg(want ? 'Açılıyor…' : 'Kapatılıyor…');
  try {
    await flush();
    const r = await api('/v1/set/' + S.id + '/paylasim', { method: 'POST', token: S.token, json: { acik: want } });
    S.acik = r.acik; drawShare();
    shareMsg(want ? 'Link hazır. Kopyalayıp gönderebilirsin.' : 'Paylaşım kapatıldı. Link artık çalışmıyor.');
  } catch (e) { shareMsg(e.message, true); }
  finally { sw.disabled = false; }
};
const copy = async (input, msg) => {
  try { await navigator.clipboard.writeText(input.value); shareMsg(msg); } catch { input.select(); shareMsg('Bağlantıyı seçtim; kopyalayabilirsin.'); }
};
$('#kopyala').onclick = () => copy($('#paylasimLink'), 'Link kopyalandı.');
$('#duzenKopyala').onclick = () => copy($('#duzenLink'), 'Düzenleme bağlantısı kopyalandı. Kimseyle paylaşma.');
$('#paylasimLink').onfocus = e => e.target.select();
$('#duzenLink').onfocus = e => e.target.select();
$('#paylasBtn').onclick = async () => {
  const url = shareLink(S.id);
  if (navigator.share) { try { await navigator.share({ title: S.ad, text: 'Senin için bir O mu Bu mu seti hazırladım:', url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  copy($('#paylasimLink'), 'Link kopyalandı.');
};
$('#sil').onclick = async e => {
  const b = e.target;
  if (b.dataset.onay !== '1') { b.dataset.onay = '1'; b.textContent = 'Emin misin? Silmek için tekrar bas'; return; }
  b.disabled = true;
  try {
    clearTimeout(saveTimer);
    await api('/v1/set/' + S.id, { method: 'DELETE', token: S.token });
    forgetSet(S.id); S = null;
    history.replaceState(null, '', location.pathname); landing(); say('Set silindi.');
  } catch (err) { b.disabled = false; shareMsg(err.message, true); }
};

window.addEventListener('beforeunload', e => { if (S && (saveTimer || saving || dirty)) { save(); e.preventDefault(); e.returnValue = ''; } });

// ---------------- Açılış ----------------
async function route() {
  const hp = new URLSearchParams(location.hash.slice(1)), id = hp.get('duzenle'), key = hp.get('anahtar');
  if (!id) { S = null; landing(); return; }
  let token = key && /^[0-9a-f]{48}$/.test(key) ? key : (mine().find(x => x.id === id) || {}).token;
  if (key) history.replaceState(null, '', '#duzenle=' + id); // anahtarı adres çubuğunda bırakma
  if (!token) { landing(); say('Bu seti bu cihazda düzenleyemezsin. Düzenleme bağlantısıyla aç.', true); return; }
  say('Set açılıyor…');
  try {
    const s = await api('/v1/set/' + id, { token });
    if (!('rev' in s)) throw Object.assign(new Error('Düzenleme anahtarı geçersiz.'), { code: 403 });
    s.token = token; remember(s); say(''); open(s);
  } catch (e) {
    if (e.code === 404 || e.code === 403) forgetSet(id);
    landing(); say(e.code === 404 || e.code === 403 ? 'Bu set bulunamadı ya da silinmiş.' : e.message, true);
  }
}
window.addEventListener('hashchange', () => { if (!S || !location.hash.includes(S.id)) route(); });
route();
