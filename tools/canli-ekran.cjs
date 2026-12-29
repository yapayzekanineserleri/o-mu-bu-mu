// Yayındaki yzeanket.com'u telefon ve bilgisayar boyutunda açar, ekran görüntüsü alır (yalnızca önizleme dalında çalışır).
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  fs.mkdirSync('oneri/_ekran/canli', { recursive: true });
  const b = await chromium.launch(); const log = [];
  for (const [ad, vp] of [['telefon', { width: 390, height: 844 }], ['bilgisayar', { width: 1366, height: 900 }]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: ad === 'telefon' ? 2 : 1 });
    const p = await ctx.newPage(); const hata = [];
    p.on('pageerror', e => hata.push(e.message)); p.on('console', m => m.type() === 'error' && hata.push(m.text()));
    const cek = (n, tam) => p.screenshot({ path: `oneri/_ekran/canli/${ad}-${n}.jpg`, type: 'jpeg', quality: 70, fullPage: !!tam });
    await p.goto('https://yzeanket.com/?t=' + Date.now()); await p.waitForTimeout(3000); await cek('1-site-ana');
    log.push(ad + ' kapılar: ' + (await p.locator('.gate-panel:visible strong').allTextContents()).map(s => s.trim()).join(' | '));
    await p.locator('.gate-film').click(); await p.waitForTimeout(3500); log.push(ad + ' adres: ' + p.url()); await cek('2-ne-izlesem', true);
    log.push(ad + ' önizleme notu var mı: ' + (await p.getByText('Bu önizlemede oy gönderilmez').count()));
    await p.goto('https://yzeanket.com/oneri/#konu/gerilim'); await p.waitForTimeout(3000);
    await p.locator('.kart-ac').first().click(); await p.waitForTimeout(2000); await cek('3-ayrinti');
    log.push(ad + ' puan düğmeleri açık: ' + (await p.locator('.puanla button:enabled').count()));
    await p.goto('https://yzeanket.com/oneri/#duello'); await p.waitForTimeout(3000); await cek('4-duello');
    log.push(ad + ' hatalar: ' + JSON.stringify(hata));
    await ctx.close();
  }
  await b.close(); fs.writeFileSync('oneri/_ekran/canli/log.txt', log.join('\n') + '\n');
})();
