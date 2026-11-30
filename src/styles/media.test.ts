import { describe, expect, it } from 'vitest';
import { atBreakpoint, eachBreakpoint, mediaQuery } from './media';

describe('mediaQuery', () => {
  it('returns a min-width query for a breakpoint', () => {
    expect(mediaQuery('lg')).toBe('(min-width: 992px)');
  });

  it('returns a max-width query for a range starting at the smallest breakpoint', () => {
    expect(mediaQuery('xs', 'lg')).toBe('(max-width: 991.98px)');
  });

  it('returns a bounded query for a range', () => {
    expect(mediaQuery('sm', 'lg')).toBe('(min-width: 576px) and (max-width: 991.98px)');
  });

  it('matches every screen for the smallest breakpoint', () => {
    expect(mediaQuery('xs')).toBe('all');
  });
});

describe('atBreakpoint', () => {
  it('wraps declarations in a media query', () => {
    expect(atBreakpoint('md', 'color: red;')).toBe('@media (min-width: 768px) { color: red; }');
  });

  it('does not wrap declarations for the smallest breakpoint', () => {
    expect(atBreakpoint('xs', 'color: red;')).toBe('color: red;');
  });
});

describe('eachBreakpoint', () => {
  it('emits values mobile first regardless of the key order', () => {
    expect(eachBreakpoint('font-size', { lg: '16px', xs: '14px' })).toBe(
      'font-size: 14px;\n@media (min-width: 992px) { font-size: 16px; }',
    );
  });
});
