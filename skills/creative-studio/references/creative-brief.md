# Creative brief

Use this reference in phase 1. The brief is the design's source of truth. Keep it short enough to re-read, specific enough to make decisions with, and honest enough to revise when reality changes.

## What the brief must settle

1. **Premise** — one sentence, in the user's language if possible.
2. **Why it should exist** — the feeling, idea, memory, or question the piece is trying to make available.
3. **Audience and setting** — who encounters it, where, on what device, and for how long.
4. **Experience arc** — the beats from entry to ending. Each beat has an emotional job and a reason the user moves to the next one.
5. **Core interaction** — what the user does that makes the world respond. One primary relationship is stronger than five competing ones.
6. **Non-negotiables** — three to five constraints that protect the idea.
7. **Anti-goals** — what the piece must not become. Write these as concrete temptations, not vague dislikes.
8. **Assets and constraints** — supplied images, text, audio, cultural requirements, technology, accessibility, time, and rights.
9. **Definition of done** — observable outcomes that can be checked in the browser.

## Working template

```markdown
# Creative brief — <working title>

## Premise
<One sentence. What is this experience about, and what does the user do inside it?>

## The feeling
<What should the user feel or understand during the experience? Translate this into pacing, material, light, sound, and interaction.>

## Audience and context
<Who is it for, where will they encounter it, on what device, and for how long?>

## Experience arc
| Beat | What happens | Emotional job |
| --- | --- | --- |
| Entry | | |
| First contact | | |
| Core interaction | | |
| Turn / intensification | | |
| Ending / aftertaste | | |

## Core interaction
<The single most important input and the world's response to it. What changes? What persists? What can the user discover?>

## Non-negotiables
- 
- 
- 

## Anti-goals
- 
- 
- 

## Assets and constraints
- Supplied artwork, copy, audio, names, translations:
- Cultural or narrative accuracy requirements:
- Technical constraints:
- Accessibility constraints:
- Rights and licenses:

## Definition of done
- [ ] 
- [ ] 
- [ ] 

## Open questions
- 
```

## Turning adjectives into mechanics

An adjective is not yet a direction. Convert it:

| Feeling | Observable mechanics |
| --- | --- |
| quiet | fewer simultaneous motions, slower rests, restrained contrast, softer or no sound |
| alive | small ambient changes, response to presence, variable timing, a world that continues without the user |
| tactile | material surfaces, pressure/impact responses, physical transitions rather than fades |
| precise | consistent geometry, sharp focus states, restrained motion set, stable type grid |
| nostalgic | slower pacing, a small number of familiar details shown closely, texture, absence rather than decoration |
| uncanny | mismatch between cause and effect, delayed feedback, impossible physics, sound that appears to come from elsewhere |

A direction must constrain implementation. If a phrase does not tell you what to build and what not to build, it is not a direction yet.

## Scale it to the piece

- A small piece can fit on one page: premise, arc, interaction, anti-goals, done.
- A large experience should still keep the brief readable. Put interface inventories, technical architecture, and detailed asset tables in `docs/experience-spec.md`.
- If the user supplies a complete creative direction, do not rewrite it to show initiative. Restate it accurately and add only the decisions that are genuinely missing.

## Exit gate

- The premise can be said in one breath.
- Every core scene has an emotional or narrative job.
- At least three anti-goals are concrete.
- The definition of done is observable in the running experience.
- You know which uncertainties require the human's judgment and which you can decide yourself.
