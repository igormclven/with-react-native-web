# React Native for Web + Next.js 16

[Versión en español](./README.md)

Reference example of **react-native-web 0.22** on **Next.js 16 (App Router + Turbopack)**, **React 19** and **TypeScript 6**: React Native primitives (`View`, `Text`, `Pressable`, `TextInput`, `Switch`, `Animated`) rendered on the web with atomic SSR style extraction, `<Suspense>` streaming, a token-driven light/dark/system theme and an interactive showcase.

## Requirements

| Tool       | Version                                                                    |
| ---------- | -------------------------------------------------------------------------- |
| Node.js    | 26 LTS (`.nvmrc`); `engines: ">=24"` also allows 24 LTS                    |
| pnpm       | 12.31.0 (pinned in `packageManager`)                                       |
| Playwright | 1.66.1 (`pnpm exec playwright install chromium` if the browser is missing) |

## Quick start

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Local production:

```bash
pnpm build
pnpm start
```

## Scripts

| Script                               | What it does                                             |
| ------------------------------------ | -------------------------------------------------------- |
| `pnpm dev`                           | Development server (Turbopack)                           |
| `pnpm build` / `pnpm start`          | Production build and server                              |
| `pnpm lint` / `pnpm lint:fix`        | ESLint 10 (flat config with `eslint-config-next`)        |
| `pnpm format` / `pnpm format:check`  | Prettier 3.10                                            |
| `pnpm typecheck`                     | `next typegen && tsc --noEmit`                           |
| `pnpm test` / `pnpm test:watch`      | Vitest 5 + Testing Library (jsdom)                       |
| `pnpm test:e2e` / `pnpm test:e2e:ui` | Playwright (Chromium) against `pnpm build && pnpm start` |
| `pnpm verify`                        | lint + format:check + typecheck + test + build + e2e     |

## Stack

| Package                                              | Version                  |
| ---------------------------------------------------- | ------------------------ |
| `next`                                               | 16.5.3                   |
| `react` / `react-dom`                                | 19.3.1                   |
| `react-native-web`                                   | 0.22.0                   |
| `react-native` (types only, dev)                     | 0.89.1                   |
| `typescript`                                         | 6.0.3                    |
| `eslint` / `eslint-config-next`                      | 10.17.0 / 16.5.3         |
| `prettier`                                           | 3.10.3                   |
| `vitest` / `@vitejs/plugin-react` / `jsdom`          | 5.1.2 / 6.4.0 / 31.3.0   |
| `@testing-library/react` / `jest-dom` / `user-event` | 16.3.3 / 8.0.0 / 14.6.15 |
| `@playwright/test`                                   | 1.66.1                   |

TypeScript stays on 6.0.3 on purpose: `eslint-config-next@16.5.3` declares the peer `typescript >=4.8.4 <6.1.0`; 7.x breaks peer resolution. `react-native@0.89.1` is a devDependency that only provides the types augmented by `react-native-web/types` (it is not bundled).

## Architecture

```
app/
  layout.tsx            metadata, viewport, ThemeScript, ThemeProvider, StyleRegistry, SiteShell
  page.tsx              home -> <Showcase />
  alternate/page.tsx    original "Alternate" page in TS + RNW
  streaming/page.tsx    Server Component with <Suspense> + async child calling connection()
  streaming/slow-product-card.tsx  async Server Component
  streaming/streamed-card.tsx      Client Component with its own StyleSheet
  not-found.tsx, error.tsx, globals.css
components/
  style-registry.tsx    StyleSheet.getSheet() flush via useServerInsertedHTML
  theme/                theme-config, theme-store, ThemeProvider, ThemeScript, ThemeToggle
  site/                 SiteShell, Header, Footer
  ui/                   Button, Badge, Card, Code, Section, Skeleton
  showcase/             Hero, primitives, playground, tokens, animation, inputs,
                        responsive, platform (.web.tsx), universal link
theme/tokens.ts         colors (CSS vars), spacing, radii, typography, breakpoints
types/react-native-web.d.ts  reference to react-native-web/types
tests/unit/             Vitest + RTL
tests/e2e/              Playwright
next.config.ts          react-native -> react-native-web alias, .web.* resolveExtensions, headers
```

### Resolution and SSR

- **Turbopack alias**: `turbopack.resolveAlias: { 'react-native': 'react-native-web' }`. No `babel.config.js` or `babel-plugin-react-native-web`; RNW 0.22 ships ESM with `'use client'` on its exports and works directly with the Next compiler.
- **`.web.*` extensions**: `turbopack.resolveExtensions` puts `.web.tsx/.web.ts/.web.jsx/.web.js` first, so `./platform-badge` resolves `platform-badge.web.tsx` (without it Turbopack ignores `.web.*`). Shown in the Platform section.
- **`StyleRegistry`** (`components/style-registry.tsx`, Client Component at the root): `useServerInsertedHTML` reads `StyleSheet.getSheet?.()` and emits `<style id="react-native-stylesheet">` with the accumulated text. It remembers the last emitted text (`useRef`): the shell emits one tag and every Suspense chunk that adds rules emits another one with the accumulated CSS, so streamed HTML never lacks styles. Verified on `/` (1 tag) and `/streaming` (2 tags: shell + streamed card).
- **Real streaming**: `app/streaming/slow-product-card.tsx` is an `async` Server Component calling `connection()` and waiting 350 ms; it renders a Client Component (`StreamedCard`) with its own `StyleSheet`. The HTML response contains the skeleton and, later, the card with its late `<style>`.
- **Server/Client boundary**: RNW primitives use hooks and context, so screens are Client Components (`'use client'`). The layout and `/streaming` are Server Components for metadata and composition. `next/link` handles client navigation; RNW styles live on a wrapping `View` (not on `Link`) because `Link` expects React DOM `CSSProperties`.
- **`StyleSheet.getSheet` in types**: `react-native-web/types` declares it as possibly `undefined`; the registry uses `?.()` with an early return.

### Theme and tokens

- Tokens in `theme/tokens.ts`: semantic colors as `var(--color-*)`, px spacing scale, radii, typography, shadows, breakpoints and `breakpointFor(width)`.
- Palettes in `app/globals.css` as CSS custom properties: `:root` (light), `[data-theme='dark']` and `@media (prefers-color-scheme: dark)` with `:root:not([data-theme='light'])`, plus synced `color-scheme`. RNW 0.22 passes `var(--token)` through unchanged (`isWebColor` accepts `var(`), so the same `StyleSheet` switches themes without re-rendering.
- `ThemeScript` in `<head>` applies `data-theme` from `localStorage` before first paint; without JavaScript system mode works through CSS alone.
- `ThemeProvider` uses `useSyncExternalStore` over an external store (`theme-store.ts`) with server snapshot `system:light`; `ThemeToggle` is an accessible group with `aria-pressed` (Light / Dark / System), keyboard operable.

### Showcase

1. **Hero** with badges and CTAs.
2. **Primitives**: `View`, `Text`, `Pressable`, `TextInput`, `Switch`, `StyleSheet` table with code.
3. **Playground**: controlled `TextInput`s for radius, padding and accent color; the preview is a `View` with a style array rebuilt live and a Reset button.
4. **Tokens**: swatches of the CSS custom properties.
5. **Animation**: `Animated.timing` + `Animated.spring` with `useNativeDriver: false` and `prefers-reduced-motion` support; shows `Platform.OS`.
6. **Form**: `TextInput` + `Switch` with email validation and disabled state.
7. **Responsive**: `useWindowDimensions` (server snapshot 0×0, real after hydration) and `breakpointFor`.
8. **Platform**: `.web.tsx` resolution demonstrated in the UI.
9. **Universal link**: `Text href` rendered as a native `<a>` (full reload) versus the header's `next/link` (client navigation).

## Tests

- **Unit** (`tests/unit`, 20 tests): tokens and breakpoints, `ThemeToggle` (switch, persistence, `data-theme`, system with `matchMedia`, keyboard), UI primitives (`Button`, `Badge`, `Card`, `Section`), `PlaygroundSection` (inputs, clamp, reset), `InputsSection` (validation, switch, submit), `StyleRegistry` (single flush and `<style>` content).
- **E2E** (`tests/e2e`, 16 tests): `/` SSR with a single `<style id="react-native-stylesheet">` tag and theme script, clean console, client navigation across Home/Alternate/Streaming, `Text href` as anchor, playground, form, animation, real responsive after hydration, theme (system without JS, persistence, keyboard), `/streaming` with streamed card and late styles, styled 404 with HTTP 404 and no horizontal overflow at 360/768/1280 px.

`playwright.config.ts` starts `pnpm start --port 3240` (reuses a running server locally) and assumes a prior `pnpm build`; `pnpm verify` runs it in order.

## Decisions and caveats

- **ESLint 10 + Prettier** instead of oxlint/oxfmt to follow `create-next-app`. `pnpm install` warns about peers of `eslint-plugin-react`, `eslint-plugin-import` and `eslint-plugin-jsx-a11y` (they declare support up to ESLint 9); with ESLint 10.17 + `eslint-config-next` 16.5.3 lint runs with 0 errors/0 warnings and the active rules are verified in `pnpm lint`.
- **`react-native@0.89.1` as devDependency** (32 MB): the clean way to get the official types augmented by `react-native-web/types`. A `export * from 'react-native-web'` shim does not type `StyleSheet.create` or styles properly.
- **`Animated.Value` in `useState`**: `react-hooks/refs` from `eslint-config-next` 16.5 forbids reading `ref.current` during render; `useState(() => new Animated.Value(0))` is stable and satisfies the rule.
- **`next/link` + RNW**: `Link` accepts React DOM `CSSProperties`, not RNW styles; styles live on a wrapping `View` and `Link` only carries `textDecoration: 'none'`.
- **RNW `Switch`**: renders an `<input type="checkbox" role="switch">` inside a `View`; tests locate it by `getByRole('switch')`, not by the wrapper's `testID`.
- **Overflow at 360 px**: `.site-main` needs `box-sizing: border-box` (the 16 px padding was not included in `width: 100%`) and footer/code texts need `minWidth: 0` + `flexShrink: 1`.
- **Private repo**: no deploy or CI.

## License

MIT.
