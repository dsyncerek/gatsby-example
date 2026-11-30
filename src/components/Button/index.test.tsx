import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithTheme } from '../../test/render';
import Button from '.';

describe('Button', () => {
  it('renders an internal link', () => {
    renderWithTheme(<Button to="/services/">Read more</Button>);

    expect(screen.getByRole('link', { name: 'Read more' })).toHaveAttribute('href', '/services/');
  });

  it('does not pass styling props to the DOM', () => {
    const consoleError = vi.spyOn(console, 'error');

    renderWithTheme(
      <Button to="/" block reversed>
        Home
      </Button>,
    );

    expect(consoleError).not.toHaveBeenCalled();
  });
});
