import type { HeadFC } from 'gatsby';
import { StaticImage } from 'gatsby-plugin-image';
import Button from '../components/Button';
import CaseStudiesGrid from '../components/CaseStudiesGrid';
import Figure from '../components/Figure';
import { Column, Row } from '../components/Grid';
import Hero from '../components/Hero';
import Layout from '../components/Layout';
import Section from '../components/Section';
import SectionIntro from '../components/SectionIntro';
import Seo from '../components/Seo';
import ServicesGrid from '../components/ServicesGrid';
import TechnologiesMarquee from '../components/TechnologiesMarquee';
import Text from '../components/Text';
import TextContent from '../components/TextContent';
import Title from '../components/Title';

const IndexPage = () => (
  <Layout>
    <Hero
      big
      title={
        <>
          Lorem ipsum dolor,
          <br />
          labore et dolore magna
        </>
      }
    >
      <Text featured>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
    </Hero>
    <Section>
      <Row wide>
        <Column>
          <Row wide>
            <Column sizes={{ lg: 6 }}>
              <Figure>
                <StaticImage src="../assets/images/what-we-do.png" alt="" placeholder="none" objectFit="contain" />
              </Figure>
            </Column>
            <Column sizes={{ md: 10, lg: 6 }} offsets={{ md: 1, lg: 0 }}>
              <TextContent wide>
                <Title as="h2" size="medium">
                  What we do
                </Title>
                <Text>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                  dolore magna aliqua. Vel fringilla est ullamcorper eget nulla facilisi diam. Lorem ipsum dolor sit
                  amet, consectetur adipiscing elit.
                </Text>
                <Text>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                  dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </Text>
              </TextContent>
            </Column>
          </Row>
        </Column>
        <Column>
          <ServicesGrid link="/services/" />
        </Column>
      </Row>
    </Section>
    <Section variant="muted">
      <Row wide>
        <Column sizes={{ md: 10, lg: 6 }} offsets={{ md: 1, lg: 0 }}>
          <TextContent wide>
            <Title as="h2" size="medium">
              Technology
            </Title>
            <Text>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam. Lorem ipsum
              dolor sit amet, consectetur adipiscing elit, sed do eiusmod et dolore magna aliqua.
            </Text>
            <Text secondary>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Mattis vulputate enim nulla aliquet porttitor lacus.
            </Text>
          </TextContent>
        </Column>
        <Column sizes={{ lg: 6 }}>
          <Figure>
            <StaticImage src="../assets/images/what-we-do.png" alt="" placeholder="none" objectFit="contain" />
          </Figure>
        </Column>
      </Row>
    </Section>
    <Section>
      <Row wide>
        <SectionIntro title="Technologies we use">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam. Lorem ipsum dolor sit
          amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut magna aliqua.
        </SectionIntro>
        <Column>
          <TechnologiesMarquee />
        </Column>
      </Row>
    </Section>
    <Section variant="reversed">
      <Row wide>
        <SectionIntro title="How we work" reversed>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam. Lorem ipsum dolor sit
          amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ua aliqua.
        </SectionIntro>
        <Column>
          <StaticImage src="../assets/images/how-we-work.png" alt="" placeholder="none" />
        </Column>
      </Row>
    </Section>
    <Section>
      <Row wide>
        <SectionIntro title="Case studies">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Consequat interdum varius sit amet.
        </SectionIntro>
        <Column>
          <CaseStudiesGrid link="/case-studies/" />
        </Column>
        <Column>
          <TextContent>
            <Button to="/case-studies/">See all case studies</Button>
          </TextContent>
        </Column>
      </Row>
    </Section>
  </Layout>
);

export default IndexPage;

export const Head: HeadFC = ({ location }) => <Seo pathname={location.pathname} />;
