import { cover, padding } from 'polished';
import styled, { css } from 'styled-components';
import { mediaQuery } from '../../styles/media';

export const HeroStyled = styled.div<{ $big?: boolean }>(
  ({ theme, $big }) => css`
    position: relative;
    z-index: 0;
    ${padding(theme.gutter * 16, 0, theme.gutter * 8)};
    background: ${theme.colorPrimary};
    color: ${theme.colorTextReversed};
    overflow: hidden;

    @media ${mediaQuery('sm')} {
      ${padding(theme.gutter * 20, 0, theme.gutter * 10)};
    }

    ${
      $big &&
      css`
        @media ${mediaQuery('sm')} {
          ${padding(theme.gutter * 30, 0, theme.gutter * 20)};
        }
      `
    };
  `,
);

export const HeroMediaStyled = styled.div`
  ${cover()};
  z-index: -1;
  opacity: 0.1;

  .gatsby-image-wrapper {
    width: 100%;
    height: 100%;
  }
`;
