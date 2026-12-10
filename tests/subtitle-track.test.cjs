const test = require("node:test");
const assert = require("node:assert/strict");
const { cueAtTime, apply } = require("../engine/subtitles/subtitle-track.js");

const cues = [
  { id: "a", startMs: 250, endMs: 1900, text: "يبدأ الطلب من جهازك." },
  { id: "b", startMs: 2000, endMs: 3900, text: "يمر عبر الشبكة إلى الخادم." }
];

test("selects the cue active at the current millisecond", () => {
  assert.equal(cueAtTime(cues, 249), null);
  assert.equal(cueAtTime(cues, 250).id, "a");
  assert.equal(cueAtTime(cues, 1900), null);
  assert.equal(cueAtTime(cues, 2000).id, "b");
});

test("returns no cue outside all cue intervals", () => {
  assert.equal(cueAtTime(cues, -1), null);
  assert.equal(cueAtTime(cues, 5000), null);
});

test("applies Arabic text with RTL attributes and clears inactive captions", () => {
  const element = {
    lang: "",
    dir: "",
    style: {},
    textContent: "old",
    attributes: {},
    setAttribute(name, value) { this.attributes[name] = value; }
  };
  const selected = apply(cues, 300, element);
  assert.equal(selected.id, "a");
  assert.equal(element.lang, "ar");
  assert.equal(element.dir, "rtl");
  assert.equal(element.textContent, "يبدأ الطلب من جهازك.");
  assert.equal(element.style.opacity, "1");
  apply(cues, 1950, element);
  assert.equal(element.textContent, "");
  assert.equal(element.style.opacity, "0");
  assert.equal(element.attributes["aria-hidden"], "true");
});
