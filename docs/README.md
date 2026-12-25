# Documentation site

This website is built with [Docusaurus](https://docusaurus.io/).

- `pnpm --dir docs start`: local server
- `pnpm --dir docs build`: production build, which fails on a broken link
- `pnpm --dir docs check:agents`: how well an AI agent reads the build, while `pnpm --dir docs serve` runs
- `GIT_USER=<your GitHub name> pnpm --dir docs run deploy`: deployment to GitHub Pages

The site runs the component of this repository: deploy it from the published commit. The deployment commits from a temporary folder: without a global Git identity, set `GIT_USER_NAME` and `GIT_USER_EMAIL` too.
