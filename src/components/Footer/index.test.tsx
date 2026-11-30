import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { site } from '../../data/site';
import { renderWithTheme } from '../../test/render';
import Footer from '.';

describe('Footer', () => {
  it('is the target of the contact link', () => {
    renderWithTheme(<Footer />);

    expect(screen.getByRole('contentinfo')).toHaveAttribute('id', 'contact');
  });

  it('links to real contact actions', () => {
    renderWithTheme(<Footer />);

    expect(screen.getByRole('link', { name: site.email })).toHaveAttribute('href', 'mailto:hello@example.com');
    expect(screen.getByRole('link', { name: site.phone })).toHaveAttribute('href', 'tel:+48123456789');
    expect(screen.getByRole('link', { name: 'Estimate project' })).toHaveAttribute(
      'href',
      'mailto:hello@example.com?subject=Project%20estimate',
    );
  });

  it('links to the source code with an accessible name', () => {
    renderWithTheme(<Footer />);

    expect(screen.getByRole('link', { name: 'Source code on GitHub' })).toHaveAttribute('href', site.repositoryUrl);
  });
});
