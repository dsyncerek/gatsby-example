import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Seo, { pageTitle } from '.';

describe('pageTitle', () => {
  it('uses the site name alone for the home page', () => {
    expect(pageTitle()).toBe('Lorem Studio');
  });

  it('prefixes the site name with the page title', () => {
    expect(pageTitle('About')).toBe('About | Lorem Studio');
  });
});

describe('Seo', () => {
  // React 19 hoists title, meta and link elements into the document head.
  it('renders the title, description and absolute URLs', () => {
    render(<Seo title="About" pathname="/about/" />);

    expect(document.title).toBe('About | Lorem Studio');
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      expect.stringContaining('fictional software house'),
    );
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://gatsby-example.dsyncerek.dev/about/',
    );
    expect(document.head.querySelector('meta[property="og:url"]')).toHaveAttribute(
      'content',
      'https://gatsby-example.dsyncerek.dev/about/',
    );
  });
});
