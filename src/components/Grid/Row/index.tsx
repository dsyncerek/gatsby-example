import type { ReactNode } from 'react';
import { RowStyled } from './styled';

interface RowProps {
  children: ReactNode;
  float?: boolean;
  wide?: boolean;
}

const Row = ({ children, float, wide }: RowProps) => (
  <RowStyled $float={float} $wide={wide}>
    {children}
  </RowStyled>
);

export default Row;
