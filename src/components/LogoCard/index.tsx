import type { ReactNode } from 'react';
import Text from '../Text';
import { LogoCardStyled } from './styled';

interface LogoCardProps {
  children: ReactNode;
  logo: ReactNode;
}

const LogoCard = ({ children, logo }: LogoCardProps) => (
  <LogoCardStyled>
    {logo}
    <Text secondary tight>
      {children}
    </Text>
  </LogoCardStyled>
);

export default LogoCard;
