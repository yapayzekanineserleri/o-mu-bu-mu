/* Nonessential case panels load only after an explicit click. */
(() => {
  const ranks = document.getElementById("case-ranks");
  const account = document.getElementById("case-account");
  if (!ranks || !account) return;
  let requestedRanks = false, requestedAccount = false;
  ranks.addEventListener("toggle", async () => {
    if (!ranks.open || requestedRanks) return;
    requestedRanks = true;
    const top = document.getElementById("case-lb-top");
    const list = document.getElementById("case-lb-list");
    try {
      const r = await fetch("https://dosya-acik-api.yapayzekanineserleri.workers.dev/siralama?lig=caylak");
      if (!r.ok) throw new Error("Sıralama alınamadı");
      const data = await r.json();
      const entries = Array.isArray(data.liste) ? data.liste.slice(0, 3) : [];
      const label = (entry, index) => `${index + 1}. ${entry.ad} · ${entry.puan} puan`;
      top.textContent = entries[0] ? label(entries[0], 0) : "Henüz sonuç yok.";
      list.replaceChildren();
      entries.slice(1).forEach((entry, index) => {
        if (index) list.append(document.createElement("br"));
        list.append(document.createTextNode(label(entry, index + 1)));
      });
    } catch {
      top.textContent = "Sıralama şu an görüntülenemiyor.";
      requestedRanks = false;
    }
  });
  account.addEventListener("toggle", () => {
    if (!account.open || requestedAccount) return;
    requestedAccount = true;
    const box = document.getElementById("case-hesap");
    box.textContent = "Hesap seçenekleri yükleniyor…";
    const script = document.createElement("script");
    script.src = "dosya-acik/giris.js?v=1";
    script.onerror = () => {
      box.textContent = "Hesap seçenekleri açılmadı. Bu alanı kapatıp yeniden deneyebilirsin.";
      script.remove();
      requestedAccount = false;
    };
    document.head.append(script);
  });
})();
