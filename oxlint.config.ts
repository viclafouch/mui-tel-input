import { defineConfig } from 'oxlint'
import {
  typescript,
  react,
  hooks,
  jsxA11y,
  vitest,
  testingLibrary,
  storybook,
  imports
} from '@viclafouch/oxc-config'

export default defineConfig({
  extends: [
    typescript,
    react,
    hooks,
    jsxA11y,
    vitest,
    testingLibrary,
    storybook,
    imports
  ]
})
