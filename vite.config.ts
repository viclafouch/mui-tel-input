import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'

const ASSERTION_TIMEOUT_MS = 2000

export default defineConfig({
  plugins: [react({ compiler: { reportDiagnostics: true } })],
  resolve: { tsconfigPaths: true },
  test: {
    setupFiles: ['./vitest.setup.ts'],
    maxWorkers: 2,
    testTimeout: 5000,
    silent: false,
    restoreMocks: true,
    sequence: { shuffle: { files: true, tests: true } },
    expect: {
      requireAssertions: true,
      poll: { timeout: ASSERTION_TIMEOUT_MS }
    },
    projects: [
      {
        test: {
          name: 'browser',
          include: ['src/**/*.browser.test.{ts,tsx}'],
          browser: {
            enabled: true,
            headless: true,
            dependencySourcemaps: false,
            provider: playwright({
              launchOptions: {
                args: ['--host-resolver-rules=MAP flagcdn.com ~NOTFOUND']
              }
            }),
            instances: [{ browser: 'chromium' }]
          }
        }
      },
      {
        test: {
          name: 'server',
          include: ['src/**/*.server.test.tsx']
        }
      }
    ]
  }
})
