/* Hızlı seçim listeleri, kodla oynanan çift / aile oyunları, seçimli hikâyeler ve sonuç görseli.
   index.html içindeki ana betikten sonra yüklenir; oradaki $, opt, start, fact, goHome, store gibi
   yardımcıları kullanır. */

/* Apply explicit editor revisions before any home, deck or progress render.
   Keep unmodified catalog IDs and images; do not migrate an old vote to a new pair. */
if (typeof MAIN_POLL_REVISIONS !== "undefined") {
  const usedMainIds = new Set(ALL.map(q => q.id));
  for (const q of ALL) {
    const update = MAIN_POLL_REVISIONS[q.id];
    if (!update || usedMainIds.has(update.id) ||
        q.a.x !== update.replaces[0] || q.b.x !== update.replaces[1]) continue;
    const photos = ["A", "B"].map(side => questionPhoto("main-poll", update.id, side));
    if (!photos.every(Boolean)) continue;
    usedMainIds.add(update.id);
    Object.assign(q, { id: update.id, t: update.title,
      a: opt(update.choices[0]), b: opt(update.choices[1]), photos });
  }
}

// Konusu değişen sorularda eski fotoğraf ve eski ilerleme kullanılmaz.
if (typeof POLL_20261229 !== "undefined") {
  for (const q of ALL) {
    const edit = POLL_20261229[q.id];
    if (!edit) continue;
    const [title, left, right, icons] = edit;
    q.id += "-r4";
    q.t = title;
    q.a.x = left;
    q.b.x = right;
    if (icons) {
      [q.a.e, q.b.e] = Array.from(icons);
      q.photos = ["a", "b"].map(side => `images/beta29/${q.id.slice(0, -3)}-${side}.webp`);
    }
  }
}

/* ---------- Ortak yardımcılar ---------- */
const framed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
const setHash = h => { try { history.replaceState(history.state, "", h ? "#" + h : location.pathname + location.search); } catch (e) { try { location.hash = h; } catch (e2) {} } };
function showOnly(id) {
  if (id !== "home" && !$("home").hidden) {
    gameSection = $("home").dataset.sec || "birlikte";
    if (!location.hash.startsWith("#kod-")) {
      history.pushState({yzePlay:true}, "", location.href);
    }
  }
  if (id === "result") {
    const labels = {"konular":"Konulara", "anket-oyna":"Rastgele ikileme", "diger-oyunlar":"Hikâyelere", "birlikte":"Testlere", "sonuc-testleri":"Testlere", "turnuvalar":"Turnuvalara"};
    $("toHome").textContent = (labels[gameSection] || "Menüye") + " dön";
  }
  ["home", "play", "quiz", "share", "result"].forEach(v => $(v).hidden = v !== id);
  if (id === "result") {
    $("rImg").innerHTML = "";
    showQuestionResultPhoto();
  }
}
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function btn(label, cls, fn) { const b = el("button", cls, label); b.type = "button"; b.addEventListener("click", () => fn(b)); return b; }
async function copyTo(b, text) {
  const old = b.textContent;
  try { await navigator.clipboard.writeText(text); b.textContent = "Kopyalandı"; } catch (e) { b.textContent = "Kopyalanamadı, metni elle seç"; }
  setTimeout(() => { b.textContent = old; }, 1800);
}
function panel(...nodes) { const p = $("panel"); p.innerHTML = ""; p.append(...nodes.filter(Boolean)); showOnly("share"); $("share").scrollTop = 0; }
function tile(o) {
  const b = el("button", "cat" + (o.cls ? " " + o.cls : "")); b.type = "button";
  b.style.background = `linear-gradient(155deg, hsl(${o.h} 58% 38%), hsl(${o.h} 62% 16%))`;
  const art = (o.art || []).filter(Boolean).slice(0, 2);
  if (art.length) {
    const box = el("span", "card-art" + (art.length === 1 ? " tek" : "")); box.setAttribute("aria-hidden", "true");
    art.forEach(src => { const half = el("span", null, o.em); half.append(homeChoiceImage(src, true)); box.append(half); });
    b.append(box);
  }
  b.append(el("span", "em", o.em), el("b", null, o.name));
  if (o.sub) b.append(el("small", null, o.sub));
  if (o.badge) b.append(el("span", "ends", o.badge));
  if (o.prog != null) { const p = el("span", "prog"), i = el("i"); i.style.width = (o.prog * 100) + "%"; p.append(i); b.append(p); }
  b.addEventListener("click", o.go);
  return b;
}
const splitOpts = s => s.split(/,(?! )/).map(opt);
const lsGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

/* ---------- Hızlı seçim ---------- */
const QCATS = QUICK.map(c => {
  const cat = { id: c.id, name: c.name, em: c.em, h: c.h, qs: [] }, it = splitOpts(c.items);
  const photosByChoice = it.map(o => questionPhoto("quick", c.id, o.x));
  for (let i = 0; i < it.length; i++) for (let j = i + 1; j < it.length; j++) {
    const photos = photosByChoice[i] && photosByChoice[j] ? [photosByChoice[i], photosByChoice[j]] : undefined;
    cat.qs.push({ id: c.id + "_" + i + "_" + j, cat, i: cat.qs.length, t: c.head, a: it[i], b: it[j], photos });
  }
  return cat;
});
const QALL = QCATS.flatMap(c => c.qs);

/* ---------- Paketler ve kodlar ---------- */
// Soru + şık metni eskirse görsel de kullanımdan çıkar; sıra ve davet kodları değişmez.
function presetArtKey(line, sharedOptions) {
  const input = line + "\u0000" + (line.includes("|") ? "" : sharedOptions);
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) hash = Math.imul(hash ^ input.charCodeAt(i), 0x01000193);
  return (hash >>> 0).toString(16).padStart(8, "0");
}
PACKS.forEach(p => {
  p.qs = p.raw.trim().split("\n").map(l => {
    const a = l.split("|");
    return { s: a[0], g: a.length === 3 ? a[1] : null,
      o: splitOpts(a.length === 1 ? p.opts : a[a.length - 1]), artKey: presetArtKey(l, p.opts) };
  });
});
// Yeni testler 10 soru. PAIR_N yalnızca soru havuzlarını tanımak ve eski 12 soruluk kodları açmak için duruyor.
const SORU_N = 10, PAIR_N = 12, B36 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
PACKS.forEach(p => { p.pools = (p.pools && p.pools.length ? p.pools : [p.pool]).filter(n => n >= PAIR_N && n <= p.qs.length); if (!p.pools.length) p.pools = [Math.min(p.qs.length, Math.max(PAIR_N, p.pool || p.qs.length))]; p.pool = p.pools[p.pools.length - 1]; });
function pickPair(pack, seed, pool, n = SORU_N) {
  pool = pool || pack.pool;
  let x = seed + 1;
  const r = () => { x = (Math.imul(x, 1103515245) + 12345) & 0x7fffffff; return x / 0x80000000; };
  const idx = Array.from({ length: pool }, (_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx.slice(0, n).map(i => pack.qs[i]);
}
const chk = s => B36[[...s].reduce((a, c, i) => a + c.charCodeAt(0) * (i + 1), 0) % 36];
/* T tahmin, U uyum, F grup cevabı (tek cevap seti) · S tahmin sonucu, V uyum sonucu (iki set) · G grup daveti */
/* Paket büyüdükçe havuz (pool) değişir. İlk havuzun kodları eski sağlamayla, sonrakiler havuz boyutunu da katarak üretilir;
   böylece eski kodlar yanlış sorulara değil, kendi havuzlarına açılır. */
const chkFor = (pack, body, pool) => {
  const seen = [];
  for (const n of pack.pools) {
    let c = chk(body);
    if (n !== pack.pools[0]) { let suf = "/" + n, k = 0; while (seen.includes(chk(body + suf)) && k++ < 36) suf += "/"; c = chk(body + suf); }   // eski havuzların sağlamasıyla çakışmasın
    if (n === pool) return c;
    seen.push(c);
  }
  return chk(body + "/" + pool);
};
function encCode(kind, pack, seed, a, b, pool) {
  pool = pool || pack.pool;
  const body = kind + pack.ch + seed.toString(36).toUpperCase().padStart(3, "0") + (a ? a.join("") : "") + (b ? b.join("") : "");
  return body + chkFor(pack, body, pool);
}
function decCode(raw) {
  let s = String(raw || "");
  const h = s.lastIndexOf("#"); if (h > -1) s = s.slice(h + 1);
  s = s.replace(/^kod-/i, "").toUpperCase().replace(/[^0-9A-Z]/g, "");
  const L = s.length, kind = s[0];
  if (L < 6) return null;
  const body = s.slice(0, -1), last = s.slice(-1);
  let pack, rest;
  if ((L === 17 && "TU".includes(kind)) || (L === 29 && "SV".includes(kind))) { pack = PACKS[0]; rest = s.slice(1, -1); if (chk(body) !== last) return null; }   // ilk sürümün kodları
  else if (((L === 18 || L === 16) && "TUF".includes(kind)) || ((L === 30 || L === 26) && "SV".includes(kind)) || (L === 6 && kind === "G")) { pack = PACKS.find(p => p.ch === s[1]); rest = s.slice(2, -1); }
  else return null;
  if (!pack) return null;
  const pool = L === 17 || L === 29 ? pack.pools[0] : pack.pools.slice().reverse().find(n => chkFor(pack, body, n) === last);
  if (!pool) return null;
  const seed = parseInt(rest.slice(0, 3), 36); if (isNaN(seed)) return null;
  const N = kind === "G" || L === 16 || L === 26 ? SORU_N : PAIR_N, qs = pickPair(pack, seed, pool, N), d = rest.slice(3).split("").map(c => B36.indexOf(c));
  if (d.some((v, i) => v < 0 || v >= qs[i % N].o.length)) return null;
  return { kind, pack, seed, pool, qs, a: d.slice(0, N), b: d.length > N ? d.slice(N) : null };
}
const fmtCode = c => c.match(/.{1,4}/g).join("-");
const CODE_RE = /[0-9A-Za-z]{4}(?:-[0-9A-Za-z]{1,4}){1,7}/g;
const MODE_NAME = { T: "Beni ne kadar tanıyor?", U: "Uyum testi", F: "Aile ve grup anketi", G: "Aile ve grup anketi" };

/* ---------- Paket seçimi ---------- */
function packArt(p) {
  const src = typeof PACK_QUESTION_ART === "undefined" ? null : Object.values(PACK_QUESTION_ART[p.id] || {})[0];
  return src ? [`images/paketler/${src}.svg`] : [];
}
function openPacks(kind) {
  const list = PACKS.filter(p => p.modes.includes(kind)).sort((a, b) => kind === "G" ? (b.fam ? 1 : 0) - (a.fam ? 1 : 0) : (b.id === "biz" ? 1 : 0) - (a.id === "biz" ? 1 : 0));
  const grid = el("div", "packs");
  list.forEach(p => grid.append(tile({ h: p.h, em: p.em, name: p.name, art: packArt(p), sub: p.id === "biz" ? "Eşler ve sevgililer için" : `${p.qs.length} soruluk havuz`, go: () => kind === "G" ? newGroup(p) : startPair(kind, p) })));
  panel(
    el("p", "eyebrow", kind === "T" ? "1. Konu seç, 10 soruyu cevapla. 2. Yanıtlarını içeren bağlantıyı güvendiğin kişiye gönder. 3. Kaçını bildiğini gör." : "Bir konu seç. Havuzdan 10 soru gelecek. Cevap kodunu alanlar seçimlerini görebilir."),
    el("h2", null, MODE_NAME[kind]),
    grid,
    (() => { const r = el("div", "ractions"); r.append(btn("← Testler", "pill", goHome)); return r; })()
  );
}

/* ---------- Çoktan seçmeli tur (çift ve grup) ---------- */
let P = null;
function startPair(kind, pack) {
  S = null;
  track(`cift/${kind}/${pack.id}`, `${MODE_NAME[kind]}: ${pack.name}`);
  P = { kind, pack, seed: Math.floor(Math.random() * 46656), role: "A", a: [], b: [], pos: 0 };
  P.pool = pack.pool; P.qs = pickPair(pack, P.seed, P.pool);
  showOnly("quiz"); renderPairQ();
}
function quizPlain() {
  $("quiz").scrollTop = 0;
  $("qPackArt")?.remove();
  const q = $("quiz"); q.classList.remove("storymode", "story-final-mode"); q.style.removeProperty("--sticker");
  $("qStory").hidden = true; $("qNext").hidden = true; $("qText").hidden = false; $("qOpts").hidden = false;
}
let pairTimer = null;
function pairAdvance() {
  clearTimeout(pairTimer);
  if (!P || $("quiz").hidden) return;
  const mine = P.role === "A" ? P.a : P.b;
  if (mine[P.pos] == null) return;
  if (++P.pos < P.qs.length) return renderPairQ();
  P.kind === "F" ? groupDone() : P.role === "A" ? pairShare() : pairResult();
}
function renderPackQuestionArt(q, pack, optionsIllustrated, box) {
  if (optionsIllustrated || typeof PACK_QUESTION_ART === "undefined") return;
  const src = PACK_QUESTION_ART[pack.id]?.[q.artKey];
  if (!src || !/^[a-z]+-[a-f0-9]{8}$/.test(src)) return;
  const img = el("img", "pack-question-art");
  img.id = "qPackArt";
  img.width = 900;
  img.height = 280;
  img.alt = "";  // Soru ve tüm şıklar metin olarak mevcut; sahne yardımcı bir tasvir.
  img.decoding = "async";
  img.addEventListener("error", () => img.remove(), { once: true });
  img.src = "images/paketler/" + src + ".svg";
  box.before(img);
}
function renderPairQ() {
  clearTimeout(pairTimer);
  quizPlain();
  const q = P.qs[P.pos], mine = P.role === "A" ? P.a : P.b, guess = P.kind === "T" && P.role === "B";
  $("quiz").classList.toggle("u", P.kind !== "T");
  $("qMode").textContent = `${MODE_NAME[P.kind]} · ${P.pack.name}`;
  $("qCount").textContent = `${P.pos + 1} / ${P.qs.length}`;
  $("qTrack").style.width = (P.pos / P.qs.length * 100) + "%";
  $("qWho").textContent = guess ? "Tahmin et: o bu soruya ne cevap verdi?"
    : P.kind === "T" ? "Kendin için cevapla. Karşı taraf bunu tahmin edecek."
    : P.kind === "F" ? `${P.name}, kendi fikrini söyle. Sonunda herkesin cevabı birleşecek.`
    : "Kendin için cevapla. Sonunda cevaplarınız karşılaştırılacak.";
  $("qText").textContent = guess && q.g ? q.g : q.s;
  const box = $("qOpts"); box.innerHTML = "";
  const photos = q.o.map(o => questionPhoto("pack", P.pack.id, q.s, o.x));
  const illustrated = photos.every(Boolean);
  renderPackQuestionArt(q, P.pack, illustrated, box);
  q.o.forEach((o, i) => {
    const b = el("button", "opt" + (mine[P.pos] === i ? " on" : "")); b.type = "button";
    appendQuestionChoice(b, o, illustrated ? photos[i] : null);
    b.addEventListener("click", () => {
      const changed = mine[P.pos] != null && mine[P.pos] !== i;
      mine[P.pos] = i;
      box.querySelectorAll(".opt").forEach(x => x.classList.remove("on")); b.classList.add("on");
      clearTimeout(pairTimer);
      $("qNext").hidden = false; $("qNext").textContent = P.pos + 1 < P.qs.length ? "Sonraki soru ›" : "Bitir ›";
      $("qWho").textContent = changed ? "Seçimin değişti." : "Yanlışsa başka bir şıkka dokun.";
      pairTimer = setTimeout(pairAdvance, 1100);
    });
    box.append(b);
  });
  $("qBack").hidden = P.pos === 0; $("qBack").textContent = "‹ Önceki soru";
  const answered = mine[P.pos] != null;
  $("qNext").hidden = !answered; $("qNext").textContent = P.pos + 1 < P.qs.length ? "Sonraki soru ›" : "Bitir ›";
  $("qNext").onclick = pairAdvance;
  if (answered) $("qWho").textContent = "Bu soruyu cevapladın. Değiştirmek için başka bir şıkka dokun.";
}
$("qBack").addEventListener("click", () => { if (S && !$("quiz").hidden && $("quiz").classList.contains("storymode")) return storyBack(); if (P && P.pos > 0) { clearTimeout(pairTimer); P.pos--; renderPairQ(); } });
$("qExit").addEventListener("click", goHome);

function pairShare() {
  const code = fmtCode(encCode(P.kind, P.pack, P.seed, P.a, null, P.pool)), link = location.href.split("#")[0] + "#kod-" + code.toLowerCase(),
    msg = (P.kind === "T" ? "Beni ne kadar tanıyorsun? 10 soruyu cevapladım, sen tahmin et:" : "Uyum testini çözdüm, sıra sende. Bakalım yüzde kaç uyumluyuz:") + " " + (framed ? "yzeanket.com, Testler, “Oyun kodum var”: " + code : link);
  setHash("kod-" + code.toLowerCase());
  const acts = el("div", "ractions");
  acts.append(
    btn("Bağlantıyı gönder", "pill solid", b => navigator.share ? navigator.share({ text: msg }).catch(e => { if (e.name !== "AbortError") copyTo(b, msg); }) : copyTo(b, msg)),
    framed ? "" : btn("Bağlantıyı kopyala", "pill", b => copyTo(b, link)),
    btn("Aynı telefonda devam et", "pill", () => { P.role = "B"; P.b = []; P.pos = 0; showOnly("quiz"); renderPairQ(); }),
    btn("Ana sayfa", "pill", goHome)
  );
  panel(
    el("p", "eyebrow", `${MODE_NAME[P.kind]} · ${P.pack.name}`),
    el("h2", null, "Şimdi sıra onda"),
    el("p", "desc", P.kind === "T"
      ? "Yanıtlarını içeren bağlantıyı güvendiğin kişiye gönder. O da aynı 10 soruda senin ne cevap verdiğini tahmin etsin."
      : "Yanıtlarını içeren bağlantıyı güvendiğin kişiye gönder. O da aynı 10 soruyu kendisi için cevaplasın."),
    el("div", "codebox", code),
    acts,
    el("p", "sendback", "Sonucu sen nasıl göreceksin? O bitirince ekranında bir sonuç kodu çıkacak. Sana göndersin; aynı kutuya yapıştırınca sonucu sen de görürsün.")
  );
}

function pairResult() {
  const n = P.qs.length, same = P.qs.filter((q, i) => P.a[i] === P.b[i]).length, pct = Math.round(same / n * 100), tahmin = P.kind === "T";
  const code = fmtCode(encCode(tahmin ? "S" : "V", P.pack, P.seed, P.a, P.b, P.pool));
  showOnly("result"); $("result").scrollTop = 0;
  $("result").style.setProperty("--sticker", tahmin ? "#ff6b9d" : "#9775fa");
  const facts = $("rFacts"), rows = $("rRows"); facts.innerHTML = ""; rows.innerHTML = "";
  let title, big;
  if (tahmin) {
    title = pct === 100 ? "Kusursuz tahmin" : pct >= 75 ? "Çok iyi tanıyor" : pct >= 50 ? "Fena değil" : pct >= 25 ? "Biraz daha sohbet lazım" : "Yeniden tanışma vakti";
    big = `${same} / ${n} doğru`;
    $("rDesc").textContent = `${title}. Tahmin eden taraf ${n} cevabın ${same} tanesini bildi.`;
    facts.append(fact("Doğru tahmin", `${same} / ${n}`), fact("Tanıma oranı", "%" + pct));
  } else {
    title = pct === 100 ? "Tek akıl" : pct >= 75 ? "Ruh ikizi" : pct >= 50 ? "İyi anlaşan ikili" : pct >= 25 ? "Tatlı farklılıklar" : "Zıt kutuplar";
    big = `%${pct} uyum`;
    $("rDesc").textContent = `${title}. ${n} sorunun ${same} tanesinde aynı cevabı verdiniz.`;
    facts.append(fact("Aynı cevap", `${same} / ${n}`), fact("Farklı cevap", `${n - same} / ${n}`));
  }
  $("rEyebrow").textContent = `${MODE_NAME[P.kind]} · ${P.pack.name}`;
  $("rTitle").textContent = big;
  P.qs.forEach((q, i) => {
    const ok = P.a[i] === P.b[i], A = q.o[P.a[i]], B = q.o[P.b[i]];
    const li = el("li"), t = el("span");
    t.append(el("span", "q", q.s), ok ? `${A.e} ${A.x}` : tahmin ? `Cevap: ${A.e} ${A.x} · Tahmin: ${B.e} ${B.x}` : `1. kişi: ${A.e} ${A.x} · 2. kişi: ${B.e} ${B.x}`);
    li.append(el("span", "m", ok ? "✅" : "❌"), t); rows.append(li);
  });
  $("rExtra").hidden = false; $("rCode").textContent = code;
  setHash("kod-" + code.toLowerCase());
  $("rGonder")?.remove();
  if (!framed) {
    const url = location.href.split("#")[0] + "#kod-" + code.toLowerCase(), m = `${tahmin ? "Testini çözdüm" : "Uyum testimiz bitti"}: ${big}! Sonucumuz burada: ${url}`;
    const g = btn("Sonucu ona gönder", "pill solid", b => navigator.share ? navigator.share({ text: m }).catch(() => {}) : copyTo(b, m));
    g.id = "rGonder"; $("rExtra").prepend(g);
  }
  lastText = `O mu, bu mu? ${MODE_NAME[P.kind]} (${P.pack.name}): ${big}, ${title}.\nSonucu görmek için bu kodu sitede Testler, “Oyun kodum var” kutusuna yapıştır: ${code}\n${HANDLE()}`;
  const kind = P.kind;
  $("again").textContent = "Yeni oyun ›"; againFn = () => openPacks(kind);
  storyCard({ kicker: `${MODE_NAME[kind]} · ${P.pack.name}`, title: big, sub: title, h: tahmin ? 338 : 262 });
}

/* ---------- Aile ve grup anketi ---------- */
const sessionGroups = Object.create(null);
function newGroup(pack) {
  track(`aile/${pack.id}`, `Aile anketi: ${pack.name}`);
  const seed = Math.floor(Math.random() * 46656), code = fmtCode(encCode("G", pack, seed, null, null, pack.pool));
  const msg = `O mu, bu mu? “${pack.name}” anketini başlattım. yzeanket.com’da Testler’i aç, “Oyun kodum var” kutusuna şunu yapıştır: ${code}\nTakma ad kullan. Cevap satırını paylaşırsan gruptakiler seçimlerini görebilir.`;
  const acts = el("div", "ractions");
  acts.append(btn("Davet mesajını kopyala", "pill solid", b => copyTo(b, msg)), btn("Ben de cevaplayayım ›", "pill", () => nameStep(pack, seed, pack.pool)), btn("Ana sayfa", "pill", goHome));
  const steps = el("ul", "rows");
  ["Davet mesajını aile ya da arkadaş grubuna gönder.", "Herkes kodu girip takma adını yazar, 10 soruyu cevaplar.", "Herkes kendi cevap satırını gruba atar.", "Biri gruptaki bütün cevap satırlarını kopyalayıp “Oyun kodum var” kutusuna yapıştırır: ortak sonuç çıkar."]
    .forEach((t, i) => { const li = el("li"); li.append(el("span", "m", String(i + 1)), el("span", null, t)); steps.append(li); });
  panel(el("p", "eyebrow", `Aile ve grup anketi · ${pack.name}`), el("h2", null, "Davet kodu"), el("div", "codebox", code), acts, steps);
}
function nameStep(pack, seed, pool) {
  pool = pool || pack.pool;
  const input = el("input", "field"); input.type = "text"; input.maxLength = 16; input.placeholder = "Örneğin: Çınar"; input.id = "nameField"; input.autocomplete = "off"; input.setAttribute("aria-label", "Takma adın");
  const err = el("p", "eyebrow", "");
  const go = () => {
    const name = input.value.replace(/[:👉\]\[\n]/g, "").trim();
    if (!/^[A-Za-zÇĞİÖŞÜçğıöşü]{2,16}$/.test(name)) { err.textContent = "Yalnızca harflerden oluşan 2–16 karakterlik bir takma ad yaz."; input.focus(); return; }
    P = { kind: "F", pack, seed, pool, qs: pickPair(pack, seed, pool), role: "A", a: [], b: [], pos: 0, name };
    showOnly("quiz"); renderPairQ();
  };
  input.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
  const acts = el("div", "ractions"); acts.append(btn("Başla ›", "pill solid", go), btn("Ana sayfa", "pill", goHome));
  panel(el("p", "eyebrow", `Aile ve grup anketi · ${pack.name}`), el("h2", null, "Takma adını seç"), el("p", "desc", "Gerçek adını yazma. Grup içinde farklı bir takma ad seç. Cevap kodunu alanlar yanıtlarını görebilir. Kodunu yalnızca güvendiğin kişilerle paylaş."), input, err, acts);
  setTimeout(() => input.focus(), 50);
}
function groupDone() {
  const code = fmtCode(encCode("F", P.pack, P.seed, P.a, null, P.pool)), line = `${P.name} 👉 ${code}`, key = P.pack.ch + P.seed + "/" + P.pool + "/" + P.qs.length;
  sessionGroups[key] = line;
  const acts = el("div", "ractions");
  acts.append(btn("Cevap satırımı kopyala", "pill solid", b => copyTo(b, line)), btn("Ana sayfa", "pill", goHome));
  panel(
    el("p", "eyebrow", `Aile ve grup anketi · ${P.pack.name}`), el("h2", null, "Cevabın hazır"),
    el("p", "desc", "Bu satır yanıtlarını içerir. Paylaşmak istersen yalnızca bu gruba gönder. Herkes gönderdikten sonra biri bütün satırları kopyalayıp Testler’deki “Oyun kodum var” kutusuna yapıştırsın."),
    el("div", "copyline", line), acts,
    el("p", "eyebrow", "Sayfayı yenilemeden burada birleştirirsen yanıtın otomatik eklenir. Daha sonra kullanmak için kendi satırını kopyala.")
  );
}
function parseCodes(text) {
  const out = [];
  String(text || "").split("\n").forEach(line => {
    let m; CODE_RE.lastIndex = 0;
    while ((m = CODE_RE.exec(line))) {
      const d = decCode(m[0]); if (!d) continue;
      d.name = (line.slice(0, m.index).replace(/👉/g, "").split(/[:\]]/).map(x => x.trim()).filter(Boolean).pop() || "").replace(/^[^0-9A-Za-zÇĞİÖŞÜçğıöşü]+|[^0-9A-Za-zÇĞİÖŞÜçğıöşü]+$/g, "").slice(-18);
      out.push(d);
    }
  });
  if (!out.length) { const d = decCode(text); if (d) { d.name = ""; out.push(d); } }
  return out;
}
function joinAny(text) {
  const found = parseCodes(text);
  if (!found.length) return "Bu kod tanınmadı. Eksiksiz kopyaladığından emin ol.";
  const fs = found.filter(d => d.kind === "F");
  if (fs.length) return mergeGroup(fs);
  const d = found[0];
  if (d.kind === "G") { nameStep(d.pack, d.seed, d.pool); return null; }
  if (d.b) { P = { kind: d.kind === "S" ? "T" : "U", pack: d.pack, seed: d.seed, pool: d.pool, qs: d.qs, a: d.a, b: d.b, role: "V" }; pairResult(); return null; }
  P = { kind: d.kind, pack: d.pack, seed: d.seed, pool: d.pool, qs: d.qs, role: "B", a: d.a, b: [], pos: 0 };
  showOnly("quiz"); renderPairQ();
  return null;
}
function mergeGroup(fs) {
  const groups = {};
  fs.forEach(d => { const k = d.pack.ch + d.seed + "/" + d.pool + (d.qs.length === PAIR_N ? "" : "/" + d.qs.length); (groups[k] = groups[k] || []).push(d); });
  if (Object.keys(groups).length > 1) return "Birden fazla davet var. Sadece aynı davete ait cevapları birleştir.";
  const key = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length)[0], list = groups[key];
  const own = sessionGroups[key];
  if (own) { const o = parseCodes(own)[0]; if (o && !list.some(d => d.a.join("") === o.a.join("") && d.name === o.name)) list.push(o); }
  const seen = {}, people = [];
  list.forEach(d => { const id = d.name + "|" + d.a.join(""); if (seen[id]) return; seen[id] = 1; people.push({ name: d.name || `Kişi ${people.length + 1}`, a: d.a }); });
  const aliases = people.map(p => p.name.toLocaleLowerCase("tr"));
  if (new Set(aliases).size !== aliases.length) return "Aynı takma adla farklı cevaplar var. Her katılımcı için farklı bir takma ad kullan.";
  if (people.length < 2) return "Sonuç için en az iki kişinin cevap satırı gerekli. Gruptaki satırların hepsini birlikte yapıştır.";
  groupResult(list[0].pack, list[0].qs, people);
  return null;
}
function groupResult(pack, qs, people) {
  const n = people.length, N = qs.length;
  showOnly("result"); $("result").scrollTop = 0;
  $("result").style.setProperty("--sticker", "#ff922b");
  const facts = $("rFacts"), rows = $("rRows"); facts.innerHTML = ""; rows.innerHTML = "";
  let unan = 0, agr = 0;
  qs.forEach((q, i) => {
    const cnt = q.o.map(() => 0); people.forEach(p => cnt[p.a[i]]++);
    const max = Math.max(...cnt), tops = cnt.map((c, k) => c === max ? k : -1).filter(k => k > -1);
    agr += max / n; if (max === n) unan++;
    const li = el("li"), t = el("span");
    t.append(el("span", "q", q.s));
    if (tops.length === 1) {
      const o = q.o[tops[0]];
      t.append(max === n ? `Herkes: ${o.e} ${o.x}` : `En çok oy alan: ${o.e} ${o.x} (${max} / ${n})`);
      const others = people.filter(p => p.a[i] !== tops[0]).map(p => `${p.name}: ${q.o[p.a[i]].x}`);
      if (others.length) t.append(el("span", "q", others.join(" · ")));
    } else {
      t.append(`Berabere: ${tops.map(k => q.o[k].x).join(", ")}`);
      t.append(el("span", "q", people.map(p => `${p.name}: ${q.o[p.a[i]].x}`).join(" · ")));
    }
    li.append(el("span", "m", max === n ? "🤝" : tops.length === 1 ? q.o[tops[0]].e : "⚖️"), t); rows.append(li);
  });
  const pct = Math.round(agr / N * 100);
  const match = (x, y) => x.a.filter((v, i) => v === y.a[i]).length;
  let best = null;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const m = match(people[i], people[j]); if (!best || m > best.m) best = { m, x: people[i], y: people[j] }; }
  facts.append(fact("Herkesin aynı dediği soru", `${unan} / ${N}`), fact("En yüksek eşleşmelerden biri", `${best.m} / ${N}`, `${best.x.name} ve ${best.y.name}`));
  const title = `En yüksek oy paylarının ortalaması %${pct}`;
  $("rEyebrow").textContent = `Aile ve grup anketi · ${pack.name} · ${n} kişi`;
  $("rTitle").textContent = `${unan} / ${N} oy birliği`;
  $("rDesc").textContent = `En çok seçilen şıkların ortalama oy payı %${pct}. Beraberlik olan sorularda eşit oy alan seçeneklerin hepsi gösterilir.`;
  $("rExtra").hidden = true;
  lastText = `O mu, bu mu? ${pack.name} anketi (${n} kişi): ${unan} / ${N} oy birliği, ${title}.\n${HANDLE()}`;
  $("again").textContent = "Yeni anket ›"; againFn = () => openPacks("G");
  storyCard({ kicker: `${pack.name} · ${n} kişi`, title: `${unan} / ${N} oy birliği`, sub: `${title}.`, h: 24 });
}

/* ---------- Seçimli hikâyeler ---------- */
function parseStoryGraph(raw) {
  return raw.trim().split(/\n\s*\n/).filter(block => block.trim().startsWith("# ")).map(block => {
    const L = block.trim().split("\n"), hd = L[0].slice(2).split(" | ");
    const s = { id: hd[0], title: hd[1], em: hd[2], h: +hd[3], intro: hd[4], pivotal: (hd[5] || "").split(",").filter(Boolean).map(n => Number(n) - 1), scenes: [], ends: [] };
    L.slice(1).forEach(l => {
      if (l[0] === ">") s.scenes.push({ text: l.slice(2), opts: [] });
      else if (l[0] === "!" || l[0] === "-") {
        const sc = s.scenes[s.scenes.length - 1];
        const [label, rest = ""] = l.slice(2).split(" => ", 2), [out, next = ""] = rest.split(" ~~ ", 2);
        const key = `${s.id}-${s.scenes.length}-${"ab"[sc.opts.length]}`;
        sc.opts.push({ label, out, next, key, bold: l[0] === "!" });
      } else if (l[0] === "=") { const [t, x] = l.slice(2).split(" :: ", 2); s.ends.push({ t, x }); }
    });
    return s;
  });
}
function getStoryBeat(story, picks, pos) {
  return { scene: story.scenes[pos], incoming: picks[pos - 1] || null };
}
function getStoryEnding(story, picks) {
  if (story.pivotal.length === 2 && story.pivotal.every(i => picks[i])) return story.pivotal.filter(i => picks[i].bold).length;
  // Ayarları henüz eklenmemiş eski/özel hikâyelerde eski son eşiğini koru.
  const bold = picks.filter(o => o && o.bold).length;
  return bold <= 1 ? 0 : bold === 2 ? 1 : 2;
}
const storyPaths = depth => depth === 0 ? [""] : storyPaths(depth - 1).flatMap(path => [path + "a", path + "b"]);
const STORY_DEFAULT_DEPTH = 4;
const STORY_MAX_DEPTH = 8;
const STORY_END_PATHS = storyPaths(STORY_DEFAULT_DEPTH);
const storyText = value => typeof value === "string" && value.trim().length > 0;
const storyOwn = (obj, key) => !!obj && Object.prototype.hasOwnProperty.call(obj, key);
const storyObject = value => !!value && typeof value === "object" && !Array.isArray(value);
const STORY_VERDICTS = Object.freeze({ success: "Başarı", cost: "Bedelli", failure: "Başarısız" });
function storyVerdictLabel(ending) {
  const key = ending?.verdict;
  return typeof key === "string" && storyOwn(STORY_VERDICTS, key) ? STORY_VERDICTS[key] : null;
}
function validateStoryTree(tree) {
  if (!storyObject(tree?.nodes) || !storyObject(tree?.endings)) return false;
  const { nodes, endings } = tree;
  if (storyOwn(tree, "intro") && !storyText(tree.intro)) return false;
  const extended = storyOwn(tree, "maxDecisions");
  const max = extended ? tree.maxDecisions : STORY_DEFAULT_DEPTH;
  if (!Number.isInteger(max) || max < (extended ? STORY_DEFAULT_DEPTH + 1 : STORY_DEFAULT_DEPTH) || max > STORY_MAX_DEPTH) return false;
  if (extended && (!Number.isSafeInteger(tree.version) || tree.version < 2)) return false;
  if (storyOwn(tree, "previousVersion") && (!extended || !Number.isSafeInteger(tree.previousVersion) || tree.previousVersion < 1 || tree.previousVersion >= tree.version)) return false;
  if (storyOwn(tree, "previousEndingCount") && (!storyOwn(tree, "previousVersion") || !Number.isSafeInteger(tree.previousEndingCount) || tree.previousEndingCount < 1 || tree.previousEndingCount > 2 ** STORY_MAX_DEPTH)) return false;
  let visitedNodes = 0, visitedEnds = 0, deepest = 0;
  const endScenes = new Set();
  function visit(path) {
    const hasNode = storyOwn(nodes, path), hasEnding = storyOwn(endings, path);
    if (hasNode === hasEnding) return false;
    if (hasEnding) {
      const end = endings[path];
      if (path.length < STORY_DEFAULT_DEPTH || !storyText(end?.title) || !storyText(end?.scene) || !storyText(end?.place)) return false;
      if (storyOwn(end, "verdict") && !storyVerdictLabel(end)) return false;
      const scene = end.scene.trim();
      if (endScenes.has(scene)) return false;
      endScenes.add(scene); visitedEnds++; deepest = Math.max(deepest, path.length);
      return true;
    }
    if (path.length >= max) return false;
    const node = nodes[path];
    if (!storyText(node?.text) || !Array.isArray(node.opts) || node.opts.length !== 2) return false;
    if (!node.opts.every(o => storyText(o?.label) && storyText(o?.out))) return false;
    if (node.opts[0].label.trim() === node.opts[1].label.trim()) return false;
    visitedNodes++;
    if (!visit(path + "a") || !visit(path + "b")) return false;
    // When both choices lead to decisions, their four options must not be renamed copies.
    if (storyOwn(nodes, path + "a") && storyOwn(nodes, path + "b")) {
      const [a, b] = [nodes[path + "a"], nodes[path + "b"]];
      if (a.text.trim() === b.text.trim()) return false;
      const labels = [...a.opts, ...b.opts].map(o => o.label.trim().toLocaleLowerCase("tr").replace(/[.!?…]+$/u, ""));
      if (new Set(labels).size !== 4) return false;
    }
    return true;
  }
  return visit("") && deepest === max && visitedNodes === Object.keys(nodes).length && visitedEnds === Object.keys(endings).length;
}
const storyTerminalPaths = tree => Object.keys(tree.endings);
function storyChapterRange(tree, prefix = "") {
  if (!storyOwn(tree, "maxDecisions")) return { min: STORY_DEFAULT_DEPTH, max: STORY_DEFAULT_DEPTH };
  const depths = storyTerminalPaths(tree).filter(path => path.startsWith(prefix)).map(path => path.length);
  return { min: Math.min(...depths), max: Math.max(...depths) };
}
const storyRangeLabel = ({ min, max }) => min === max ? `${max}` : `${min}–${max}`;
const STORIES = parseStoryGraph(STORY_RAW);
const PLAYABLE_STORY_TREES = new Map();
function fillStoryTrees() {
  if (typeof STORY_TREES === "undefined" || PLAYABLE_STORY_TREES.size) return;
  for (const s of STORIES) {
    if (storyOwn(STORY_TREES, s.id) && validateStoryTree(STORY_TREES[s.id])) PLAYABLE_STORY_TREES.set(s.id, STORY_TREES[s.id]);
  }
}
fillStoryTrees();
// Dallanan hikâyeler (1,3 MB) ilk açılışı yavaşlatmasın: sayfa boşa çıkınca ya da hikâye açılınca yüklenir.
const STORY_TREE_FILES = ["data-hikaye-agac.js?v=20261213hikaye3", "hikaye-gorseller.js?v=20261213hikaye3"];
let storyTreeLoad = null, storyTreeDone = false;
function loadStoryTrees() {
  if (typeof STORY_TREES !== "undefined" && typeof STORY_ART !== "undefined") { fillStoryTrees(); return Promise.resolve(); }
  return storyTreeLoad ||= Promise.all(STORY_TREE_FILES.map(src => new Promise(ok => {
    const sc = document.createElement("script"); sc.src = src; sc.async = false;
    sc.onload = sc.onerror = () => ok(); document.head.append(sc);
  }))).then(() => {
    storyTreeDone = true; fillStoryTrees();
    if (!$("home").hidden && typeof renderHomeExtra === "function") renderHomeExtra();
  });
}
(window.requestIdleCallback || (f => setTimeout(f, 2500)))(() => loadStoryTrees(), { timeout: 6000 });
const TREE_STORY_SEEN = "omubumu-st-tree-v1";
const REVISED_TREE_STORY_SEEN = "omubumu-st-tree-revisions-v1";
const LEGACY_STORY_SEEN = "omubumu-st";
const storyTreeVersion = tree => tree.version ?? 1;
function storyEntry(storageKey, id) {
  const all = lsGet(storageKey, {});
  return storyObject(all) && storyOwn(all, id) ? all[id] : null;
}
const storySavedPaths = (paths, valid) => Array.isArray(paths) ? [...new Set(paths.filter(valid))] : [];
function storyArchivedSeen(story, tree) {
  if (!storyOwn(tree, "previousVersion")) return [];
  const archived = new Map();
  const before = storyTreeVersion(tree);
  const entry = storyEntry(TREE_STORY_SEEN, story.id);
  if (Number.isSafeInteger(entry?.version) && entry.version >= 1 && entry.version < before) {
    const paths = storySavedPaths(entry.paths, path => STORY_END_PATHS.includes(path));
    if (paths.length) archived.set(entry.version, { version: entry.version, paths, total: STORY_END_PATHS.length });
  }
  const revisions = storyEntry(REVISED_TREE_STORY_SEEN, story.id);
  if (storyObject(revisions)) {
    Object.entries(revisions).forEach(([key, seen]) => {
      const version = Number(key);
      if (!Number.isSafeInteger(version) || version < 1 || version >= before || String(version) !== key) return;
      const paths = storySavedPaths(seen, path => typeof path === "string" && /^[ab]+$/.test(path) &&
        path.length >= STORY_DEFAULT_DEPTH && path.length <= STORY_MAX_DEPTH);
      if (paths.length) archived.set(version, {
        version, paths, total: version === tree.previousVersion && tree.previousEndingCount >= paths.length ? tree.previousEndingCount : null
      });
    });
  }
  return [...archived.values()].sort((a, b) => b.version - a.version);
}
const storyArchivedLabel = entry => entry.total ? `${entry.paths.length} / ${entry.total} son` : `${entry.paths.length} son`;
function storySeen(story, tree) {
  if (!tree) return storySavedPaths(storyEntry(LEGACY_STORY_SEEN, story.id), i => Number.isInteger(i) && i >= 0 && i < story.ends.length);
  const revised = storyOwn(tree, "maxDecisions"), version = storyTreeVersion(tree);
  const entry = storyEntry(revised ? REVISED_TREE_STORY_SEEN : TREE_STORY_SEEN, story.id);
  const paths = revised ? (storyOwn(entry, version) ? entry[version] : []) : entry?.version === version ? entry.paths : [];
  return storySavedPaths(paths, path => typeof path === "string" && storyOwn(tree.endings, path));
}
function markStorySeen(story, tree, key) {
  const revised = storyOwn(tree, "maxDecisions");
  const storageKey = !tree ? LEGACY_STORY_SEEN : revised ? REVISED_TREE_STORY_SEEN : TREE_STORY_SEEN;
  const previous = lsGet(storageKey, {});
  const all = storyObject(previous) ? { ...previous } : {};
  const seen = storySeen(story, tree);
  if (tree ? typeof key !== "string" || !storyOwn(tree.endings, key) : !Number.isInteger(key) || key < 0 || key >= story.ends.length) return seen;
  if (!seen.includes(key)) seen.push(key);
  const version = tree ? storyTreeVersion(tree) : null;
  if (revised) {
    const priorVersions = storyOwn(all, story.id) && storyObject(all[story.id]) ? all[story.id] : {};
    all[story.id] = { ...priorVersions, [version]: seen };
  } else all[story.id] = tree ? { version, paths: seen } : seen;
  lsSet(storageKey, all);
  return seen;
}
function getTreeStoryBeat(story, tree, picks, pos) {
  const incoming = picks[pos - 1] || null;
  const prefix = incoming?.path || "";
  const node = tree.nodes[prefix];
  return {
    incoming,
    scene: {
      text: node.text,
      opts: node.opts.map((o, i) => {
        const path = prefix + "ab"[i];
        return { label: o.label, out: o.out, art: o.art, path, choice: "AB"[i], key: story.id + "-tree-" + path };
      })
    }
  };
}
function storyResolvedEnding(run) {
  const { s, tree, picks } = run;
  const last = picks[picks.length - 1];
  if (tree) return { key: last.path, count: storyTerminalPaths(tree).length, end: tree.endings[last.path] };
  const key = getStoryEnding(s, picks), legacy = s.ends[key];
  return { key, count: s.ends.length, end: { title: legacy.t, scene: legacy.x } };
}

let S = null;
function playStory(s) {
  if (typeof STORY_TREES === "undefined" && !storyTreeDone) { loadStoryTrees().then(() => playStory(s)); return; }
  clearTimeout(pairTimer);
  track(`hikaye/${s.id}`, `Hikâye: ${s.title}`);
  S = { s, tree: PLAYABLE_STORY_TREES.get(s.id) || null, pos: 0, stage: "decision", picks: [] }; P = null;
  quizPlain();
  showOnly("quiz"); renderScene();
}
function storyArtSrc(key) {
  if (typeof key !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(key) || typeof STORY_ART === "undefined" || !STORY_ART.has(key)) return null;
  const extension = typeof STORY_ART_WRAPPED !== "undefined" && STORY_ART_WRAPPED.has(key) ? "svg" : "webp";
  return `images/hikaye/${key}.${extension}`;
}
function storyDecisionSrc(story, tree, path, incomingArt) {
  return storyArtSrc(tree.nodes[path]?.art) || storyArtSrc(incomingArt)
    || (path === "" ? questionPhoto("story-opening", story.id, story.title) : null);
}
function storyOutcomeSrc(tree, path, art) {
  return storyArtSrc(art) || storyArtSrc(tree.nodes[path]?.art);
}
function storyFinalSrc(end, art) {
  return storyArtSrc(end.art) || storyArtSrc(art);
}
// İçerik kontrolü: eksik görsel, oynanabilir ağacı eski hikâyeye düşürmez.
function storyArtGaps(story, tree) {
  const gaps = [];
  const add = (stage, path, src) => { if (!src) gaps.push({ stage, path }); };
  const walk = (path, incomingArt) => {
    const node = tree.nodes[path];
    add("decision", path, storyDecisionSrc(story, tree, path, incomingArt));
    node.opts.forEach((option, i) => {
      const next = path + "ab"[i];
      if (storyOwn(tree.endings, next)) {
        add("ending", next, storyFinalSrc(tree.endings[next], option.art));
      } else {
        add("outcome", next, storyOutcomeSrc(tree, next, option.art));
        walk(next, option.art);
      }
    });
  };
  walk("", null);
  return gaps;
}
function storyFrame(src) {
  if (!src) return null;
  const frame = el("div", "story-art"), img = el("img");
  frame.hidden = true;
  img.width = 960; img.height = 600;
  img.alt = ""; // Aynı olay, hemen bitişiğindeki metinde anlatılıyor.
  img.decoding = "async";
  img.addEventListener("load", () => { if (img.naturalWidth) frame.hidden = false; }, { once: true });
  img.addEventListener("error", () => { frame.remove(); }, { once: true });
  img.src = src;
  frame.append(img);
  return frame;
}
function renderScene() {
  const run = S, { s, tree, pos, picks } = run, quiz = $("quiz");
  run.stage = "decision";
  const { scene: sc, incoming } = tree ? getTreeStoryBeat(s, tree, picks, pos) : getStoryBeat(s, picks, pos);
  const length = tree ? storyChapterRange(tree, incoming?.path || "") : { min: s.scenes.length, max: s.scenes.length };
  quiz.classList.remove("story-final-mode");
  quiz.classList.add("storymode"); quiz.classList.remove("u"); quiz.style.setProperty("--sticker", `hsl(${s.h} 70% 45%)`);
  $("qMode").textContent = s.title;
  $("qCount").textContent = `Bölüm ${pos + 1} / ${storyRangeLabel(length)}`;
  $("qTrack").style.width = (pos / length.max * 100) + "%";
  $("qWho").textContent = pos === 0 ? (tree?.intro || s.intro) : "";
  $("qText").hidden = true;
  const nx = $("qNext");
  nx.hidden = true; nx.onclick = null;
  $("qBack").hidden = pos === 0; $("qBack").textContent = "‹ Önceki bölüm";
  const st = $("qStory");
  st.hidden = false; st.dataset.route = tree ? incoming?.path || "" : incoming?.key || ""; st.dataset.outcome = ""; delete st.dataset.ending; st.replaceChildren();
  const bridge = incoming?.next ? el("p", "story-bridge", incoming.next) : null;
  const cover = storyFrame(tree
    ? storyDecisionSrc(s, tree, incoming?.path || "", incoming?.art)
    : incoming ? storyArtSrc(incoming.key) : questionPhoto("story-opening", s.id, s.title));
  if (cover) st.append(cover);
  if (bridge) st.append(bridge);
  st.append(el("p", "story-decision", sc.text));
  const box = $("qOpts"); box.hidden = false; box.replaceChildren();
  sc.opts.forEach((o, i) => {
    const b = el("button", "opt"); b.type = "button";
    b.append(el("span", "story-option-letter", i === 0 ? "A" : "B"), o.label);
    b.addEventListener("click", () => {
      if (S !== run || quiz.hidden || run.stage !== "decision" || S.pos !== pos || S.picks[pos]) return;
      S.picks[pos] = o;
      if (tree ? storyOwn(tree.endings, o.path) : pos + 1 === length.max) return renderStoryClosing(run);
      st.dataset.outcome = o.key;
      box.hidden = true;
      if (cover) cover.remove();
      const outcome = el("div", "story-outcome");
      const photo = storyFrame(tree ? storyOutcomeSrc(tree, o.path, o.art) : storyArtSrc(o.key));
      if (photo) outcome.append(photo);
      outcome.append(el("p", "story-picked", o.label), el("p", "out", o.out));
      st.append(outcome);
      $("qBack").hidden = false; $("qBack").textContent = "↩ Seçimi değiştir";
      nx.hidden = false; nx.textContent = "Devam et ›";
      nx.onclick = () => {
        if (S !== run || quiz.hidden || run.stage !== "decision" || S.pos !== pos || S.picks[pos] !== o) return;
        ++S.pos;
        renderScene();
      };
      nx.focus({ preventScroll: true });
    });
    box.append(b);
  });
  quiz.scrollTop = 0;
}
function renderStoryClosing(run) {
  const { s, tree, picks } = run, last = picks[picks.length - 1], { key, end } = storyResolvedEnding(run);
  run.stage = "closing";
  const quiz = $("quiz"), st = $("qStory"), nx = $("qNext");
  quiz.classList.add("story-final-mode");
  $("qCount").textContent = "Son sahne";
  $("qTrack").style.width = "100%";
  $("qWho").textContent = "";
  $("qOpts").hidden = true;
  st.dataset.outcome = last.key;
  st.dataset.ending = String(key);
  const moment = el("section", "story-closing");
  moment.setAttribute("aria-labelledby", "storyClosingTitle");
  const title = el("h2", "story-closing-title", "Son sahne");
  title.id = "storyClosingTitle";
  title.tabIndex = -1;
  moment.append(title);
  const actionSrc = storyArtSrc(tree ? last.art : last.key);
  const closingSrc = storyArtSrc(end.art);
  const actionPhoto = actionSrc === closingSrc ? null : storyFrame(actionSrc);
  const closingPhoto = storyFrame(closingSrc);
  if (actionPhoto || last.out !== end.scene) {
    const action = el("div", "story-closing-action");
    if (actionPhoto) action.append(actionPhoto);
    if (last.out !== end.scene) action.append(el("p", null, last.out));
    moment.append(action);
  }
  if (closingPhoto) moment.append(closingPhoto);
  moment.append(el("p", "story-closing-moment", end.scene));
  st.replaceChildren(moment);
  $("qBack").hidden = false;
  $("qBack").textContent = "↩ Son seçimi değiştir";
  nx.hidden = false;
  nx.textContent = "Bitiş ekranını aç ›";
  nx.onclick = () => {
    if (S === run && !quiz.hidden && run.stage === "closing") storyEnd(run);
  };
  quiz.scrollTop = 0;
  title.focus({ preventScroll: true });
}
function storyBack() {
  if (!S) return;
  if (S.picks[S.pos]) { S.picks.length = S.pos; return renderScene(); }
  if (S.pos > 0) { S.pos--; S.picks.length = S.pos; renderScene(); }
}
function storyEnd(run) {
  const { s, tree, picks } = run, { key, count, end } = storyResolvedEnding(run);
  const last = picks[picks.length - 1];
  run.stage = "summary";
  $("qNext").onclick = null;
  const seen = markStorySeen(s, tree, key);
  showOnly("result"); $("result").scrollTop = 0;
  $("result").style.setProperty("--sticker", `hsl(${s.h} 75% 44%)`);
  const facts = $("rFacts"), rows = $("rRows"); facts.replaceChildren(); rows.replaceChildren();
  $("rEyebrow").textContent = `${s.title} · Hikâyenin sonu`;
  $("rTitle").textContent = end.title;
  $("rDesc").textContent = end.scene;
  showQuestionResultPhoto(storyFinalSrc(end, tree ? last.art : last.key));
  const verdict = tree ? storyVerdictLabel(end) : null;
  if (verdict) {
    const assessment = fact("Bilanço", verdict);
    assessment.classList.add("story-verdict");
    facts.append(assessment);
  }
  if (storyText(end.place)) facts.append(fact("Bitiş yeri", end.place));
  facts.append(fact("Son kararın", last.label, last.out), fact("Gördüğün sonlar", `${seen.length} / ${count}`, seen.length < count ? "Farklı seçimlerle diğer sonları keşfet" : "Bu hikâyenin bütün sonlarını gördün"));
  const archived = storyArchivedSeen(s, tree);
  if (archived.length) {
    const label = archived.length === 1 ? storyArchivedLabel(archived[0]) : `${archived.reduce((n, entry) => n + entry.paths.length, 0)} son`;
    facts.append(fact(archived.length === 1 ? "Önceki sürüm" : "Önceki sürümler", label, "Önceki keşiflerin ayrı kayıtlarda korunuyor."));
  }
  picks.forEach((o, i) => {
    const li = el("li"), t = el("span");
    t.append(el("span", "q", `Bölüm ${i + 1}`), o.label, el("span", "q", o.out));
    li.append(el("span", "m", tree ? o.choice : o.bold ? "🔥" : "🛡️"), t); rows.append(li);
  });
  $("rExtra").hidden = true;
  lastText = `O mu, bu mu? “${s.title}” hikâyesinde sonum: ${end.title}.\n${HANDLE()}`;
  $("again").textContent = "Farklı seçimlerle oyna ›"; againFn = () => playStory(s);
  storyCard({ kicker: `${s.em} ${s.title}`, title: end.title, sub: end.place ? `${end.place} · ${end.scene}` : end.scene, h: s.h });
}

/* ---------- Hikâye boyutunda sonuç görseli (1080 x 1920) ---------- */
function storyCard(o) {
  const box = $("rImg"); box.innerHTML = "";
  const draw = () => {
    try {
      const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
      const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 1080, 1920);
      g.addColorStop(0, `hsl(${o.h} 62% 36%)`); g.addColorStop(1, `hsl(${o.h + 35} 65% 9%)`);
      x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
      x.fillStyle = "rgba(255,255,255,.07)"; x.beginPath(); x.arc(980, 260, 420, 0, 7); x.fill(); x.beginPath(); x.arc(60, 1700, 320, 0, 7); x.fill();
      const wrap = (text, y, lh, max) => {
        let line = "", lines = 0;
        for (const w of String(text).split(" ")) {
          if (x.measureText(line + w).width > 900 && line) { x.fillText(line.trim(), 90, y); y += lh; line = ""; if (++lines >= max) return y; }
          line += w + " ";
        }
        if (line.trim()) { x.fillText(line.trim(), 90, y); y += lh; }
        return y;
      };
      x.textBaseline = "top";
      const T = typeof TEMA === "object" ? TEMA : {}, FD = `"${T.fontBaslik || "Bricolage Grotesque"}", "Arial Narrow", sans-serif`, FB = `"${T.fontMetin || "Onest"}", system-ui, sans-serif`;
      x.fillStyle = T.renkVurgu || "#ffd23f"; x.font = "800 72px " + FD; x.fillText(`${T.baslik1 || "O mu,"} ${T.baslik2 || "bu mu?"}`.toLocaleUpperCase("tr"), 90, 150);
      x.fillStyle = "rgba(255,255,255,.85)"; x.font = "500 46px " + FB;
      let y = wrap(o.kicker, 560, 60, 2);
      x.fillStyle = "#fff"; x.font = "800 156px " + FD;
      const big = String(o.title).toLocaleUpperCase("tr"); let px = 156;
      while (px > 70 && big.split(" ").some(w => x.measureText(w).width > 900)) { px -= 6; x.font = `800 ${px}px ` + FD; }
      y = wrap(big, y + 30, Math.round(px * .96), 4);
      x.fillStyle = "rgba(255,255,255,.92)"; x.font = "500 50px " + FB;
      wrap(o.sub, y + 50, 70, 8);
      x.fillStyle = "#fff"; x.font = "700 46px " + FB; x.fillText(HANDLE(), 90, 1740);
      const url = c.toDataURL("image/png"), out = el("div", "card-out"), img = el("img"), side = el("div");
      img.src = url; img.alt = "Hikâye boyutunda sonuç görseli";
      side.append(el("small", null, "Hikâyende paylaşmak için görsele basılı tut ve kaydet."));
      if (!framed) { const a = el("a", "pill", "Görseli indir"); a.href = url; a.download = "o-mu-bu-mu-sonuc.png"; a.style.textDecoration = "none"; a.style.display = "inline-block"; side.append(a); }
      out.append(img, side); box.innerHTML = ""; box.append(out);
    } catch (e) {}
  };
  const f = document.fonts && document.fonts.load ? Promise.all([document.fonts.load(`800 156px "${(typeof TEMA === "object" && TEMA.fontBaslik) || "Bricolage Grotesque"}"`), document.fonts.load(`500 50px "${(typeof TEMA === "object" && TEMA.fontMetin) || "Onest"}"`)]) : Promise.resolve();
  f.then(draw, draw);
}

/* ---------- Uygulama modu ---------- */
let installEvt = null;
const standalone = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; if (!standalone()) $("installBtn").hidden = false; });
window.addEventListener("appinstalled", () => { $("installBtn").hidden = true; track("uygulama/yuklendi", "Uygulama yüklendi"); });
$("installBtn").addEventListener("click", async () => {
  if (installEvt) { installEvt.prompt(); try { await installEvt.userChoice; } catch (e) {} installEvt = null; $("installBtn").hidden = true; return; }
  $("iosNote").hidden = false;
});
$("iosClose").addEventListener("click", () => { $("iosNote").hidden = true; });
(function () {
  const appleMobile = /iphone|ipad|ipod/i.test(navigator.platform || "") || (navigator.maxTouchPoints > 1 && /mac/i.test(navigator.platform || ""));
  if (appleMobile && !standalone()) $("installBtn").hidden = false;
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost") && !framed) {
    window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
  }
})();

/* ---------- Ana sayfanın ek bölümleri ---------- */
function applyTema() {
  if (typeof TEMA !== "object") return;
  const set = (id, v) => { const target = $(id); if (v && target) target.textContent = v; };
  set("brandT1", TEMA.baslik1); set("brandT2", TEMA.baslik2); set("brandHandle", TEMA.hesap); set("brandSub", TEMA.altyazi);
  document.querySelectorAll(".roundN").forEach(e => e.textContent = ROUND);
  const n = $("notice"); n.hidden = !TEMA.duyuru; n.textContent = TEMA.duyuru || "";
  const safeUrl = u => /^https:\/\/[^\s"'<>]+$/i.test(String(u || "").trim()) ? String(u).trim() : null;
  [["fIg", TEMA.instagram], ["fYt", TEMA.youtube], ["fTt", TEMA.tiktok]].forEach(([id, u]) => {
    const a = $(id); if (!a || u == null) return;
    if (String(u).trim() === "") { a.hidden = true; return; }
    const v = safeUrl(u); if (v) { a.href = v; a.hidden = false; }
  });
  if (TEMA.hesap) { $("fHandle").textContent = TEMA.hesap; const ig = safeUrl(TEMA.instagram); if (ig) $("fHandle").href = ig; }
  if (TEMA.baslik1 || TEMA.baslik2) $("fTitle").textContent = `${TEMA.baslik1 || ""} ${TEMA.baslik2 || ""}`.trim();
  if (TEMA.eposta != null) {
    const mail = String(TEMA.eposta).trim(), col = $("fMail").closest(".fcol");
    if (mail === "") col.hidden = true;
    else if (/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(mail)) { $("fMail").href = "mailto:" + mail; $("fMailText").textContent = mail; col.hidden = false; }
  }
}

/* ---------- Ziyaretçi istatistiği (GoatCounter, çerezsiz) ---------- */
let statsOn = false;
function startStats() {
  const code = typeof TEMA === "object" ? String(TEMA.istatistik || "").trim().toLowerCase() : "";
  if (statsOn || !/^[a-z0-9][a-z0-9-]{1,40}$/.test(code)) return;
  statsOn = true;
  const sc = document.createElement("script");
  sc.async = true; sc.src = "https://gc.zgo.at/count.js"; sc.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  document.head.append(sc);
}
function track(path, title) {
  try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "oyun/" + path, title: title || path, event: true }); } catch (e) {}
}

/* ---------- Tema seçici ---------- */
function buildLookMenu() {
  const menu = $("lookMenu"); menu.innerHTML = "";
  Object.keys(LOOKS).forEach(k => {
    const L = LOOKS[k], T = typeof TEMA === "object" ? TEMA : {};
    const sw = el("span", "sw"); sw.style.background = `linear-gradient(135deg, ${L.night || T.renkArka || "#0d0f14"} 50%, ${L.accent || T.renkVurgu || "#ffd23f"} 50%)`;
    const b = el("button"); b.type = "button"; b.setAttribute("role", "menuitemradio"); b.setAttribute("aria-checked", String(window.CURRENT_LOOK === k));
    b.append(sw, L.ad);
    b.addEventListener("click", () => { applyLook(k); buildLookMenu(); closeLook(); track("tema/" + k, "Tema: " + L.ad); });
    menu.append(b);
  });
}
function closeLook() { $("lookMenu").hidden = true; $("lookBtn").setAttribute("aria-expanded", "false"); }
$("lookBtn").addEventListener("click", e => { e.stopPropagation(); const m = $("lookMenu"); if (m.hidden) { buildLookMenu(); m.hidden = false; $("lookBtn").setAttribute("aria-expanded", "true"); } else closeLook(); });
document.addEventListener("click", e => { if (!$("lookMenu").hidden && !e.target.closest(".lookwrap")) closeLook(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("lookMenu").hidden) closeLook(); });

function renderHomeExtra() {
  applyTema();
  if (typeof renderGames === "function") renderGames();
  const quick = $("quick"); quick.innerHTML = "";
  if (!$("hizli-secim")?.hidden) QCATS.forEach(c => {
    const n = c.qs.filter(q => store.ans[q.id]).length;
    quick.append(tile({ h: c.h, em: c.em, name: c.name, sub: `${n} / ${c.qs.length}`, prog: n / c.qs.length, go: () => start(c) }));
  });
  const st = $("stories"); st.innerHTML = "";
  STORIES.forEach(s => {
    const tree = PLAYABLE_STORY_TREES.get(s.id);
    const count = tree ? storyTerminalPaths(tree).length : s.ends.length;
    const archived = storyArchivedSeen(s, tree);
    const sub = storyOwn(tree, "maxDecisions")
      ? `${storyRangeLabel(storyChapterRange(tree))} bölüm${archived.length ? ` · Önceki keşif: ${archived.reduce((n, entry) => n + entry.paths.length, 0)} son` : ""}` : "";
    st.append(tile({ cls: "tale", h: s.h, em: s.em, name: s.title, sub, art: [typeof questionPhoto === "function" ? questionPhoto("story-opening", s.id, s.title) : null], badge: `${storySeen(s, tree).length} / ${count} son`, go: () => playStory(s) }));
  });
  const total = ALL.length + QALL.length, done = ALL.filter(q => store.ans[q.id]).length + QALL.filter(q => store.ans[q.id]).length;
  $("quickCount").textContent = `${QCATS.length} liste, ${QALL.length} ikilem`;
  const treeCount = PLAYABLE_STORY_TREES.size;
  $("storyCount").textContent = treeCount
    ? `${STORIES.length} hikâye · ${[...PLAYABLE_STORY_TREES.values()].reduce((n,t)=>n+storyTerminalPaths(t).length,0).toLocaleString("tr-TR")} final yolu`
    : `${STORIES.length} hikâye, her birinde 3 farklı son`;
  $("total").textContent = `${ALL.filter(q=>store.ans[q.id]).length} / ${ALL.length} konu sorusu cevaplandı`;
  $("leadCount").textContent = (typeof TEMA === "object" && TEMA.giris) ? TEMA.giris + " " : `${ALL.length} konu sorusu · ${QALL.length.toLocaleString("tr-TR")} hızlı eşleşme (Canlı oda)`;
}

$("pairT").addEventListener("click", () => openPacks("T"));
$("pairU").addEventListener("click", () => openPacks("U"));
$("grpNew").addEventListener("click", () => openPacks("G"));
$("joinForm").addEventListener("submit", e => {
  e.preventDefault();
  const err = joinAny($("joinCode").value);
  $("joinErr").hidden = !err; $("joinErr").textContent = err || "";
  if (!err) $("joinCode").value = "";
});
function fromHash() { if (/^#kod-/i.test(location.hash)) joinAny(location.hash); }
window.addEventListener("hashchange", fromHash);

renderHome();
fromHash();
startStats();
