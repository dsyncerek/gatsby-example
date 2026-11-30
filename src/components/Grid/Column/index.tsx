import type { ReactNode } from 'react';
import { type ColumnSpans, ColumnStyled } from './styled';

interface ColumnProps {
  children: ReactNode;
  sizes?: ColumnSpans;
  offsets?: ColumnSpans;
}

const Column = ({ children, sizes = {}, offsets = {} }: ColumnProps) => (
  <ColumnStyled $sizes={sizes} $offsets={offsets}>
    {children}
  </ColumnStyled>
);

export default Column;
