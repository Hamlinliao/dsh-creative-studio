/**
 * DSH Creative Studio.
 *
 * A Host-only bundle that registers the `creative-studio` runtime skill.
 * The skill is plain Markdown on disk, so the same folder can also be
 * installed through DSH's filesystem skill provider.
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL_NAME = 'creative-studio';
const SKILL_DESCRIPTION =
  'Guide an agent through a six-phase creative workflow that turns a human idea into a complete interactive digital experience: creative planning, visual direction, motion and interaction, procedural Web Audio, browser validation, and delivery. Use for interactive art, narrative or immersive websites, sound-driven experiences, generative visuals, and culturally grounded digital works.';
const SKILL_WHEN_TO_USE =
  'Use when the user wants to concept, design, build, sound-design, validate, or finish an interactive digital experience, especially when visual consistency, meaningful interaction, procedural audio, or end-to-end browser verification matters. Not for routine CRUD or simple page generation.';

const skillDirectory = dirname(
  fileURLToPath(new URL('../skills/creative-studio/SKILL.md', import.meta.url)),
);
const skillFile = join(skillDirectory, 'SKILL.md');

/**
 * Remove the YAML frontmatter that makes the same file discoverable by
 * DSH's filesystem skill provider. The model-facing body is everything after
 * the closing delimiter.
 *
 * @param {string} markdown - Raw SKILL.md content.
 * @returns {string} Instruction body without frontmatter.
 */
export function stripFrontmatter(markdown) {
  return markdown
    .replace(/^\uFEFF/, '')
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
}

export const name = '@hamlinliao/dsh-creative-studio';
export const inject = ['skills'];

/**
 * Register the Creative Studio skill in the global runtime skill layer.
 *
 * @param {import('@deepseek-ai/cordis').Context} ctx - Host context carrying `skills`.
 */
export function apply(ctx) {
  const raw = readFileSync(skillFile, 'utf8');
  const content = stripFrontmatter(raw).trim();

  if (content.length === 0) {
    throw new Error(`[${name}] ${skillFile} has no instruction body`);
  }

  ctx.skills.register({
    name: SKILL_NAME,
    description: SKILL_DESCRIPTION,
    whenToUse: SKILL_WHEN_TO_USE,
    source: 'runtime',
    provider: name,
    invocation: { modelInvocable: true, userInvocable: true },
    path: skillFile,
    resourceBase: { kind: 'directory', path: skillDirectory },
    content,
    metadata: {
      version: '0.1.1',
      phases: 6,
    },
  });
}
