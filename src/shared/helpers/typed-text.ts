type CleanTypedTextParams = {
  text: string
  caret: number
  isInsertedAtOnce: boolean
  previousText: string
}

export function matchIsInsertedAtOnce({
  inputType,
  data
}: Pick<InputEvent, 'inputType' | 'data'>): boolean {
  return (
    inputType === 'insertFromPaste' ||
    inputType === 'insertFromDrop' ||
    inputType === 'insertReplacementText' ||
    (data?.length ?? 0) > 1
  )
}

export function cleanTypedText({
  text,
  caret,
  isInsertedAtOnce,
  previousText
}: CleanTypedTextParams) {
  const plusCount = text.split('+').length - 1
  const hasInsertedPlus = plusCount > (previousText.startsWith('+') ? 1 : 0)

  if (isInsertedAtOnce && hasInsertedPlus) {
    const textBeforeCaret = text.slice(0, caret)

    return {
      cleanText: textBeforeCaret.slice(textBeforeCaret.lastIndexOf('+')),
      isReplaced: true
    }
  }

  const keptText = isInsertedAtOnce ? text : text.replaceAll(/[\p{L}#;]/gu, '')
  const textWithoutPlus = keptText.replaceAll('+', '')

  return {
    cleanText: text.startsWith('+') ? `+${textWithoutPlus}` : textWithoutPlus,
    isReplaced: false
  }
}
