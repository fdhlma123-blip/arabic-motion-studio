# Architecture — initial direction

## Current status
No rendering engine has been selected or integrated. Phase 1 establishes boundaries and acceptance criteria only.

## Intended pipeline
Brief → creative direction → script → storyboard → scene/timeline data → asset validation → render adapter → FFmpeg packaging → automated QA → visual review → MP4 artifact.

## Architectural boundaries
- **Project data:** portable, versioned content and timeline descriptions.
- **Creative layer:** concepts, storyboards, scene composition, and design tokens.
- **Rendering adapter:** replaceable implementation selected only after a documented evaluation.
- **Arabic layer:** RTL, shaping, font inventory, subtitle layout, and language fixtures.
- **Audio layer:** canonical narration timing, music, and sound effects.
- **QA layer:** source validation, render metadata, audio/subtitle checks, and visual review.
- **CI:** reproducible preflight and later cloud rendering.

## Engine selection gate
Before choosing an engine, document: upstream repository and exact version/commit, license and notices, transitive dependencies, asset/font licenses, Arabic shaping results, supported animation primitives, headless CI compatibility, render speed/memory, output quality, maintenance activity, and reproducibility.

No engine or vendor code is copied into this repository during Phase 1.
