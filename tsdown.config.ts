import { defineConfig } from 'tsdown'
import react from '@vitejs/plugin-react'

const MUI_9_BROWSERS = [
  'chrome117',
  'edge121',
  'firefox121',
  'safari17',
  'ios17'
]

export default defineConfig({
  entry: 'src/index.ts',
  plugins: [
    react({
      compiler: { target: '19', reportDiagnostics: true },
      exclude: [/node_modules/u, /\.d\.ts$/u]
    })
  ],
  platform: 'neutral',
  tsconfig: 'tsconfig.build.json',
  target: MUI_9_BROWSERS,
  unbundle: true,
  checks: { moduleLevelDirective: false },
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
