import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { afterEach, vi } from 'vitest';

// Gatsby's Link needs the Gatsby runtime (router, page loader); a plain anchor is enough for tests.
vi.mock('gatsby', () => ({
  Link: ({ to, children, ...props }: { to: string } & ComponentProps<'a'>) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

// StaticImage is resolved at build time by Gatsby; render the source path instead.
vi.mock('gatsby-plugin-image', () => ({
  StaticImage: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});
