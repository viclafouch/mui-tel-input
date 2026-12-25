type DataAttributes = Record<`data-${string}`, string | undefined>

type SlotPropsResolver<Props extends object, OwnerState> = (
  ownerState: OwnerState
) => (Props & DataAttributes) | undefined

export type SlotPropsOf<Props extends object, OwnerState> =
  | (Props & DataAttributes)
  | SlotPropsResolver<Props, OwnerState>

function matchIsResolver<Props extends object, OwnerState>(
  slotProps: SlotPropsOf<Props, OwnerState>
): slotProps is SlotPropsResolver<Props, OwnerState> {
  return typeof slotProps === 'function'
}

export function resolveSlotProps<Props extends object, OwnerState>(
  slotProps: SlotPropsOf<Props, OwnerState> | undefined,
  ownerState: OwnerState
): Props | undefined {
  return slotProps && matchIsResolver(slotProps)
    ? slotProps(ownerState)
    : slotProps
}

export function joinClassNames(
  ...classNames: (string | false | null | undefined)[]
): string {
  return classNames.filter(Boolean).join(' ')
}
