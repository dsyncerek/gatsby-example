import type { ReactNode } from 'react';
import ChevronRightIcon from '../../assets/svg/icons/chevron-right.svg';
import { ButtonStyled } from './styled';

interface ButtonProps {
  children: ReactNode;
  to: string;
  block?: boolean;
  reversed?: boolean;
}

const Button = ({ children, to, block, reversed }: ButtonProps) => (
  <ButtonStyled to={to} $block={block} $reversed={reversed}>
    {children}
    <ChevronRightIcon aria-hidden="true" />
  </ButtonStyled>
);

export default Button;
