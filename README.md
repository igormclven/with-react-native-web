# React Native for Web + Next.js 16

[English version](./README.en.md)

Ejemplo de referencia de **react-native-web 0.22** sobre **Next.js 16 (App Router + Turbopack)**, **React 19** y **TypeScript 6**: primitivas de React Native (`View`, `Text`, `Pressable`, `TextInput`, `Switch`, `Animated`) renderizadas en la web con extracción de estilos atómica en SSR, streaming con `<Suspense>`, tema claro/oscuro/sistema con tokens CSS y un showcase interactivo.

## Requisitos

| Herramienta | Versión                                                                |
| ----------- | ---------------------------------------------------------------------- |
| Node.js     | 26 LTS (`.nvmrc`); `engines: ">=24"` admite también 24 LTS             |
| pnpm        | 12.31.0 (fijado en `packageManager`)                                   |
| Playwright  | 1.66.1 (`pnpm exec playwright install chromium` si falta el navegador) |

## Inicio rápido

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Producción local:

```bash
pnpm build
pnpm start
```

## Scripts

| Script                               | Qué hace                                                |
| ------------------------------------ | ------------------------------------------------------- |
| `pnpm dev`                           | Servidor de desarrollo (Turbopack)                      |
| `pnpm build` / `pnpm start`          | Build y servidor de producción                          |
| `pnpm lint` / `pnpm lint:fix`        | ESLint 10 (flat config con `eslint-config-next`)        |
| `pnpm format` / `pnpm format:check`  | Prettier 3.10                                           |
| `pnpm typecheck`                     | `next typegen && tsc --noEmit`                          |
| `pnpm test` / `pnpm test:watch`      | Vitest 5 + Testing Library (jsdom)                      |
| `pnpm test:e2e` / `pnpm test:e2e:ui` | Playwright (Chromium) contra `pnpm build && pnpm start` |
| `pnpm verify`                        | lint + format:check + typecheck + test + build + e2e    |

## Stack

| Paquete                                              | Versión                  |
| ---------------------------------------------------- | ------------------------ |
| `next`                                               | 16.5.3                   |
| `react` / `react-dom`                                | 19.3.1                   |
| `react-native-web`                                   | 0.22.0                   |
| `react-native` (solo tipos, dev)                     | 0.89.1                   |
| `typescript`                                         | 6.0.3                    |
| `eslint` / `eslint-config-next`                      | 10.17.0 / 16.5.3         |
| `prettier`                                           | 3.10.3                   |
| `vitest` / `@vitejs/plugin-react` / `jsdom`          | 5.1.2 / 6.4.0 / 31.3.0   |
| `@testing-library/react` / `jest-dom` / `user-event` | 16.3.3 / 8.0.0 / 14.6.15 |
| `@playwright/test`                                   | 1.66.1                   |

TypeScript se queda en 6.0.3 a propósito: `eslint-config-next@16.5.3` declara el peer `typescript >=4.8.4 <6.1.0`; 7.x rompe la resolución de peers. `react-native@0.89.1` se instala como devDependency solo para aportar los tipos que aumenta `react-native-web/types` (no se empaqueta en el bundle).

## Arquitectura

```
app/
  layout.tsx            metadata, viewport, ThemeScript, ThemeProvider, StyleRegistry, SiteShell
  page.tsx              home -> <Showcase />
  alternate/page.tsx    página original "Alternate" en TS + RNW
  streaming/page.tsx    Server Component con <Suspense> + hijo async que hace connection()
  streaming/slow-product-card.tsx  async Server Component
  streaming/streamed-card.tsx      Client Component con StyleSheet propio
  not-found.tsx, error.tsx, globals.css
components/
  style-registry.tsx    flush de StyleSheet.getSheet() vía useServerInsertedHTML
  theme/                theme-config, theme-store, ThemeProvider, ThemeScript, ThemeToggle
  site/                 SiteShell, Header, Footer
  ui/                   Button, Badge, Card, Code, Section, Skeleton
  showcase/             Hero, primitivas, playground, tokens, animación, inputs,
                        responsive, platform (.web.tsx), universal link
theme/tokens.ts         colores (CSS vars), spacing, radios, tipografía, breakpoints
types/react-native-web.d.ts  referencia a react-native-web/types
tests/unit/             Vitest + RTL
tests/e2e/              Playwright
next.config.ts          resolveAlias react-native -> react-native-web, resolveExtensions .web.*, headers
```

### Resolución y SSR

- **Alias de Turbopack**: `turbopack.resolveAlias: { 'react-native': 'react-native-web' }`. Sin `babel.config.js` ni `babel-plugin-react-native-web`; el transform de RNW 0.22 es ESM con `'use client'` en sus exports y funciona directo con el compilador de Next.
- **Extensiones `.web.*`**: `turbopack.resolveExtensions` coloca `.web.tsx/.web.ts/.web.jsx/.web.js` primero, así `./platform-badge` resuelve `platform-badge.web.tsx` (sin esto Turbopack ignora `.web.*`). Se demuestra en la sección Platform del showcase.
- **`StyleRegistry`** (`components/style-registry.tsx`, Client Component en la raíz): `useServerInsertedHTML` lee `StyleSheet.getSheet?.()` y emite `<style id="react-native-stylesheet">` con el texto acumulado. Guarda el último texto emitido (`useRef`): el shell emite una etiqueta y cada chunk de Suspense que añade reglas emite otra con el CSS acumulado, de modo que el HTML streameado nunca queda sin estilos. Verificado en `/` (1 etiqueta) y `/streaming` (2 etiquetas: shell + tarjeta streameada).
- **Streaming real**: `app/streaming/slow-product-card.tsx` es un Server Component `async` que llama a `connection()` y espera 350 ms; renderiza un Client Component (`StreamedCard`) con su propio `StyleSheet`. En el HTML de la respuesta aparecen el skeleton y, después, la tarjeta con su `<style>` tardío.
- **Frontera Server/Client**: las primitivas de RNW usan hooks y contexto, así que las pantallas son Client Components (`'use client'`). El layout y `/streaming` son Server Components para metadata y composición. `next/link` se usa para navegación cliente; los estilos de RNW van en un `View` envolvente (no en `Link`) porque `Link` espera `CSSProperties` de React DOM.
- **`StyleSheet.getSheet` en tipos**: `react-native-web/types` lo declara como posiblemente `undefined`; el registry usa `?.()` con salida temprana.

### Tema y tokens

- Tokens en `theme/tokens.ts`: colores semánticos como `var(--color-*)`, escala de spacing en px, radios, tipografía, sombras, breakpoints y `breakpointFor(width)`.
- Paletas en `app/globals.css` como CSS custom properties: `:root` (claro), `[data-theme='dark']` y `@media (prefers-color-scheme: dark)` con `:root:not([data-theme='light'])`, más `color-scheme` sincronizado. RNW 0.22 deja pasar `var(--token)` sin reescribirlo (`isWebColor` acepta `var(`), así que el mismo `StyleSheet` cambia de tema sin re-render.
- `ThemeScript` en `<head>` aplica `data-theme` desde `localStorage` antes del primer pintado; sin JavaScript el modo sistema funciona solo con CSS.
- `ThemeProvider` usa `useSyncExternalStore` sobre un store externo (`theme-store.ts`) con snapshot de servidor `system:light`; `ThemeToggle` es un grupo accesible con `aria-pressed` (Light / Dark / System) operable por teclado.

### Showcase

1. **Hero** con badges y CTA.
2. **Primitivas**: tabla de `View`, `Text`, `Pressable`, `TextInput`, `Switch`, `StyleSheet` con código.
3. **Playground**: `TextInput` controlados para radio, padding y color de acento; el preview es un `View` con array de estilos que se recalcula en vivo y botón Reset.
4. **Tokens**: swatches de las CSS custom properties.
5. **Animación**: `Animated.timing` + `Animated.spring` con `useNativeDriver: false` y respeto a `prefers-reduced-motion`; muestra `Platform.OS`.
6. **Formulario**: `TextInput` + `Switch` con validación de email y estado deshabilitado.
7. **Responsive**: `useWindowDimensions` (snapshot de servidor 0×0, real tras hidratar) y `breakpointFor`.
8. **Platform**: resolución `.web.tsx` demostrada en UI.
9. **Universal link**: `Text href` renderizado como `<a>` nativo (recarga completa), frente a `next/link` del header (navegación cliente).

## Tests

- **Unitarios** (`tests/unit`, 20 tests): tokens y breakpoints, `ThemeToggle` (cambio, persistencia, `data-theme`, sistema con `matchMedia`, teclado), primitivos UI (`Button`, `Badge`, `Card`, `Section`), `PlaygroundSection` (inputs, clamp, reset), `InputsSection` (validación, switch, envío), `StyleRegistry` (flush único y contenido del `<style>`).
- **E2E** (`tests/e2e`, 16 tests): SSR de `/` con una sola etiqueta `<style id="react-native-stylesheet">` y script de tema, consola limpia, navegación cliente entre Home/Alternate/Streaming, `Text href` como ancla, playground, formulario, animación, responsive real tras hidratar, tema (sistema sin JS, persistencia, teclado), `/streaming` con tarjeta streameada y estilos tardíos, 404 estilizado con HTTP 404 y sin overflow horizontal a 360/768/1280 px.

`playwright.config.ts` levanta `pnpm start --port 3240` (reutiliza un servidor ya activo en local) y asume `pnpm build` previo; `pnpm verify` lo hace en orden.

## Decisiones y caveats

- **ESLint 10 + Prettier** en lugar de oxlint/oxfmt para seguir `create-next-app`. `pnpm install` avisa de peers de `eslint-plugin-react`, `eslint-plugin-import` y `eslint-plugin-jsx-a11y` (declaran compatibilidad hasta ESLint 9); con ESLint 10.17 + `eslint-config-next` 16.5.3 el lint corre con 0 errores/0 warnings y las reglas activas se verifican en `pnpm lint`.
- **`react-native@0.89.1` como devDependency** (32 MB): única vía limpia para tener los tipos oficiales que `react-native-web/types` aumenta. Un shim `export * from 'react-native-web'` no tipa bien `StyleSheet.create` ni los estilos.
- **`Animated.Value` en `useState`**: `react-hooks/refs` de `eslint-config-next` 16.5 prohíbe leer `ref.current` durante el render; `useState(() => new Animated.Value(0))` es estable y satisface la regla.
- **`next/link` + RNW**: `Link` acepta `CSSProperties` de React DOM, no estilos de RNW; por eso los estilos van en un `View` alrededor y `Link` solo lleva `textDecoration: 'none'`.
- **`Switch` de RNW**: renderiza un `<input type="checkbox" role="switch">` dentro de un `View`; los tests lo localizan por `getByRole('switch')`, no por `testID` del wrapper.
- **Overflow a 360 px**: `.site-main` necesita `box-sizing: border-box` (el padding de 16 px no estaba incluido en `width: 100%`) y los textos de footer/código `minWidth: 0` + `flexShrink: 1`.
- **Repo privado**: sin deploy ni CI.

## Licencia

MIT.
