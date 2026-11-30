import type { ReactNode } from 'react';
import { FigureStyled } from './styled';

const Figure = ({ children }: { children: ReactNode }) => <FigureStyled>{children}</FigureStyled>;

export default Figure;
