# Agent Operating Rules — Arabic Motion Studio

## Mission
Build original, professional Arabic-first motion-graphics and explainer videos. A finished production must communicate through animated visual explanations—not merely static slides, text cards, or unrelated stock footage.

## Scope and repository isolation
- Work only in `fdhlma123-blip/arabic-motion-studio` unless the user explicitly authorizes another repository.
- Never inspect, modify, copy into, or push to the user's older repositories as part of this project.
- Do not import or vendor an engine/library until its exact source, version, license, notices, transitive assets, and redistribution terms have been reviewed and recorded.
- Do not claim a stage, render, test, or delivery is complete without verifiable evidence.

## Production workflow
1. Understand the subject, audience, platform, aspect ratio, duration, tone, and intended viewer action. Ask one concise question only when a missing detail changes the creative direction; otherwise state a reasonable assumption.
2. Develop the creative concept, visual identity, script, narration plan, storyboard, scene timing, and asset plan before implementation.
3. Design a distinct visual language for each video. Avoid reusing one composition or template mechanically.
4. Make visuals explain the narration: use diagrams, icons, shapes, interfaces, spatial relationships, labels, and timed interactions. Every important spoken concept should have an intentional visual counterpart.
5. Build Arabic as a first-class language: correct RTL layout, Arabic shaping, suitable licensed fonts, punctuation, and line breaking. Narration may be diacritized; subtitles default to undiacritized Arabic unless requested otherwise.
6. Synchronize narration, subtitles, scene changes, animation, sound effects, and music against a single timeline.
7. Render through reproducible GitHub Actions workflows where possible. Do not require the user's phone or local machine to perform heavy rendering.
8. Validate the actual output, not only source files. Report duration, dimensions, frame rate, audio presence, subtitle checks, and visual inspection status when a render exists.

## Audio and subtitle contract
- Treat a user-supplied or locally generated WAV file as the canonical narration asset: voice.wav.
- Keep the full narration script separate from subtitle cues. Narration text may contain Arabic diacritics; subtitles must be undiacritized by default.
- Use one millisecond-based timeline for scenes, audio, subtitle cues, and sound effects.
- Validate WAV codec, sample rate, channels, duration, subtitle order, overlap, bounds, RTL direction, and Arabic diacritics before rendering.
- Never make cloud TTS, paid APIs, or external voice services a required production dependency.

## Motion timeline contract
- All render-critical animation is driven by a deterministic, seekable timeline in integer milliseconds.
- No wall-clock timers for scene state. Every seek must reconstruct the complete visual state, including visibility, transforms, click states, and captions.
- Scene events and subtitle cues must be validated for bounds, ordering, and overlap before render.

## Engineering constraints
- No paid APIs, SaaS dependencies, API keys, or external runtime services unless the user explicitly approves them.
- Prefer reproducible, pinned dependencies and open formats.
- Respect all upstream licenses, attribution, trademark restrictions, and font licenses. Maintain third-party notices.
- Do not assume a library supports Arabic/RTL until it is tested with Arabic fixtures.
- Keep source assets, project data, intermediate files, and final deliverables clearly separated.
- Never commit credentials, tokens, private data, or generated secrets.

## Definition of done
A task is complete only when all requested stages have been implemented and verified, or each blocker is explicitly documented with evidence and a concrete next step. A successful workflow must not be described as a successful MP4 render unless the artifact exists and has been inspected.
