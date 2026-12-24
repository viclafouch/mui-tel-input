import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: 'src/index.ts',
  platform: 'neutral',
  loader: { '.png': 'dataurl' },
  dts: { generator: 'tsrs', typecheck: true },
  deps: {
    onlyBundle: [],
    onlyImport: ['react', 'react-dom', '@mui/material', 'libphonenumber-js']
  },
  exports: true,
  publint: { strict: true },
  attw: { profile: 'strict', ignoreRules: ['cjs-resolves-to-esm'] },
  unused: {
    level: 'error',
    ignore: ['@emotion/react', '@emotion/styled', '@types/react']
  },
  failOnWarn: true,
  suppressWarnings: 'tsrs support is experimental'
})
