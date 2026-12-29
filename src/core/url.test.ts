import { describe, expect, it } from 'vitest';
import { validateUrl } from './url';

describe('landing-page URL validation', () => {
  it.each(['', '   ', '\n\t'])('rejects an empty link: %j', input => {
    expect(validateUrl(input)).toBe(false);
  });
  it.each(['https://example.com/article', 'http://example.com/article', 'example.com/article', '  https://example.com/article  '])('accepts a supported link: %s', input => {
    expect(validateUrl(input)).toBe(true);
  });
});