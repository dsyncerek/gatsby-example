import { margin, padding, rgba, size } from 'polished';
import styled, { css } from 'styled-components';
import { SimpleListStyled } from '../SimpleList/styled';

export const FooterStyled = styled.footer(
  ({ theme }) => css`
    ${padding(theme.gutter * 8, 0)};
    border-top: 1px solid ${rgba(theme.colorPrimary, 0.5)};
    text-align: center;

    ${SimpleListStyled} {
      ${margin(theme.gutter * 6, 0)};
    }
  `,
);

export const FooterSourceStyled = styled.div(
  ({ theme }) => css`
    ${margin(theme.gutter * 4, 0, 0, 0)};
    color: ${theme.colorPrimary};

    a {
      display: inline-block;
    }

    svg {
      display: block;
      ${size(theme.gutter * 2.5)};
    }
  `,
);
