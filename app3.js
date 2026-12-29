/* Turnuvalar (eleme) ve sonuç testleri.
   app2.js'ten sonra yüklenir; $, el, tile, showOnly, lsGet, lsSet, splitOpts, track, storyCard, fact,
   goHome, quizPlain gibi ortak yardımcıları kullanır. */

/* ---------- Veri ---------- */
const ORIGINAL_BRACKETS = (typeof TURNUVA !== "undefined" ? TURNUVA : []).map(b => ({ ...b, list: splitOpts(b.items) })).filter(b => b.list.length >= 2);
const QUICK_BRACKET_CATALOG = new Map((typeof QUICK !== "undefined" ? QUICK : []).map(q => [q.id, { ...q, list: splitOpts(q.items) }]));
// Quick question IDs remain unchanged for saved answers and outside consumers.
// Distinct election rules and rosters have independent draft/history keys.
const QUICK_BRACKET_MATCHES = {
  yemek: { quickId: "qyemek", name: "Ana Yemekler", edition: "kupa-ana-yemekler-v1", quickOnly: true },
  tatli: { quickId: "qtatli", name: "Tatlılar", edition: "kupa-tatlilar-v1" },
  icecek: { quickId: "qicecek", name: "İçecekler", edition: "kupa-icecekler-v1" },
  sokak: { quickId: "qsokak", name: "Sokak Lezzetleri", edition: "kupa-sokak-v1" },
  sehir: { quickId: "qtrsehir", name: "Türkiye Şehirleri" },
  cicek: { quickId: "qcicek", name: "Çiçekler" }
};
const BRACKET_LABEL_KEY = label => label.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("tr");
function bracketLabelIdentity(quickId, label) {
  const key = BRACKET_LABEL_KEY(label);
  return quickId === "qsokak" && key === "nohutlu pilav" ? "nohut pilav" : key;
}
function mergedRosterIdentity(quickId, label) {
  const key = bracketLabelIdentity(quickId, label);
  if (quickId !== "qsokak") return key;
  // Keep the photographed quick candidate; leave classic labels and their
  // image matching untouched.
  if (key === "döner dürüm") return "döner";
  if (key === "çiğ köfte dürüm") return "çiğ köfte";
  return key;
}
function buildBracketCatalog(original, quick) {
  const mapped = new Set(), classics = [];
  const cups = original.map(base => {
    const config = QUICK_BRACKET_MATCHES[base.id], q = config && quick.get(config.quickId);
    if (!q) return base;
    mapped.add(q.id);
    const display = { ...base, name: config.name, quickId: q.id, bracketArtId: base.id };
    if (!config.edition) return display;
    const seen = new Set();
    const list = (config.quickOnly ? q.list : q.list.concat(base.list)).filter(o => {
      const key = mergedRosterIdentity(q.id, o.x);
      if (seen.has(key)) return false;
      seen.add(key); return true;
    });
    classics.push({ ...base, quickId: q.id, classicFor: config.name });
    return { ...display, id: config.edition, head: q.head, list, classicId: base.id };
  });
  for (const q of quick.values()) {
    if (mapped.has(q.id) || q.list.length < 2) continue;
    cups.push({ ...q, id: `kupa-${q.id}-v1`, quickId: q.id });
  }
  return { cups, classics };
}
const { cups: BRACKETS, classics: BRACKET_CLASSICS } = buildBracketCatalog(ORIGINAL_BRACKETS, QUICK_BRACKET_CATALOG);
const TESTS = TESTLER.map(hazirla);
const BRACKET_GROUPS = [
  ["Lezzet kupaları", ["kupa-ana-yemekler-v1", "kupa-tatlilar-v1", "kupa-sokak-v1", "kupa-icecekler-v1", "kupa-qkahvalti-v1", "kupa-qdondurma-v1", "kupa-qcorba-v1", "kupa-qmeyve-v1", "abur-cubur", "lezzet-kupasi"]],
  ["Şehirler, doğa ve seyahat", ["sehir", "kupa-qdunyasehir-v1", "kupa-qulke-v1", "tatilyeri", "kupa-qtatil-v1", "tarihi", "doga", "kupa-qmanzara-v1", "cicek", "kupa-qhayvan-v1", "kupa-qarac-v1"]],
  ["Müzik ve sahne", ["kupa-qmuzik-v1", "kupa-qenstruman-v1", "pop", "rap", "rock", "efsane"]],
  ["Spor ve oyun", ["kupa-qspor-v1", "futbol", "sporcu", "kupa-qoyun-v1", "oyunlar"]],
  ["İlgi alanları ve kültür", ["kupa-qfilm-v1", "kupa-qhobi-v1", "kupa-qmeslek-v1", "kupa-qteknoloji-v1", "padisah", "bilgin", "kitap"]]
];
function bracketPhoto(b, name) {
  const artId = b.bracketArtId || b.id;
  const exactBase = b.bracketArtId && ORIGINAL_BRACKETS.find(o => o.id === artId)?.list
    .find(o => bracketLabelIdentity(b.quickId, o.x) === bracketLabelIdentity(b.quickId, name));
  const own = questionPhoto("bracket", artId, name) || (exactBase && questionPhoto("bracket", artId, exactBase.x));
  if (own) return own;
  const key = bracketLabelIdentity(b.quickId, name);
  const quick = QUICK_BRACKET_CATALOG.get(b.quickId)?.list.find(o => bracketLabelIdentity(b.quickId, o.x) === key);
  return quick ? questionPhoto("quick", b.quickId, quick.x) : undefined;
}
const ROUND_NAME = { 0: "Ön Eleme", 2: "Final", 4: "Yarı Final", 8: "Çeyrek Final", 16: "Son 16", 32: "Son 32", 64: "Son 64" };
const BRACKET_LIMIT = 64;

function shuffleArr(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function bracketSize(n) { return Math.min(BRACKET_LIMIT, n); }
function bracketCore(n) { return 2 ** Math.floor(Math.log2(n)); }
function bracketStages(n) {
  const core = bracketCore(n), stages = core < n ? [0] : [];
  for (let k = core; k >= 2; k /= 2) stages.push(k);
  return stages;
}
function bracketPhase() { return BR.prelim ? 0 : BR.round.length; }
function bracketStageRail(phase) {
  let rail = $("brStage");
  if (!rail) {
    rail = el("ol", "br-stage"); rail.id = "brStage";
    rail.setAttribute("role", "list"); rail.setAttribute("aria-label", "Turnuva turları");
    $("qWho").before(rail);
  }
  rail.hidden = false;
  const stages = bracketStages(BR.size), active = stages.indexOf(phase);
  rail.style.setProperty("--br-stage-count", stages.length);
  rail.classList.toggle("has-many", stages.length > 5);
  rail.replaceChildren(...stages.map((k, i) => {
    const step = el("li", i < active ? "is-past" : i === active ? "is-current" : null, ROUND_NAME[k]);
    if (i === active) step.setAttribute("aria-current", "step");
    return step;
  }));
}

/* ---------- Turnuva ---------- */
let BR = null, brTimer = null;
function bracketDraftKey(b) { return `omubumu-tr-session-v1:${b.id}`; }
function bracketCatalog(b) { return JSON.stringify(b.list.map(c => [c.e, c.x])); }
function readBracketDraft(b) {
  const saved = lsGet(bracketDraftKey(b), null), size = bracketSize(b.list.length);
  if (!saved || saved.catalog !== bracketCatalog(b)) return null;
  const { seed, order, picks, waiting } = saved;
  if (!Array.isArray(seed) || seed.length !== size ||
      !seed.every(i => Number.isInteger(i) && i >= 0 && i < b.list.length)) return null;
  const roster = new Set(seed);
  if (roster.size !== size || !Array.isArray(order) || order.length !== size ||
      new Set(order).size !== size || !order.every(i => roster.has(i))) return null;
  if (!Array.isArray(picks) || picks.length >= size - 1 ||
      !picks.every(i => i === 0 || i === 1) || ![0, 1, null].includes(waiting)) return null;
  return saved;
}
function saveBracketDraft(br) {
  const { b, seed, tieOrder, log, pending } = br;
  try {
    localStorage.setItem(bracketDraftKey(b), JSON.stringify({
      catalog: bracketCatalog(b), seed, order: tieOrder,
      picks: log.map(m => m.w === m.a ? 0 : 1),
      waiting: pending == null ? null : pending === br.round[br.i * 2] ? 0 : 1
    }));
    br.saved = true;
  } catch (e) { br.saved = false; }
}
function clearBracketDraft(b) { try { localStorage.removeItem(bracketDraftKey(b)); } catch (e) {} }

function seedBracket(b, seed, tieOrder) {
  const size = seed.length, core = bracketCore(size);
  const candidates = seed.map(i => b.list[i]), opening = (size - core) * 2;
  // Only the surplus plays an opening match; all candidates remain eligible.
  return { b, seed, tieOrder, round: opening ? candidates.slice(0, opening) : candidates,
    next: opening ? candidates.slice(opening) : [], prelim: opening > 0,
    i: 0, log: [], hist: [], pending: null, size, saved: false,
    order: new Map(tieOrder.map((i, index) => [b.list[i], index])) };
}
function playBracket(b, fresh = false) {
  clearTimeout(brTimer);
  P = null; S = null; TS = null;
  const draft = fresh ? null : readBracketDraft(b);
  const seed = draft ? draft.seed : shuffleArr(b.list.map((_, i) => i)).slice(0, bracketSize(b.list.length));
  BR = seedBracket(b, seed, draft ? draft.order : shuffleArr(seed));
  if (draft) {
    draft.picks.forEach(side => advanceBracket(BR, side));
    if (draft.waiting != null) BR.pending = BR.round[BR.i * 2 + draft.waiting];
  }
  saveBracketDraft(BR);
  track(`turnuva/${b.id}`, `Turnuva: ${b.name}`);
  showOnly("quiz"); renderMatch();
}
function bracketSessionActions() {
  let restart = $("brRestart");
  if (!restart) {
    restart = btn("Baştan başla", "pill br-restart", () => {
      if (!BR) return;
      clearTimeout(brTimer);
      if (window.confirm("Bu turnuvadaki ilerlemen silinecek. Baştan başlamak istiyor musun?")) playBracket(BR.b, true);
    });
    restart.id = "brRestart";
    $("qNext").after(restart);
  }
  restart.hidden = !BR.hist.length && !BR.pending;
  $("qExit").textContent = BR.saved ? "‹ Kaydet ve çık" : "‹ Çık";
}
function renderMatch() {
  clearTimeout(brTimer);
  quizPlain();
  const q = $("quiz"); q.classList.add("vsmode"); q.style.setProperty("--sticker", `hsl(${BR.b.h} 72% 52%)`);
  const phase = bracketPhase(), matches = BR.round.length / 2;
  const stages = bracketStages(BR.size), nextRound = stages[stages.indexOf(phase) + 1];
  const roundName = ROUND_NAME[phase];
  const nextLabel = phase === 2 ? "Şampiyonu ilan et ›"
    : BR.i + 1 === matches ? `Sonraki tur: ${ROUND_NAME[nextRound]} ›` : "Sonraki eşleşme ›";
  $("qMode").textContent = BR.b.name;
  $("qCount").textContent = `${BR.log.length + 1} / ${BR.size - 1}`;
  const played = BR.log.length; $("qTrack").style.width = (played / (BR.size - 1) * 100) + "%";
  bracketStageRail(phase);
  const status = phase === 2 ? "Final · Şampiyonu sen seç" : `${roundName} · ${BR.i + 1}/${matches} eşleşme`;
  $("qWho").textContent = BR.pending ? `${status}. Seçimini değiştirebilirsin.` : status;
  $("qText").textContent = BR.b.head || "Hangisi?";
  const box = $("qOpts"); box.innerHTML = ""; box.classList.add("vs");
  const pair = [BR.round[BR.i * 2], BR.round[BR.i * 2 + 1]];
  pair.forEach(o => {
    const btn = el("button", "opt big" + (BR.pending === o ? " on" : "")); btn.type = "button";
    btn.setAttribute("aria-pressed", String(BR.pending === o));
    const img = bracketPhoto(BR.b, o.x);
    if (img) {
      btn.classList.add("series-option");
      const art = el("span", "series-art", o.e);
      art.setAttribute("aria-hidden", "true");
      art.append(homeChoiceImage(img, false));
      btn.append(art, el("b", null, o.x));
    } else btn.append(el("span", null, o.e), el("b", null, o.x));
    btn.addEventListener("click", () => {
      BR.pending = o;
      box.querySelectorAll(".opt").forEach(x => { x.classList.remove("on"); x.setAttribute("aria-pressed","false"); });
      btn.classList.add("on"); btn.setAttribute("aria-pressed","true");
      $("qWho").textContent = `${status}. Seçimini değiştirebilirsin.`;
      $("qNext").hidden = false; $("qBack").hidden = false; $("qBack").textContent = "‹ Seçimi geri al";
      saveBracketDraft(BR); bracketSessionActions();
      clearTimeout(brTimer); brTimer = setTimeout(commitMatch, 900);
    });
    box.append(btn);
  });
  $("qBack").hidden = !BR.hist.length && !BR.pending; $("qBack").textContent = BR.pending ? "‹ Seçimi geri al" : "‹ Önceki eşleşme";
  $("qNext").hidden = !BR.pending; $("qNext").textContent = nextLabel; $("qNext").onclick = commitMatch;
  bracketSessionActions();
}
// The same state transition runs for a new choice and when replaying a saved draft.
function advanceBracket(br, side) {
  const a = br.round[br.i * 2], b = br.round[br.i * 2 + 1], w = side === 0 ? a : b;
  br.hist.push({ round: br.round.slice(), next: br.next.slice(), prelim: br.prelim, i: br.i, log: br.log.length });
  br.log.push({ a, b, w, size: br.prelim ? 0 : br.round.length });
  br.next.push(w); br.i++; br.pending = null;
  if (br.i * 2 >= br.round.length) {
    if (br.next.length === 1) return true;
    br.round = br.prelim ? br.next.slice().sort((a, b) => br.order.get(a) - br.order.get(b)) : br.next;
    br.next = []; br.prelim = false; br.i = 0;
  }
  return false;
}
function commitMatch() {
  clearTimeout(brTimer);
  if (!BR || !BR.pending || $("quiz").hidden) return;
  const moveFocus = $("qOpts").contains(document.activeElement) || document.activeElement === $("qNext");
  if (advanceBracket(BR, BR.pending === BR.round[BR.i * 2] ? 0 : 1)) {
    clearBracketDraft(BR.b);
    return bracketResult();
  }
  saveBracketDraft(BR); renderMatch();
  if (moveFocus) { $("qText").tabIndex = -1; $("qText").focus({ preventScroll: true }); } // ilk şıkka odaklanma: çerçeve "seçili" sanılıyor
}
function bracketBack() {
  clearTimeout(brTimer);
  if (BR.pending) { BR.pending = null; saveBracketDraft(BR); return renderMatch(); }
  const h = BR.hist.pop(); if (!h) return;
  BR.round = h.round; BR.next = h.next; BR.prelim = h.prelim; BR.i = h.i; BR.log.length = h.log; BR.pending = null;
  saveBracketDraft(BR); renderMatch();
}
function bracketResult() {
  const b = BR.b, final = BR.log[BR.log.length - 1], champ = final.w, runner = final.a === champ ? final.b : final.a;
  const semis = BR.log.filter(m => m.size === 4).map(m => m.a === m.w ? m.b : m.a);
  const hist = lsGet("omubumu-tr", {}); const mine = (hist[b.id] || []).slice(-4); mine.push(champ.x); hist[b.id] = mine; lsSet("omubumu-tr", hist);
  const prev = mine.length > 1 ? mine[mine.length - 2] : null;
  showOnly("result"); $("result").scrollTop = 0;
  $("result").style.setProperty("--sticker", `hsl(${b.h} 80% 64%)`);
  $("rEyebrow").textContent = `${b.em} ${b.name} · Şampiyon`;
  $("rTitle").textContent = `${champ.e} ${champ.x}`;
  showQuestionResultPhoto(bracketPhoto(b, champ.x));
  $("rDesc").textContent = `${BR.size} aday arasından ${BR.log.filter(m => m.w === champ).length} eşleşme kazanarak şampiyon oldu.` + (prev && prev !== champ.x ? ` Geçen sefer şampiyonun ${prev} olmuştu.` : prev === champ.x ? " Üst üste ikinci kez şampiyon!" : "");
  const facts = $("rFacts"), rows = $("rRows"); facts.innerHTML = ""; rows.innerHTML = "";
  facts.append(fact("Şampiyon", champ.x), fact("Finalist", runner.x));
  if (semis.length) facts.append(fact("Yarı finalistler", semis.map(s => s.x).join(", ")));
  BR.log.filter(m => m.w === champ).forEach(m => {
    const other = m.a === champ ? m.b : m.a, li = el("li"), t = el("span");
    t.append(el("span", "q", ROUND_NAME[m.size] || `${m.size} kişi`), `${champ.x}, ${other.e} ${other.x} karşısında`);
    li.append(el("span", "m", "🏆"), t); rows.append(li);
  });
  $("rExtra").hidden = true;
  lastText = `O mu, bu mu? “${b.name}” turnuvasında benim şampiyonum: ${champ.x}! Finaldeki rakibi: ${runner.x}.\nSen de oyna: ${location.origin}\n${HANDLE()}`;
  $("again").textContent = "Yeniden oyna ›"; againFn = () => playBracket(b, true);
  track(`turnuva-sampiyon/${b.id}`, `${b.name}: ${champ.x}`);
  storyCard({ kicker: `${b.em} ${b.name} · Şampiyonum`, title: champ.x, sub: `Finalde ${runner.x} elendi.` + (semis.length ? ` Yarı finalistler: ${semis.map(s => s.x).join(", ")}.` : ""), h: b.h });
}

/* ---------- Sonuç testi ---------- */
// Visuals annotate the existing question; they never change answer order or scores.
function resetTestQuestionArt() {
  const old = $("testQuestionArt");
  if (old) old.remove();
  $("quiz").classList.remove("test-visual-mode");
}
function showTestQuestionArt(photo) {
  if (!photo) return;
  const art = el("div", "test-question-art");
  art.id = "testQuestionArt";
  art.setAttribute("aria-hidden", "true");
  const img = el("img");
  img.alt = "";
  img.width = 640;
  img.height = 350;
  img.decoding = "async";
  img.setAttribute("fetchpriority", "high");
  img.addEventListener("error", () => {
    if (art.isConnected) resetTestQuestionArt();
  }, {once:true});
  img.src = photo;
  art.append(img);
  $("qText").after(art);
  $("quiz").classList.add("test-visual-mode");
}
const sessionTests = {};
let TS = null, tsTimer = null;
function playTest(t) {
  clearTimeout(tsTimer);
  P = null; S = null; BR = null;
  TS = { t, pos: 0, ans: [] };

  showOnly("quiz"); renderTestQ();
}
function renderTestQ() {
  clearTimeout(tsTimer);
  quizPlain();
  const q = $("quiz"), t = TS.t, item = t.qs[TS.pos], n = t.qs.length;
  q.classList.add("u"); q.style.setProperty("--sticker", `hsl(${t.h} 70% 52%)`);
  $("qMode").textContent = t.name;
  $("qCount").textContent = `${TS.pos + 1} / ${n}`;
  $("qTrack").style.width = (TS.pos / n * 100) + "%";
  $("qWho").textContent = TS.ans[TS.pos] != null ? "Bu soruyu cevapladın. Değiştirmek için başka bir şıkka dokun." : TS.pos === 0 ? "Eğlence amaçlıdır. Sonucun bu sayfada kalır." : "Sana en yakın olanı seç.";
  $("qText").textContent = item.q;
  resetTestQuestionArt();
  const box = $("qOpts"); box.innerHTML = "";
  item.o.forEach(([label,value],i) => {
    const b=el("button","opt"+(TS.ans[TS.pos]===i?" on":"")+
      (item.axis===-1 || (t.city&&item.axis>=8)?" preference":t.city&&item.axis<7?" metric":""),label);
    b.type="button";
    if(item.axis===-1 && t.city && value>=7 && t.qs[value].o[TS.ans[value]][1]===null) return;
    b.addEventListener("click", () => {
      if(TS.ans[TS.pos]!==i && t.city && item.axis>=7) TS.ans.length=t.qs.length-1;
      TS.ans[TS.pos] = i;
      box.querySelectorAll(".opt").forEach(x => x.classList.remove("on")); b.classList.add("on");
      clearTimeout(tsTimer); tsTimer = setTimeout(testAdvance, 1000);
    });
    box.append(b);
  });
  $("qBack").hidden = TS.pos === 0; $("qBack").textContent = "‹ Önceki soru";
  $("qNext").hidden = TS.ans[TS.pos] == null; $("qNext").textContent = TS.pos + 1 < n ? "Sonraki soru ›" : "Sonucumu göster ›";
  $("qNext").onclick = testAdvance;
}
function testAdvance() {
  clearTimeout(tsTimer);
  if (!TS || $("quiz").hidden || TS.ans[TS.pos] == null) return;
  if (++TS.pos < TS.t.qs.length) return renderTestQ();
  testResult();
}
function testBack() { clearTimeout(tsTimer); if (TS.pos > 0) { TS.pos--; renderTestQ(); } }
function testResult() {
  const t=TS.t, ranking=sirala(t,TS.ans), best=ranking[0], win=best.r;
  const order=ranking.map(x=>x.key), tied=best.score===ranking[1].score;
  const desc=best.reasons.slice(0,2).map(({i,target})=>t.axes[i]+" · "+target).join("  /  ");
  const [note,picture,source]=REHBER[t.id][best.key];
  const summary=note || (win.info ? "Bu benzetmeye ilham veren çalışma · "+win.info+"." : desc);
  sessionTests[t.id] = win.t;
  showOnly("result"); $("result").scrollTop = 0;
  $("result").style.setProperty("--sticker", `hsl(${t.h} 80% 64%)`);
  $("rEyebrow").textContent = `${t.em} ${t.name}`;
  $("rTitle").textContent = `${win.em} ${win.t}`;
  $("rDesc").textContent=summary+(tied?" Eşit puanlı sonuçlar alfabetik sırada.":"");
  const art = picture || questionPhoto("test-result", t.id, order[0]) ||
    (/^yeni[12]$/.test(order[0]) ? `images/beta29/${t.id}-${order[0]}.webp` : null);
  showQuestionResultPhoto(art);
  const portrait = $("result").querySelector(".question-result-photo");
  if (portrait) {
    portrait.dataset.testTitle = win.t;
    portrait.dataset.summary = summary;
    portrait.alt = win.t + " · Temsilî görsel";
  }
  const facts = $("rFacts"), rows = $("rRows"); facts.innerHTML = ""; rows.innerHTML = "";
  let reasonLabel;
  if(portrait){
    const label=el("small","temsil",picture.startsWith("images/profiller/")?"Yapay zekâyla hazırlanmış temsili görsel":"Temsilî görsel");
    reasonLabel=label;
    portrait.addEventListener("error",()=>label.remove(),{once:true});
  }
  facts.append(fact("Uyum puanı",trNum(best.score)+" / 100"),fact(tied?"Aynı puanda":"İkinci sırada",ranking[1].r.t,trNum(ranking[1].score)+" puan"));
  function panel(title,open=false){
    const li=el("li","analysis-row"),d=el("details");
    d.open=open;d.append(el("summary",null,title));li.append(d);rows.append(li);return d;
  }
  function link(parent,text,url){
    const a=el("a",null,text);a.referrerPolicy="no-referrer";a.href=url;a.target="_blank";a.rel="noopener noreferrer";parent.append(a);
  }
  function breakdown(d,item){
    for(const {i,choice,target,d:gap,weight} of item.reasons){
      const p=el("p");
      p.append(el("strong",null,t.axes[i]+" · "+trNum(Math.round((1-gap)*100))+" / 100"),el("br"),choice+" → "+target+" (ağırlık "+trNum(weight)+")");
      d.append(p);
    }
    if(t.city){
      const v=ILLER[item.r.t];
      const [cinema,lib,gdp,air]=YASAM[item.r.t];
      d.append(el('p',null,'2025 il verileri · '+trNum(cinema)+' sinema salonu · '+trNum(lib)+' halk kütüphanesi kullanımı · '+trNum(gdp)+' TL kişi başına GSYH · '+trNum(air)+' havalimanı yolcusu.'));
      d.append(el("p",null,"2026 hızlı tren ağı · "+(HIZLI_HAT.has(item.r.t)?"İl sınırından geçiyor.":"Bu il listede yok.")));
      const [salon,seyirci,oran,uyari]=SAHNE_VERI[item.r.t];
      d.append(el("p",null,"2024/25 sezonu · "+trNum(salon)+" tiyatro salonu · "+trNum(seyirci)+" seyirci."));
      d.append(el("p",null,"2025 işsizlik tahmini · %"+trNum(oran)+". "+(uyari?"TÜİK bu tahminin ihtiyatla kullanılmasını öneriyor. ":"")+"Bu bilgi puana katılmadı."));
      link(d,"MGM · "+item.r.t+" · "+v[9],v[8]);
    }
  }
  const reason=panel("Neden "+win.t+"?",true);
  reason.append(el("p",null,"En yakın olduğun iki özellik · "+desc));
  if(reasonLabel)reason.append(reasonLabel);
  const weak=best.reasons.at(-1);
  reason.append(el("p",null,weak.d>0?"En büyük fark “"+t.axes[weak.i]+"” ölçütünde.":"Tüm ölçütlerin bu profille örtüşüyor."));
  const next=ranking[1];
  const advantage=best.reasons.map(a=>{
    const b=next.reasons.find(x=>x.i===a.i);
    return {a,b,gain:(b.d-a.d)*a.weight};
  }).sort((a,b)=>b.gain-a.gain)[0];
  if(!tied && advantage.gain>0){
    const {a,b}=advantage;
    reason.prepend(el("p",null,"“"+t.axes[a.i]+"” tercihin ("+a.choice+") en çok fark yaratan ölçüt oldu. "+win.t+" için "+a.target+", "+next.r.t+" için "+b.target+"."));
  }
  breakdown(reason,best);
  const method=panel("Puanlama ve kaynaklar");
  if(source){
    const label=({sehir:"İlin kültür rehberi",osmanli:"Tarihî arka plan",muzik:"Müzik üzerine okuma",yesilcam:"Yeşilçam melodramları",mahalle:"Mahalle kültürü",efsane:"Halk anlatıları",tatil:"Gezi rehberi"})[t.id]||"Mutfak kültürü ve tarifler";
    link(method,label+" · "+new URL(source).hostname,source);
  }
  if(["mahalle","yesilcam","efsane"].includes(t.id))method.append(el("p",null,"Bu testteki roller için özgün sahneler yazdık. Kaynaklar kültürel bağlamı anlatır. Karakter özellikleri ve puanlar bizim yorumumuzdur."));
  if(t.id==="muzik")method.append(el("p",null,"Aynı türün farklı yorumları olabilir. Burada tür, yöresel tavır ve icra biçimlerini birer dinleme deneyimi olarak karşılaştırıyoruz."));
  if(["tatli","yemek","icecek"].includes(t.id))method.append(el("p",null,"Yöreye ve tarife göre malzeme, sunum ve kıvam değişebilir. Puanlar tipik bir sunum için verildi."));
  method.append(el("p",null,"Bu bir eğlence testi. Puan, olasılık veya kişilik ölçümü değildir. Her ölçütte hedefle sonuç arasındaki fark büyüdükçe 100 üzerinden puan düşer. Ağırlıklı ortalama alınır. Önceliğin varsa ağırlığı iki katına çıkar."));
  if(t.city){
    method.append(el("p",null,"Sinema, tiyatro, kütüphane, ekonomi, hava ulaşımı ve hızlı tren ölçütlerinin her biri 1 ağırlığındadır. “Fark etmez” yanıtı o ölçütü hesap dışı bırakır. Başlangıç ağırlıkları nüfus 3, kıyı 2, yaz ve kış sıcaklıkları 1,5’ar, yağışlı günler 1’er, bahar sıcaklıkları 0,5’er puandır. İl nüfusu 2025 yıl sonuna aittir. Nüfus farkı oransal (logaritmik), hava değerleri sayısal aralığa göre hesaplanır. Temmuz sıcaklığı ortalama en yüksek, diğerleri aylık ortalamadır. Ölçüm dönemleri değişir. Kıyı il sınırına göredir. İl nüfusu mahalle kalabalığını, merkez ölçümleri tüm ilçeleri göstermez."));
    method.append(el('p',null,'Nüfus ve ekonomik veriler 2025 yılına, tiyatro 2024/25 sezonuna aittir. İl tabloları TÜİK verilerini derleyen Veri Atlası üzerinden alındı. Sinema salonu sayısı kültürel seçeneklerin, kütüphane kullanımı ortak alanların yalnızca bir yönünü gösterir. Kullanım sayısı tekil kişi sayısı değildir. GSYH üretimi ölçer. Hava trafiği şehir içi ulaşımı ölçmez. Çukurova Mersin, Ordu-Giresun Ordu, Rize-Artvin Rize, Zafer Kütahya sınırlarında sayıldı.'));
    for(const [label,url] of [
      ['Kültür · Sinema','https://veriatlasi.com/kultur-sanat/sinema-salonu-sayisi'],
      ['Sosyal alan · Halk kütüphaneleri','https://veriatlasi.com/kultur-sanat/halk-kutuphanesi-kullanici-sayisi'],
      ['Ekonomi · Kişi başına GSYH','https://veriatlasi.com/ekonomi/en-zengin-iller'],
      ['Tiyatro salonları','https://veriatlasi.com/kultur-sanat/tiyatro-salonu-sayisi'],
      ['Tiyatro seyircisi','https://veriatlasi.com/kultur-sanat/tiyatro-seyirci-sayisi'],
      ['İşsizlik · İl tahminleri','https://veriatlasi.com/isgucu/issizligin-en-yuksek-oldugu-iller'],
      ['UAB · Hızlı tren ağı','https://sgb.uab.gov.tr/haberler/turkiye-16-yil-once-yuksek-hizli-trenle-tanisti'],
      ['UAB · 2026 Trakya hattı','https://ipa.uab.gov.tr/haberler/halkali-kapikule-demiryolu-hatti-nin-cerkezkoy-kapikule-kesimi-resmen-hizmete-acildi20261009'],
      ['DHMİ · Hava ulaşımı','https://dhmi.gov.tr/Lists/Istatislikler/Attachments/429/YOLCU.pdf']
    ]){
      link(method,label,url);method.append(el("br"));
    }
    link(method,"TÜİK · ADNKS 2025","https://veriportali.tuik.gov.tr/tr/press/53899");
    method.append(el("p",null,"Veriler resmî, hangi ölçütün kaç puan getireceği editoryal bir seçimdir."));
  }else{
    method.append(el("p",null,"Her ölçütte üç cevabın ortalamasını, 0–3 ölçeğindeki editoryal profille karşılaştırıyoruz. Bir basamak fark o ölçütte yaklaşık 33 puan düşürür. Okun sağında profilin ilk sorudaki karşılığı var."));
    if(t.id==="osmanli"){
      method.append(el("p",null,"Benzetme eser ve görevlerden esinlenir. Tarihî kişilere ait ölçülmüş özellikler yoktur."));
      link(method,"TDV · İslâm Ansiklopedisi","https://islamansiklopedisi.org.tr/");
    }
    if(t.id==="tatil")link(method,"Yerleri keşfet · GoTürkiye","https://goturkiye.com/");
    if(t.id==="efsane")link(method,"UNESCO · Karagöz","https://ich.unesco.org/en/RL/karagz-00180");
  }
  ranking.forEach((item,i)=>{
    if(i===0||(i>4&&item.score!==best.score&&i!==ranking.length-1))return;
    const d=panel((item.score===best.score?"Eşit":i===ranking.length-1?"En uzak":(i+1)+".")+" · "+item.r.t+" · "+trNum(item.score));
    breakdown(d,item);
  });
  $("rExtra").hidden = true;
  lastText = `O mu, bu mu? “${t.name}” testinin sonucu: ${win.t}! ${summary}\nSen de dene: ${location.origin}\n${HANDLE()}`;
  $("again").textContent = "Testi tekrar çöz ›"; againFn = () => playTest(t);

  storyCard({ kicker: `${t.em} ${t.name}`, title: win.t, sub: summary, h: t.h });
}

/* ---------- Ortak: geri düğmesi ve çıkış ---------- */
$("qBack").addEventListener("click", () => {
  if ($("quiz").hidden) return;
  if (BR && $("quiz").classList.contains("vsmode")) return bracketBack();
  if (TS && !P && !S) return testBack();
});
const _quizPlain = quizPlain;
quizPlain = function () {
  _quizPlain();
  resetTestQuestionArt();
  $("quiz").classList.remove("vsmode"); $("qOpts").classList.remove("vs");
  $("qExit").textContent = "‹ Çık";
  const rail = $("brStage"), restart = $("brRestart");
  if (rail) rail.hidden = true;
  if (restart) restart.hidden = true;
};
$("qExit").addEventListener("click", () => {
  clearTimeout(brTimer); clearTimeout(tsTimer);
  if (BR && BR.saved) {
    const cards = Array.from($("brackets").querySelectorAll("[data-bracket-id]"));
    const visibleId = BRACKETS.find(b => b.classicId === BR.b.id)?.id || BR.b.id;
    const returnTo = cards.find(card => card.dataset.bracketId === visibleId);
    if (returnTo) returnTo.focus();
  }
  BR = null; TS = null;
});

/* ---------- Ana sayfa ---------- */
function organizeBracketHome() {
  const former = $("hizli-secim"), hub = $("turnuvalar");
  if (!former || !hub) return;
  const credits = former.querySelector(".photo-credits");
  if (credits) hub.append(credits);
  former.hidden = true;
  former.parentElement.classList.add("turnuva-hub-only");
}
function jumpToBracketHubForLegacyLink() {
  if (["#hizli-secim", "#hizli-baslik"].includes(location.hash) && !$("home").hidden) $("turnuvalar")?.scrollIntoView();
}
function renderGames() {
  const tr = lsGet("omubumu-tr", {}), ts = sessionTests;
  const bx = $("brackets"), tx = $("tests"); if (!bx || !tx) return;
  bx.innerHTML = ""; tx.innerHTML = "";
  organizeBracketHome();
  const byId = new Map(BRACKETS.map(b => [b.id, b]));
  const known = new Set(BRACKET_GROUPS.flatMap(g => g[1]));
  const groups = BRACKET_GROUPS.concat([["Diğer turnuvalar", BRACKETS.filter(b => !known.has(b.id)).map(b => b.id)]]);
  const withProgress = draft => draft && (draft.picks.length || draft.waiting != null);
  function bracketTile(b, classicName = null) {
    const last = (tr[b.id] || []).slice(-1)[0], size = bracketSize(b.list.length);
    const draft = readBracketDraft(b);
    const classic = BRACKET_CLASSICS.find(c => c.id === b.classicId);
    const classicDraft = classic && readBracketDraft(classic);
    const current = withProgress(draft) ? b : withProgress(classicDraft) ? classic : b;
    const progress = current === b ? draft : classicDraft;
    const sub = withProgress(progress)
      ? `${current === classic ? "Klasik kadroya devam et" : "Devam et"} · ${progress.picks.length}/${current.list.length - 1} eşleşme`
      : `${size} aday · ${size - 1} eşleşme${last ? ` · Son şampiyon: ${last}` : ""}`;
    const card = tile({ h: b.h, em: b.em, name: classicName || b.name, sub, art: b.list.map(o => bracketPhoto(b, o.x)).filter(Boolean).slice(0, 2), go: () => playBracket(current) });
    card.dataset.bracketId = b.id;
    return card;
  }
  groups.forEach(([name, ids]) => {
    const entries = ids.map(id => byId.get(id)).filter(Boolean);
    if (!entries.length) return;
    const group = el("div", "br-group"), cards = el("div", "br-group-cards");
    group.append(el("h3", null, name), cards);
    entries.forEach(b => cards.append(bracketTile(b)));
    bx.append(group);
  });
  if (BRACKET_CLASSICS.length) {
    const old = el("details", "ed-directory-details br-archive"), cards = el("div", "br-group-cards");
    const summary = el("summary", null, "Klasik kadrolar ve eski kayıtlar");
    const indicator = el("span"); indicator.setAttribute("aria-hidden", "true"); summary.append(indicator);
    old.append(summary, el("p", "secnote", "Klasik kadrolardaki yarım turlar ve şampiyonlar burada korunur."), cards);
    BRACKET_CLASSICS.forEach(b => cards.append(bracketTile(b, `${b.classicFor} · Klasik`)));
    bx.append(old);
  }
  TESTS.forEach(t => {
    const last = ts[t.id];
    tx.append(tile({ h: t.h, em: t.em, name: t.name, art: [`images/testler/${t.id}-01.webp`], sub: last ? `Sonucun: ${last}` : `${t.qs.length} soru · ${Object.keys(t.results).length} sonuç`, go: () => playTest(t) }));
  });
  $("brCount").textContent = `${BRACKETS.length} turnuva`;
  $("tsCount").textContent = `${TESTS.length} test`;
}
renderGames();
if (document.readyState === "complete") requestAnimationFrame(jumpToBracketHubForLegacyLink);
else window.addEventListener("load", jumpToBracketHubForLegacyLink, { once: true });
window.addEventListener("hashchange", jumpToBracketHubForLegacyLink);
