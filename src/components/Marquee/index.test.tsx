import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithTheme } from '../../test/render';
import Marquee from '.';

describe('Marquee', () => {
  it('renders a labelled region', () => {
    renderWithTheme(<Marquee label="Logos" items={[<p key="a">First</p>]} />);

    expect(screen.getByRole('region', { name: 'Logos' })).toBeInTheDocument();
  });

  it('hides the looped copy of the items from assistive technologies', () => {
    renderWithTheme(<Marquee label="Logos" items={[<p key="a">First</p>, <p key="b">Second</p>]} />);

    const [original, copy] = screen.getAllByText('First');

    expect(original?.closest('[aria-hidden="true"]')).toBeNull();
    expect(copy?.closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
