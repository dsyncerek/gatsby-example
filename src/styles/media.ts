import { type Breakpoint, breakpoints } from './variables';

const order = Object.keys(breakpoints) as Breakpoint[];

/** Media query for screens from `from` (inclusive) up to `to` (exclusive). */
export const mediaQuery = (from: Breakpoint, to?: Breakpoint): string => {
  const conditions = [];

  if (breakpoints[from] > 0) {
    conditions.push(`(min-width: ${breakpoints[from]}px)`);
  }

  if (to) {
    conditions.push(`(max-width: ${breakpoints[to] - 0.02}px)`);
  }

  return conditions.length ? conditions.join(' and ') : 'all';
};

/** Wraps declarations in a media query, skipping the wrapper for the smallest breakpoint. */
export const atBreakpoint = (bp: Breakpoint, declarations: string): string =>
  breakpoints[bp] > 0 ? `@media ${mediaQuery(bp)} { ${declarations} }` : declarations;

/** Sets a CSS property to a different value at each given breakpoint (mobile first). */
export const eachBreakpoint = (property: string, values: Partial<Record<Breakpoint, string>>): string =>
  order
    .filter(bp => values[bp] !== undefined)
    .map(bp => atBreakpoint(bp, `${property}: ${values[bp]};`))
    .join('\n');
