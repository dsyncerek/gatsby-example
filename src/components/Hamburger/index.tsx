import { HamburgerStyled } from './styled';

interface HamburgerProps {
  controls: string;
  opened: boolean;
  onClick: () => void;
}

const Hamburger = ({ controls, opened, onClick }: HamburgerProps) => (
  <HamburgerStyled
    type="button"
    aria-label="Menu"
    aria-controls={controls}
    aria-expanded={opened}
    $opened={opened}
    onClick={onClick}
  />
);

export default Hamburger;
