import { padding, rgba } from 'polished';
import styled, { css } from 'styled-components';
import { mediaQuery } from '../../styles/media';
import { TitleStyled } from '../Title/styled';

export const SimpleBoxStyled = styled.div(
  ({ theme }) => css`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    box-shadow: 0 0 20px 0 ${rgba(theme.colorPrimary, 0.2)};

    ${TitleStyled} {
      ${padding(0, 0, theme.gutter * 2, 0)};
    }
  `,
);

export const SimpleBoxInnerStyled = styled.div(
  ({ theme }) => css`
    ${padding(theme.gutter * 3)};

    @media ${mediaQuery('sm')} {
      ${padding(theme.gutter * 4)};
    }
  `,
);

export const SimpleBoxMediaStyled = styled.div(
  ({ theme }) => css`
    ${padding(0, 0, theme.gutter * 2, 0)};

    svg {
      width: auto;
      height: 100px;
    }

    @media ${mediaQuery('sm')} {
      ${padding(0, 0, theme.gutter * 4, 0)};

      svg {
        height: 150px;
      }
    }
  `,
);
