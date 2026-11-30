import { createGlobalStyle, css } from 'styled-components';
import { reset } from 'styled-reset';
import { eachBreakpoint } from './media';

export const GlobalStyles = createGlobalStyle(
  ({ theme }) => css`
    ${reset}

    html {
      box-sizing: border-box;
      scroll-behavior: smooth;
      scroll-padding-top: ${theme.headerHeight}px;
      ${eachBreakpoint('font-size', theme.fontSizes)};
    }

    *,
    *::before,
    *::after {
      box-sizing: inherit;
    }

    body {
      background: ${theme.colorBackgroundDefault};
      font-weight: ${theme.fontWeight};
      font-family: ${theme.fontFamily};
      color: ${theme.colorTextDefault};
      line-height: ${theme.lineHeight};
    }

    input,
    button,
    textarea {
      font: inherit;
      color: inherit;
      border: 0;
      background: none;
      padding: 0;
    }

    img {
      vertical-align: middle;
      max-width: 100%;
    }

    a {
      text-decoration: none;
      color: inherit;
    }

    :focus-visible {
      outline: 2px solid ${theme.colorAccent};
      outline-offset: 2px;
    }

    @media (prefers-reduced-motion: reduce) {
      html {
        scroll-behavior: auto;
      }
    }
  `,
);
