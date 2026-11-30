import type { ReactNode } from 'react';
import { type TitleSize, TitleStyled } from './styled';

interface TitleProps {
  children: ReactNode;
  as: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  size: TitleSize;
  reversed?: boolean;
}

const Title = ({ children, as, size, reversed }: TitleProps) => (
  <TitleStyled as={as} $size={size} $reversed={reversed}>
    {children}
  </TitleStyled>
);

export default Title;
