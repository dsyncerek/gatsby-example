# Gatsby Example – Lorem Studio

> **Created in 2019, updated in 2026 with AI.** The project was modernised with the help of an AI assistant:
> dependencies upgraded, code migrated to TypeScript and refactored, tests added and bugs fixed.

[![CI](https://github.com/dsyncerek/gatsby-example/actions/workflows/ci.yml/badge.svg)](https://github.com/dsyncerek/gatsby-example/actions/workflows/ci.yml)

A static landing page of **Lorem Studio**, a fictional software house, built with Gatsby and styled-components.
All company names, contact details and texts are placeholders.

**Demo:** [gatsby-example.dsyncerek.dev](https://gatsby-example.dsyncerek.dev)

## Features

- Five statically generated pages: home, About, Services, Case studies and a custom 404 page.
- Fixed header that turns from transparent to solid on scroll, with an accessible full-screen menu on mobile
  (keyboard support, `aria-expanded`, closes on navigation and <kbd>Escape</kbd>).
- Case study tiles with an image cross-fade on hover, a looping "Technologies we use" marquee
  (paused on hover, static for `prefers-reduced-motion`).
- Responsive, mobile-first layout built on a small 12-column grid.
- Optimised images (`gatsby-plugin-image`: WebP, responsive sizes, lazy loading) and self-hosted fonts.
- SEO metadata on every page (title, description, canonical URL, Open Graph) and a skip link.
- Lighthouse: 100 for Accessibility, Best Practices and SEO.

## Tech stack

| Area      | Tools                                                                                    |
| --------- | ---------------------------------------------------------------------------------------- |
| Framework | [Gatsby 5](https://www.gatsbyjs.com/), React 19, TypeScript 6                            |
| Styling   | styled-components 6, [polished](https://polished.js.org/), styled-reset, Fontsource      |
| Assets    | gatsby-plugin-image (sharp), SVGR (SVG files imported as React components)               |
| Quality   | ESLint 9 (flat config, type-aware `typescript-eslint`, React, hooks, jsx-a11y), Prettier |
| Tests     | Vitest, Testing Library, jsdom, V8 coverage                                              |
| Hosting   | Cloudflare Workers static assets, Workers Builds, GitHub Actions CI                      |

## Getting started

Requirements: Node.js 24 (see `.nvmrc`) and npm.

```bash
nvm use                # Node.js version from .nvmrc
npm install
npm run develop        # http://localhost:8000
```

To check the production build locally:

```bash
npm run build
npm run serve          # Gatsby static server, http://localhost:9000
npx wrangler dev       # or the same build served by the Cloudflare runtime, http://localhost:8787
```

There are no environment variables: site metadata (name, URL, contact details) lives in `src/data/site.ts`.

## Scripts

| Script                                 | Description                                                         |
| -------------------------------------- | ------------------------------------------------------------------- |
| `npm run develop` / `npm start`        | Development server with hot reloading                               |
| `npm run build`                        | Production build into `public/`                                     |
| `npm run serve`                        | Serve the production build                                          |
| `npm run clean`                        | Remove Gatsby caches (`.cache`, `public`)                           |
| `npm run format` / `format:check`      | Format or check formatting with Prettier                            |
| `npm run lint`                         | ESLint                                                              |
| `npm run typecheck`                    | TypeScript without emitting files                                   |
| `npm test` / `test:watch` / `test:cov` | Vitest once, in watch mode, or with a coverage report (`coverage/`) |
| `npm run check`                        | Everything CI runs: format, lint, typecheck, tests and build        |

## Project structure

```text
├── gatsby-config.ts        Site metadata and plugins
├── gatsby-node.ts          Webpack tweak: SVG imports become React components (SVGR)
├── wrangler.jsonc          Cloudflare Workers configuration
├── static/                 Copied as-is to the build (favicon, _headers)
└── src/
    ├── pages/              One file per route; each exports a page and its <Head>
    ├── components/         UI components, each with index.tsx and styled.ts
    ├── data/               Content: site info, navigation, services, case studies, technologies
    ├── styles/             Theme, global styles and media query helpers
    ├── assets/             Images and SVG icons/logos
    ├── test/               Test setup, render helpers and page tests
    └── types/              Module declarations for asset imports
```

## Architecture and key mechanisms

**Static generation.** Gatsby renders every page in `src/pages` to HTML at build time. The site does not use
GraphQL data sources: content is kept in typed modules in `src/data` and shared between pages through
components such as `ServicesGrid`, `CaseStudiesGrid` and `TechnologiesMarquee`.

**Layout and SEO.** Every page is wrapped in `Layout` (theme provider, global styles, skip link, header, footer)
and exports a Gatsby `Head` that renders `Seo`. `Seo` builds the title and the absolute canonical/Open Graph
URLs from `site.url`.

**Styling.** The theme (`src/styles/variables.ts`) is typed through `DefaultTheme`, so every styled component
gets type-checked access to colours, breakpoints and spacing. Component variants use transient props
(`$big`, `$opened`…), which styled-components never forwards to the DOM. Responsive rules use two small
helpers from `src/styles/media.ts`:

```ts
mediaQuery('sm', 'lg'); // '(min-width: 576px) and (max-width: 991.98px)'
eachBreakpoint('font-size', { xs: '14px', lg: '16px' }); // mobile-first declarations
```

The grid `Column` converts spans to widths with the pure `columnStyles` function, so the layout logic is unit
tested without rendering.

**Images and SVGs.** Raster images use `StaticImage`, which generates responsive WebP variants at build time.
Because `StaticImage` needs literal paths, case study images are declared next to their data. SVGs are compiled
by SVGR into components, so icons inherit `currentColor`.

**Header behaviour.** `useIsScrolled` listens to passive `scroll` events and only re-renders when the
top-of-page state changes. The mobile menu stays in the DOM but is `visibility: hidden` when closed, so its
links are not focusable.

## Error handling

The site has no runtime data fetching, so most errors are caught at build time: TypeScript, ESLint and the
Gatsby build run in CI before deployment. Unknown URLs are served Gatsby's `404.html` with a real `404` status
(Cloudflare `not_found_handling: "404-page"`), and URLs without a trailing slash are redirected to the canonical
form.

## Testing

```bash
npm test
npm run test:cov
```

- **Unit tests** for the pure helpers (`media.ts`, `columnStyles`) and the `useIsScrolled` hook.
- **Component tests** with Testing Library for the header menu (toggle, close on navigation and Escape), footer
  links, buttons, case tiles, the marquee and SEO tags.
- **Page tests** render every page and check the single `<h1>`, the shared layout, the document title and
  links.
- `src/test/setup.tsx` replaces Gatsby's `Link` and `StaticImage` with plain elements, because they depend on
  the Gatsby runtime, and Vitest compiles SVG imports to simple components like SVGR does.

jsdom does not evaluate media queries, so tests do not assert on responsive visibility; layout is verified in a
real browser instead.

## Deployment (Cloudflare)

The site is deployed as a Worker with [static assets](https://developers.cloudflare.com/workers/static-assets/)
to `gatsby-example.dsyncerek.dev` (`wrangler.jsonc`):

- `assets.directory` is the Gatsby build output (`public/`).
- `html_handling: "auto-trailing-slash"` matches Gatsby's `trailingSlash: "always"`.
- `not_found_handling: "404-page"` serves `404.html` for unknown paths.
- `routes` attaches the custom domain; `workers_dev` and preview URLs are disabled.
- `static/_headers` sets security headers and long-term `immutable` caching for hashed JS, CSS and
  `/static/*` files. HTML and `page-data` keep Cloudflare's default revalidation.

[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) is connected to this repository and
deploys every push to `master`:

| Setting         | Value                 |
| --------------- | --------------------- |
| Build command   | `npm run build`       |
| Deploy command  | `npx wrangler deploy` |
| Node.js version | from `.nvmrc`         |

Manual deployment from a local machine:

```bash
npx wrangler login
npm run build
npx wrangler deploy
```

**Dependency notes.** Dependabot only opens security updates. ESLint stays on v9 until `eslint-plugin-react`
and `eslint-plugin-jsx-a11y` support v10, and TypeScript stays below 6.1 as required by `typescript-eslint`.
`npm audit` still reports advisories in Gatsby's build-time dependencies (GraphQL tooling, webpack loaders,
sharp). They have no fix within Gatsby 5 and do not reach the static output served to visitors.

## License

[MIT](LICENSE)
