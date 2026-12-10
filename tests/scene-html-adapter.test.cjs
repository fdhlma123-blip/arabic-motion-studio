"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const compiler=require("../engine/motion/content-to-scene.js"),adapter=require("../engine/motion/scene-html-adapter.js");
const content=JSON.parse(fs.readFileSync(path.join(__dirname,"../projects/internet-journey/content.json"),"utf8")),project=compiler.compile(content);
test("adapter accepts the authored five-scene internet journey",()=>assert.deepEqual(adapter.validate(project),[]));
test("HTML adapter emits RTL layers, action labels, captions and deterministic seek hook",()=>{const html=adapter.renderHtml(project);assert.match(html,/<html lang="ar" dir="rtl">/);assert.equal((html.match(/class="scene"/g)||[]).length,5);assert.match(html,/استقبال الطلب/);assert.match(html,/تبدأ الرحلة بلمسة واحدة/);assert.match(html,/window.__setTime/);});
test("unknown visual actions are rejected, not silently dropped",()=>{const bad=structuredClone(project);bad.visualBeats[0].action="magic-unverified";assert.ok(adapter.validate(bad).some(e=>e.includes("unsupported action")));assert.throws(()=>adapter.renderHtml(bad),/unsupported action/);});
test("out-of-range visual timing is rejected",()=>{const bad=structuredClone(project);bad.visualBeats[0].endMs=bad.durationMs+1;assert.ok(adapter.validate(bad).some(e=>e.includes("invalid interval")));});
test("adapter output is deterministic",()=>assert.equal(adapter.renderHtml(project),adapter.renderHtml(project)));
