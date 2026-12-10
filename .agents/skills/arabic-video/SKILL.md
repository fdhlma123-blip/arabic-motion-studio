---
name: arabic-video
description: Enforces Arabic language quality, RTL layout, font coverage, shaping, subtitles, narration alignment, and right-to-left visual composition.
---

# Arabic Video

## Arabic layout
- Set RTL direction explicitly for Arabic text containers and verify bidi behavior.
- Use fonts with verified Arabic glyph coverage and a compatible license; do not infer coverage from a font family name.
- Verify Arabic shaping, joining, punctuation, numerals, mixed Latin/Arabic strings, and line wrapping in the actual rendering environment.
- Keep subtitles in a dedicated lower safe-area region, visually restrained and readable.
- Default subtitles to Arabic without diacritics; preserve diacritics in narration text/audio when requested.
- Never reverse Arabic strings manually as a substitute for correct bidi and shaping.

## Canonical project contract
- Narration source text lives in narration.text and may include tashkeel.
- Canonical audio file is a local PCM WAV (48kHz, mono or stereo), normally assets/voice.wav.
- Subtitle cues use integer milliseconds with startMs/endMs and Arabic text without diacritics.
- Subtitle intervals are sorted, non-overlapping, and within project duration.
- Render subtitle cues through the shared deterministic subtitle-track helper; do not time captions with CSS wall-clock animations.

## Synchronization
- Maintain one canonical timeline for narration, scene events, subtitles, and sound cues.
- Measure subtitle intervals against audio; avoid early, late, overlapping, or excessively long captions.
- Break captions at natural semantic boundaries and preserve RTL reading order.

## Arabic QA fixtures
Test at minimum: a short Arabic sentence, a sentence with punctuation, Arabic mixed with Latin technical terms, Arabic numerals and Western numerals, and a multi-line caption.
