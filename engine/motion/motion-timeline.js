(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.ArabicMotionTimeline = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";
  const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
  const easeOutCubic = (p) => 1 - Math.pow(1 - clamp(p), 3);
  const easeInOutCubic = (p) => p < .5 ? 4*p*p*p : 1 - Math.pow(-2*p+2,3)/2;
  function eventProgress(event, timeMs) {
    if (!event || !Number.isFinite(timeMs) || !Number.isFinite(event.startMs) || !Number.isFinite(event.endMs) || event.endMs <= event.startMs) return 0;
    return clamp((timeMs - event.startMs) / (event.endMs - event.startMs));
  }
  function activeEvent(events, timeMs, id) {
    if (!Array.isArray(events)) return null;
    return events.find(event => event.id === id && timeMs >= event.startMs && timeMs < event.endMs) || null;
  }
  function cueAtTime(cues, timeMs) {
    if (!Array.isArray(cues)) return null;
    return cues.find(cue => timeMs >= cue.startMs && timeMs < cue.endMs) || null;
  }
  function stateAt(timeline, timeMs) {
    const time = clamp(timeMs, 0, timeline.durationMs);
    const byId = id => timeline.events.find(event => event.id === id);
    const p = id => easeOutCubic(eventProgress(byId(id), time));
    const travel = id => easeInOutCubic(eventProgress(byId(id), time));
    return {
      timeMs: time,
      title: p("title"),
      device: p("device"),
      request: travel("request"),
      router: p("router"),
      server: p("server"),
      response: travel("response"),
      cursor: travel("cursor"),
      click: !!activeEvent(timeline.events, time, "click"),
      result: p("result"),
      subtitle: cueAtTime(timeline.subtitleCues, time)
    };
  }
  return { clamp, easeOutCubic, easeInOutCubic, eventProgress, activeEvent, cueAtTime, stateAt };
});
