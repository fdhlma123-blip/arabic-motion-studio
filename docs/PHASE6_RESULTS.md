# Phase 6 — content-to-scene compiler and narration contract

## Implemented
- Renderer-independent compiler converts authored Arabic narration beats into scene records, transitions, subtitle cues, and visual-event records.
- Every beat requires a template, art-direction profile, narration paragraph, unvowelled caption, and at least one visual action.
- Integer millisecond timing is preserved; invalid intervals, duplicate IDs, missing visuals, and Arabic diacritics in captions are rejected.
- A 30-second, five-beat Arabic explainer brief describes a web request journey from phone to router and server, then back to the browser.
- WAV input validator checks PCM signed 16-bit, 48kHz mono/stereo and duration tolerance of 250ms against the compiled project.

## Validation scope
Unit tests cover deterministic compilation, output structure, Arabic caption rules, invalid data, and transition overlap bounds. CI generates a synthetic PCM WAV solely to exercise the WAV metadata contract.

## Limitations
The generated WAV is a test tone, not spoken Arabic. This phase does not claim human narration, word-level alignment, or speech recognition. Narration and captions are beat-level draft timings and must be adjusted against a real recording. The compiled scene manifest is not yet connected to a general-purpose renderer that dynamically draws every visual action; that remains a later renderer-adapter task.

## Acceptance gate
A passing compiler and WAV contract establish the content/audio input contract. Actual narration synchronization requires a supplied or locally recorded `voice.wav`, then timing review against that recording.
