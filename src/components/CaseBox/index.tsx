import { Link } from 'gatsby';
import type { ReactNode } from 'react';
import SimpleList from '../SimpleList';
import Title from '../Title';
import { CaseBoxContentStyled, CaseBoxMediaStyled, CaseBoxStyled } from './styled';

interface CaseBoxProps {
  title: string;
  tags: string[];
  image: ReactNode;
  hoverImage?: ReactNode;
  big?: boolean;
  to?: string;
}

const CaseBox = ({ title, tags, image, hoverImage, big, to }: CaseBoxProps) => (
  <CaseBoxStyled as={to ? Link : 'article'} to={to} $big={big}>
    <CaseBoxMediaStyled>
      {hoverImage}
      {image}
    </CaseBoxMediaStyled>
    <CaseBoxContentStyled>
      <Title size="small" as="h3" reversed>
        {title}
      </Title>
      <SimpleList tight items={tags} />
    </CaseBoxContentStyled>
  </CaseBoxStyled>
);

export default CaseBox;
