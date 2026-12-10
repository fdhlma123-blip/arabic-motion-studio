# Phase 9 — HyperFrames integration for the authored Internet Journey

## Objective
Render `projects/internet-journey/content.json` itself through the HTML scene adapter and the pinned HyperFrames CLI, rather than rendering only the separate motion-system proof projects.

## Implemented in this phase branch
- The generated HTML now exposes a HyperFrames composition root at 1920×1080 and 30 seconds.
- The adapter exposes a deterministic, seekable `window.__timelines.root` contract. HyperFrames seeks in seconds; the adapter converts to the project's millisecond timeline.
- Semantic SVG visuals are embedded in the generated HTML, and visual entrances are computed from the requested seek time rather than wall-clock timers.
- Noto Naskh Arabic is declared as the output font; the workflow fetches pinned WOFF2 files and the OFL notice into the render workspace.
- A dedicated GitHub Actions workflow compiles, checks, renders, probes, captures review frames, and uploads the actual Internet Journey output.

## Validation gate
The phase is not complete until the Phase 9 workflow passes and the artifact contains a valid MP4 with:
- H.264 video, 1920×1080, 30fps
- duration between 29.7 and 30.3 seconds
- review frames captured from the beginning, middle, and end

## Explicit limitations
- This workflow intentionally produces a **visual-only proof**. The Internet Journey project does not yet contain a supplied real Arabic `voice.wav`; no speech synchronization is claimed.
- The separate audio/subtitle CI proof currently uses a generated 440Hz WAV tone. It proves audio-stream plumbing and technical validation only, not Arabic speech quality.
- A successful visual-only artifact is not the final narrated delivery.
- The full resolved HyperFrames transitive dependency/license audit and longer performance testing remain open gates.
