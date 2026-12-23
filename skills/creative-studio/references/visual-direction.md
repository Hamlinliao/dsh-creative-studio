# Visual direction

Use this reference in phase 2. The goal is not "a style". It is a system of decisions that makes the work recognizable in three seconds and coherent across every scene.

## Start with a visual proposition

Write one or two sentences that describe the world:

- the primary subject and its treatment;
- the surface or material it appears to live on;
- the light and atmosphere;
- the compositional instinct;
- what the viewer should notice first.

Examples of a usable proposition:

- "A vertical watercolour picture book: soft ink-wash landscapes on warm paper, title-like typography, one season moving at a time."
- "A winter table of native foods: eleven hand-painted dishes on a warm oatmeal surface, generous emptiness, one dish alive at a time."

A proposition should rule things out. If it could describe any premium landing page, it is too generic.

## Define tokens before sections

Create named tokens in the project's natural place (CSS custom properties, design tokens, a theme module). Keep the set small.

| Token family | Decide |
| --- | --- |
| Surface | page ground, paper grain, material texture, scrims |
| Ink | primary text, secondary text, disabled text, inverse text |
| Accent | one signature accent, its hover/active relationship, functional states |
| Line | hairline, border, focus ring |
| Type | display face, body face, numeric face, weights, scale, line lengths |
| Space | base rhythm, large rests, section gaps, edge margins |
| Shape | radius logic, crop logic, shadow logic |
| Motion | durations, easing curves, shared transition names |

Do not invent tokens that nothing uses. Do not leave colors as repeated literals in fifty files.

## The style frame

Before building every scene, build one representative frame.

- It should contain the most important composition, typography, material, and one signature interaction.
- Render it as a real page at desktop and mobile widths.
- Inspect it. Check subject size, first-read order, overlaps, contrast, crop, and whether it feels like the concept rather than a template.
- Only then propagate the system. The first frame is an argument; the rest of the piece is the proof.

## Composition

- Give each scene one dominant subject and one dominant reading path.
- Use the whole viewport deliberately, but do not fill every part. Space is an active material.
- Compose around the subject's real silhouette. Do not force an illustration into a generic rectangle or card.
- Treat transitions as changes of state in the same world, not navigations between unrelated slides.
- On mobile, recompose. A squeezed desktop layout is not a mobile design.
- Check safe areas, dynamic viewport height, and text collision with decorative layers.

## Typography and language

- Use type roles, not type moods. A title, a label, and a body line have different jobs.
- Keep display type short. If a sentence needs to be read as part of the experience, set it as readable body copy.
- For Chinese and Latin together, test the actual fallback or bundled fonts. Do not assume a Latin display face has suitable Chinese glyphs.
- Preserve supplied names, spelling, and translations exactly. If a transliteration or translation is uncertain, mark it for confirmation instead of inventing one.
- Self-host fonts when the work must run offline or be reproducible. Respect font licenses.

## Color, contrast, and material

- Start with a small, intentional palette. A signature accent becomes meaningful when it is not everywhere.
- Test contrast for actual text sizes and interactive states. Decorative beauty does not excuse unreadable labels.
- A material should be visible as a surface, not just a background image. Decide how it reacts to light, layering, and movement.
- Use grain, wash, and texture with restraint. A texture that competes with the subject is noise.
- Make sure the design survives the color environment where it will live. If dark mode is in scope, it needs its own decisions rather than an inverted palette.

## Assets and cultural specificity

- Use original, user-supplied, or clearly licensed assets. Record the source and license for anything you did not make.
- Do not substitute a general-purpose illustration for a specific cultural subject when the specificity is the point.
- Names, dishes, objects, places, and rituals are content. Research them or ask. Avoid decorative "Asian" motifs that are not grounded in the work.
- If you generate exploratory images, keep them as exploration. Production assets should stay consistent with the visual proposition and should be reproducible or documented.
- Preserve original aspect ratios and pixel detail where the subject needs it. Do not upscale a small image into a hero without accounting for loss.

## Anti-patterns to question

- purple/blue gradient glow as the default meaning of "AI" or "future";
- glassmorphism cards with no material reason;
- huge generic type over an unrelated stock photo;
- a grid of identical cards for content that has different emotional roles;
- floating blobs and meaningless 3D shapes that do not interact with the subject;
- every section entering with the same fade-up motion;
- random textures and inconsistent corner radii;
- "art direction" described only with adjectives.

## Exit gate

- A real style frame exists, has been rendered, and has been inspected.
- Tokens are defined and reused.
- One signature visual idea is recognizable without reading the title.
- Text is legible at the smallest supported viewport.
- Original assets and cultural details are documented.
- The visual system and style-frame path are recorded in `docs/experience-spec.md`.
