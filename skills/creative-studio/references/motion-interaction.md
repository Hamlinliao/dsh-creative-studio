# Motion and interaction

Use this reference in phase 3. Interaction gives the experience its behavior; motion makes that behavior legible.

## Map before you animate

Draw the experience as a small state machine:

```text
entry -> idle -> inspecting / exploring -> transformation -> resolution -> reset
              \-> help / audio controls
```

Name the scenes and the transitions between them. Define what persists across a change (sound bed, cursor, selected object, memory) and what resets. Never animate an unnamed state.

## Interaction matrix

For every meaningful input, write one row. If a row cannot be completed, the interaction is not designed yet.

| Input | Visible response | Audible response | State change | Fallback |
| --- | --- | --- | --- | --- |
| e.g. press and hold on the leaf | leaves lift and rotate with pressure | synthesized wind rises | current page reacts, page does not change | press-and-release still produces a small response; no microphone required |

One primary interaction per scene is usually stronger than many equal ones. Secondary controls can exist, but they should not compete with the main relationship.

## Give input a consequence

- A primary input should change the subject, the world, the user's position in it, or the narrative state. A temporary glow is not enough.
- Pair input with immediate perceptual feedback. A state change that lacks obvious visible feedback feels broken even if a sound plays later.
- Respect the medium's physical logic. A swipe has direction and momentum; a breath has duration and force; a click has selection or pressure. Use that logic rather than mapping every input to "next".
- Avoid generic page-flip animations if the concept is not a book. Find the motion the idea itself implies.
- Preserve a way back. Every exploration state needs a clear return, reset, or ending.

## Motion grammar

Choose a small motion system:

- 2–4 duration steps (for example, short feedback, scene change, long atmospheric move);
- 1–2 easing curves that fit the material;
- rules for what may move, what stays still, and what must never move;
- a difference between ambient motion (the world breathing) and causal motion (the user's action).

Principle: the largest change earns the longest motion, but duration is not emphasis. A scene change can be composed and quick; an atmospheric drift can be slow and quiet.

Avoid:

- every element fading and sliding up on every section;
- infinite loops with no rest;
- simultaneous large motions across unrelated elements;
- scroll-jacking or gesture capture without a clear escape;
- long animations that delay access to the core interaction.

## Implementation choices

- Start with the project's existing stack and patterns.
- CSS transitions and the Web Animations API are enough for many scene changes. Use GSAP or another animation system when sequencing, timeline control, or complex state transitions justify it.
- Prefer transforms and opacity. Animate layout properties only when the layout change is the point and has been measured.
- Keep one source of truth for scene/state. Do not let CSS, JavaScript, and audio each infer a different current state.
- For canvas or WebGL, cap pixel ratio, pause off-screen work, handle context loss, and provide a static fallback.
- Clean up listeners, timelines, animation frames, and audio nodes when a scene unmounts.

## Accessibility and input coverage

- Every pointer-only interaction needs a keyboard and a touch path where the content is necessary.
- Show focus. Use visible focus, not outline suppression.
- Respect `prefers-reduced-motion`. Keep the state change, remove continuous or high-amplitude motion, and preserve the narrative.
- Do not rely on hover alone to reveal essential information.
- Support touch targets large enough to operate comfortably.
- Ensure content order and screen-reader labels survive visual composition. Decorative layers should be hidden appropriately.

Example reduced-motion rule:

```css
@media (prefers-reduced-motion: reduce) {
  .ambient,
  .page-turn {
    animation: none !important;
    transition-duration: 0.01ms !important;
  }
}
```

Do not disable the interaction itself. Replace sweeping motion with an immediate crossfade or state change.

## Gate

- The scene map and interaction matrix exist.
- Every primary input has a visible consequence and a defined fallback.
- Keyboard, touch, and reduced-motion paths are implemented.
- The largest motion is intentional and the world can rest.
- State persists and resets correctly.
- The scene map, interaction matrix, motion grammar, accessibility path, and affected acceptance criteria are recorded in `docs/experience-spec.md`.
