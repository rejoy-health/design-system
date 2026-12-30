import { Text, View, XStack, styled, type GetProps } from 'tamagui'

const DividerLine = styled(View, {
  name: 'DividerLine',
  flex: 1,
  height: 1,
  backgroundColor: 'borderColorSubtle',
})

const DividerText = styled(Text, {
  name: 'DividerText',
  fontFamily: '$body',
  fontSize: '$xs',
  lineHeight: '$xs',
  color: '$colorMuted',
})

type DividerContainerProps = GetProps<typeof XStack>

export interface DividerProps extends Omit<DividerContainerProps, 'children'> {
  /** Optional centered text label (e.g. "or with email"). */
  label?: string
}

export function Divider({ label, ...rest }: DividerProps) {
  if (!label) {
    return (
      <XStack width="100%" alignItems="center" {...rest}>
        <DividerLine />
      </XStack>
    )
  }

  return (
    <XStack width="100%" alignItems="center" gap="$3" {...rest}>
      <DividerLine />
      <DividerText>{label}</DividerText>
      <DividerLine />
    </XStack>
  )
}
