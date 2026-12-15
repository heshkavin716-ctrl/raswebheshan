import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(__dirname, '..');
const files = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.tsx'));

// Amounts allowed on a public page: the champions' prizes of MicroMaze 2024 and 2025. These are competition prizes, not sponsor prices.
const allowed = ['LKR 40,000', 'LKR 100,000'];

describe('public pages', () => {
  it('show no sponsor prices', () => {
    for (const file of files) {
      let text = readFileSync(join(root, file), 'utf8');
      for (const a of allowed) text = text.split(a).join('');
      expect(text, file).not.toMatch(/(LKR|Rs\.)\s?\d/);
    }
  });
});
