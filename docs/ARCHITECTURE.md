# Architecture — multi-scene authoring layer

## Current status
HyperFrames 0.10.29 remains the provisional rendering-engine candidate. It is not approved for production until the Arabic, rendering, reproducibility, performance, and dependency-license gates in `docs/ENGINE_EVALUATION.md` pass.

## Intended pipeline
Brief → creative direction → script → storyboard → scene/timeline data → asset validation → reusable HTML/SVG scene composition → HyperFrames render adapter → Chromium frame capture → FFmpeg packaging → automated QA → visual review → MP4 artifact.

## Architectural boundaries
- **Project data:** portable, versioned content and timeline descriptions.
- **Creative layer:** concepts, storyboards, scene composition, and project-specific design tokens.
- **Rendering adapter:** HyperFrames CLI candidate behind a replaceable interface.
- **Scene layer:** HTML/CSS/SVG/Canvas and locally bundled assets; animations must be seekable and deterministic.
- **Scene system:** `engine/motion/scene-system.js` evaluates scene overlaps, local scene time, transitions, and numeric motion interpolation without wall-clock timers.
- **Template catalog:** `engine/motion/scene-library.json` describes reusable scene patterns; design profiles are project-owned data, not external runtime dependencies.
- **Arabic layer:** RTL, browser shaping, font inventory, subtitle layout, and language fixtures.
- **Audio layer:** canonical local PCM WAV narration, FFprobe validation, music, and sound effects.
- **Subtitle layer:** Arabic RTL cues in integer milliseconds, rendered by a deterministic seek helper; narration may be diacritized while captions default to unvowelled Arabic.
- **QA layer:** source validation, render metadata, audio/subtitle checks, frame inspection, and visual review.
- **CI:** pinned Node/HyperFrames/Chromium and system FFmpeg on GitHub Actions.

## Current engine policy
- Candidate: hyperframes npm 0.10.29, Apache-2.0.
- Runtime target: Node.js 22.19+.
- Use local CLI rendering only; no cloud, sharing, publishing, or paid service path.
- Do not load GSAP or other animation libraries from CDNs.
- Do not assume browser RTL support is sufficient; verify with real Arabic output and font shaping tests.
- Keep lockfiles and record exact browser and FFmpeg versions.

## Current render evidence
The 10-second internet request journey in `projects/internet-motion-poc/` and the 18-second multi-scene fixture in `projects/scene-system-poc/` have both been rendered and visually inspected. See `docs/PHASE4_RESULTS.md` and `docs/PHASE5_RENDER_POC.md`. The Phase 6 compiler emits a scene manifest and beat-level narration/caption/visual-event records; it is not yet a fully dynamic renderer.

## Engine selection gate
See `docs/ENGINE_EVALUATION.md` and `docs/ENGINE_DECISION.md`. HyperFrames remains provisional until all required gates pass.
