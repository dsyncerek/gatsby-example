import { Link } from 'gatsby';
import { cover, margin, padding, rgba } from 'polished';
import styled, { css } from 'styled-components';
import { mediaQuery } from '../../styles/media';
import { HamburgerStyled } from '../Hamburger/styled';

export const HeaderStyled = styled.header<{ $scrolled: boolean }>(
  ({ theme, $scrolled }) => css`
    position: fixed;
    z-index: 9;
    top: 0;
    left: 0;
    right: 0;
    ${padding(theme.gutter * 2, 0)};
    color: ${theme.colorTextDefault};

    &::before {
      content: '';
      ${cover()};
      z-index: 0;
      background: ${theme.colorBackgroundDefault};
      box-shadow: 0 0 20px 0 ${rgba(theme.colorPrimary, 0.2)};
    }

    @media ${mediaQuery('lg')} {
      ${padding(theme.gutter * 6, 0)};
      color: ${theme.colorTextReversed};
      transition: ${theme.transitionTime};

      &::before {
        transition: ${theme.transitionTime};
        transform: translateY(-100%);
      }

      ${
        $scrolled &&
        css`
          ${padding(theme.gutter * 2, 0)};
          color: ${theme.colorTextDefault};

          &::before {
            transform: none;
          }
        `
      };
    }
  `,
);

export const HeaderLogoStyled = styled(Link)(
  ({ theme }) => css`
    font-size: 1.75rem;
    font-weight: 600;
    letter-spacing: -0.02em;

    span {
      color: ${theme.colorAccent};
    }

    @media ${mediaQuery('sm')} {
      font-size: 2rem;
    }
  `,
);

export const HeaderNavStyled = styled.nav`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media ${mediaQuery('lg')} {
    ${HamburgerStyled} {
      display: none;
    }
  }
`;

export const HeaderListStyled = styled.ul<{ $opened: boolean }>(
  ({ theme, $opened }) => css`
    display: flex;
    align-items: center;
    font-size: 1.125em;

    @media ${mediaQuery('xs', 'lg')} {
      ${cover()};
      position: fixed;
      z-index: -1;
      top: -100%;
      bottom: auto;
      flex-direction: column;
      justify-content: center;
      height: 100vh;
      height: 100dvh;
      background: ${theme.colorBackgroundDefault};
      color: ${theme.colorTextDefault};
      font-size: 1.5em;
      transform: ${$opened ? 'translateY(100%)' : 'none'};
      visibility: ${$opened ? 'visible' : 'hidden'};
      transition: ${$opened ? 'transform 0.5s' : 'transform 0.5s, visibility 0s 0.5s'};

      li:not(:last-of-type) {
        ${margin(0, 0, theme.gutter * 3, 0)};
      }
    }

    @media ${mediaQuery('sm', 'lg')} {
      font-size: 2em;
    }

    @media ${mediaQuery('lg')} {
      li:not(:last-of-type) {
        ${margin(0, theme.gutter * 3, 0, 0)};
      }
    }

    @media ${mediaQuery('xl')} {
      li:not(:last-of-type) {
        ${margin(0, theme.gutter * 6, 0, 0)};
      }
    }
  `,
);
