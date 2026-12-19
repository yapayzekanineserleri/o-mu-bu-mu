// Kendi setin · ortak yardımcılar (oynatma ve oluşturma sayfaları kullanır)
const PROD_API = 'https://yze-set.yapayzekanineserleri.workers.dev';
const h = location.hostname;
export const API = h.endsWith('.workers.dev') || h === 'localhost' || h === '127.0.0.1' ? location.origin : PROD_API;

export const $ = (s, el = document) => el.querySelector(s);
export function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) e.append(k);
  return e;
}

export async function api(path, { method = 'GET', token, json, raw, type } = {}) {
  const headers = {};
  if (token) headers.Authorization = 'Bearer ' + token;
  if (json !== undefined) headers['Content-Type'] = 'application/json';
  if (raw) headers['Content-Type'] = type || 'application/octet-stream';
  let r, x;
  try { r = await fetch(API + path, { method, headers, body: json !== undefined ? JSON.stringify(json) : raw }); }
  catch { throw Object.assign(new Error('Sunucuya bağlanılamadı. İnternet bağlantını kontrol et.'), { net: true }); }
  try { x = await r.json(); } catch { x = {}; }
  if (!r.ok) throw Object.assign(new Error(x.error || 'Bir şeyler ters gitti.'), { code: r.status, data: x });
  return x;
}

export const imageUrl = g => API + '/v1/g/' + g;

// Tek bir soru kartı: oynatma sayfası ve telefon önizlemesi aynı görünümü kullanır.
// img(g): görsel adresi verir (önizlemede düzenleyicinin yerel kopyası, oyunda sunucu adresi).
export function card(q, { index, total, setName, img, picked = null, onPick, small = false } = {}) {
  const opt = (o, i) => {
    const src = o.g ? img(o.g) : null;
    const art = el('span', { class: 'sk-art' + (src ? '' : ' bos') },
      src ? el('img', { src, alt: '', decoding: 'async', draggable: 'false' }) : el('span', { class: 'sk-harf', text: i ? 'B' : 'A' }));
    return el('button', { type: 'button', class: 'sk' + (picked === i ? ' secili' : '') + (picked !== null && picked !== i ? ' soluk' : ''), 'aria-pressed': String(picked === i), onclick: () => onPick && onPick(i) },
      art, el('b', { text: o.x || (src ? '' : 'Boş şık') }));
  };
  return el('div', { class: 'kart' + (small ? ' kucuk' : '') },
    el('div', { class: 'kart-ust' }, el('span', { class: 'sayac', text: total ? (index + 1) + ' / ' + total : '' }), el('span', { class: 'kart-set', text: setName || '' })),
    el('h2', { class: 'kart-baslik', text: q.t || 'Hangisi?' }),
    el('div', { class: 'siklar' }, opt(q.a, 0), el('span', { class: 'veya', 'aria-hidden': 'true', text: 'ya da' }), opt(q.b, 1)));
}
