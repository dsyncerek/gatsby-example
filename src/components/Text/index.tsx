import type { ReactNode } from 'react';
import { TextStyled } from './styled';

interface TextProps {
  children: ReactNode;
  secondary?: boolean;
  featured?: boolean;
  tight?: boolean;
}

const Text = ({ children, secondary, featured, tight }: TextProps) => (
  <TextStyled $secondary={secondary} $featured={featured} $tight={tight}>
    {children}
  </TextStyled>
);

export default Text;
