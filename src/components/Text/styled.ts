import { margin } from 'polished';
import styled, { css } from 'styled-components';

export const TextStyled = styled.p<{ $secondary?: boolean; $featured?: boolean; $tight?: boolean }>(
  ({ theme, $secondary, $featured, $tight }) => css`
    line-height: ${$tight ? '1.5' : '1.7'};

    ${
      $featured &&
      css`
        font-size: 1.25em;
      `
    }

    ${
      $secondary &&
      css`
        font-size: 0.75em;
      `
    }

    &:not(:last-child) {
      ${margin(0, 0, theme.gutter * 2, 0)};
    }
  `,
);
