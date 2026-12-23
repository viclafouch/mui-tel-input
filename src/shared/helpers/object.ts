export function matchIsObject(value: unknown): value is object {
  return typeof value === 'object' && !Array.isArray(value) && value !== null
}

export const getKeys = Object.keys as <TObject>(
  object: TObject
) => (keyof TObject)[]
