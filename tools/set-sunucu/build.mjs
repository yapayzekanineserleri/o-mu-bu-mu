// Önizleme Worker'ını derler: set/ sayfalarını worker.js içine gömer ve dist/worker.js yazar.
// Depo kökünde:  node tools/set-sunucu/build.mjs
import fs from 'node:fs';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };
const files = {};
for (const name of fs.readdirSync('set')) {
  const ext = name.slice(name.lastIndexOf('.'));
  if (types[ext]) files['/set/' + name] = [types[ext], fs.readFileSync('set/' + name, 'utf8')];
}
const src = fs.readFileSync('tools/set-sunucu/worker.js', 'utf8').replace("typeof __FILES__ !== 'undefined' ? __FILES__ : {}", JSON.stringify(files));
fs.mkdirSync('tools/set-sunucu/dist', { recursive: true });
fs.writeFileSync('tools/set-sunucu/dist/worker.js', src);
console.log('dist/worker.js', Object.keys(files).join(' '), Math.round(src.length / 1024) + ' KB');
