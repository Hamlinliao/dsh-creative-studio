# Creative delivery

Use this reference in phase 6. A creative experience is finished when someone else can open it, understand it, and run it.

## README checklist

- One-line title and a plain-language description of the experience.
- A live link if one exists, plus local run instructions.
- One or two real screenshots of the finished work.
- Controls and interaction notes, including keyboard and touch where relevant.
- Major technical choices and any dependencies.
- Audio: how to start it, mute it, and what is synthesized versus recorded.
- Accessibility notes (reduced motion, keyboard, contrast, captions if applicable).
- Credits: text, images, fonts, audio, collaborators, and their licenses.
- Known limitations.

Do not fill the README with a manifesto. Make it useful first and beautiful second.

## Build and deploy

- Run the production build and open the built artifact, not only the dev server.
- Check the base path and direct-link refresh behavior.
- Check that the deployed environment has what permissions require. Microphone and some audio features require a secure context.
- Verify fonts, images, and audio paths after deployment. A local-only asset is a broken deployment.
- Use a missing or intentional no-audio fallback if the deployment cannot provide audio.
- Do not write secrets, local absolute paths, or internal URLs into the repository.
- Publish, deploy, open PRs, or create repositories only when the user has asked for those actions.

## Licenses and credits

- Record the license for all third-party code, fonts, images, audio, and text.
- Use original or permission-cleared material for the core aesthetic. If the user supplied assets, preserve their attribution and usage limits.
- Do not include copyrighted music, sampled film audio, or unofficial character assets without permission.
- If you generated a sound or image procedurally, describe the tool/process and whether it is reproducible.

## The final handoff

Lead with the result:

1. What is now available, in one sentence.
2. The path/URL to open it.
3. How to run it locally if relevant.
4. What was verified and how.
5. Any open limitations, clearly separated.
6. The next optional action, if the user may want one.

Link files using their real paths. Do not say "done" before the built experience exists. Do not describe work as verified that was only planned.

## Gate

- The final build exists and loads through the documented path.
- The README matches the actual controls and behavior.
- Credits and licenses are present.
- Known limitations are visible.
- The handoff lets another person take the next step without asking where things are.
