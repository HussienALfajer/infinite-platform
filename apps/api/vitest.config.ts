import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

// Constructors use explicit @Inject tokens, so tests do not depend on emitted decorator metadata.
export default defineConfig({ test: { env: loadRootEnv() } });

function loadRootEnv(): Record<string, string> {
  try {
    return Object.fromEntries(
      readFileSync(new URL('../../.env', import.meta.url), 'utf8')
        .split(/\r?\n/)
        .filter((l) => /^[A-Z0-9_]+=/.test(l))
        .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]),
    );
  } catch {
    return {};
  }
}
