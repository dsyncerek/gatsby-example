import { margin, padding } from 'polished';
import styled, { css } from 'styled-components';
import { mediaQuery } from '../../styles/media';
import { TitleStyled } from '../Title/styled';

export const TextContentStyled = styled.div<{ $wide?: boolean; $standard?: boolean }>(
  ({ theme, $wide, $standard }) => css`
    text-align: ${$standard ? 'start' : 'center'};

    ${
      $wide &&
      css`
        @media ${mediaQuery('lg')} {
          ${padding(theme.gutter * 6, 0)};
        }
      `
    };

    ${TitleStyled} {
      ${margin(0, 0, theme.gutter * 3, 0)};

      @media ${mediaQuery('sm')} {
        ${margin(0, 0, theme.gutter * 4, 0)};
      }
    }
  `,
);
