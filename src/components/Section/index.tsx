import type { ReactNode } from 'react';
import Container from '../Container';
import { type SectionVariant, SectionStyled } from './styled';

interface SectionProps {
  children: ReactNode;
  variant?: SectionVariant;
}

const Section = ({ children, variant = 'default' }: SectionProps) => (
  <SectionStyled $variant={variant}>
    <Container>{children}</Container>
  </SectionStyled>
);

export default Section;
