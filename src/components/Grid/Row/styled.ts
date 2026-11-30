import { margin, padding } from 'polished';
import styled, { css } from 'styled-components';
import { mediaQuery } from '../../../styles/media';
import { ColumnStyled } from '../Column/styled';

export const RowStyled = styled.div<{ $float?: boolean; $wide?: boolean }>(
  ({ theme, $float, $wide }) => css`
    display: flex;
    flex-wrap: wrap;
    ${margin(theme.gutter * -1)};

    @media ${mediaQuery('sm')} {
      ${margin(theme.gutter * -2)};
    }

    ${ColumnStyled} {
      ${padding(theme.gutter)};

      @media ${mediaQuery('sm')} {
        ${padding(theme.gutter * 2)};
      }
    }

    ${
      $wide &&
      css`
        ${margin(theme.gutter * -3, theme.gutter * -1)};

        @media ${mediaQuery('sm')} {
          ${margin(theme.gutter * -4, theme.gutter * -2)};
        }

        & > ${ColumnStyled} {
          ${padding(theme.gutter * 3, theme.gutter)};

          @media ${mediaQuery('sm')} {
            ${padding(theme.gutter * 4, theme.gutter * 2)};
          }
        }
      `
    };

    ${
      $float &&
      css`
        display: block;

        &::after {
          content: '';
          display: table;
          clear: both;
        }

        & > ${ColumnStyled} {
          &:nth-child(odd) {
            float: left;
          }

          &:nth-child(even) {
            float: right;
          }
        }
      `
    };
  `,
);
