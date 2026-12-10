(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.ArabicMotionScenes = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";
  const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
  const smooth = p => { p = clamp(p); return p * p * (3 - 2 * p); };
  const easings = {
    linear: p => clamp(p),
    easeOut: p => 1 - Math.pow(1 - clamp(p), 3),
    easeInOut: smooth,
    backOut: p => { p = clamp(p); const c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); }
  };
  const intervalProgress = (startMs, endMs, timeMs) =>
    !Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs || !Number.isFinite(timeMs)
      ? 0 : clamp((timeMs - startMs) / (endMs - startMs));
  function validate(project) {
    const errors = [];
    if (!project || !Number.isInteger(project.durationMs) || project.durationMs <= 0) return ["durationMs must be a positive integer"];
    if (!Array.isArray(project.scenes) || project.scenes.length === 0) errors.push("scenes must be a non-empty array");
    const ids = new Set();
    for (const [i, scene] of (project.scenes || []).entries()) {
      if (!scene || typeof scene.id !== "string" || !scene.id.trim()) errors.push("scenes[" + i + "] missing id");
      else if (ids.has(scene.id)) errors.push("scenes[" + i + "] duplicate id");
      else ids.add(scene.id);
      if (!Number.isInteger(scene.startMs) || !Number.isInteger(scene.endMs) || scene.startMs < 0 || scene.endMs <= scene.startMs)
        errors.push("scenes[" + i + "] invalid interval");
      else if (scene.endMs > project.durationMs) errors.push("scenes[" + i + "] exceeds duration");
      if (typeof scene.template !== "string" || !scene.template.trim()) errors.push("scenes[" + i + "] missing template");
      if (typeof scene.profile !== "string" || !scene.profile.trim()) errors.push("scenes[" + i + "] missing profile");
    }
    const transitions = project.transitions || [];
    if (!Array.isArray(transitions)) errors.push("transitions must be an array");
    for (const [i, tr] of (Array.isArray(transitions) ? transitions : []).entries()) {
      if (!ids.has(tr.from) || !ids.has(tr.to) || tr.from === tr.to) errors.push("transitions[" + i + "] references invalid scenes");
      if (!Number.isInteger(tr.startMs) || !Number.isInteger(tr.endMs) || tr.startMs < 0 || tr.endMs <= tr.startMs || tr.endMs > project.durationMs)
        errors.push("transitions[" + i + "] invalid interval");
      if (!["crossfade", "wipe", "push", "zoom"].includes(tr.type)) errors.push("transitions[" + i + "] unsupported type");
      const from = (project.scenes || []).find(s => s.id === tr.from);
      const to = (project.scenes || []).find(s => s.id === tr.to);
      if (from && to && Number.isInteger(tr.startMs) && Number.isInteger(tr.endMs) &&
          (tr.startMs < from.startMs || tr.endMs > from.endMs || tr.startMs < to.startMs || tr.endMs > to.endMs))
        errors.push("transitions[" + i + "] must fit inside both scene intervals");
    }
    return errors;
  }
  function evaluate(project, timeMs) {
    if (validate(project).length) throw new TypeError("Invalid scene project: " + validate(project).join("; "));
    const t = clamp(timeMs, 0, project.durationMs);
    const scenes = project.scenes.filter(s => t >= s.startMs && t < s.endMs).map(s => ({
      id: s.id, template: s.template, profile: s.profile, localMs: t - s.startMs,
      progress: intervalProgress(s.startMs, s.endMs, t)
    }));
    const transitions = (project.transitions || []).filter(tr => t >= tr.startMs && t < tr.endMs).map(tr => ({
      id: tr.id || tr.from + "->" + tr.to, from: tr.from, to: tr.to, type: tr.type,
      progress: intervalProgress(tr.startMs, tr.endMs, t)
    }));
    return { timeMs: t, scenes, transitions };
  }
  function evaluateMotion(motion, timeMs) {
    const p = intervalProgress(motion.startMs, motion.endMs, timeMs);
    const ease = easings[motion.easing || "easeOut"];
    if (!ease) throw new TypeError("Unknown easing: " + motion.easing);
    const value = ease(p);
    const from = motion.from === undefined ? 0 : motion.from;
    const to = motion.to === undefined ? 1 : motion.to;
    return from + (to - from) * value;
  }
  function transitionStyle(transition, progress) {
    const p = clamp(progress);
    switch (transition.type) {
      case "crossfade": return { outgoingOpacity: 1 - p, incomingOpacity: p, outgoingX: 0, incomingX: 0, incomingScale: 1 };
      case "wipe": return { outgoingOpacity: 1, incomingOpacity: 1, outgoingX: 0, incomingX: 0, incomingClip: "inset(0 " + (100 * (1 - p)) + "% 0 0)" };
      case "push": return { outgoingOpacity: 1, incomingOpacity: 1, outgoingX: -100 * p, incomingX: 100 * (1 - p) };
      case "zoom": return { outgoingOpacity: 1 - .35 * p, incomingOpacity: p, outgoingX: 0, incomingX: 0, incomingScale: .88 + .12 * p };
      default: throw new TypeError("Unsupported transition: " + transition.type);
    }
  }
  return { clamp, easings, intervalProgress, validate, evaluate, evaluateMotion, transitionStyle };
});
