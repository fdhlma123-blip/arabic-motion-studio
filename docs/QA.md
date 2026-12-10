# Quality assurance plan

## Phase 1 checks
- Required project governance and documentation files exist.
- All four required skill files contain valid YAML frontmatter with name and description.
- Arabic-first and RTL requirements are documented.
- Third-party intake policy is present.
- Preflight script passes in a clean Python 3 environment.

## Future media checks
- Arabic shaping and RTL rendering in the selected browser/renderer.
- Font coverage and license verification.
- Timeline coverage and narration/subtitle synchronization.
- Audio stream, clipping, loudness, and silence checks.
- Video dimensions, frame rate, duration, codec, and file integrity.
- Black/frozen frame and missing-asset detection.
- Visual inspection at representative timestamps and full playback.

A green Phase 1 workflow validates repository foundations only; it is not evidence of a rendered video.
