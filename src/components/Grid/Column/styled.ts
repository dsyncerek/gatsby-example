import styled from 'styled-components';
import { atBreakpoint } from '../../../styles/media';
import type { Breakpoint } from '../../../styles/variables';

export const GRID_COLUMNS = 12;

export type ColumnSpans = Partial<Record<Breakpoint, number>>;

const percentage = (span: number) => `${(100 * span) / GRID_COLUMNS}%`;

export const columnStyles = (sizes: ColumnSpans, offsets: ColumnSpans): string =>
  [
    ...Object.entries(sizes).map(([bp, span]) =>
      atBreakpoint(bp as Breakpoint, `flex: 0 0 ${percentage(span)}; max-width: ${percentage(span)};`),
    ),
    ...Object.entries(offsets).map(([bp, span]) => atBreakpoint(bp as Breakpoint, `margin-left: ${percentage(span)};`)),
  ].join('\n');

export const ColumnStyled = styled.div<{ $sizes: ColumnSpans; $offsets: ColumnSpans }>`
  position: relative;
  width: 100%;

  ${({ $sizes, $offsets }) => columnStyles($sizes, $offsets)};
`;
