const test=require("node:test");const assert=require("node:assert/strict");
const timeline=require("../projects/internet-motion-poc/timeline.json");
const {eventProgress,activeEvent,cueAtTime,stateAt}=require("../engine/motion/motion-timeline.js");
test("event progress is deterministic and clamped",()=>{const e=timeline.events[0];assert.equal(eventProgress(e,-1),0);assert.equal(eventProgress(e,700),.5);assert.equal(eventProgress(e,2000),1);});
test("event activity uses half-open intervals",()=>{assert.equal(activeEvent(timeline.events,7900,"click").id,"click");assert.equal(activeEvent(timeline.events,8450,"click"),null);});
test("caption cues align to millisecond timeline",()=>{assert.equal(cueAtTime(timeline.subtitleCues,350).id,"s1");assert.equal(cueAtTime(timeline.subtitleCues,2200),null);assert.equal(cueAtTime(timeline.subtitleCues,7000).id,"s4");});
test("scene state reveals the matching visual concepts in order",()=>{assert.equal(stateAt(timeline,0).server,0);assert.ok(stateAt(timeline,3500).router>0);assert.ok(stateAt(timeline,5000).server>0);assert.equal(stateAt(timeline,8100).click,true);assert.ok(stateAt(timeline,9000).result>0);});
