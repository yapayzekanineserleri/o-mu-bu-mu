const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const repo = path.join(__dirname, "..");
const read = name => readFileSync(path.join(repo, name), "utf8");
const app = read("app2.js");
const storyCode = app.slice(app.indexOf("function parseStoryGraph"), app.indexOf("let S = null;"));
const memory = { "omubumu-st": { orman: [0, 2] } };
const ctx = vm.runInNewContext(
  read("data-hikaye.js") + "\n" + read("data-hikaye-agac.js") + "\n" + storyCode +
  "\n({ STORY_TREES, STORIES, STORY_NODE_PATHS, STORY_END_PATHS, validateStoryTree, storyVerdictLabel, getTreeStoryBeat, storyResolvedEnding, storySeen, markStorySeen })",
  { lsGet: (k, fallback) => memory[k] ?? fallback, lsSet: (k, v) => { memory[k] = v; } }
);
const story = ctx.STORIES.find(s => s.id === "orman");
const fixture = { version: 1, nodes: {}, endings: {} };
for (const prefix of ctx.STORY_NODE_PATHS) {
  fixture.nodes[prefix] = {
    text: "Sahne " + prefix,
    opts: ["a", "b"].map(c => ({ label: "Seçim " + prefix + c, out: "Olay " + prefix + c }))
  };
}
for (const route of ctx.STORY_END_PATHS) {
  fixture.endings[route] = { title: "Son " + route, scene: "Finalde olanlar " + route, place: "Bitiş yeri " + route };
}
const copy = value => JSON.parse(JSON.stringify(value));
assert.equal(ctx.validateStoryTree(fixture), true);
const incomplete = copy(fixture); delete incomplete.nodes["aba"];
assert.equal(ctx.validateStoryTree(incomplete), false);
const sameDecision = copy(fixture); sameDecision.nodes.b.opts[0].label = sameDecision.nodes.a.opts[0].label.toLocaleUpperCase("tr") + ".";
assert.equal(ctx.validateStoryTree(sameDecision), false);
const sameEnding = copy(fixture); sameEnding.endings.aaab.scene = sameEnding.endings.aaaa.scene;
assert.equal(ctx.validateStoryTree(sameEnding), false);
const noPlace = copy(fixture); noPlace.endings.aaaa.place = " ";
assert.equal(ctx.validateStoryTree(noPlace), false);
const noPlaceProperty = copy(fixture); delete noPlaceProperty.endings.aaaa.place;
assert.equal(ctx.validateStoryTree(noPlaceProperty), false);
for (const [verdict, label] of [["success", "Başarı"], ["cost", "Bedelli"], ["failure", "Başarısız"]]) {
  const authored = copy(fixture); authored.endings.aaaa.verdict = verdict;
  assert.equal(ctx.validateStoryTree(authored), true);
  assert.equal(ctx.storyVerdictLabel(authored.endings.aaaa), label);
}
for (const verdict of ["great", "constructor", "Success", "", null, 0]) {
  const invalid = copy(fixture); invalid.endings.aaaa.verdict = verdict;
  assert.equal(ctx.validateStoryTree(invalid), false);
  assert.equal(ctx.storyVerdictLabel(invalid.endings.aaaa), null);
}
assert.equal(ctx.storyVerdictLabel(fixture.endings.aaaa), null);
assert.deepEqual(Array.from(ctx.storySeen(story)), [0, 2]);
assert.deepEqual(Array.from(ctx.storySeen(story, fixture)), []);
const validIds = new Set(ctx.STORIES.map(s => s.id));
let count = 0;
for (const [id, tree] of [["orman", fixture], ...Object.entries(ctx.STORY_TREES)]) {
  assert(validIds.has(id), id);
  assert(ctx.validateStoryTree(tree), id);
  if (tree.version === 2) {
    for (const first of ["a", "b"]) {
      const outcomes = Object.entries(tree.endings).filter(([route]) => route[0] === first).map(([, ending]) => ending.verdict);
      assert.equal(outcomes.length, 8, id + " " + first);
      assert(outcomes.every(result => ["success", "cost", "failure"].includes(result)), id + " verdict");
      assert(outcomes.includes("success") && outcomes.includes("failure"), id + " " + first + " must leave a way to win and to fail");
    }
  }
  const s = ctx.STORIES.find(story => story.id === id);
  for (const terminal of ctx.STORY_END_PATHS) {
    const picks = [];
    for (let pos = 0; pos < 4; pos++) {
      const { scene, incoming } = ctx.getTreeStoryBeat(s, tree, picks, pos);
      assert.equal(scene.text, tree.nodes[terminal.slice(0, pos)].text);
      assert.equal(incoming?.path || "", terminal.slice(0, pos));
      picks.push(scene.opts[terminal[pos] === "a" ? 0 : 1]);
    }
    const ending = ctx.storyResolvedEnding({ s, tree, picks });
    assert.equal(ending.count, 16);
    assert.equal(ending.key, terminal);
    assert.equal(ending.end, tree.endings[terminal]);
    count++;
  }
}
assert.deepEqual(Array.from(ctx.markStorySeen(story, fixture, "abaa")), ["abaa"]);
assert.deepEqual(Array.from(ctx.markStorySeen(story, fixture, "abaa")), ["abaa"]);
assert.deepEqual(Array.from(ctx.markStorySeen(story, fixture, "baaa")), ["abaa", "baaa"]);
assert.deepEqual(Array.from(ctx.storySeen(story, { ...fixture, version: 2 })), []);
assert.deepEqual(Array.from(ctx.storySeen(story)), [0, 2]);
console.log(`${count} binary routes, unique sibling choice pairs and endings, incomplete data falls back, route storage is versioned and legacy history preserved.`);
