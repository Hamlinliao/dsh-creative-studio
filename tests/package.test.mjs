import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));

function readJson(file) {
  return JSON.parse(readFileSync(join(root, file), 'utf8'));
}

test('package manifest describes a DSH bundle', () => {
  const pkg = readJson('package.json');
  assert.equal(pkg.name, '@hamlinliao/dsh-creative-studio');
  assert.equal(pkg.version, '0.1.1');
  assert.equal(pkg.type, 'module');
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
  assert.equal(pkg.engines.dsh, '^0.3.0-rc.2');
  assert.ok(pkg.files.includes('skills'));
  assert.ok(pkg.files.includes('src'));
  assert.ok(pkg.files.includes('docs'));
  assert.ok(pkg.files.includes('locale'));
  assert.ok(pkg.files.includes('icon.svg'));
  assert.equal(pkg.exports['.'], './src/index.js');
});

test('bundle patch inserts the package row', () => {
  const patch = readFileSync(join(root, 'cordis.patch.yml'), 'utf8');
  assert.match(patch, /-\s*id:\s*dsh-creative-studio/);
  assert.match(patch, /name:\s*'@hamlinliao\/dsh-creative-studio'/);
});

test('locales contain display metadata for both languages', () => {
  for (const locale of ['en', 'zh']) {
    const meta = readJson(`locale/${locale}.json`).meta;
    assert.equal(typeof meta.title, 'string');
    assert.ok(meta.title.length > 0);
    assert.equal(typeof meta.description, 'string');
    assert.ok(meta.description.length > 20);
    assert.ok(meta.description.includes('/creative-studio'));
    assert.equal(typeof meta.detail, 'string');
    assert.ok(existsSync(join(root, meta.detail)), `missing ${meta.detail}`);
    const detail = readFileSync(join(root, meta.detail), 'utf8');
    assert.equal(detail.trim().split('\n').length, 1);
    assert.match(detail, /!\[[^\]]+\]\(preview\.svg\)/);
  }
});

test('plugin detail preview is a self-contained SVG with embedded examples', () => {
  const svg = readFileSync(join(root, 'docs/preview.svg'), 'utf8');
  assert.match(svg, /<svg[^>]*width="640"[^>]*height="300"/);
  assert.match(svg, /viewBox="0 0 640 300"/);
  assert.match(svg, /data:image\/jpeg;base64,/);
  assert.doesNotMatch(svg, /<text/i);
  assert.doesNotMatch(svg, /<script/i);
  assert.doesNotMatch(svg, /<foreignObject/i);
});

test('icon is a self-contained 36x36 SVG without active content', () => {
  const svg = readFileSync(join(root, 'icon.svg'), 'utf8');
  assert.match(svg, /<svg[^>]*width="36"[^>]*height="36"/);
  assert.match(svg, /viewBox="0 0 36 36"/);
  assert.doesNotMatch(svg, /<script/i);
  assert.doesNotMatch(svg, /<foreignObject/i);
  assert.doesNotMatch(svg, /on\w+\s*=/i);
});

test('skill frontmatter is valid for filesystem discovery', () => {
  const raw = readFileSync(
    join(root, 'skills/creative-studio/SKILL.md'),
    'utf8',
  );
  assert.match(raw, /^---\r?\nname: creative-studio\r?\n/);
  assert.match(raw, /\r?\ndescription: "[^"]+"\r?\n/);
  assert.match(raw, /\r?\nwhenToUse: "[^"]+"\r?\n/);
  assert.match(raw, /\r?\n---\r?\n/);
});

test('image assets referenced by examples exist', () => {
  for (const file of [
    'examples/autumn-wind/cover.jpg',
    'examples/autumn-wind/landscape.jpg',
    'examples/eleven-tastes/cover.jpg',
    'examples/eleven-tastes/detail.jpg',
    'examples/eleven-tastes/finale.jpg',
  ]) {
    assert.ok(existsSync(join(root, file)), `missing ${file}`);
  }
});

test('README exposes install and local test commands', () => {
  const readme = readFileSync(join(root, 'README.md'), 'utf8');
  assert.ok(readme.includes('dsh plugin --profile web add github:Hamlinliao/dsh-creative-studio'));
  assert.ok(readme.includes('npm test'));
  assert.ok(readme.includes('[Live](https://wind-reads-autumn.surge.sh/)'));
  assert.ok(readme.includes('[Live](https://longyou-eleven-tastes.surge.sh/)'));
});
