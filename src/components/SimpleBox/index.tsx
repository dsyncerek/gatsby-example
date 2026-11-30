import type { ReactNode } from 'react';
import Button from '../Button';
import VisuallyHidden from '../VisuallyHidden';
import { SimpleBoxInnerStyled, SimpleBoxMediaStyled, SimpleBoxStyled } from './styled';

interface SimpleBoxProps {
  children: ReactNode;
  icon?: ReactNode;
  link?: string;
  btnText?: string;
  /** Hidden continuation of the button text, so that repeated buttons stay distinguishable. */
  btnContext?: string;
}

const SimpleBox = ({ link, icon, children, btnText = 'Read more', btnContext }: SimpleBoxProps) => (
  <SimpleBoxStyled>
    <SimpleBoxInnerStyled>
      {icon && <SimpleBoxMediaStyled>{icon}</SimpleBoxMediaStyled>}
      {children}
    </SimpleBoxInnerStyled>
    {link && (
      <Button block to={link}>
        {btnText}
        {btnContext && <VisuallyHidden> {btnContext}</VisuallyHidden>}
      </Button>
    )}
  </SimpleBoxStyled>
);

export default SimpleBox;
