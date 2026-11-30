import type { HeadFC } from 'gatsby';
import CaseStudiesGrid from '../components/CaseStudiesGrid';
import Hero from '../components/Hero';
import Layout from '../components/Layout';
import Section from '../components/Section';
import Seo from '../components/Seo';
import Text from '../components/Text';

const CaseStudiesPage = () => (
  <Layout>
    <Hero title="Case studies">
      <Text featured>
        Lorem ipsum dolor sed do eiusmod tempor incididunt ut labore et dolore magna sit amet, consectetur elit aliqua.
      </Text>
    </Hero>
    <Section>
      <CaseStudiesGrid />
    </Section>
  </Layout>
);

export default CaseStudiesPage;

export const Head: HeadFC = ({ location }) => <Seo title="Case studies" pathname={location.pathname} />;
