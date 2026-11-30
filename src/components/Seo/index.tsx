import { site } from '../../data/site';

interface SeoProps {
  title?: string;
  description?: string;
  pathname: string;
}

export const pageTitle = (title?: string) => (title ? `${title} | ${site.name}` : site.name);

const Seo = ({ title, description = site.description, pathname }: SeoProps) => {
  const fullTitle = pageTitle(title);
  const url = new URL(pathname, site.url).href;

  return (
    <>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#322f7c" />
      <link rel="canonical" href={url} />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary" />
    </>
  );
};

export default Seo;
