import { cover, margin, rgba } from 'polished';
import styled, { css } from 'styled-components';
import { mediaQuery } from '../../styles/media';

export const CaseBoxMediaStyled = styled.div`
  ${cover()};

  .gatsby-image-wrapper {
    position: absolute;
    inset: 0;
    transition:
      opacity 1s ease 0s,
      transform 3s ease 0s;
  }
`;

export const CaseBoxStyled = styled.article<{ $big?: boolean }>(
  ({ theme, $big }) => css`
    position: relative;
    display: block;
    color: ${theme.colorTextReversed};
    overflow: hidden;

    &::before {
      content: '';
      display: block;
      width: 100%;
      padding-bottom: ${$big ? '124%' : '62%'};
    }

    &::after {
      content: '';
      background: radial-gradient(ellipse at center, transparent 0%, ${rgba(theme.colorPrimary, 0.5)} 100%);
      ${cover()};
    }

    &:hover,
    &:focus-visible {
      ${CaseBoxMediaStyled} .gatsby-image-wrapper {
        transform: scale(1.03);

        &:last-child:not(:first-child) {
          opacity: 0;
        }
      }
    }
  `,
);

export const CaseBoxContentStyled = styled.div(
  ({ theme }) => css`
    ${cover()};
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: space-between;
    ${margin(theme.gutter * 3)};

    @media ${mediaQuery('sm')} {
      ${margin(theme.gutter * 4)};
    }
  `,
);
