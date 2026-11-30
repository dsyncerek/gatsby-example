import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithTheme } from '../../test/render';
import CaseBox from '.';

const props = { title: 'Magician Frank', tags: ['React', 'Product Design'], image: <img src="a.jpg" alt="" /> };

describe('CaseBox', () => {
  it('renders the title and tags', () => {
    renderWithTheme(<CaseBox {...props} />);

    expect(screen.getByRole('heading', { name: 'Magician Frank' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').map(item => item.textContent)).toEqual(['React', 'Product Design']);
  });

  it('is a link when a target is given', () => {
    renderWithTheme(<CaseBox {...props} to="/case-studies/" />);

    expect(screen.getByRole('link', { name: /Magician Frank/ })).toHaveAttribute('href', '/case-studies/');
  });

  it('is not a link without a target', () => {
    renderWithTheme(<CaseBox {...props} />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByRole('article')).toBeInTheDocument();
  });
});
