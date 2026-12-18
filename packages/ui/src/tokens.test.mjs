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
