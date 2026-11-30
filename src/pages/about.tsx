import type { HeadFC } from 'gatsby';
import { StaticImage } from 'gatsby-plugin-image';
import { Column, Row } from '../components/Grid';
import Hero from '../components/Hero';
import ImageSection from '../components/ImageSection';
import Layout from '../components/Layout';
import Section from '../components/Section';
import SectionIntro from '../components/SectionIntro';
import Seo from '../components/Seo';
import TechnologiesMarquee from '../components/TechnologiesMarquee';
import Text from '../components/Text';

const AboutPage = () => (
  <Layout>
    <Hero title="About">
      <Text featured>
        Lorem ipsum tempor incididunt ut labore et dolore dolor sit amet, consectetur elit, sed do eiusmod magna aliqua.
      </Text>
    </Hero>
    <Section>
      <Row wide>
        <SectionIntro title="Who we are">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam. Lorem ipsum dolor sit
          amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut magna aliqua.
        </SectionIntro>
      </Row>
    </Section>
    <ImageSection>
      <StaticImage src="../assets/images/office-1.jpg" alt="" layout="fullWidth" />
    </ImageSection>
    <Section>
      <Row wide>
        <SectionIntro title="What we do">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam. Lorem ipsum dolor sit
          amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut magna aliqua.
        </SectionIntro>
        <Column>
          <StaticImage src="../assets/images/code-2.jpg" alt="" />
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
        <SectionIntro title="Our experience">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam. Lorem ipsum dolor sit
          amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut magna aliqua.
        </SectionIntro>
      </Row>
    </Section>
    <ImageSection>
      <StaticImage src="../assets/images/office-2.jpg" alt="" layout="fullWidth" />
    </ImageSection>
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
  </Layout>
);

export default AboutPage;

export const Head: HeadFC = ({ location }) => <Seo title="About" pathname={location.pathname} />;
