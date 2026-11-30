import type { ReactNode } from 'react';
import { MarqueeContainerStyled, MarqueeItemInnerStyled, MarqueeItemStyled, MarqueeStyled } from './styled';

const ITEM_WIDTH = 300;

interface MarqueeProps {
  label: string;
  items: ReactNode[];
}

// The items are rendered twice so the loop is seamless; the copy is hidden from assistive technologies.
const Marquee = ({ label, items }: MarqueeProps) => (
  <MarqueeStyled aria-label={label} role="region">
    <MarqueeContainerStyled $itemsLength={items.length} $itemWidth={ITEM_WIDTH}>
      {[...items, ...items].map((item, i) => (
        <MarqueeItemStyled
          key={i}
          $width={ITEM_WIDTH}
          $duplicate={i >= items.length}
          aria-hidden={i >= items.length || undefined}
        >
          <MarqueeItemInnerStyled>{item}</MarqueeItemInnerStyled>
        </MarqueeItemStyled>
      ))}
    </MarqueeContainerStyled>
  </MarqueeStyled>
);

export default Marquee;
