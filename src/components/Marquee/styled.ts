import { cover, margin, padding, rgba, size } from 'polished';
import styled, { css, keyframes } from 'styled-components';
import blob1 from '../../assets/images/blob/blob-1.png';
import blob2 from '../../assets/images/blob/blob-2.png';
import blob3 from '../../assets/images/blob/blob-3.png';
import blob4 from '../../assets/images/blob/blob-4.png';

const SECONDS_PER_ITEM = 4;

const moveKeyFrames = (distance: number) => keyframes`
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(${-distance}px);
  }
`;

export const MarqueeContainerStyled = styled.div<{ $itemsLength: number; $itemWidth: number }>(
  ({ $itemsLength, $itemWidth }) => css`
    position: relative;
    display: flex;
    height: 100%;
    animation: ${moveKeyFrames($itemsLength * $itemWidth)} ${$itemsLength * SECONDS_PER_ITEM}s linear infinite;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `,
);

export const MarqueeStyled = styled.div(
  ({ theme }) => css`
    overflow: hidden;
    position: relative;

    &::after {
      content: '';
      ${cover()};
      z-index: 2;
      display: block;
      height: 100%;
      background: linear-gradient(
        90deg,
        ${theme.colorBackgroundDefault} 0%,
        ${rgba(theme.colorBackgroundDefault, 0)} 15%,
        ${rgba(theme.colorBackgroundDefault, 0)} 85%,
        ${theme.colorBackgroundDefault} 100%
      );
      pointer-events: none;
    }

    &:hover ${MarqueeContainerStyled} {
      animation-play-state: paused;
    }

    @media (prefers-reduced-motion: reduce) {
      overflow-x: auto;

      &::after {
        display: none;
      }
    }
  `,
);

export const MarqueeItemStyled = styled.div<{ $width: number; $duplicate: boolean }>(
  ({ theme, $width, $duplicate }) => css`
    position: relative;
    z-index: 0;
    flex-shrink: 0;
    ${size('auto', $width)};
    ${padding(theme.gutter * 4, theme.gutter * 2)};

    &::before {
      content: '';
      ${cover()};
      z-index: -1;
      background-repeat: no-repeat;
      background-size: contain;
      background-position: center;
    }

    &:nth-of-type(4n)::before {
      background-image: url(${blob1});
    }

    &:nth-of-type(4n + 1)::before {
      background-image: url(${blob2});
    }

    &:nth-of-type(4n + 2)::before {
      background-image: url(${blob3});
    }

    &:nth-of-type(4n + 3)::before {
      background-image: url(${blob4});
    }

    &:nth-child(odd) {
      ${margin(theme.gutter * 3, 0, 0, 0)};
    }

    &:nth-child(even) {
      ${margin(0, 0, theme.gutter * 3, 0)};
    }

    ${
      $duplicate &&
      css`
        @media (prefers-reduced-motion: reduce) {
          display: none;
        }
      `
    };
  `,
);

export const MarqueeItemInnerStyled = styled.div(
  ({ theme }) => css`
    background: ${rgba(theme.colorBackgroundDefault, 0.97)};
  `,
);
