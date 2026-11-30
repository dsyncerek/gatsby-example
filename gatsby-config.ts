import type { GatsbyConfig } from 'gatsby';
import { site } from './src/data/site';

const config: GatsbyConfig = {
  siteMetadata: {
    title: site.name,
    description: site.description,
    siteUrl: site.url,
  },
  trailingSlash: 'always',
  jsxRuntime: 'automatic',
  plugins: [
    'gatsby-plugin-styled-components',
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
  ],
};

export default config;
