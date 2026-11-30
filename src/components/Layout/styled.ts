import { padding } from 'polished';
import styled, { css } from 'styled-components';

export const SkipLinkStyled = styled.a(
  ({ theme }) => css`
    position: fixed;
    z-index: 10;
    top: ${theme.gutter}px;
    left: ${theme.gutter}px;
    ${padding(theme.gutter, theme.gutter * 2)};
    background: ${theme.colorBackgroundDefault};
    color: ${theme.colorPrimary};
    font-weight: 600;
    transform: translateY(-200%);

    &:focus {
      transform: none;
    }
  `,
);
