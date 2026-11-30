import type { ReactNode } from 'react';
import { ContainerStyled } from './styled';

const Container = ({ children }: { children: ReactNode }) => <ContainerStyled>{children}</ContainerStyled>;

export default Container;
