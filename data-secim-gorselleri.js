/* tools/compile-question-art.py ile kaynakları kayıtlı ve doğrulanmış seçimlerden üretilir. */
const QUESTION_PHOTOS = new Map([
  [["quick", "qmeyve", "Elma"], "images/secimler/qmeyve/elma.webp"],
  [["quick", "qmeyve", "Muz"], "images/secimler/qmeyve/muz.webp"],
  [["quick", "qmeyve", "Çilek"], "images/secimler/qmeyve/cilek.webp"],
  [["quick", "qmeyve", "Karpuz"], "images/secimler/qmeyve/karpuz.webp"],
  [["quick", "qmeyve", "Kiraz"], "images/secimler/qmeyve/kiraz.webp"],
  [["quick", "qmeyve", "Şeftali"], "images/secimler/qmeyve/seftali.webp"],
  [["quick", "qmeyve", "Portakal"], "images/secimler/qmeyve/portakal.webp"],
  [["quick", "qmeyve", "Üzüm"], "images/secimler/qmeyve/uzum.webp"],
  [["quick", "qmeyve", "Armut"], "images/secimler/qmeyve/armut.webp"],
  [["quick", "qmeyve", "Kivi"], "images/secimler/qmeyve/kivi.webp"],
  [["quick", "qmeyve", "Ananas"], "images/secimler/qmeyve/ananas.webp"],
  [["quick", "qmeyve", "Mango"], "images/secimler/qmeyve/mango.webp"],
  [["quick", "qmeyve", "Kavun"], "images/secimler/qmeyve/kavun.webp"],
  [["quick", "qmeyve", "Limon"], "images/secimler/qmeyve/limon.webp"],
  [["quick", "qmeyve", "Yaban mersini"], "images/secimler/qmeyve/yaban-mersini.webp"],
  [["quick", "qmeyve", "Hindistan cevizi"], "images/secimler/qmeyve/hindistan-cevizi.webp"],
  [["quick", "qhayvan", "Kedi"], "images/secimler/qhayvan/kedi.webp"],
  [["quick", "qhayvan", "Köpek"], "images/secimler/qhayvan/kopek.webp"],
  [["quick", "qhayvan", "At"], "images/secimler/qhayvan/at.webp"],
  [["quick", "qhayvan", "Tavşan"], "images/secimler/qhayvan/tavsan.webp"],
  [["quick", "qhayvan", "Papağan"], "images/secimler/qhayvan/papagan.webp"],
  [["quick", "qhayvan", "Yunus"], "images/secimler/qhayvan/yunus.webp"],
  [["quick", "qhayvan", "Panda"], "images/secimler/qhayvan/panda.webp"],
  [["quick", "qhayvan", "Aslan"], "images/secimler/qhayvan/aslan.webp"],
  [["quick", "qhayvan", "Kaplan"], "images/secimler/qhayvan/kaplan.webp"],
  [["quick", "qhayvan", "Fil"], "images/secimler/qhayvan/fil.webp"],
  [["quick", "qhayvan", "Zürafa"], "images/secimler/qhayvan/zurafa.webp"],
  [["quick", "qhayvan", "Penguen"], "images/secimler/qhayvan/penguen.webp"],
  [["quick", "qhayvan", "Koala"], "images/secimler/qhayvan/koala.webp"],
  [["quick", "qhayvan", "Baykuş"], "images/secimler/qhayvan/baykus.webp"],
  [["quick", "qhayvan", "Kaplumbağa"], "images/secimler/qhayvan/kaplumbaga.webp"],
  [["quick", "qhayvan", "Tilki"], "images/secimler/qhayvan/tilki.webp"],
  [["quick", "qtrsehir", "İstanbul"], "images/secimler/qtrsehir/istanbul.webp"],
  [["quick", "qtrsehir", "Ankara"], "images/secimler/qtrsehir/ankara.webp"],
  [["quick", "qtrsehir", "İzmir"], "images/secimler/qtrsehir/izmir.webp"],
  [["quick", "qtrsehir", "Antalya"], "images/secimler/qtrsehir/antalya.webp"],
  [["quick", "qtrsehir", "Bursa"], "images/secimler/qtrsehir/bursa.webp"],
  [["quick", "qtrsehir", "Trabzon"], "images/secimler/qtrsehir/trabzon.webp"],
  [["quick", "qtrsehir", "Mardin"], "images/secimler/qtrsehir/mardin.webp"],
  [["quick", "qtrsehir", "Gaziantep"], "images/secimler/qtrsehir/gaziantep.webp"],
  [["quick", "qtrsehir", "Eskişehir"], "images/secimler/qtrsehir/eskisehir.webp"],
  [["quick", "qtrsehir", "Muğla"], "images/secimler/qtrsehir/mugla.webp"],
  [["quick", "qtrsehir", "Nevşehir"], "images/secimler/qtrsehir/nevsehir.webp"],
  [["quick", "qtrsehir", "Rize"], "images/secimler/qtrsehir/rize.webp"],
  [["quick", "qtrsehir", "Çanakkale"], "images/secimler/qtrsehir/canakkale.webp"],
  [["quick", "qtrsehir", "Şanlıurfa"], "images/secimler/qtrsehir/sanliurfa.webp"],
  [["quick", "qtrsehir", "Kars"], "images/secimler/qtrsehir/kars.webp"],
  [["quick", "qtrsehir", "Konya"], "images/secimler/qtrsehir/konya.webp"],
  [["quick", "qtatil", "Deniz tatili"], "images/secimler/qtatil/deniz-tatili.webp"],
  [["quick", "qtatil", "Kayak tatili"], "images/secimler/qtatil/kayak-tatili.webp"],
  [["quick", "qtatil", "Kamp"], "images/secimler/qtatil/kamp.webp"],
  [["quick", "qtatil", "Karavan"], "images/secimler/qtatil/karavan.webp"],
  [["quick", "qtatil", "Şehir turu"], "images/secimler/qtatil/sehir-turu.webp"],
  [["quick", "qtatil", "Gemi turu"], "images/secimler/qtatil/gemi-turu.webp"],
  [["quick", "qtatil", "Yayla"], "images/secimler/qtatil/yayla.webp"],
  [["quick", "qtatil", "Kültür turu"], "images/secimler/qtatil/kultur-turu.webp"],
  [["quick", "qtatil", "Doğa yürüyüşü"], "images/secimler/qtatil/doga-yuruyusu.webp"],
  [["quick", "qtatil", "Termal"], "images/secimler/qtatil/termal.webp"],
  [["quick", "qtatil", "Köy tatili"], "images/secimler/qtatil/koy-tatili.webp"],
  [["quick", "qtatil", "Ada tatili"], "images/secimler/qtatil/ada-tatili.webp"],
  [["quick", "qtatil", "Safari"], "images/secimler/qtatil/safari.webp"],
  [["quick", "qtatil", "Festival"], "images/secimler/qtatil/festival.webp"],
  [["quick", "qtatil", "Tren yolculuğu"], "images/secimler/qtatil/tren-yolculugu.webp"],
  [["quick", "qtatil", "Evde tatil"], "images/secimler/qtatil/evde-tatil.webp"],
  [["bracket", "sehir", "İstanbul"], "images/secimler/qtrsehir/istanbul.webp"],
  [["bracket", "sehir", "Ankara"], "images/secimler/qtrsehir/ankara.webp"],
  [["bracket", "sehir", "İzmir"], "images/secimler/qtrsehir/izmir.webp"],
  [["bracket", "sehir", "Antalya"], "images/secimler/qtrsehir/antalya.webp"],
  [["bracket", "sehir", "Bursa"], "images/secimler/qtrsehir/bursa.webp"],
  [["bracket", "sehir", "Trabzon"], "images/secimler/qtrsehir/trabzon.webp"],
  [["bracket", "sehir", "Mardin"], "images/secimler/qtrsehir/mardin.webp"],
  [["bracket", "sehir", "Gaziantep"], "images/secimler/qtrsehir/gaziantep.webp"],
  [["bracket", "sehir", "Eskişehir"], "images/secimler/qtrsehir/eskisehir.webp"],
  [["bracket", "sehir", "Muğla"], "images/secimler/qtrsehir/mugla.webp"],
  [["bracket", "sehir", "Nevşehir"], "images/secimler/qtrsehir/nevsehir.webp"],
  [["bracket", "sehir", "Rize"], "images/secimler/qtrsehir/rize.webp"],
  [["bracket", "sehir", "Çanakkale"], "images/secimler/qtrsehir/canakkale.webp"],
  [["bracket", "sehir", "Şanlıurfa"], "images/secimler/qtrsehir/sanliurfa.webp"],
  [["bracket", "sehir", "Kars"], "images/secimler/qtrsehir/kars.webp"],
  [["bracket", "sehir", "Konya"], "images/secimler/qtrsehir/konya.webp"],
  [["test-result", "sehir", "istanbul"], "images/secimler/qtrsehir/istanbul.webp"],
  [["test-result", "sehir", "izmir"], "images/secimler/qtrsehir/izmir.webp"],
  [["test-result", "sehir", "ankara"], "images/secimler/qtrsehir/ankara.webp"],
  [["test-result", "sehir", "trabzon"], "images/secimler/qtrsehir/trabzon.webp"],
  [["test-result", "sehir", "mardin"], "images/secimler/qtrsehir/mardin.webp"],
  [["test-result", "sehir", "antalya"], "images/secimler/qtrsehir/antalya.webp"],
  [["pack", "genel", "Türkiye'de en çok gitmek istediğin şehir", "İstanbul"], "images/secimler/qtrsehir/istanbul.webp"],
  [["pack", "genel", "Türkiye'de en çok gitmek istediğin şehir", "İzmir"], "images/secimler/qtrsehir/izmir.webp"],
  [["pack", "genel", "Türkiye'de en çok gitmek istediğin şehir", "Nevşehir"], "images/secimler/qtrsehir/nevsehir.webp"],
  [["pack", "genel", "Türkiye'de en çok gitmek istediğin şehir", "Antalya"], "images/secimler/qtrsehir/antalya.webp"],
  [["pack", "genel", "Türkiye'de en çok gitmek istediğin şehir", "Rize"], "images/secimler/qtrsehir/rize.webp"],
  [["pack", "genel", "Türkiye'de en çok gitmek istediğin şehir", "Mardin"], "images/secimler/qtrsehir/mardin.webp"],
  [["pack", "genel", "En sevdiğin meyve", "Karpuz"], "images/secimler/qmeyve/karpuz.webp"],
  [["pack", "genel", "En sevdiğin meyve", "Çilek"], "images/secimler/qmeyve/cilek.webp"],
  [["pack", "genel", "En sevdiğin meyve", "Muz"], "images/secimler/qmeyve/muz.webp"],
  [["pack", "genel", "En sevdiğin meyve", "Kiraz"], "images/secimler/qmeyve/kiraz.webp"],
  [["pack", "genel", "En sevdiğin meyve", "Mandalina"], "images/secimler/pack_ek/mandalina.webp"],
  [["pack", "genel", "En sevdiğin meyve", "Şeftali"], "images/secimler/qmeyve/seftali.webp"],
].map(([key, path]) => [JSON.stringify(key), path]));
function questionPhoto(...key) {
  return QUESTION_PHOTOS.get(JSON.stringify(key));
}
function appendQuestionChoice(button, choice, photo) {
  if (!photo) { button.append(el("span", null, choice.e), choice.x); return; }
  button.classList.add("with-choice-photo");
  const thumb = el("span", "choice-thumb"), img = el("img");
  thumb.setAttribute("aria-hidden", "true");
  const icon = el("span", "photo-alt-icon", choice.e);
  img.alt = ""; img.width = 96; img.height = 72; img.decoding = "async";
  img.addEventListener("error", () => { img.remove(); thumb.classList.add("photo-unavailable"); }, { once: true });
  img.src = photo;
  thumb.append(img, icon);
  button.append(thumb, choice.x);
}
function showQuestionResultPhoto(photo) {
  const old = document.querySelector(".question-result-photo");
  if (old) old.remove();
  if (!photo) return;
  const img = el("img", "question-result-photo");
  img.alt = ""; img.width = 768; img.height = 576; img.decoding = "async";
  img.addEventListener("error", () => img.remove(), { once: true });
  img.src = photo;
  $("rDesc").after(img);
}
