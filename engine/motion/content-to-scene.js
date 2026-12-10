(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.ArabicMotionCompiler = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";
  const DIACRITICS = /[\u064B-\u065F\u0670]/u;
  function validateContent(content) {
    const errors = [];
    if (!content || content.schemaVersion !== "1.0") errors.push("schemaVersion must be 1.0");
    if (!content || typeof content.id !== "string" || !content.id.trim()) errors.push("id is required");
    if (!content || typeof content.narrationAsset !== "string" || !content.narrationAsset.trim() || content.narrationAsset.startsWith("/") || content.narrationAsset.split(/[\\/]/).includes("..") || !content.narrationAsset.toLowerCase().endsWith(".wav")) errors.push("narrationAsset must be a safe project-relative WAV path");
    if (!Number.isInteger(content && content.durationMs) || content.durationMs <= 0) errors.push("durationMs must be a positive integer");
    if (!content || !Array.isArray(content.beats) || content.beats.length === 0) errors.push("beats must be a non-empty array");
    const ids = new Set(); let lastStart = -1;
    for (const [i, beat] of ((content && content.beats) || []).entries()) {
      if (!beat || typeof beat.id !== "string" || !beat.id.trim() || ids.has(beat.id)) errors.push("beats[" + i + "] id missing or duplicated");
      else ids.add(beat.id);
      if (!Number.isInteger(beat.startMs) || !Number.isInteger(beat.endMs) || beat.startMs < 0 || beat.endMs <= beat.startMs) errors.push("beats[" + i + "] invalid interval");
      else { if (beat.endMs > content.durationMs) errors.push("beats[" + i + "] exceeds duration"); if (beat.startMs < lastStart) errors.push("beats must be ordered by startMs"); lastStart = beat.startMs; }
      if (!beat.narration || typeof beat.narration !== "string") errors.push("beats[" + i + "] narration is required");
      if (!beat.subtitle || typeof beat.subtitle !== "string" || !beat.subtitle.trim()) errors.push("beats[" + i + "] subtitle is required");
      else if (DIACRITICS.test(beat.subtitle)) errors.push("beats[" + i + "] subtitle must not contain Arabic diacritics");
      if (!beat.template || typeof beat.template !== "string") errors.push("beats[" + i + "] template is required");
      if (!beat.profile || typeof beat.profile !== "string") errors.push("beats[" + i + "] profile is required");
      if (!Array.isArray(beat.visuals) || beat.visuals.length === 0) errors.push("beats[" + i + "] needs at least one visual beat");
      else for (const [j, visual] of beat.visuals.entries()) {
        if (!visual || typeof visual.target !== "string" || !visual.target.trim()) errors.push("beats[" + i + "].visuals[" + j + "] target is required");
        if (!visual.action || typeof visual.action !== "string") errors.push("beats[" + i + "].visuals[" + j + "] action is required");
        if (visual && (visual.startMs !== undefined || visual.endMs !== undefined)) {
          const start = visual.startMs === undefined ? beat.startMs : visual.startMs;
          const end = visual.endMs === undefined ? beat.endMs : visual.endMs;
          if (!Number.isInteger(start) || !Number.isInteger(end) || start < beat.startMs || end > beat.endMs || end <= start)
            errors.push("beats[" + i + "].visuals[" + j + "] interval must fit inside its beat");
        }
      }
    }
    return errors;
  }
  function compile(content, options = {}) {
    const errors = validateContent(content);
    if (errors.length) throw new TypeError("Invalid content brief: " + errors.join("; "));
    const overlapMs = Number.isInteger(options.transitionOverlapMs) ? options.transitionOverlapMs : 500;
    if (overlapMs < 0) throw new RangeError("transitionOverlapMs cannot be negative");
    const scenes = content.beats.map(beat => ({id:beat.id,template:beat.template,profile:beat.profile,startMs:beat.startMs,endMs:beat.endMs}));
    const transitions = [];
    for (let i=1;i<scenes.length;i++) {
      const a=scenes[i-1], b=scenes[i], start=Math.max(a.startMs,b.startMs), end=Math.min(a.endMs,b.endMs), available=end-start;
      if (available < 0) throw new RangeError("beats " + a.id + " and " + b.id + " must overlap to transition");
      if (available > 0) transitions.push({id:a.id+"-to-"+b.id,from:a.id,to:b.id,type:content.beats[i].transition||"crossfade",startMs:start,endMs:end});
      else if (overlapMs > 0) {
        const s=b.startMs-overlapMs/2, e=b.startMs+overlapMs/2;
        if (!Number.isInteger(s)||!Number.isInteger(e)||s<a.startMs||e>a.endMs||e>b.endMs) throw new RangeError("transition overlap does not fit scene bounds between "+a.id+" and "+b.id);
        transitions.push({id:a.id+"-to-"+b.id,from:a.id,to:b.id,type:content.beats[i].transition||"crossfade",startMs:s,endMs:e});
      }
    }
    return {
      schemaVersion:"1.0",id:content.id,narrationAsset:content.narrationAsset,durationMs:content.durationMs,scenes,transitions,
      subtitleCues:content.beats.map((b,i)=>({id:"caption-"+(i+1),startMs:b.startMs,endMs:Math.min(b.endMs,content.beats[i+1]?content.beats[i+1].startMs:content.durationMs),text:b.subtitle})),
      narrationBeats:content.beats.map(b=>({id:b.id,startMs:b.startMs,endMs:b.endMs,text:b.narration})),
      visualBeats:content.beats.flatMap(b=>b.visuals.map((v,i)=>{const span=b.endMs-b.startMs,slotStart=b.startMs+Math.floor(span*i/b.visuals.length),slotEnd=b.startMs+Math.floor(span*(i+1)/b.visuals.length);return{id:b.id+"-visual-"+(i+1),sceneId:b.id,startMs:v.startMs===undefined?slotStart:v.startMs,endMs:v.endMs===undefined?slotEnd:v.endMs,target:v.target,action:v.action,label:v.label||""};}))
    };
  }
  return {validateContent,compile};
});
