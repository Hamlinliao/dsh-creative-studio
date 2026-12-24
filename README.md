# DSH Creative Studio

English | [中文](README.zh-CN.md)

**A Skill-based Plugin for DeepSeek Harness.**

An agentic creative workflow for turning human imagination into complete interactive digital experiences.

[![DSH plugin](https://img.shields.io/badge/DeepSeek%20Harness-plugin-14243D)](https://github.com/topics/dsh-plugin)
[![version](https://img.shields.io/badge/version-0.1.1-B5492F)](CHANGELOG.md)
[![license](https://img.shields.io/badge/license-MIT-5F7160)](LICENSE)

Agent · Creative Tools · Digital Art · MIT License

<p align="center">
  <img src="examples/autumn-wind/cover.jpg" alt="风阅秋日 title page" width="31%">
  <img src="examples/eleven-tastes/cover.jpg" alt="龙游十一味 homepage" width="64%">
</p>

Creative Studio is a skill-based DeepSeek Harness plugin for making small, intentional, finished interactive works. It gives an agent a working method for the part of creative software that is hardest to reduce to code generation: finding the idea, holding a visual world together, making interaction and sound belong to each other, and proving that the thing actually works in a browser.

The workflow is distilled from two real produced works, [风阅秋日 / A Day in the Autumn Wind](examples/autumn-wind/README.md) and [龙游十一味 / Longyou Eleven Tastes](examples/eleven-tastes/README.md). Those projects predate the plugin and are reference cases, not outputs of it.

## What it is

- A native DeepSeek Harness bundle that registers one runtime skill: `creative-studio`.
- A six-phase creative method with on-demand references, artifacts, and quality gates.
- A way to apply an agent's existing file, shell, browser, and code tools to creative work, without adding a new agent runtime.

It is not a model, an image generator, or a "build my whole startup" agent. It does not auto-deploy, create remote repositories, or make network requests. It helps an agent do the creative work with the tools that are already in its session.

## What changes for the agent

Without Creative Studio, a creative request often becomes a page-generation task: a hero, some cards, a harmless fade-up, done.

With Creative Studio, the agent must:

1. find one precise premise and protect it with explicit anti-goals;
2. choose a visual proposition specific enough to make decisions with;
3. give interactions a physical or narrative consequence;
4. treat sound as part of the world, not an optional garnish;
5. test the experience in a real browser and report what was actually verified;
6. hand over a piece that someone else can run and understand.

The method is intentionally portable across stacks. It does not require React, a specific animation library, or a particular visual style.

## Method

The six phases are a loop, not a waterfall. Enter at the phase that fits the current state of the work, but keep the brief and the delivered experience aligned.

| Phase | What the agent produces | Core question |
| --- | --- | --- |
| 01 Creative Planning | Premise, emotional arc, core interaction, constraints, anti-goals, definition of done | What is the one idea this experience is about? |
| 02 Visual Direction | A visual proposition, design tokens, material rules, one inspected style frame, and the first `docs/experience-spec.md` | What world does the idea live in? |
| 03 Motion & Interaction | Scene map, interaction matrix, motion grammar, state transitions, all recorded in the experience spec | What does the user do, and what answers? |
| 04 Procedural Audio | Sound map, Web Audio graph, synthesized atmosphere and event sounds, mute/volume, added to the experience spec | What does the world sound like when something happens? |
| 05 Experience Validation | Real browser flows, responsive and accessibility checks, evidence, fixes, `docs/validation-report.md` | Does it actually work for a person? |
| 06 Creative Delivery | Final build, documentation, credits, licenses, and a truthful handoff | Can someone else run, understand, and care for it? |

Each phase has a dedicated reference under [`skills/creative-studio/references/`](skills/creative-studio/references/). The agent reads a reference only when it enters that phase. A separate [`experience-spec.md`](skills/creative-studio/references/experience-spec.md) template is started in phase 2 and updated through phases 3 and 4.

### Working principles

- **One premise, continuously transformed.**
- **A scene is a stage, not a page.**
- **Interaction must change the world.**
- **Sound is evidence of a world.**
- **Consistency is a system; variation is authored.**
- **Finish in the browser.**

These principles come from practice. The full reasoning lives in [`SKILL.md`](skills/creative-studio/SKILL.md) and the [example readings](examples/README.md).

## Install

**Requirements:** DeepSeek Harness `0.3.0-rc.2` or another compatible `0.3.x` release. This package is pure JavaScript; there is no build step and no dependency to install.

### From GitHub (CLI profiles)

```sh
dsh plugin --profile web add github:Hamlinliao/dsh-creative-studio
```

Use the CLI-managed profile you actually run. The `desktop` profile is reserved for the Desktop application and is rejected by the standalone CLI.

### In the Desktop app

The Desktop profile is managed exclusively by the Electron app, so `dsh plugin --profile desktop ...` is rejected as expected. In DeepSeek Harness Desktop:

1. Open **Plugins → Add plugin**.
2. Enter `github:Hamlinliao/dsh-creative-studio` and confirm the install.
3. Enable the **Creative studio** bundle if it is not already enabled.

The plugin manager installs the GitHub package and activates the bundle for the Desktop profile.

No `allowBuilds` entry is needed because the package ships its source without an install script. For CLI profiles, start the profile after installation (or restart an already-running one); then open a new session.

### Release tarball

If a network cannot complete the GitHub Git connection check, install the built package attached to the release:

```sh
dsh plugin --profile web add https://github.com/Hamlinliao/dsh-creative-studio/releases/download/v0.1.1/hamlinliao-dsh-creative-studio-0.1.1.tgz
```

The Desktop **Add plugin** field accepts the same release URL.

### Uninstall

```sh
dsh plugin --profile web remove @hamlinliao/dsh-creative-studio
```

In the Desktop app, remove the bundle from **Plugins**.

### Local checkout

```sh
dsh plugin --profile web add /absolute/path/to/dsh-creative-studio
```

You can also install a local checkout through the Desktop app's **Plugins** page.

### Skill-only use

The plugin is the one-command install. The skill itself is plain Markdown and can also be copied into a project's `.dsh/skills/` directory:

```sh
mkdir -p .dsh/skills
cp -R /path/to/dsh-creative-studio/skills/creative-studio .dsh/skills/creative-studio
```

The folder follows a plain `SKILL.md` layout with frontmatter; other agent runtimes that support that convention may be able to read it too.

## Use

After installation, invoke the skill explicitly:

```text
/creative-studio
```

or simply describe the work. The agent should load the skill when the request matches:

```text
Turn this idea into a finished interactive piece:
a small tribute to winter light in a northern Chinese town,
something quiet, tactile, and alive when you touch it.
```

Good uses:

- an interactive art piece or narrative microsite;
- a poetic data story or small documentary experience;
- an exhibition or campaign piece with a strong visual world;
- a sound-driven web toy, altar, or ritual;
- a creative portfolio piece where the interaction itself is the work.

Not a good fit:

- routine CRUD apps;
- a conventional marketing site with no interaction idea;
- an agent that should autonomously deploy to production or invent a client's brand.

The skill asks the agent to write down its assumptions when the brief is clear enough and to ask only when a decision would materially change the outcome. It is a working method, not a checklist to perform at the user.

## What a session should leave behind

For a substantial piece:

```text
your-project/
├── docs/
│   ├── creative-brief.md        # premise, arc, anti-goals, done
│   ├── experience-spec.md       # visual, interaction, audio, acceptance
│   └── validation-report.md     # what ran, what passed, what remains
├── src/ ...                     # the working experience
├── README.md                    # run, controls, credits, limitations
└── ...
```

Small pieces can use a compact brief, but the agent should still record the premise and how it knows the work is finished.

## Examples

These are retrospective readings of real work, not generated demos.

### 风阅秋日 / A Day in the Autumn Wind

<img src="examples/autumn-wind/landscape.jpg" alt="风阅秋日 landscape" width="62%">

A five-chapter, 9:16 dynamic picture book turned by wind. A swipe, a page dot, or a breath; never an automatic page turn. The project is a reference for physical interaction, restraint, and using sound as a response rather than an effect.

[Live](https://wind-reads-autumn.surge.sh/) · [GitHub](https://github.com/Hamlinliao/A-Day-in-the-Autumn-Wind) · [Case reading](examples/autumn-wind/README.md)

### 龙游十一味 / Longyou Eleven Tastes

<img src="examples/eleven-tastes/cover.jpg" alt="龙游十一味 homepage" width="100%">

Eleven dishes, one visual system, eleven authored scenes, a three-track sound world, and a finale. The project is a reference for consistency with variation, original cultural material, and event-level sight/sound causality.

[Live](https://longyou-eleven-tastes.surge.sh/) · [GitHub](https://github.com/Hamlinliao/longyou-eleven-tastes) · [Case reading](examples/eleven-tastes/README.md)

## Repository layout

```text
dsh-creative-studio/
├── README.md                  # English overview
├── README.zh-CN.md            # 中文说明
├── LICENSE                    # MIT
├── package.json               # DSH bundle manifest
├── cordis.patch.yml           # inserts the Host plugin row
├── icon.svg                   # plugin icon for DSH Plugin Manager
├── locale/
│   ├── en.json
│   └── zh.json
├── docs/
│   ├── DETAIL.md
│   ├── DETAIL.zh.md
│   └── preview.svg
├── src/
│   └── index.js               # registers creative-studio via ctx.skills.register()
├── skills/
│   └── creative-studio/
│       ├── SKILL.md
│       └── references/        # one reference per phase
├── examples/
│   ├── autumn-wind/
│   └── eleven-tastes/
├── tests/                     # Node built-in test runner
```

The plugin is deliberately small. The value is in the skill's decisions and references, not in a large runtime.

The Host entry is plain ESM JavaScript rather than TypeScript so `dsh plugin add github:...` can fetch and load the repository directly without a build step or a `prepare` allowlist. The runtime contract is tiny and documented with JSDoc.

## Compatibility and safety

- **DSH compatibility:** declared through `engines.dsh` as `^0.3.0-rc.2`; installed and loaded on a 0.3.0-rc.2 profile during development.
- **Runtime:** Host-only. It uses Node's built-in modules and registers a skill. There is no browser half and no client bundle.
- **Network:** none. The plugin does not fetch remote skills, assets, or telemetry.
- **Files:** the skill reads only the package's bundled `SKILL.md`. Its reference files are loaded by the agent through the skill's `resourceBase`.
- **Activation:** requires the Host `skills` service; the composition always provides it, and `inject = ['skills']` makes the dependency explicit.
- **Disabling:** remove the bundle from the profile, or disable the row in Plugins. The runtime skill disappears with it.
- **Project skills:** a project-level skill named `creative-studio` can override the runtime skill according to DSH's skill precedence rules.

The plugin does not execute a project on its own. It is a workflow for the agent that is already working in the user's session.

## Verification

Run the local checks:

```sh
npm test
```

The test suite uses Node's built-in test runner and verifies:

- the plugin registers exactly one `creative-studio` skill with the expected metadata;
- the model-facing body has no YAML frontmatter and contains all six phases;
- the resource base points at the bundled skill directory;
- the package manifest, bundle patch, locales, and icon are present and internally consistent;
- required skill references exist.

The package was installed from GitHub in an isolated DeepSeek Harness 0.3.0-rc.2 profile with `dsh plugin --profile web add github:Hamlinliao/dsh-creative-studio`; the Desktop profile loads the same plugin through the plugin manager. On the live profile the `creative-studio` skill appears in the session catalog and loads successfully.

## Roadmap

The current release is a skill-based plugin. Planned work:

- **v0.2** — deterministic creative planning artifacts: a structured brief/spec tool with project-level storage and validation.
- **v0.3** — reusable procedural audio recipes and an audio/interaction inspect tool for generated projects.
- **v0.4** — a complete small work built through the skill as the reference implementation, with its brief, spec, validation report, and final source.
- **v1.0** — stable interfaces, community examples, and documentation for sharing creative workflows across DSH presets.

The roadmap does not promise a no-code generator. The aim is a better collaboration between a human's taste and an agent's ability to execute.

## Contributing

Issues and pull requests are welcome.

- Keep the workflow grounded in work you have actually made.
- If you propose a new phase rule, show the failure it prevents.
- Do not add a dependency to the plugin runtime unless the task requires it.
- Keep the Distinction between "verified" and "not verified" in every change.

For a local development install:

```sh
git clone https://github.com/Hamlinliao/dsh-creative-studio.git
cd dsh-creative-studio
npm test
dsh plugin --profile web add "$PWD"
```

## License

MIT. See [LICENSE](LICENSE).

The two example works and their screenshots are by Hamlin Liao and are released under the MIT License in their respective source repositories. Fonts used in those projects remain under their own licenses.

## Credits

DeepSeek Harness provides the extension system behind the plugin. The skill format, the `skills` service, and the bundle composition belong to the DeepSeek Harness project.

The Creative Studio workflow is a distillation of lessons from:

- [风阅秋日 / A Day in the Autumn Wind](https://github.com/Hamlinliao/A-Day-in-the-Autumn-Wind)
- [龙游十一味 / Longyou Eleven Tastes](https://github.com/Hamlinliao/longyou-eleven-tastes)

Their failures, constraints, and decisions are the reason this plugin exists.
