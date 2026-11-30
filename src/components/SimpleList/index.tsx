import type { ReactNode } from 'react';
import { SimpleListItemStyled, SimpleListStyled } from './styled';

interface SimpleListProps {
  items: ReactNode[];
  tight?: boolean;
  featured?: boolean;
}

const SimpleList = ({ items, tight, featured }: SimpleListProps) => (
  <SimpleListStyled $featured={featured}>
    {items.map((item, i) => (
      <SimpleListItemStyled key={i} $tight={tight}>
        {item}
      </SimpleListItemStyled>
    ))}
  </SimpleListStyled>
);

export default SimpleList;
