---
name: motion-graphics
description: Designs and implements polished explanatory motion systems, animated diagrams, interfaces, icons, shapes, transitions, and camera movement.
---

# Motion Graphics

## Visual storytelling
- Prefer purposeful animated diagrams, spatial metaphors, interfaces, object interactions, and progressive reveals over static text cards.
- Match visual objects to the exact concepts being narrated; e.g. show a server/network element when the narration introduces a server.
- Animate cause and effect: clicks trigger responses, packets travel along routes, components connect, and data changes visibly.
- Use hierarchy, negative space, depth, controlled camera movement, easing, anticipation, follow-through, and motion blur only where they improve clarity.
- Vary composition, visual metaphor, pacing, and transition grammar across scenes and projects.

## Scene specification
Every scene should define its purpose, duration, visual layers, entry/exit, animation beats, camera state, narration interval, subtitle interval, and sound cues.

## Quality constraints
- Avoid decorative motion that distracts from the explanation.
- Avoid generic repeated layouts and unexplained icon collections.
- Keep text readable at the target device size and respect safe areas.
- Use consistent icon families and record their licenses.
- Test rendering determinism and performance before scaling resolution or frame rate.


## Event-driven motion requirements
- Describe the visual event for each narration beat before implementing the scene.
- Use a single project timeline in integer milliseconds for all motion and subtitle cues.
- Every animation must be deterministic and seekable; never use setTimeout, setInterval, or CSS-only wall-clock timing for render-critical state.
- Use SVG/HTML shapes and purposeful visual metaphors (device, router, server, data packets, cursor) to explain concepts.
- Show an object only when its corresponding event occurs; hide/reset it correctly when seeking backward.
- Make the cursor movement and click visibly land on the intended UI control.
- Keep Arabic captions unvowelled, RTL, readable, and within the lower safe area.
- Test timeline boundaries, event ordering, subtitle intervals, and key frames in CI.
