import { margin, padding } from 'polished';
import styled, { css } from 'styled-components';
import { mediaQuery } from '../../styles/media';

export type SectionVariant = 'default' | 'reversed' | 'muted';

export const SectionStyled = styled.section<{ $variant: SectionVariant }>(
  ({ theme, $variant }) => css`
    ${padding(theme.gutter * 4, 0)};
    ${margin(theme.gutter * 4, 0)};

    @media ${mediaQuery('sm')} {
      ${padding(theme.gutter * 5, 0)};
      ${margin(theme.gutter * 5, 0)};
    }

    ${
      $variant !== 'default' &&
      css`
        ${padding(theme.gutter * 8, 0)};

        @media ${mediaQuery('sm')} {
          ${padding(theme.gutter * 10, 0)};
        }
      `
    };

    ${
      $variant === 'reversed' &&
      css`
        background: ${theme.colorPrimary};
        color: ${theme.colorTextReversed};
      `
    };

    ${
      $variant === 'muted' &&
      css`
        background: ${theme.colors.gray};
      `
    };
  `,
);
