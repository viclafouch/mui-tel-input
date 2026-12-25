# Documentation site

This website is built with [Docusaurus](https://docusaurus.io/).

- `pnpm --dir docs start`: local server
- `pnpm --dir docs build`: production build, which fails on a broken link
- `GIT_USER=<your GitHub name> pnpm --dir docs run deploy`: deployment to GitHub Pages

The site installs `mui-tel-input` from npm: set the published version in `docs/package.json` before a deployment.
