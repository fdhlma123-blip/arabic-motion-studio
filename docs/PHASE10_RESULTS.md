# Phase 10 — Arabic narration WAV integration

## Delivered
- The content compiler validates and carries a safe project-relative `narrationAsset` path.
- The HTML adapter includes a HyperFrames `clip` element only when the narration file exists.
- The adapter copies the WAV into the generated composition's `assets/` folder. This keeps media paths inside the HyperFrames project root and avoids path-traversal and 404 errors.
- The render CLI now calls the adapter's `compileFile` path, so actual file discovery and copying happen in the same production path used by GitHub Actions.
- A CI workflow validates PCM signed 16-bit WAV, 48kHz, mono/stereo, and a duration within 250ms of the 30-second composition; it then renders and verifies an AAC audio stream alongside H.264 video.
- If the real asset is absent, CI creates a clearly named 440Hz synthetic fixture. It is for pipeline testing only and must not be published.

## Verified run
[Phase 10 Narration Track Integration](https://github.com/fdhlma123-blip/arabic-motion-studio/actions/runs/48595041459)

Artifact: `internet-journey-audio-track-synthetic-tone-fixture`.

Verified media:
- H.264, 1920×1080, 30fps
- AAC audio, 48kHz, stereo
- 30.000 seconds
- All seven PR checks passed on the final Phase 10 head before merge.

## Remaining real-content gate
No actual Arabic speech is included in the repository yet. The smoke artifact contains a pure 440Hz test tone, not narration. The final narrated video requires a rights-cleared recording at `projects/internet-journey/voice.wav`.

Subtitle cues currently align to scene/narration beats. Word-level forced alignment has not been implemented or verified. See [Voice Asset Guide](VOICE_ASSET_GUIDE.md) for the exact input format and handoff.
