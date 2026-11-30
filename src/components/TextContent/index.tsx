import type { ReactNode } from 'react';
import { TextContentStyled } from './styled';

interface TextContentProps {
  children: ReactNode;
  wide?: boolean;
  standard?: boolean;
}

const TextContent = ({ children, wide, standard }: TextContentProps) => (
  <TextContentStyled $wide={wide} $standard={standard}>
    {children}
  </TextContentStyled>
);

export default TextContent;
