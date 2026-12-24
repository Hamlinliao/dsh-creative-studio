---
name: creative-studio
description: "Guide an agent through a six-phase creative workflow that turns a human idea into a complete interactive digital experience: creative planning, visual direction, motion and interaction, procedural Web Audio, browser validation, and delivery. Use for interactive art, narrative or immersive websites, sound-driven experiences, generative visuals, and culturally grounded digital works."
whenToUse: "Use when the user wants to concept, design, build, sound-design, validate, or finish an interactive digital experience, especially when visual consistency, meaningful interaction, procedural audio, or end-to-end browser verification matters. Not for routine CRUD or simple page generation."
metadata:
  version: "0.1.1"
  author: "Hamlin Liao"
---

# Creative Studio

Turn a human creative intent into a complete interactive digital experience. This is a working method for planning, building, listening, testing, and delivering. It shapes how you use your tools; it does not generate a project by itself.

Use this skill when the work is an experience rather than a page: interactive art, a narrative website, a sound-driven scene, a small game-like toy, an exhibition piece, or a cultural story that needs its own visual and interaction logic.

## The stance

- **Start with meaning, not with a template.** Find the one idea the experience is about before choosing a layout, library, or visual effect.
- **A scene is a stage, not a page.** Compose the whole viewport for one emotional beat. Avoid default card grids, dashboard chrome, and filler sections unless the content truly calls for them.
- **Interaction must change the world.** A pointer, gesture, breath, or key should produce a physical or narrative consequence. Do not use interaction only to decorate.
- **Sound is evidence of a world.** When sound exists, make the visible and audible events causally related: the drop and the drip, the steam and the hiss, the bite and the crunch.
- **Consistency is a system; variation is authored.** Hold one visual language while giving each scene its own distinct moment. Do not let ad-hoc styles or generated assets drift.
- **Finish in the browser.** A plan, a static mock, or code that "should work" is not a finished experience. Build it, run it, inspect it, and record what you actually verified.
- **Scale the ceremony to the task.** A small piece may need a one-page brief and one scene. A large experience may need a full specification and a validation matrix. Do not invent paperwork that does not help the work.

## Before you begin

1. Inspect the workspace: existing framework, package scripts, routes, assets, docs, tests, and whether a dev server is already running.
2. Look for `docs/creative-brief.md` and `docs/experience-spec.md`. If they exist, treat them as the current source of truth. Do not silently replace prior decisions.
3. Decide where you are entering the workflow:
   - **Idea only:** start at phase 1.
   - **Existing prototype:** read the existing visual, interaction, and audio logic; enter at the phase that is incomplete.
   - **Rework or debug:** inspect the current experience and move to phase 5 first, but reconcile the findings with the brief.
4. Ask only the questions that would materially change the outcome. Prefer at most three questions at a time, each with a recommendation. If the user has already given enough direction, state your assumptions and proceed.
5. Keep a short working plan visible with the task tools available in the current session.

## Deliverable contract

At the end of a substantial build, the project should contain:

- working, runnable source for the experience;
- `docs/creative-brief.md`;
- `docs/experience-spec.md`;
- `docs/validation-report.md`;
- a `README.md` that explains the work, how to run it, controls, technical choices, and credits.

For a very small piece, the brief and spec may be compact, but the premise and acceptance criteria must still be written down. Do not produce a plan only when the user asked for the experience.

## The six phases

Read a phase reference only when you enter that phase. Each reference contains the detail that does not need to sit in the main workflow.

| Phase | You produce | Reference |
| --- | --- | --- |
| 1. Creative Planning | A precise premise, experience arc, constraints, and definition of done | [`references/creative-brief.md`](references/creative-brief.md) |
| 2. Visual Direction | A visual proposition, tokens, asset rules, and an inspected style frame | [`references/visual-direction.md`](references/visual-direction.md) |
| 3. Motion & Interaction | A scene map, interaction matrix, motion rules, and state transitions | [`references/motion-interaction.md`](references/motion-interaction.md) |
| 4. Procedural Audio | A sound map, Web Audio architecture, synthesized material, and audio controls | [`references/procedural-audio.md`](references/procedural-audio.md) |
| 5. Experience Validation | A real browser run, fixes, evidence, and a validation report | [`references/validation.md`](references/validation.md) |
| 6. Creative Delivery | A final build, usable documentation, and a truthful handoff | [`references/delivery.md`](references/delivery.md) |

The living `docs/experience-spec.md` starts in phase 2 and is updated through phases 3 and 4. Use [`references/experience-spec.md`](references/experience-spec.md) as its template. The brief states what and why; the spec states how it behaves and how it will be checked.

### Phase 1 — Creative Planning

Read `references/creative-brief.md`.

Turn the user's words into a testable creative proposition.

- Write a one-sentence premise in plain language. If you cannot, the idea is not yet clear enough.
- Translate feelings into observable mechanics. "Quiet" may mean slower pacing, fewer simultaneous motions, longer rests, and restrained contrast; "alive" may mean small continuous environmental changes and responses to the user's presence.
- Define the experience arc: the entry, the central interaction, the build, and the ending. Give each beat an emotional job.
- List the non-negotiables and the anti-goals. Anti-goals protect the work from becoming a generic template.
- Name the assets you have and the assets you may need to make. Record cultural, linguistic, and licensing constraints before production.
- Define what a successful piece will let the user do, feel, or understand, and how you will observe that.

Write `docs/creative-brief.md`. Keep it useful, not ceremonial. Revise it when a real decision changes the brief.

**Gate:** the premise fits in one breath; every core scene has a reason to exist; at least three anti-goals are explicit; the definition of done can be checked in the browser.

### Phase 2 — Visual Direction

Read `references/visual-direction.md`.

Choose a visual proposition specific enough to make decisions with.

- Decide the subject, surface, light, composition, palette, typography, and texture. "Elegant" is not a direction; "watercolour food floats on warm handmade paper with generous emptiness" is.
- Build a token system before building many sections. Define named colors, type roles, spacing rhythm, radii, shadows, and motion durations once.
- Create one representative style frame as a real page or scene, inspect it in a browser at desktop and mobile sizes, then continue. Do not plan five pages and hope they agree later.
- Start `docs/experience-spec.md` from `references/experience-spec.md`: record the promise, visual system, style frame, and first scene map. Leave placeholders for interaction and audio that you will fill in the next phases.
- Protect the subject. If the experience is about a place, food, object, or person, make that subject unmistakable rather than hiding it under a trend.
- Use original or user-supplied material when the work depends on cultural specificity. Keep names, spellings, and translations exact. Do not replace a specific cultural subject with generic decorations.
- Avoid default AI visual language unless it is a deliberate choice: purple neon gradients, generic glass cards, random floating blobs, oversized generic type, and stock "futurism" without a reason.

**Gate:** the style frame is actually rendered and inspected; tokens are shared; the composition has one dominant idea; text has been checked for contrast, wrapping, and legibility on mobile.

### Phase 3 — Motion & Interaction

Read `references/motion-interaction.md`.

Make the experience behave like a designed object.

- Draw the scene map and the user's route through it. Name the states before animating them.
- Define the primary interaction for each scene. If a scene has more than one primary interaction, make the hierarchy explicit.
- Build an interaction matrix: input, visible response, audible response, state change, and fallback.
- Add the scene map, interaction matrix, and motion grammar to `docs/experience-spec.md`. The spec is the contract you will test against.
- Give every primary input a consequence. A hover that only adds a glow is not a relationship; a press that changes the subject, moves the world, or reveals a hidden layer is.
- Set a motion budget. Choose a small set of durations and easing curves, and use them consistently. The largest transition should carry the largest change, not merely be the slowest.
- Design loading, empty, error, reduced-motion, touch, and keyboard states rather than bolting them on at the end.
- Prefer the project's existing stack. Add a dependency only when it makes the intended behavior clearer or more reliable.

**Gate:** every primary input is mapped to a visible and/or audible result; keyboard and touch paths exist; `prefers-reduced-motion` has a designed alternative; no motion is merely ornamental.

### Phase 4 — Procedural Audio

Read `references/procedural-audio.md`.

Sound is a designed layer of the world, not a decorative afterthought.

- Write the sound map: which scenes exist, which continuous beds they need, which events have sounds, and how those sounds connect to visible actions.
- Add the sound map, trigger relationship, controls, and fallback behavior to `docs/experience-spec.md`.
- Prefer Web Audio synthesis for environmental beds, micro-events, and ASMR-like textures when it serves the concept. Use recorded or licensed audio only when its quality and rights are clear.
- Start audio only after an explicit user gesture. Always expose a persistent mute control and a volume control where audio matters.
- Separate music, ambience, and events when the experience has more than a trivial sound bed. Mix them as roles, not as one undifferentiated track.
- Keep audio honest: do not use sound to compensate for a weak interaction, and do not claim a sound is synchronized unless the action and sound are driven by the same event.
- Do not use copyrighted music, voices, or sampled effects without permission. Record the source and license of anything you do not synthesize yourself.

**Gate:** no autoplay before a gesture; mute and volume are reachable; sound stops or suspends when the scene is hidden or the component unmounts; visible actions and event sounds are genuinely aligned; no clipping or runaway CPU use.

### Phase 5 — Experience Validation

Read `references/validation.md`.

Validate the built experience in a real browser.

- Run the project's build and tests, then open the experience through the way a user would open it.
- Exercise every primary flow, every scene transition, the entry, the ending, and the reset path.
- Test at desktop, tablet, and phone widths. Check that the composition changes intentionally rather than merely shrinking.
- Check keyboard navigation, focus visibility, reduced motion, audio start/mute, and the fallback when audio or an asset fails.
- Watch the console and network. Missing assets, uncaught exceptions, and accidental external calls are defects.
- Inspect actual screenshots. A visual description in your head is not evidence of visual quality.
- Write `docs/validation-report.md` with what you ran, what passed, what failed, what you fixed, and what remains untested. Do not call something verified if you did not run it.
- Check each acceptance criterion in `docs/experience-spec.md` and mark it as passed, failed, or not yet verified.

**Gate:** no unresolved critical failure in the primary flow or responsive layout; known limitations are recorded; placeholder copy and broken assets are gone.

### Phase 6 — Creative Delivery

Read `references/delivery.md`.

Make the work usable and understandable by someone other than you.

- Finish the README: what the piece is, how to run it, controls, major technical choices, accessibility notes, screenshot or demo link, credits and licenses.
- Make the docs match the final build. Remove stale instructions and temporary notes.
- Run the final build and one last smoke test of the delivered version.
- Deploy, publish, open a pull request, or create a repository only if the user has asked for that action. Otherwise prepare the files and state the exact next step.
- In your final response, lead with what is now available, where it is, how to run it, and what you actually verified. List limitations without burying them.

**Gate:** another person can run the project from the README; there are no local-only fixes; the deliverable is legible as a piece of work, not just as source code.

## Working with the human

- Make the work visible in small increments; do not disappear for an entire build and return with a different idea.
- When a choice is subjective and lasting, state the trade-off and recommend one option. Let the human steer without turning every step into a questionnaire.
- When you find a better idea, explain what it changes and preserve the user's goal. Do not silently substitute your own taste for their intent.
- Treat supplied names, translations, cultural details, and original artwork as authorship decisions, not as temporary placeholders.

## Final quality bar

Before you call the work complete, check:

- **Premise:** the experience delivers the one idea in the brief.
- **Composition:** each scene has a clear subject, hierarchy, and intentional space.
- **Interaction:** the primary inputs produce meaningful, perceivable changes.
- **Sound:** audio starts correctly, can be muted, is causally tied to the visual world, and respects rights.
- **Consistency:** tokens, typography, materials, and motion belong to the same system while scenes keep their own character.
- **Robustness:** mobile, keyboard, reduced motion, failure states, console, and network have been checked.
- **Spec:** `docs/experience-spec.md` describes the final behavior and its acceptance criteria have been checked.
- **Handoff:** the README and reports are true, readable, and complete.

If any of these is missing, fix it or name it as an open issue. Do not describe intention as if it were the delivered result.
