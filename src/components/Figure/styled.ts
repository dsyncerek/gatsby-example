import { cover } from 'polished';
import styled from 'styled-components';
import { mediaQuery } from '../../styles/media';

export const FigureStyled = styled.figure`
  position: relative;
  height: 100%;

  @media ${mediaQuery('lg')} {
    .gatsby-image-wrapper {
      ${cover()};
    }
  }
`;
