import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import type { ReactNode } from 'react';
import { ThemeProvider } from 'styled-components';
import { GlobalStyles } from '../../styles/global';
import { theme } from '../../styles/variables';
import Footer from '../Footer';
import Header from '../Header';
import { SkipLinkStyled } from './styled';

const Layout = ({ children }: { children: ReactNode }) => (
  <ThemeProvider theme={theme}>
    <GlobalStyles />
    <SkipLinkStyled href="#content">Skip to content</SkipLinkStyled>
    <Header />
    <main id="content">{children}</main>
    <Footer />
  </ThemeProvider>
);

export default Layout;
