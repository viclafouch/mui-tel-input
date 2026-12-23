export function log(...args: unknown[]) {
  // oxlint-disable-next-line node/no-process-env -- the bundler of the consumer replaces process.env.NODE_ENV
  if (process.env.NODE_ENV !== 'production') {
    console.error(...args)
  }
}
