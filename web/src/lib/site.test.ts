import { describe, expect, it } from 'vitest';
import { isIndexable } from './site';

describe('isIndexable', () => {
  it('allows indexing in production only', () => {
    expect(isIndexable('production')).toBe(true);
  });

  it.each([undefined, '', 'staging', 'development', 'Production'])(
    'blocks indexing when SITE_ENV is %j',
    (value) => {
      expect(isIndexable(value ?? '')).toBe(false);
    },
  );
});
