import type { ReactNode } from 'react';
import { ImageSectionStyled } from './styled';

const ImageSection = ({ children }: { children: ReactNode }) => <ImageSectionStyled>{children}</ImageSectionStyled>;

export default ImageSection;
