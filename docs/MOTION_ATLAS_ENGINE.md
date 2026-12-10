# Motion Atlas Engine — Phase 11

This phase turns the supplied motion atlas into a deterministic, semantic motion vocabulary rather than a random effect list.

## Included
- Catalogs for entrances, exits, transitions, loops, impacts, and kinetic typography.
- Easing functions (Sine, Quad, Cubic, Quart, Quint, Expo, Circ, Back, Elastic, Bounce) evaluated as functions of normalized time.
- Intent policy: entrances ease out, exits ease in, transitions ease in/out, impacts use a sharp expo response, playful actions may use elastic motion, and mechanical movement stays linear.
- Semantic scene selection for process journeys, interface demonstrations, data visualization, abstract concepts, and hero statements.
- Stable seeded variation so the same scene always selects the same motion.
- Millisecond timeline evaluation with no timers or hidden wall-clock state.
- Validation for event bounds, category, motion, and easing names.

## API
Load `engine/motion/motion-atlas.js` in Node or the browser. Use `selectForScene(scene)` for semantic direction, `selectVariation(category, seed)` for deterministic variation, `validateEvent(event, durationMs)` before rendering, and `evaluateEvent(event, timeMs)` for seekable numeric state.

## Scope and limitations
The catalog names are a supported vocabulary, not a claim that every named visual effect has a renderer implementation. This phase supplies deterministic easing and generic opacity/position/scale evaluation. Specialized effects (masks, particles, liquid morphs, 3D, advanced typography) must be implemented and visually verified in renderer-specific follow-up phases before being advertised as production-ready.

## Verification
Run `node --test tests/motion-atlas.test.js`. This unit suite verifies easing finiteness, semantic selection, deterministic variation, event validation, and seek behavior.
