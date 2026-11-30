import { padding } from 'polished';
import styled, { css } from 'styled-components';
import { mediaQuery } from '../../styles/media';

export const SimpleListStyled = styled.ul<{ $featured?: boolean }>(
  ({ $featured }) => css`
    display: inline-flex;
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 0.5em;

    ${
      $featured &&
      css`
        font-size: 1.125em;

        @media ${mediaQuery('xs', 'md')} {
          flex-direction: column;
          gap: 1em;

          ${SimpleListItemStyled} {
            padding: 0;

            &::after {
              display: none;
            }
          }
        }
      `
    }
  `,
);

export const SimpleListItemStyled = styled.li<{ $tight?: boolean }>(
  ({ theme, $tight }) => css`
    ${padding(0, $tight ? theme.gutter * 2 : theme.gutter * 3)};

    &:first-of-type {
      padding-left: 0;
    }

    &:last-of-type {
      padding-right: 0;
    }

    &:not(:last-of-type) {
      position: relative;
      margin-right: 1px;

      &::after {
        content: '';
        position: absolute;
        top: 0;
        right: -1px;
        width: 1px;
        height: 100%;
        background: currentColor;
        opacity: 0.5;
      }
    }
  `,
);
