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
  "\n({ STORY_TREES, STORIES, storyPaths, STORY_END_PATHS, storyTerminalPaths, storyChapterRange, storyRangeLabel, PLAYABLE_STORY_TREES, validateStoryTree, storyVerdictLabel, getTreeStoryBeat, storyResolvedEnding, storySeen, storyArchivedSeen, markStorySeen })",
  { lsGet: (k, fallback) => memory[k] ?? fallback, lsSet: (k, v) => { memory[k] = v; } }
);
const story = ctx.STORIES.find(s => s.id === "orman");
const fixture = { version: 1, nodes: {}, endings: {} };
for (const prefix of [0, 1, 2, 3].flatMap(ctx.storyPaths)) {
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
      assert(outcomes.length >= 8, id + " " + first);
      assert(outcomes.every(result => ["success", "cost", "failure"].includes(result)), id + " verdict");
      assert(outcomes.includes("success") && outcomes.includes("failure"), id + " " + first + " must leave a way to win and to fail");
    }
  }
  const s = ctx.STORIES.find(story => story.id === id);
  for (const terminal of ctx.storyTerminalPaths(tree)) {
    const picks = [];
    for (let pos = 0; pos < terminal.length; pos++) {
      const { scene, incoming } = ctx.getTreeStoryBeat(s, tree, picks, pos);
      assert.equal(scene.text, tree.nodes[terminal.slice(0, pos)].text);
      assert.equal(incoming?.path || "", terminal.slice(0, pos));
      picks.push(scene.opts[terminal[pos] === "a" ? 0 : 1]);
    }
    const ending = ctx.storyResolvedEnding({ s, tree, picks });
    assert.equal(ending.count, ctx.storyTerminalPaths(tree).length);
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
const pilot = ctx.PLAYABLE_STORY_TREES.get("dedektif");
const detective = ctx.STORIES.find(s => s.id === "dedektif");
const finals = Array.from(ctx.storyTerminalPaths(pilot));
assert.equal(ctx.PLAYABLE_STORY_TREES.size, 30);
assert.equal(count, 516);
assert.equal(finals.length, 36);
assert.deepEqual(finals.filter(path => path.length === 5).length, 28);
assert.deepEqual(finals.filter(path => path.length === 6).length, 8);
assert.equal(ctx.storyRangeLabel(ctx.storyChapterRange(pilot)), "5–6");
assert.equal(ctx.storyRangeLabel(ctx.storyChapterRange(pilot, "aaaba".slice(0, 4))), "5");
assert.equal(ctx.storyRangeLabel(ctx.storyChapterRange(pilot, "aaaaa")), "6");
assert.equal(pilot.nodes[""].opts[0].art, "dedektif-1-a");
assert.equal(pilot.nodes[""].opts[1].art, "dedektif-1-b");
assert.equal(pilot.nodes["aaa"].opts[0].art, "dedektif-son-aaaa");
assert.equal(pilot.endings.bbbbb.art, "dedektif-son-bbbb");

for (const change of [
  data => { delete data.maxDecisions; },
  data => { data.maxDecisions = 5; },
  data => { data.maxDecisions = 1000; },
  data => { data.version = 1; },
  data => { data.previousVersion = 2; },
  data => { delete data.endings.aaaaaa; },
  data => { data.endings.aaaaa = data.endings.aaaaaa; },
  data => { data.endings.aaaaaab = data.endings.aaaaaa; },
  data => { data.nodes.wrong = data.nodes.aaaaa; },
  data => { delete data.nodes.aaaaa; data.endings.aaaaa = data.endings.aaaaaa; },
]) {
  const invalid = copy(pilot);
  change(invalid);
  assert.equal(ctx.validateStoryTree(invalid), false);
}
for (const depth of [5, 6]) {
  const authored = { version: 2, maxDecisions: depth, nodes: {}, endings: {} };
  for (let d = 0; d < depth; ++d) for (const path of ctx.storyPaths(d)) {
    authored.nodes[path] = { text: "Sahne " + path, opts: ["a", "b"].map(c => ({ label: "Seçim " + path + c, out: "Olay " + path + c })) };
  }
  for (const path of ctx.storyPaths(depth)) authored.endings[path] = { title: "Son " + path, scene: "Son sahne " + path, place: "Yer " + path };
  assert.equal(ctx.validateStoryTree(authored), true);
  assert.equal(ctx.storyRangeLabel(ctx.storyChapterRange(authored)), String(depth));
}
const oldKey = "omubumu-st-tree-v1";
const revisedKey = "omubumu-st-tree-revisions-v1";
memory[oldKey].dedektif = { version: 1, paths: ["aaaa", "bbbb", "bbbb", "bad"] };
memory[revisedKey] = { dedektif: { 7: ["foo"] }, another: { 2: ["untouched"] } };
memory["omubumu-st"].dedektif = [0, 2];
const priorArchive = JSON.stringify(memory[oldKey]);
const priorLegacy = JSON.stringify(memory["omubumu-st"]);
assert.deepEqual(Array.from(ctx.storyArchivedSeen(detective, pilot)), ["aaaa", "bbbb"]);
assert.deepEqual(Array.from(ctx.storySeen(detective, pilot)), []);
for (const path of finals) ctx.markStorySeen(detective, pilot, path);
assert.deepEqual(Array.from(ctx.markStorySeen(detective, pilot, "aaaa")), finals);
assert.deepEqual(Array.from(ctx.markStorySeen(detective, pilot, "bbbbb")), finals);
assert.deepEqual(memory[revisedKey].dedektif[7], ["foo"]);
assert.deepEqual(memory[revisedKey].another[2], ["untouched"]);
assert.equal(JSON.stringify(memory[oldKey]), priorArchive);
assert.equal(JSON.stringify(memory["omubumu-st"]), priorLegacy);
assert.deepEqual(Array.from(ctx.storyArchivedSeen(detective, pilot)), ["aaaa", "bbbb"]);
console.log(`${count - 16} authored routes (36 Kayıp Tablo, 464 unchanged), variable 5–6 choice depth, malformed trees rejected, archival progress and both save formats preserved.`);
