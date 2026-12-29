// Yayındaki yzeanket.com'u telefon ve bilgisayar boyutunda açar, ekran görüntüsü alır (yalnızca önizleme dalında çalışır).
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  fs.mkdirSync('oneri/_ekran/canli', { recursive: true });
  const b = await chromium.launch(); const log = [];
  for (const [ad, vp] of [['telefon', { width: 390, height: 844 }], ['bilgisayar', { width: 1366, height: 900 }]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: ad === 'telefon' ? 2 : 1 });
    const p = await ctx.newPage(); p.setDefaultTimeout(10000); const hata = [];
    p.on('pageerror', e => hata.push(e.message)); p.on('console', m => m.type() === 'error' && hata.push(m.text()));
    const cek = (n, tam) => p.screenshot({ path: `oneri/_ekran/canli/${ad}-${n}.jpg`, type: 'jpeg', quality: 70, fullPage: !!tam });
    const git = async (h, ms = 3500) => { await p.goto('https://yzeanket.com/oneri/' + h); await p.waitForTimeout(ms); };
    const adim = async (n, f) => { try { await f(); } catch (e) { log.push(ad + ' ' + n + ' HATA: ' + String(e.message).split('\n')[0]); } };
    await adim('site ana', async () => {
      await p.goto('https://yzeanket.com/?t=' + Date.now()); await p.waitForTimeout(3500); await cek('01-site-ana');
      log.push(ad + ' kapılar: ' + (await p.locator('.gate-panel:visible strong').allTextContents()).map(s => s.trim()).join(' | '));
      await p.locator('.gate-film').click(); await p.waitForTimeout(4000); log.push(ad + ' Ne izlesem kapısı: ' + p.url());
    });
    await adim('ne izlesem', async () => { await git('', 6000); await cek('02-ne-izlesem'); await cek('03-ne-izlesem-tam', true);
      log.push(ad + ' sayaç: ' + (await p.locator('.kucuk-not').allTextContents()).filter(s => /film ve dizi/.test(s)).join(' '));
      log.push(ad + ' alt bilgi: ' + (await p.locator('footer').textContent()).replace(/\s+/g, ' ').slice(0, 260)); });
    await adim('konular', async () => { await git('#konu/gerilim'); await cek('04-konu-gerilim');
      log.push(ad + ' gerilim ilk: ' + (await p.locator('.kart h3').allTextContents()).slice(0, 6).join(', ')); });
    await adim('arama', async () => { await git('#konular'); await p.locator('input[type=search]').first().fill('ezel'); await p.waitForTimeout(800); await cek('05-arama');
      log.push(ad + ' arama ezel: ' + (await p.locator('.kart h3').allTextContents()).slice(0, 4).join(', ')); });
    await adim('ayrıntı', async () => { await git('#konu/gerilim'); await p.locator('.kart-ac').first().click(); await p.waitForTimeout(2500); await cek('06-ayrinti');
      log.push(ad + ' puan düğmeleri açık: ' + (await p.locator('.puanla button:enabled').count())); await p.keyboard.press('Escape'); });
    await adim('sahne', async () => { await git('#sahne'); await cek('07-sahne'); await p.locator('button.still').first().click(); await p.waitForTimeout(1500); await cek('08-sahne-sonuc');
      log.push(ad + ' sahne sonuç: ' + (await p.locator('.oneri h3').allTextContents()).join(', ')); });
    await adim('platform', async () => { await git('#yayin', 5000); await cek('09-platformlar'); });
    await adim('test', async () => { await git('#test'); for (let i = 0; i < 12; i++) { const s = p.locator('.sik'); if (!(await s.count())) break; await s.first().click(); await p.waitForTimeout(150); }
      await p.waitForTimeout(2000); await cek('10-test-sonuc'); log.push(ad + ' test sonuç: ' + (await p.locator('.oneri h3').allTextContents()).join(', ')); });
    await adim('düello', async () => { await git('#duello', 5000); await cek('11-duello'); });
    await adim('tahmin', async () => { await git('#tahmin', 5000); await cek('12-tahmin'); });
    log.push(ad + ' hatalar: ' + JSON.stringify(hata.filter(h => !/cloudflareinsights/.test(h))));
    await ctx.close();
  }
  await b.close(); fs.writeFileSync('oneri/_ekran/canli/log.txt', log.join('\n') + '\n'); console.log(log.join('\n'));
})();
