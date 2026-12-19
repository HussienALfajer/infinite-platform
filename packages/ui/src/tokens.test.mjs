// Guards the brand colors against accidental edits (CLAUDE.md: brand colors must not change).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8');

test('brand blue is the sampled official value', () => {
  assert.match(css, /--color-blue-600: #00639c;/);
  assert.match(css, /--color-blue-100: #d4e9fd;/);
});

test('both color schemes are declared', () => {
  assert.match(css, /color-scheme: light dark;/);
});

test('dark theme keeps the brand identity', () => {
  const dark = css.slice(css.lastIndexOf(":root[data-theme='dark']"));
  // Navy surfaces derived from the brand hue, not generic grey.
  assert.match(dark, /--color-bg-page: var\(--color-navy-950\);/);
  assert.match(dark, /--color-bg-surface: var\(--color-navy-900\);/);
  // Primary actions stay brand blue with white text, as in the light theme.
  assert.match(dark, /--color-text-on-brand: var\(--color-neutral-0\);/);
  assert.match(dark, /--color-bg-masthead: var\(--color-blue-600\);/);
});

function luminance(hex) {
  const [r, g, b] = hex.match(/[a-f\d]{2}/gi).map((channel) => {
    const c = parseInt(channel, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const [base, overrides] = css.split(/:root\[data-theme='dark'\]\s*\{(?=\s*--color-)/);
assert.ok(overrides, 'Expected dark color overrides');

for (const [theme, source] of [
  ['light', base],
  ['dark', base + overrides],
]) {
  test(`${theme} theme preserves contrast for component states`, () => {
    const tokens = new Map(
      Array.from(
        source.matchAll(/--color-([\w-]+):\s*(#[\da-f]{6}|var\(--color-[\w-]+\));/gi),
        ([, name, value]) => [name, value],
      ),
    );
    function color(name) {
      const value = tokens.get(name);
      const hex = value?.startsWith('var(') ? tokens.get(value.slice(12, -1)) : value;
      assert.match(hex, /^#[a-f\d]{6}$/i, name);
      return luminance(hex);
    }
    function contrast(fg, bg, minimum = 4.5) {
      const a = color(fg),
        b = color('bg-' + bg);
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      assert.ok(ratio >= minimum, `${fg} on ${bg} has contrast ${ratio} below ${minimum}`);
    }
    for (const state of ['', '-hover', '-pressed']) {
      contrast('text-on-brand', 'brand' + state);
      contrast('text-on-whatsapp', 'whatsapp' + state);
      contrast('text-on-danger', 'danger' + state);
      contrast('text-action-inverse', 'action-inverse' + state);
      contrast('icon-on-overlay', 'overlay' + state, 3);
    }
    for (const bg of ['surface', 'whatsapp-subtle', 'whatsapp-muted'])
      contrast('text-whatsapp', bg);
    contrast('text-on-success', 'success');
    contrast('bg-action-inverse', 'masthead', 3); // the white button stands out on the masthead
    contrast('icon-overlay-selected', 'overlay', 3);
    contrast('text-brand', 'brand-subtle');
    for (const tone of ['success', 'warning', 'danger']) contrast('text-' + tone, tone + '-subtle');
    for (const role of ['primary', 'secondary', 'tertiary', 'brand', 'danger', 'success'])
      contrast('text-' + role, 'surface');
    contrast('text-brand', 'brand-muted');
    contrast('text-secondary', 'subtle');
    contrast('text-masthead', 'masthead');
    contrast('text-accent', 'masthead');
    contrast('text-primary', 'focus');
    for (const border of ['control', 'focus', 'success', 'danger', 'whatsapp'])
      contrast('border-' + border, 'surface', 3);
    contrast('border-focus', 'focus', 3);
    contrast('icon-solar', 'solar-subtle', 3);
  });
}
