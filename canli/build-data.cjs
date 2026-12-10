// Canlı Oda soru verisi: ana sitedeki anket ve Hızlı Seçim kaynaklarından canli/questions.json üretir.
// Depo kökünde çalıştır:  node canli/build-data.cjs
// Yeni soru ya da görsel eklendiğinde tekrar çalıştırılmalı; sunucu (Worker) bu dosyaya bağlı değildir.
const fs = require('node:fs'), vm = require('node:vm'), crypto = require('node:crypto');
const get = p => fs.readFileSync(p, 'utf8');
const home = get('index.html'), files = ['data-anket.js', 'data-hizli.js', 'data-secim-gorselleri.js'];
const begin = home.indexOf('const STORY_PHOTOS =');
const end = home.indexOf('const ALL = ', begin);
if (begin < 0 || end < 0) throw Error('Ana soru kaynağı değişmiş: index.html içinde STORY_PHOTOS / ALL bulunamadı.');
const source = files.map(get).join('\n') + '\n' + home.slice(begin, end);
const { CATS, QUICK, questionPhoto, opt } = vm.runInNewContext(source + '\n({CATS,QUICK,questionPhoto,opt})');

const questions = Object.create(null), labels = Object.create(null), banks = Object.create(null);
const konular = [], hizli = [];
for (const c of CATS) {
  labels[c.id] = c.name; konular.push(c.id);
  banks[c.id] = c.qs.map(q => { questions[q.id] = [q.t, q.a.x, q.b.x, q.photos || null, [q.a.e, q.b.e]]; return q.id; });
}
for (const c of QUICK) {
  labels[c.id] = c.name; hizli.push(c.id);
  const ids = [], choices = c.items.split(/,(?! )/).map(opt);
  for (let i = 0; i < choices.length; i++) for (let j = i + 1; j < choices.length; j++) {
    const id = c.id + '_' + i + '_' + j, a = choices[i], b = choices[j];
    const pa = questionPhoto('quick', c.id, a.x), pb = questionPhoto('quick', c.id, b.x);
    questions[id] = [c.head, a.x, b.x, pa && pb ? [pa, pb] : null, [a.e, b.e]];
    ids.push(id);
  }
  banks[c.id] = ids;
}
const all = Object.values(banks).flat();
if (!all.length || new Set(all).size !== all.length) throw Error('Soru kimlikleri boş ya da tekrar ediyor.');
for (const id of all) if (!/^[a-z0-9_]{1,48}$/.test(id)) throw Error('Beklenmeyen soru kimliği: ' + id);
// Sürüm yalnızca soru kimliklerinden hesaplanır: görsel ya da yazım düzeltmesi açık odaları bozmaz.
const version = crypto.createHash('sha256').update(JSON.stringify(banks)).digest('hex').slice(0, 16);
fs.writeFileSync('canli/questions.json', JSON.stringify({ version, groups: { konular, hizli }, labels, banks, questions }));
console.log('canli/questions.json', version, '· konu anketi', konular.reduce((n, k) => n + banks[k].length, 0), '· hızlı seçim', hizli.reduce((n, k) => n + banks[k].length, 0));
