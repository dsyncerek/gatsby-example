import type { ReactNode } from 'react';
import { TextLinkInternalStyled, TextLinkStyled } from './styled';

type TextLinkProps = {
  children: ReactNode;
  'aria-label'?: string;
  onClick?: () => void;
} & ({ to: string; href?: never } | { href: string; to?: never });

const TextLink = ({ to, href, children, ...props }: TextLinkProps) =>
  to !== undefined ? (
    <TextLinkInternalStyled to={to} {...props}>
      {children}
    </TextLinkInternalStyled>
  ) : (
    <TextLinkStyled href={href} {...props}>
      {children}
    </TextLinkStyled>
  );

export default TextLink;
