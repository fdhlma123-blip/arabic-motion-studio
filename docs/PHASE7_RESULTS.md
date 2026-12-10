# Phase 7 — content-to-HTML scene adapter

## Implemented
- A renderer-independent HTML adapter consumes the Phase 6 compiled scene manifest.
- Generates a standalone 1920×1080 Arabic RTL HTML composition with scene layers, project-owned art-direction tokens, explanatory visual labels, and caption overlay.
- Exposes `window.__setTime(milliseconds)` as a deterministic seek entry point; no wall-clock timer or network request is used.
- Visual actions are allowlisted. Unknown actions and out-of-range timing fail validation rather than silently disappearing.
- The authored five-beat Internet journey is compiled directly from `projects/internet-journey/content.json`.

## Validation
The Phase 7 GitHub Actions workflow compiles the project, runs adapter/compiler/scene tests, and checks the generated HTML contract. This is an HTML composition adapter proof, not an MP4 render.

## Limits
- The adapter currently renders generic labeled visual primitives; it does not yet implement bespoke SVG illustrations for every target/action.
- The HTML output has not yet been connected to the pinned HyperFrames capture pipeline in this phase.
- No real Arabic narration is supplied; beat timing remains editorial draft timing.
- HyperFrames remains provisional pending full resolved dependency/license audit and longer performance benchmarks.

## Next gate
Implement target-specific SVG/action renderers, connect the HTML adapter to the existing pinned HyperFrames render workflow, then inspect a complete MP4 with real Arabic narration.
