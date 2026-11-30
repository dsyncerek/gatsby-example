import { Link } from 'gatsby';
import { margin, padding, size } from 'polished';
import styled, { css } from 'styled-components';

export const ButtonStyled = styled(Link)<{ $block?: boolean; $reversed?: boolean }>(
  ({ theme, $block, $reversed }) => css`
    display: inline-flex;
    justify-content: center;
    align-items: center;
    ${padding(theme.gutter * 2, theme.gutter * 3)};
    background: ${theme.colorPrimary};
    color: ${theme.colorTextReversed};
    font-size: 1.125rem;
    font-weight: 600;
    text-align: center;
    transition: background ${theme.transitionTime};
    cursor: pointer;

    &:hover,
    &:focus-visible {
      background: ${theme.colorSecondary};
    }

    svg {
      ${size(theme.gutter * 1.5)};
      ${margin(0, 0, 0, theme.gutter)};
      color: ${theme.colorAccent};
    }

    ${
      $block &&
      css`
        width: 100%;
      `
    };

    ${
      $reversed &&
      css`
        background: ${theme.colorBackgroundDefault};
        color: ${theme.colorPrimary};

        &:hover,
        &:focus-visible {
          background: ${theme.colors.gray};
        }
      `
    };
  `,
);
