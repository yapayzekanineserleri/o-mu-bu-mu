const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const repo = path.join(__dirname, "..");
const read = name => readFileSync(path.join(repo, name), "utf8");
const app = read("app2.js");
const source = read("data-hikaye.js");
const graphCode = app.slice(app.indexOf("function parseStoryGraph"), app.indexOf("let S = null;"));
const ctx = vm.runInNewContext(source + "\n" + graphCode + "\n({ STORIES, parseStoryGraph, getStoryBeat, getStoryEnding })");
assert.equal(ctx.STORIES.length, 30);
assert.equal(new Set(ctx.STORIES.map(s => s.id)).size, ctx.STORIES.length);
const keys = new Set();
let routes = 0, transitions = 0, contrastAtSameCount = 0;
for (const s of ctx.STORIES) {
  assert.equal(s.scenes.length, 4, s.id);
  assert.equal(s.ends.length, 3, s.id);
  assert.equal(new Set(s.ends.map(e => e.x)).size, 3, s.id);
  assert.equal(s.pivotal.length, 2, s.id);
  assert.equal(new Set(s.pivotal).size, 2, s.id);
  assert(s.pivotal.every(n => n >= 0 && n < 4), s.id);
  for (const [i, sc] of s.scenes.entries()) {
    assert(sc.text);
    assert.equal(sc.opts.length, 2);
    assert.equal(sc.opts.filter(o => o.bold).length, 1);
    if (i < 3) {
      assert(sc.opts.every(o => o.next));
      assert.notEqual(sc.opts[0].next, sc.opts[1].next);
      transitions += 2;
    } else assert(sc.opts.every(o => !o.next));
    for (const [j, o] of sc.opts.entries()) {
      assert(o.label && o.out);
      assert.equal(o.key, `${s.id}-${i + 1}-${"ab"[j]}`);
      assert(!keys.has(o.key)); keys.add(o.key);
    }
  }
  const endings = new Set(), scoreMap = new Map();
  for (let mask = 0; mask < 16; mask++) {
    const picks = [];
    for (let i = 0; i < s.scenes.length; i++) {
      const beat = ctx.getStoryBeat(s, picks, i);
      assert.equal(beat.scene, s.scenes[i]);
      assert.equal(beat.incoming, i > 0 ? picks[i - 1] : null);
      if (i > 0) {
        const alternate = s.scenes[i - 1].opts.find(o => o !== picks[i - 1]);
        assert.notEqual(beat.incoming.next, ctx.getStoryBeat(s, [...picks.slice(0, -1), alternate], i).incoming.next);
      }
      picks.push(beat.scene.opts[(mask >> i) & 1]);
    }
    const end = ctx.getStoryEnding(s, picks);
    endings.add(end);
    const score = picks.filter(o => o.bold).length;
    if (!scoreMap.has(score)) scoreMap.set(score, new Set());
    scoreMap.get(score).add(end);
    routes++;
  }
  assert.equal(endings.size, 3, s.id);
  assert([...scoreMap.values()].some(ends => ends.size > 1), s.id);
  contrastAtSameCount++;
}
assert.equal(keys.size, 240);
assert.equal(transitions, 180);
assert.equal(routes, 480);
assert.equal(contrastAtSameCount, 30);

// Verify that the editor's serialization does not erase the decision-specific transitions or ending gates.
const admin = read("admin.html");
const part = (start, end) => admin.slice(admin.indexOf(start), admin.indexOf(end, admin.indexOf(start)));
const serializer = part("const st = D.stories.map", '  const TURNUVA = D.brackets');
const edited = vm.runInNewContext(source + "\n" +
  part("function parseStories(raw)", "function toModel(g)") + part("const clean = s", "const optText") +
  "\nconst D = {stories: parseStories(STORY_RAW)}, out = {};\n" + serializer +
  "\n;out['data-hikaye.js'];");
const postSave = vm.runInNewContext(edited + "\n" + graphCode + "\nSTORIES;");
assert.equal(JSON.stringify(postSave), JSON.stringify(ctx.STORIES));
const trees = vm.runInNewContext(read("data-hikaye-agac.js") + "\nSTORY_TREES;");
const treeArt = new Set();
for (const tree of Object.values(trees)) {
  for (const node of Object.values(tree.nodes)) for (const option of node.opts) if (option.art) treeArt.add(option.art);
  for (const ending of Object.values(tree.endings)) if (ending.art) treeArt.add(ending.art);
}
const entries = vm.runInNewContext(read("hikaye-gorseller.js") + "\n[...STORY_ART];");
assert.equal(new Set(entries).size, entries.length);
for (const key of treeArt) assert(entries.includes(key), `Tree artwork is not registered: ${key}`);
for (const key of entries) {
  assert(keys.has(key) || treeArt.has(key), `Unrecognized image key: ${key}`);
  const bytes = readFileSync(path.join(repo, "images", "hikaye", key + ".webp"));
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP", key);
}
console.log(`${routes} routes, ${transitions} distinct handoffs, ${keys.size} image targets, ${entries.length} verified WebP files; all endings reachable, all branches preserved by admin roundtrip.`);
