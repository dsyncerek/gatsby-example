import type { HeadFC } from 'gatsby';
import Button from '../components/Button';
import Hero from '../components/Hero';
import Layout from '../components/Layout';
import Text from '../components/Text';
import Seo from '../components/Seo';

const NotFoundPage = () => (
  <Layout>
    <Hero title="404">
      <Text featured>The page you are looking for does not exist or has been moved.</Text>
      <Button to="/" reversed>
        Back to home page
      </Button>
    </Hero>
  </Layout>
);

export default NotFoundPage;

export const Head: HeadFC = ({ location }) => <Seo title="Page not found" pathname={location.pathname} />;
