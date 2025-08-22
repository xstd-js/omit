import { describe, expect, it } from 'vitest';
import { omit } from './omit.js';

describe('omit', () => {
  it('should omit specified properties', () => {
    expect(omit({ a: 1, b: 2 }, ['a'])).toEqual({ b: 2 });
  });

  it('should support Set', () => {
    expect(omit({ a: 1, b: 2 }, new Set(['b']))).toEqual({ a: 1 });
  });
});
