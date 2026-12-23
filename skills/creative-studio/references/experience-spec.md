# Experience spec

Use this template in phase 2 and keep it current through phases 3 and 4. The creative brief says what the piece is and why it should exist. The experience spec says exactly how the built piece will behave, so design, code, sound, and validation are working from the same contract.

Write it to `docs/experience-spec.md`. A small piece can compress sections, but do not omit the scene, interaction, sound, or acceptance sections.

## Working template

```markdown
# Experience spec — <working title>

## Promise
<One sentence. What the user will be able to do, feel, or discover.>

## Experience beats
| # | Beat | User state | What changes | Why it exists |
| --- | --- | --- | --- | --- |
| 1 | Entry | | | |
| 2 | First contact | | | |
| 3 | Core interaction | | | |
| 4 | Turn | | | |
| 5 | Ending / aftertaste | | | |

## Visual system
- Visual proposition:
- Signature motif:
- Surface / material:
- Light and atmosphere:
- Composition rule:
- Palette roles (not just hex values):
- Typography roles:
- Style frame path:

## Scene map
| Scene | Input | Primary response | Persists from previous state | Exit condition |
| --- | --- | --- | --- | --- |
| | | | | |

## Interaction matrix
| Input | Visible response | Audible response | State change | Fallback |
| --- | --- | --- | --- | --- |
| | | | | |

## Motion grammar
- Ambient motion:
- Causal motion:
- Duration and easing tokens:
- Largest transition:
- Reduced-motion alternative:

## Sound system
- Sound roles:
- Buses and defaults:
- Continuous beds:
- Event map (visible event -> sound -> trigger):
- Start gate and controls:
- Recorded vs synthesized sources and licenses:
- Silent fallback:

## Accessibility
- Keyboard path:
- Focus behavior:
- Touch targets:
- Contrast checks:
- Reduced-motion behavior:
- Labels and alternative text:
- Content that must not depend on sound:

## Performance and failure
- Largest assets and intended loading strategy:
- Canvas / WebGL constraints:
- Behavior when an asset, audio, or optional feature fails:
- Cleanup on scene change / unmount:

## Acceptance criteria
- [ ] The premise is visible in the first scene without reading a caption.
- [ ] The primary input produces the specified change in every required state.
- [ ] All scenes can be reached and exited through their intended paths.
- [ ] Keyboard and touch paths work for every necessary action.
- [ ] Reduced motion keeps the state change and removes unsafe motion.
- [ ] Audio starts only after a gesture, can be muted, and fails silently without breaking the experience.
- [ ] Mobile composition has been checked at 390x844 and 375x667.
- [ ] Console and network show no unexpected errors or external calls.

## Assets and dependencies
| Asset / dependency | Purpose | Source | License | Local / remote |
| --- | --- | --- | --- | --- |
| | | | | |

## Open decisions
- Decision:
  - Options:
  - Recommendation:
  - Owner / deadline:
```

## How to keep it honest

- Write the first version after the style frame has been inspected. Do not write a speculative spec for sections that do not exist yet.
- Update the relevant section when a design decision changes. The spec should describe the built experience, not the first idea.
- Make acceptance criteria observable. "Feels premium" is not testable; "the subject occupies roughly half the visual field at 1440x900 and is not clipped at 390x844" is.
- If a planned interaction is cut, remove it from the spec and record why in the brief or delivery notes. Do not leave stale requirements.
- Use the validation report to mark which acceptance criteria were actually checked.

## Exit check

- Every required scene and primary interaction has a row.
- Audio start, mute, sync, and fallback are specified.
- Accessibility and reduced-motion behavior are specified.
- Acceptance criteria can be checked in the browser.
- Another developer could implement the experience from this document without guessing the primary behavior.
