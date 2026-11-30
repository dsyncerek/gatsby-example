import { describe, expect, it } from 'vitest';
import { columnStyles } from './styled';

describe('columnStyles', () => {
  it('returns no styles without sizes and offsets', () => {
    expect(columnStyles({}, {})).toBe('');
  });

  it('converts column spans to percentage widths per breakpoint', () => {
    expect(columnStyles({ xs: 12, md: 6 }, {})).toBe(
      'flex: 0 0 100%; max-width: 100%;\n@media (min-width: 768px) { flex: 0 0 50%; max-width: 50%; }',
    );
  });

  it('converts offsets to left margins', () => {
    expect(columnStyles({}, { lg: 3 })).toBe('@media (min-width: 992px) { margin-left: 25%; }');
  });
});
