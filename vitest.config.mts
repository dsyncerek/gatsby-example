import { type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

// Mirrors the SVGR loader used by Gatsby: every SVG import becomes a React component.
const svgAsComponent = (): Plugin => ({
  name: 'svg-as-component',
  enforce: 'pre',
  load(id) {
    if (id.endsWith('.svg')) {
      return "import { createElement } from 'react'; export default props => createElement('svg', props);";
    }
  },
});

export default defineConfig({
  plugins: [svgAsComponent()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.tsx'],
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.d.ts', 'src/test/**'],
    },
  },
});
