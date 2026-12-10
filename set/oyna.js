// Kendi setin · oynatma. Oyuncudan hiçbir bilgi alınmaz; seçimler yalnızca sayfada tutulur.
import { $, el, api, card, imageUrl } from './ortak.js';

const say = (t, bad) => { const d = $('#durum'); d.textContent = t || ''; d.classList.toggle('hata', !!bad); };
const id = decodeURIComponent(location.hash.slice(1)).split('&')[0];
let set = null, at = 0, picks = [];

function showOnly(name) { for (const s of ['kapak', 'oyun', 'sonuc']) $('#' + s).hidden = s !== name; }

function draw() {
  const qs = set.sorular;
  $('#ilerleme').style.width = (100 * at / qs.length) + '%';
  $('#kart').replaceChildren(card(qs[at], {
    index: at, total: qs.length, setName: set.ad, img: imageUrl, picked: picks[at] ?? null,
    onPick: i => {
      picks[at] = i; draw();
      setTimeout(() => { if (picks[at] === i) { at < qs.length - 1 ? (at++, draw()) : finish(); } }, 320);
    }
  }));
  $('#onceki').disabled = at === 0;
  $('#atla').textContent = at === qs.length - 1 ? 'Bitir' : 'Atla →';
}

function finish() {
  showOnly('sonuc');
  const qs = set.sorular, n = picks.filter(p => p !== undefined && p !== null).length;
  $('#sonucBaslik').textContent = n === qs.length ? 'Senin seçimlerin' : qs.length + ' sorudan ' + n + ' tanesini cevapladın';
  $('#sonucListe').replaceChildren(...qs.map((q, i) => {
    const p = picks[i], o = p === 0 ? q.a : p === 1 ? q.b : null;
    const mini = o && o.g ? el('img', { class: 'mini', src: imageUrl(o.g), alt: '' }) : el('span', { class: 'mini', text: p === 0 ? 'A' : p === 1 ? 'B' : '–' });
    return el('li', {}, mini, el('div', {}, el('small', { text: q.t || 'Hangisi?' }), el('b', { text: o ? (o.x || 'Görsel ' + (p ? 'B' : 'A')) : 'Atlandı' })));
  }));
  window.scrollTo({ top: 0 });
}

$('#basla').onclick = () => { showOnly('oyun'); at = 0; picks = []; draw(); };
$('#tekrar').onclick = () => { showOnly('oyun'); at = 0; picks = []; draw(); };
$('#onceki').onclick = () => { if (at > 0) { at--; draw(); } };
$('#atla').onclick = () => { at < set.sorular.length - 1 ? (at++, draw()) : finish(); };
document.addEventListener('keydown', e => {
  if ($('#oyun').hidden) return;
  if (e.key === 'ArrowLeft' || e.key === 'a') $('#kart .sk:nth-of-type(1)')?.click();
  if (e.key === 'ArrowRight' || e.key === 'b') $('#kart .sk:nth-of-type(2)')?.click();
});

(async () => {
  if (!/^[A-Za-z0-9_-]{22}$/.test(id)) { say('Bu bağlantı eksik ya da hatalı. Seti hazırlayan kişiden bağlantıyı yeniden iste.', true); return; }
  say('Set yükleniyor…');
  try {
    set = await api('/v1/set/' + id);
    set.sorular = set.sorular.filter(q => (q.a.x || q.a.g) && (q.b.x || q.b.g));
    if (!set.sorular.length) throw new Error('Bu sette henüz soru yok.');
    document.title = set.ad + ' · O mu Bu mu';
    $('#setAd').textContent = set.ad;
    $('#setBilgi').textContent = set.sorular.length + ' soru · Her soruda iki şık var, birini seç.';
    // görselleri önceden yükle
    for (const q of set.sorular) for (const o of [q.a, q.b]) if (o.g) { const i = new Image(); i.src = imageUrl(o.g); }
    showOnly('kapak'); say('');
  } catch (e) {
    say(e.code === 404 ? 'Bu set bulunamadı ya da hazırlayan kişi paylaşımı kapatmış.' : e.message, true);
  }
})();
window.addEventListener('hashchange', () => location.reload()); // başka bir set linki yapıştırılırsa onu aç
