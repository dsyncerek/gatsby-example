import { margin, padding, rgba } from 'polished';
import styled, { css } from 'styled-components';

export const LogoCardStyled = styled.div(
  ({ theme }) => css`
    ${padding(theme.gutter * 2)};
    text-align: center;
    box-shadow: 0 0 20px 0 ${rgba(theme.colorPrimary, 0.2)};

    svg {
      max-height: 30px;
      max-width: 75%;
      ${margin(0, 0, theme.gutter, 0)};
    }
  `,
);
