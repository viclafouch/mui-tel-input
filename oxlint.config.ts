import { defineConfig } from 'oxlint'
import {
  typescript,
  react,
  hooks,
  jsxA11y,
  vitest,
  testingLibrary,
  imports
} from '@viclafouch/oxc-config'

export default defineConfig({
  extends: [typescript, react, hooks, jsxA11y, vitest, testingLibrary, imports],
  jsPlugins: ['eslint-plugin-storybook'],
  ignorePatterns: ['dist/**', 'coverage/**', 'docs/**'],
  overrides: [
    {
      files: ['**/*.{stories,story}.{ts,tsx,js,jsx,mjs,cjs}'],
      rules: {
        'storybook/await-interactions': 'error',
        'storybook/context-in-play-function': 'error',
        'storybook/default-exports': 'error',
        'storybook/hierarchy-separator': 'error',
        'storybook/no-redundant-story-name': 'error',
        'storybook/no-renderer-packages': 'error',
        'storybook/prefer-pascal-case': 'error',
        'storybook/story-exports': 'error',
        'storybook/use-storybook-expect': 'error',
        'storybook/use-storybook-testing-library': 'error'
      }
    },
    {
      files: ['.storybook/main.{js,cjs,mjs,ts}'],
      rules: {
        'storybook/no-uninstalled-addons': 'error'
      }
    }
  ]
})
