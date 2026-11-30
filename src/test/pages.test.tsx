import { render, screen, within } from '@testing-library/react';
import type { ComponentType } from 'react';
import { describe, expect, it } from 'vitest';
import NotFoundPage, { Head as NotFoundHead } from '../pages/404';
import AboutPage, { Head as AboutHead } from '../pages/about';
import CaseStudiesPage, { Head as CaseStudiesHead } from '../pages/case-studies';
import IndexPage, { Head as IndexHead } from '../pages/index';
import ServicesPage, { Head as ServicesHead } from '../pages/services';

type HeadComponent = ComponentType<{ location: { pathname: string } }>;

const pages: [string, ComponentType, HeadComponent, string, RegExp, string][] = [
  ['home', IndexPage, IndexHead as HeadComponent, '/', /Lorem ipsum dolor,\s*labore et dolore magna/, 'Lorem Studio'],
  ['about', AboutPage, AboutHead as HeadComponent, '/about/', /^About$/, 'About | Lorem Studio'],
  ['services', ServicesPage, ServicesHead as HeadComponent, '/services/', /^Services$/, 'Services | Lorem Studio'],
  [
    'case studies',
    CaseStudiesPage,
    CaseStudiesHead as HeadComponent,
    '/case-studies/',
    /^Case studies$/,
    'Case studies | Lorem Studio',
  ],
  ['404', NotFoundPage, NotFoundHead as HeadComponent, '/404/', /^404$/, 'Page not found | Lorem Studio'],
];

describe.each(pages)('%s page', (_, Page, Head, pathname, heading, title) => {
  it('renders a single main heading', () => {
    render(<Page />);

    const headings = screen.getAllByRole('heading', { level: 1 });

    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(heading);
  });

  it('renders the shared layout', () => {
    render(<Page />);

    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'content');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('sets the document title', () => {
    render(<Head location={{ pathname }} />);

    expect(document.title).toBe(title);
  });
});

describe('services', () => {
  it('lists each service once', () => {
    render(<ServicesPage />);

    const titles = within(screen.getByRole('main'))
      .getAllByRole('heading', { level: 3 })
      .map(heading => heading.textContent);

    expect(titles).toEqual(['WebDevelopment', 'MobileDevelopment', 'ProductDesign', 'TeamAugmentation']);
  });
});

describe('home page', () => {
  it('links service and case study tiles to their pages', () => {
    render(<IndexPage />);

    expect(
      screen.getAllByRole('link', { name: /Read more/ }).map(link => [link.textContent, link.getAttribute('href')]),
    ).toEqual([
      ['Read more about Web Development', '/services/'],
      ['Read more about Mobile Development', '/services/'],
      ['Read more about Product Design', '/services/'],
      ['Read more about Team Augmentation', '/services/'],
    ]);
    expect(screen.getByRole('link', { name: /Magician Frank/ })).toHaveAttribute('href', '/case-studies/');
  });

  it('does not contain placeholder links', () => {
    const { container } = render(<IndexPage />);

    expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0);
  });
});
