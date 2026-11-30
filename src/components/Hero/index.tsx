import { StaticImage } from 'gatsby-plugin-image';
import type { ReactNode } from 'react';
import Container from '../Container';
import { Column, Row } from '../Grid';
import TextContent from '../TextContent';
import Title from '../Title';
import { HeroMediaStyled, HeroStyled } from './styled';

interface HeroProps {
  children: ReactNode;
  title: ReactNode;
  big?: boolean;
}

const Hero = ({ big, title, children }: HeroProps) => {
  const content = (
    <TextContent standard={big}>
      <Title size="large" as="h1" reversed>
        {title}
      </Title>
      {children}
    </TextContent>
  );

  return (
    <HeroStyled $big={big}>
      <HeroMediaStyled>
        <StaticImage src="../../assets/images/code-1.jpg" alt="" layout="fullWidth" loading="eager" />
      </HeroMediaStyled>
      <Container>
        {big ? (
          content
        ) : (
          <Row>
            <Column sizes={{ md: 10, lg: 8, xl: 6 }} offsets={{ md: 1, lg: 2, xl: 3 }}>
              {content}
            </Column>
          </Row>
        )}
      </Container>
    </HeroStyled>
  );
};

export default Hero;
