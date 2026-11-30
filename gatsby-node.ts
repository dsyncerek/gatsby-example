import type { GatsbyNode } from 'gatsby';

interface WebpackRule {
  test?: unknown;
  use?: unknown;
}

// Gatsby loads SVGs as URLs by default; import them as React components instead.
export const onCreateWebpackConfig: GatsbyNode['onCreateWebpackConfig'] = ({ getConfig, rules, actions }) => {
  const imagesRule = (rules.images as () => WebpackRule)();
  const config = (getConfig as () => { module: { rules: WebpackRule[] } })();

  config.module.rules = [
    ...config.module.rules.filter(rule => String(rule.test) !== String(imagesRule.test)),
    { ...imagesRule, test: /\.(ico|jpg|jpeg|png|gif|webp|avif)(\?.*)?$/ },
    { test: /\.svg$/, use: ['@svgr/webpack'] },
  ];

  actions.replaceWebpackConfig(config);
};
