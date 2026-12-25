import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'

const ASSERTION_TIMEOUT_MS = 2000

export default defineConfig({
  plugins: [react({ compiler: { reportDiagnostics: true } })],
  resolve: { tsconfigPaths: true },
  test: {
    include: ['src/**/*.browser.test.{ts,tsx}'],
    maxWorkers: 2,
    testTimeout: 5000,
    expect: { poll: { timeout: ASSERTION_TIMEOUT_MS } },
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({
        launchOptions: {
          args: [`--host-resolver-rules=MAP flagcdn.com ~NOTFOUND`]
        }
      }),
      instances: [{ browser: 'chromium' }]
    }
  }
})
