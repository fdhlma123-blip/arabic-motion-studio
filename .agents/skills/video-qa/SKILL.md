---
name: video-qa
description: Defines evidence-based preflight, source, render, audio, subtitle, Arabic, and final MP4 quality checks.
---

# Video QA

## Before rendering
- Validate project schema, scene timing, required assets, font availability, and license records.
- Check narration/subtitle timeline consistency and scene coverage.
- Confirm all referenced files exist and are within approved project paths.

## After rendering
- Verify the output file exists and is non-empty.
- Use FFprobe to inspect codec/container, dimensions, frame rate, duration, and audio streams.
- Check for clipped or silent audio, unexpected black frames, missing assets, and subtitle timing issues.
- Inspect representative frames and the complete video when feasible; automated metadata checks do not replace visual review.
- Record exact commands, workflow run, artifact path, and observed results.

## Reporting
Separate passed checks, failed checks, skipped checks, and checks not yet possible. Never label a source-only check as proof of a valid MP4.
