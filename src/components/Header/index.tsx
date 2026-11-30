import { useEffect, useState } from 'react';
import { navigation } from '../../data/site';
import Container from '../Container';
import Hamburger from '../Hamburger';
import TextLink from '../TextLink';
import { HeaderListStyled, HeaderLogoStyled, HeaderNavStyled, HeaderStyled } from './styled';
import { useIsScrolled } from './useIsScrolled';

const MENU_ID = 'main-menu';

const Header = () => {
  const isScrolled = useIsScrolled();
  const [menuOpened, setMenuOpened] = useState(false);
  const closeMenu = () => setMenuOpened(false);

  useEffect(() => {
    if (!menuOpened) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpened(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpened]);

  return (
    <HeaderStyled $scrolled={isScrolled}>
      <Container>
        <HeaderNavStyled aria-label="Main">
          <HeaderLogoStyled to="/">
            lorem<span>.</span>studio
          </HeaderLogoStyled>
          <HeaderListStyled id={MENU_ID} $opened={menuOpened}>
            {navigation.map(({ label, to }) => (
              <li key={to}>
                <TextLink to={to} onClick={closeMenu}>
                  {label}
                </TextLink>
              </li>
            ))}
            <li>
              <TextLink href="#contact" onClick={closeMenu}>
                Contact
              </TextLink>
            </li>
          </HeaderListStyled>
          <Hamburger controls={MENU_ID} opened={menuOpened} onClick={() => setMenuOpened(opened => !opened)} />
        </HeaderNavStyled>
      </Container>
    </HeaderStyled>
  );
};

export default Header;
