# Voice asset handoff — Internet Journey

The visual MP4 is already rendered and verified. The remaining input for a narrated delivery is the real Arabic narration WAV.

## Required file
Place the approved recording at:

`projects/internet-journey/voice.wav`

The project compiler includes it as a HyperFrames audio clip only when the file exists. If it is absent, the visual render remains silent.

## Technical format
- WAV container, uncompressed signed 16-bit PCM (`pcm_s16le`)
- 48,000 Hz
- Mono or stereo
- 30.0 seconds, with a maximum duration difference of 250 ms from the 30-second composition
- Keep the spoken narration in Arabic. Diacritics may be included in the narration script to guide pronunciation; subtitle cues remain unvowelled Arabic.

The GitHub Actions gate runs `scripts/validate_voice_wav.py` against the compiled project before rendering. It then checks the final MP4 for H.264 video and AAC audio.

## Timing and editorial guidance
- The five subtitle cues are scene/beat-level timing, not word-level forced alignment.
- Visual events are staggered within each narration beat. They are not yet aligned to individual spoken words.
- For best synchronization, record to the approved five-scene script and leave short pauses at the scene boundaries. If the recording timing differs materially, update the cue timings after reviewing the waveform and video.

## Rights and voice selection
Use a recording you created or have explicit rights to use for the intended publishing and monetization. No third-party TTS voice is bundled as the default. This avoids relying on an Arabic voice model whose dataset and derivative-voice commercial rights have not been fully verified.

## CI behavior
- If `voice.wav` is present, CI validates and renders that supplied recording.
- If it is absent, CI generates a 440Hz tone solely as a technical integration fixture. The artifact name includes `synthetic-tone-fixture`; it is not Arabic narration and must never be published as the finished video.
