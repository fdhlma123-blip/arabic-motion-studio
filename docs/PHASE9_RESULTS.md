# Phase 9 — HyperFrames integration for the authored Internet Journey

## Objective
Render `projects/internet-journey/content.json` itself through the HTML scene adapter and the pinned HyperFrames CLI, rather than rendering only the separate motion-system proof projects.

## Implemented in this phase branch
- The generated HTML now exposes a HyperFrames composition root at 1920×1080 and 30 seconds.
- The adapter exposes a deterministic, seekable `window.__timelines.root` contract. HyperFrames seeks in seconds; the adapter converts to the project's millisecond timeline.
- Semantic SVG visuals are embedded in the generated HTML, and visual entrances are computed from the requested seek time rather than wall-clock timers.
- Noto Naskh Arabic is declared as the output font; the workflow fetches pinned WOFF2 files and the OFL notice into the render workspace.
- A dedicated GitHub Actions workflow compiles, checks, renders, probes, captures review frames, and uploads the actual Internet Journey output.

## Verified result
- PR [#8](https://github.com/fdhlma123-blip/arabic-motion-studio/pull/8) merged into `main`.
- Final validation run: [Phase 9 HyperFrames Render](https://github.com/fdhlma123-blip/arabic-motion-studio/actions/runs/48592364917).
- Artifact: `internet-journey-visual-only` (30-second MP4 plus five review frames and ffprobe report; artifact retention is seven days from the run).
- The first render exposed English scene identifiers, English technical target labels, and a generic page icon. These were replaced with Arabic scene/target labels and a dedicated full-page SVG.
- Visual events are now staggered across each narration beat, and the adapter applies deterministic crossfade, push, wipe, and zoom transitions from the project timeline.
- Review frames were inspected at the beginning, middle, and end, plus additional frames around scene changes and visual-event entrances.

## Verified media contract
The workflow passed and the artifact contains a valid MP4 with:
- H.264 video, 1920×1080, 30fps
- duration between 29.7 and 30.3 seconds
- review frames captured from the beginning, middle, and end

## Explicit limitations
- This workflow intentionally produces a **visual-only proof**. The Internet Journey project does not yet contain a supplied real Arabic `voice.wav`; no speech synchronization is claimed.
- The separate audio/subtitle CI proof currently uses a generated 440Hz WAV tone. It proves audio-stream plumbing and technical validation only, not Arabic speech quality.
- A successful visual-only artifact is not the final narrated delivery.
- The full resolved HyperFrames transitive dependency/license audit and longer performance testing remain open gates.
