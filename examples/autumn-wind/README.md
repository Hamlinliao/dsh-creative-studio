# 风阅秋日 · A Day in the Autumn Wind

> A 9:16 dynamic art picture book turned by the autumn wind.

**Interactive web piece · 2026**  
[Live](https://wind-reads-autumn.surge.sh/) · [Source on GitHub](https://github.com/Hamlinliao/A-Day-in-the-Autumn-Wind) · MIT License

<img src="cover.jpg" width="48%" alt="风阅秋日 title page with ink-wash trees and autumn leaves">
<img src="landscape.jpg" width="48%" alt="风阅秋日 illustrated autumn landscape">

## The piece

Five chapters of Hangzhou autumn, from 06:30 to 21:00, are five vertical pages. The page is not navigated by a menu. It is turned by a swipe, a page dot, or a breath: the viewer touches a leaf, grants microphone access, and blows to make the leaves on the current page lift and tremble. The current page never changes itself; when the wind stops, the book stays where the viewer left it.

The original source uses no framework, no build step, and no third-party runtime dependency. Video layers, page transitions, leaf motion, and the synthesized wind are all local.

## Why it is a Creative Studio reference

- **The constraint is the concept.** Vertical 9:16 images, a small number of chapters, and a slow time progression all belong to a picture book. They are not packaging around an arbitrary page.
- **The interaction is physical, not a trigger.** A swipe turns the page; a breath only moves the leaves on the page. One input does not secretly mean "next".
- **Sound is generated from the interaction.** The wind is synthesized from an analyser reading the microphone signal. Microphone input is processed locally, never recorded or uploaded.
- **Restraint is designed.** There is no automatic page turn, no classic nav bar, and the last page ends in a still night scene. The experience is allowed to stop.
- **Delivery includes fallbacks.** Poster frames, page dots, and swipe remain usable when a video loads slowly or the microphone is unavailable.

## Retrospective phase reading

The plugin did not exist when this work was made. This is a reading of the project through the six phases, not a record of the plugin producing it.

| Phase | What the work shows |
| --- | --- |
| Creative Planning | A single premise — "a book turned by wind" — with a fixed emotional arc and a clear anti-goal: no automatic flipping. |
| Visual Direction | One quiet ink-wash world, five time-of-day chapters, and a consistent minimal interface around the image. |
| Motion & Interaction | Swipe and page dots handle navigation; the breath interaction is deliberately separate and affects only the leaves. |
| Procedural Audio | Web Audio analysis and synthesis make a wind that responds to breath, including a local-only privacy boundary. |
| Experience Validation | Pointer handling must survive interrupted gestures; media load, muted autoplay policy, and microphone permission all need graceful states. |
| Creative Delivery | Live site, source, README, and MIT license make the piece reproducible and usable beyond its author. |

## Patterns to reuse

- Define the physical meaning of each input before implementing it.
- Keep one autonomous world layer and one causal reaction layer.
- Use the medium's own logic: page as paper, breath as wind.
- Provide a working path when a rich channel is unavailable.
- Let an ending be an ending.

## Stack

Native HTML / CSS / JavaScript · Pointer Events · two video layers · SVG and Web Animations API · Web Audio · Node static preview server · Surge.

## Credit and license

Code and original visual assets are released under the MIT License in the [source repository](https://github.com/Hamlinliao/A-Day-in-the-Autumn-Wind). The original site used a copyrighted background track; the public repository does not redistribute it and documents the substitute path. This Creative Studio example contains only the project's own screenshots.
