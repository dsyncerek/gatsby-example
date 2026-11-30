import type { ReactNode } from 'react';
import { Column } from '../Grid';
import Text from '../Text';
import TextContent from '../TextContent';
import Title from '../Title';

interface SectionIntroProps {
  title: string;
  children: ReactNode;
  reversed?: boolean;
}

const SectionIntro = ({ title, children, reversed }: SectionIntroProps) => (
  <Column sizes={{ md: 10, lg: 8, xl: 6 }} offsets={{ md: 1, lg: 2, xl: 3 }}>
    <TextContent>
      <Title as="h2" size="medium" reversed={reversed}>
        {title}
      </Title>
      <Text>{children}</Text>
    </TextContent>
  </Column>
);

export default SectionIntro;
