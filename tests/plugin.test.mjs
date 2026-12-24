import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { apply, inject, name, stripFrontmatter } from '../src/index.js';

const skillFile = fileURLToPath(
  new URL('../skills/creative-studio/SKILL.md', import.meta.url),
);

test('plugin module exposes the expected Cordis contract', () => {
  assert.equal(name, '@hamlinliao/dsh-creative-studio');
  assert.deepEqual(inject, ['skills']);
  assert.equal(typeof apply, 'function');
});

test('apply registers one creative-studio runtime skill', () => {
  const registrations = [];
  const ctx = {
    skills: {
      register(skill) {
        registrations.push(skill);
        return () => {};
      },
    },
  };

  apply(ctx);

  assert.equal(registrations.length, 1);
  const skill = registrations[0];
  assert.equal(skill.name, 'creative-studio');
  assert.equal(skill.source, 'runtime');
  assert.equal(skill.provider, name);
  assert.deepEqual(skill.invocation, { modelInvocable: true, userInvocable: true });
  assert.match(skill.description, /six-phase creative workflow/i);
  assert.match(skill.whenToUse, /interactive digital experience/i);
  assert.equal(skill.metadata.version, '0.1.1');
  assert.equal(skill.metadata.phases, 6);
  assert.equal(skill.resourceBase.kind, 'directory');
  assert.equal(skill.resourceBase.path, fileURLToPath(
    new URL('../skills/creative-studio', import.meta.url),
  ));
  assert.equal(skill.path, skillFile);
  assert.ok(existsSync(skill.path));
});

test('model-facing skill body has no frontmatter and keeps all six phases', () => {
  const registrations = [];
  apply({
    skills: {
      register(skill) {
        registrations.push(skill);
      },
    },
  });
  const content = registrations[0].content;

  assert.equal(content.startsWith('---'), false);
  assert.equal(content.startsWith('# Creative Studio'), true);
  for (const phase of [
    'Phase 1 — Creative Planning',
    'Phase 2 — Visual Direction',
    'Phase 3 — Motion & Interaction',
    'Phase 4 — Procedural Audio',
    'Phase 5 — Experience Validation',
    'Phase 6 — Creative Delivery',
  ]) {
    assert.ok(content.includes(phase), `missing ${phase}`);
  }
  assert.ok(content.includes('references/creative-brief.md'));
  assert.ok(content.includes('references/experience-spec.md'));
  assert.ok(content.includes('references/procedural-audio.md'));
});

test('stripFrontmatter removes only the leading YAML block', () => {
  const raw = readFileSync(skillFile, 'utf8');
  const body = stripFrontmatter(raw);
  assert.equal(body.startsWith('\n# Creative Studio'), true);
  assert.equal(body.includes('name: creative-studio'), false);
  assert.equal(body.includes('---'), true); // Markdown horizontal rules remain.
});

test('all six phase references are present', () => {
  for (const file of [
    'creative-brief.md',
    'experience-spec.md',
    'visual-direction.md',
    'motion-interaction.md',
    'procedural-audio.md',
    'validation.md',
    'delivery.md',
  ]) {
    assert.ok(
      existsSync(join(fileURLToPath(new URL('../skills/creative-studio/references', import.meta.url)), file)),
      `missing references/${file}`,
    );
  }
});
