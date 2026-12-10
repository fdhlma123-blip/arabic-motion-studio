# Architecture — Phase 2 candidate selected

## Current status
HyperFrames 0.10.29 is the provisional rendering-engine candidate. It is not approved for production until the Arabic, rendering, reproducibility, performance, and dependency-license gates in docs/ENGINE_EVALUATION.md pass.

## Intended pipeline
Brief → creative direction → script → storyboard → scene/timeline data → asset validation → HTML/SVG scene composition → HyperFrames render adapter → Chromium frame capture → FFmpeg packaging → automated QA → visual review → MP4 artifact.

## Architectural boundaries
- **Project data:** portable, versioned content and timeline descriptions.
- **Creative layer:** concepts, storyboards, scene composition, and project-specific design tokens.
- **Rendering adapter:** HyperFrames CLI candidate behind a replaceable interface.
- **Scene layer:** HTML/CSS/SVG/Canvas and locally bundled assets; animations must be seekable and deterministic.
- **Arabic layer:** RTL, browser shaping, font inventory, subtitle layout, and language fixtures.
- **Audio layer:** canonical local PCM WAV narration, FFprobe validation, music, and sound effects.
- **Subtitle layer:** Arabic RTL cues in integer milliseconds, rendered by a deterministic seek helper; narration may be diacritized while captions default to unvowelled Arabic.
- **QA layer:** source validation, render metadata, audio/subtitle checks, frame inspection, and visual review.
- **CI:** pinned Node/HyperFrames/Chromium and system FFmpeg on GitHub Actions.

## Motion scene system — Phase 4
- Scene events are authored in a versioned JSON timeline using integer milliseconds.
- `engine/motion/motion-timeline.js` is a pure, deterministic evaluator: the renderer can seek to any timestamp without relying on wall-clock timers.
- Scene DOM/SVG elements respond to the evaluated event state; subtitle cues share the same timeline.
- The first reference scene is `projects/internet-motion-poc/`: device, router, server, traveling request/response packets, cursor click, and returned result.
- This is a motion-system proof of concept, not yet a complete multi-scene authoring engine or a full-length production.

## Current engine policy
- Candidate: hyperframes npm 0.10.29, Apache-2.0.
- Runtime target: Node.js 22.19+, matching CLI requirement.
- Use local CLI rendering only; no cloud render, share, publish, or paid service path.
- Do not load GSAP or other animation libraries from CDNs. Prefer local CSS, SVG, WAAPI, or a project-owned seek adapter.
- Do not assume browser RTL support is sufficient; verify with real Arabic output and font shaping tests.
- Keep a lockfile and record the exact resolved browser build and FFmpeg version.

## Engine selection gate
See docs/ENGINE_EVALUATION.md and docs/ENGINE_DECISION.md. The engine remains provisional until all required proof-of-concept gates pass.

No vendor source code has been copied into this repository.
