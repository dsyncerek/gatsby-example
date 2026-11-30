import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithTheme } from '../../test/render';
import Header from '.';

const renderHeader = () => {
  renderWithTheme(<Header />);

  return {
    menu: screen.getByRole('list'),
    // jsdom ignores media queries, so the desktop rule hiding the hamburger always applies.
    toggle: screen.getByLabelText('Menu'),
  };
};

describe('Header', () => {
  it('links the logo to the home page', () => {
    renderHeader();

    expect(screen.getByRole('link', { name: 'lorem.studio' })).toHaveAttribute('href', '/');
  });

  it('links every menu item to an existing page or section', () => {
    const { menu } = renderHeader();
    const links = within(menu).getAllByRole('link');

    expect(links.map(link => [link.textContent, link.getAttribute('href')])).toEqual([
      ['About', '/about/'],
      ['Services', '/services/'],
      ['Case studies', '/case-studies/'],
      ['Contact', '#contact'],
    ]);
  });

  it('toggles the mobile menu', async () => {
    const { menu, toggle } = renderHeader();

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveAttribute('aria-controls', menu.id);

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the mobile menu after choosing a link', async () => {
    const { menu, toggle } = renderHeader();

    await userEvent.click(toggle);
    await userEvent.click(within(menu).getByRole('link', { name: 'Contact' }));

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the mobile menu with Escape', async () => {
    const { toggle } = renderHeader();

    await userEvent.click(toggle);
    await userEvent.keyboard('{Escape}');

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
