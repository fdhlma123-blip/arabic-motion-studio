(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.ArabicMotionSubtitles = api;
})(typeof window !== "undefined" ? window : null, function () {
  "use strict";

  function cueAtTime(cues, timeMs) {
    if (!Array.isArray(cues) || !Number.isFinite(timeMs)) return null;
    return cues.find((cue) => timeMs >= cue.startMs && timeMs < cue.endMs) || null;
  }

  function apply(cues, timeMs, element) {
    if (!element) throw new TypeError("A subtitle element is required");
    const cue = cueAtTime(cues, timeMs);
    element.lang = "ar";
    element.dir = "rtl";
    element.style.opacity = cue ? "1" : "0";
    element.textContent = cue ? cue.text : "";
    element.setAttribute("aria-hidden", cue ? "false" : "true");
    return cue;
  }

  return { cueAtTime, apply };
});
