export type Caret = {
  keptCharactersCount: number
  isAtEnd: boolean
  isBeforeNextCharacter: boolean
}

type GetCaretParams = {
  text: string
  position: number
  inputType: string
}

export const CARET_AT_END: Caret = {
  keptCharactersCount: 0,
  isAtEnd: true,
  isBeforeNextCharacter: false
}

export function getCaret({ text, position, inputType }: GetCaretParams): Caret {
  return {
    keptCharactersCount: text.slice(0, position).replaceAll(/[^\p{Nd}+]/gu, '')
      .length,
    isAtEnd: position === text.length && !inputType.startsWith('delete'),
    isBeforeNextCharacter: inputType === 'deleteContentForward'
  }
}

export function getCaretPosition(
  text: string,
  { keptCharactersCount, isAtEnd, isBeforeNextCharacter }: Caret
): number {
  if (isAtEnd) {
    return text.length
  }

  const keptPositions = Array.from(
    text.matchAll(/[\p{Nd}+]/gu),
    ({ index }) => {
      return index
    }
  )

  if (isBeforeNextCharacter) {
    return keptPositions[keptCharactersCount] ?? text.length
  }

  const [lastKeptPosition] = keptPositions
    .slice(0, keptCharactersCount)
    .slice(-1)

  return lastKeptPosition === undefined ? 0 : lastKeptPosition + 1
}
