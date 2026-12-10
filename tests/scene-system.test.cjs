const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const scenes = require("../engine/motion/scene-system.js");
const project = JSON.parse(fs.readFileSync(path.join(__dirname, "../projects/scene-system-poc/scene-project.json"), "utf8"));
test("scene project fixture validates", () => assert.deepEqual(scenes.validate(project), []));
test("scene evaluation is deterministic at arbitrary seek positions", () => {
  const a = scenes.evaluate(project, 3900), b = scenes.evaluate(project, 3900);
  assert.deepEqual(a, b);
  assert.deepEqual(a.scenes.map(s => s.id), ["opening", "journey"]);
  assert.equal(a.transitions[0].progress, .5);
});
test("scene evaluation clamps to project duration", () => {
  assert.equal(scenes.evaluate(project, 999999).timeMs, 18000);
  assert.deepEqual(scenes.evaluate(project, 18000).scenes, []);
});
test("transitions must overlap both participating scenes", () => {
  const bad = structuredClone(project);
  bad.transitions[0].endMs = 5000;
  assert.ok(scenes.validate(bad).some(e => e.includes("fit inside both")));
});
test("transition render styles are deterministic and bounded", () => {
  const style = scenes.transitionStyle({type:"push"}, .25);
  assert.equal(style.outgoingX, -25);
  assert.equal(style.incomingX, 75);
  assert.throws(() => scenes.transitionStyle({type:"spin"}, .5), /Unsupported/);
});
test("motion interpolation supports seek without timers", () => {
  const motion = {startMs:100,endMs:500,from:20,to:100,easing:"linear"};
  assert.equal(scenes.evaluateMotion(motion,300),60);
  assert.equal(scenes.evaluateMotion(motion,900),100);
});

test("fixture references registered templates and design profiles", () => {
  const catalog = require("../engine/motion/scene-library.json");
  const design = require("../projects/scene-system-poc/design-profiles.json");
  const templates = new Set(catalog.templates.map(item => item.id));
  for (const scene of project.scenes) {
    assert.ok(templates.has(scene.template), "unknown template " + scene.template);
    assert.ok(design.profiles[scene.profile], "unknown design profile " + scene.profile);
  }
  assert.equal(project.subtitleCues.length, 3);
  assert.ok(project.subtitleCues.every(cue => !/[\\u064B-\\u065F\\u0670]/u.test(cue.text)));
});
