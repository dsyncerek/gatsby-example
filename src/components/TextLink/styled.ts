import { Link } from 'gatsby';
import styled, { css } from 'styled-components';

const textLinkStyles = css`
  font-weight: 500;
  transition: opacity ${({ theme }) => theme.transitionTime};

  &:hover,
  &:focus-visible {
    opacity: 0.75;
  }
`;

export const TextLinkStyled = styled.a`
  ${textLinkStyles}
`;

export const TextLinkInternalStyled = styled(Link)`
  ${textLinkStyles}
`;
