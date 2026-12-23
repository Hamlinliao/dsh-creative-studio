# 龙游十一味 · Longyou Eleven Tastes

> 人生一味，龙游很美味。
>
> A Taste of Longyou

**Interactive web piece · 2026**  
[Live](https://longyou-eleven-tastes.surge.sh/) · [Source on GitHub](https://github.com/Hamlinliao/longyou-eleven-tastes) · MIT License

<img src="cover.jpg" alt="龙游十一味 homepage: eleven watercolour dishes arranged on a bagua ring" width="100%">

## The piece

Eleven dishes from Longyou, Zhejiang, enter one by one along a circular food map. Each dish has its own watercolour colour, its own regional story, its own micro-motion, and its own procedural sensory sound. A single original score runs through the whole piece, with separate music, ambience, and food-sound tracks. The finale randomly lets four or five dishes be bitten or spooned, then returns every dish to the ring.

The experience is built as a small stage, not a catalogue. A single dish appears in a spacious 3:2 fixed frame. Names stay as live type, the paper surface remains continuous, and nothing cuts to a white flash between scenes.

<img src="detail.jpg" alt="龙游十一味 detail scene: a hand-painted baked flatbread with a bite mark" width="49%">
<img src="finale.jpg" alt="龙游十一味 finale: dishes returning to a circle" width="49%">

## Why it is a Creative Studio reference

- **Consistency is a system.** Eleven subjects have eleven different dynamics and sounds, but share the same paper ground, type roles, generous emptiness, and ring geometry. Consistency is not sameness.
- **Sound is causal.** Oil drops, bubbles, crumbs, steam, and a bite are not scored by a generic "food" loop. The visible event and the sound are launched by the same beat.
- **Interaction is embodied.** A bite removes a real irregular piece; a soup or jelly is spooned, not bitten. The interface understands what the subject is made of.
- **The material belongs to someone.** Hand-drawn source art, exact dish names, and the original score are treated as authored material, not placeholder content to be replaced by a generic style.
- **The delivery is self-contained.** No image, font, or audio CDN. The project uses local assets and an explicit license for code, artwork, score, and interface copy.

## Retrospective phase reading

The plugin did not exist when this work was made. This is a reading of the project through the six phases, not a record of the plugin producing it.

| Phase | What the work shows |
| --- | --- |
| Creative Planning | One premise — a winter table of native foods — plus a specific arc: empty paper, dishes arriving, individual encounter, tasting finale. |
| Visual Direction | A paper-and-watercolour system; each dish gets its own silhouette and scene while sharing typography, colour temperature, and framing. |
| Motion & Interaction | Hover, ring navigation, auto-tour, detail transitions, and a multi-stage finale with a clear return. |
| Procedural Audio | Three tracks plus per-dish ASMR beds and event sounds, all tied to scene changes and visible actions; an original local score gives the whole piece a time signature. |
| Experience Validation | Pointer, touch, keyboard, responsive layouts, reduced motion, and audio start/mute must be covered across the full ring and finale states. |
| Creative Delivery | Public demo, source, README, MIT license, and release video. The piece can be explained and run without the author. |

## Patterns to reuse

- Set one expressive system, then author the differences within it.
- Give material a cause: steam, crumbs, glisten, bubbles, and weight should each have a corresponding event.
- Write the interaction in the subject's terms ("bite", "spoon") rather than in the interface's terms ("click", "next").
- Treat the sound bed as a role system, not a single volume knob.
- Make the final beat a composition of the whole piece, not a modal saying "Thanks for visiting".

## Stack

Vite 7 · native JavaScript · GSAP · Web Audio API · local fonts and sprites · Playwright acceptance pass · GitHub Actions · Release asset.

## Credit and license

Food illustrations, original score, interface copy, and screenshots are by the project author and released under the MIT License in the [source repository](https://github.com/Hamlinliao/longyou-eleven-tastes). The local fonts are used under the SIL Open Font License. This Creative Studio example includes the project's own screenshots only.
