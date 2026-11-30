import { padding } from 'polished';
import styled, { css } from 'styled-components';
import { mediaQuery } from '../../styles/media';

export const ContainerStyled = styled.div(
  ({ theme }) => css`
    width: 100%;
    max-width: ${theme.breakpoints.xxl}px;
    margin-right: auto;
    margin-left: auto;
    ${padding(0, theme.gutter * 2)};

    @media ${mediaQuery('sm')} {
      ${padding(0, theme.gutter * 4)};
    }
  `,
);
