# Experience validation

Use this reference in phase 5. The goal is not to run a test script. It is to know what a real person will encounter in the browser and report it honestly.

## Validation matrix

Test the actual built experience, not only source code.

| Area | What to check |
| --- | --- |
| Build | install, build, typecheck, and tests that exist for the project |
| Entry | title, favicon, first meaningful scene, fonts, no flash of missing content |
| Primary flow | every primary input, every scene, every transition, the ending and reset |
| States | loading, empty, error, audio blocked, motion reduced, offline if promised |
| Audio | starts only after a gesture; mute; volume; scene changes; no ghost loops |
| Responsive | 1440×900, 768×1024, 390×844, 375×667; text not clipped or overlapping |
| Keyboard | reachable interactive elements, visible focus, Escape/back where relevant |
| Accessibility | contrast, alt text, labels, landscape/portrait composition as relevant |
| Console / network | page errors, failed requests, unintended external calls, leakage after unmount |
| Performance | first paint, long tasks, runaway loops, heavy textures, paused offscreen scenes |
| Delivery | production build, direct URL refresh, asset paths, README instructions |

## Browser checks with Playwright

Use the project's installed test runner if it has one. If Playwright is not installed, either add it as a development-only tool when the project warrants it, or use the browser tools available in the session. Do not claim browser verification from a code read.

The following is a starting skeleton; replace the labels and actions with the real experience:

```ts
import { test, expect } from '@playwright/test';

test('core creative flow', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page.locator('body')).toBeVisible();

  // Replace with the real entry and core interaction.
  await page.getByRole('button', { name: /begin/i }).click();

  // Assert a consequence, not implementation details.
  await expect(page.locator('[data-visible="true"]')).toBeVisible();
  expect(errors).toEqual([]);
});
```

For a piece whose core is sound, also assert:

- the audio control changes state;
- the document becomes silent after mute;
- the context is not running before a gesture.

Do not assert that audio "sounds good"; that is a design judgment. Assert that the state and controls work, then listen to it if you can.

## Screenshot and visual review

Take screenshots of representative states:

- entry;
- one mid-experience scene where the subject is active;
- the ending;
- mobile portrait;
- any critical error or no-audio state.

Inspect them. Look for clipped type, awkward overlap, subject hidden behind controls, inconsistent spacing, scrollbars, blurry assets, and "empty because it did not load" frames. A screenshot is evidence, not decoration.

## Report template

```markdown
# Validation report

- Date:
- Build / commit:
- Environment:
- Primary browser(s):
- Viewports:

## What I ran
- Build:
- Tests:
- Manual flows:
- Browser / device emulation:

## Results
| Flow / check | Result | Evidence or note |
| --- | --- | --- |

## Issues fixed during this pass
- 

## Open issues / limitations
- 

## Not verified
- 
```

Keep the report short and concrete. "Smoke test" is not a result; "loaded home, entered scene 2 with the leaf click, no console errors" is a result.

## Severity

- **Critical:** the experience cannot load, the primary interaction does not work, content is unreadable, or a release would mislead the user.
- **Major:** a primary path fails on mobile or keyboard, audio cannot be muted, a scene clips critical content, or console errors break trust.
- **Minor:** small typing issues, subtle spacing drift, non-blocking polish that should be recorded.

Critical and major issues must be fixed or explicitly called out before delivery. Do not downgrade an issue because it is difficult.

## Gate

- The running experience was exercised end to end.
- Every requested behavior has an observable result.
- Responsive and reduced-motion states were checked.
- Open issues and untested areas are recorded without euphemism.
