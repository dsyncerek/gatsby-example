import type { HeadFC } from 'gatsby';
import Hero from '../components/Hero';
import Layout from '../components/Layout';
import Section from '../components/Section';
import Seo from '../components/Seo';
import ServicesGrid from '../components/ServicesGrid';
import Text from '../components/Text';

const ServicesPage = () => (
  <Layout>
    <Hero title="Services">
      <Text featured>
        Lorem ipsum dolor sit amet, consectetur elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </Text>
    </Hero>
    <Section>
      <ServicesGrid />
    </Section>
  </Layout>
);

export default ServicesPage;

export const Head: HeadFC = ({ location }) => <Seo title="Services" pathname={location.pathname} />;
