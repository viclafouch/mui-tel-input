# mui-tel-input

Phone number input component for MUI (Material UI), published on NPM as `mui-tel-input`.

## Project structure

- `src/` — Library source code (components, hooks, helpers)
- `docs/` — Documentation site (Docusaurus), deployed on GitHub Pages
- `.storybook/` — Storybook config for local development

## Commands

- `pnpm build` — Check the types, the lint, the format, Fallow and the tests, then build `dist/` with tsdown, which also checks the package with publint and Are The Types Wrong
- `pnpm typecheck` — Check the types of the library and of `docs/` with `tsrs`
- `pnpm lint` — Oxlint
- `pnpm fallow` — Unused code and dependencies, copies, complexity and security, with Fallow
- `pnpm test` — Run the tests in Chromium with Vitest. The first time: `pnpm exec playwright install chromium --only-shell`
- `pnpm storybook` — Local Storybook dev server
- `pnpm release major|minor|patch` — Build, bump the version, commit and tag

## Tooling

- `tsdown.config.ts` builds the library. `vite.config.ts` serves only Vitest and Storybook.
- The build targets the browsers of MUI 9. It keeps one file per module, so that `'use client'` stays on the components alone.
- The React Compiler compiles the build and the tests. The build fails when it skips a component: fix the component, with no ref read during render.
- The public API follows MUI: `slots`, `slotProps`, `classes`, `ownerState`, and `useThemeProps`. No `XxxProps` prop, no `renderXxx`.
- A test fails when it asserts nothing, or when React or MUI logs an error it does not expect (`vitest.setup.ts`). A test that expects one mocks `console.error`. The tests of a file run in a random order.
- `playwright` is pinned: the image of the `unit` job in `ci.yml` carries the same version.
- `tsdown` writes the `exports` field of `package.json`: change the config, not the field.
- `typescript` stays in `devDependencies` for the Storybook props table alone, until it reads the types through `tsrs` ([storybookjs/storybook#38388](https://github.com/storybookjs/storybook/pull/38388)).

## Deploy documentation

```
cd docs && GIT_USER=viclafouch pnpm exec docusaurus deploy
```

> **Important:** Never use `pnpm deploy`: it is a pnpm workspace command, not Docusaurus.

This builds the Docusaurus site and pushes to the `gh-pages` branch. The site is hosted at https://viclafouch.github.io/mui-tel-input/.

## Release workflow

1. Fix bugs / add features on `main`
2. Run `pnpm release <type>` (builds + bumps version + creates git tag)
3. `pnpm publish`
4. Create a GitHub Release with changelog
5. Deploy the documentation (see above)
6. Close related issues on GitHub

## Maintenance

- Monitor open issues and pull requests on GitHub
- The library is used by 100k+ weekly downloads — changes must be well tested
- Peer dependencies: the current major of MUI and of React. An older major stays served by the previous major of this package
- Runtime dependency: `libphonenumber-js` — an external import, installed with the library and never copied into `dist/`
