import { Text, styled, type GetProps } from 'tamagui'

export const Label = styled(Text, {
  name: 'Label',
  render: 'label',
  fontFamily: '$body',
  fontWeight: '500',
  color: '$color',

  variants: {
    size: {
      sm: {
        fontSize: '$sm',
        lineHeight: '$sm',
      },
      md: {
        fontSize: '$md',
        lineHeight: '$md',
      },
      lg: {
        fontSize: '$lg',
        lineHeight: '$lg',
      },
    },
    tone: {
      default: {
        color: '$color',
      },
      muted: {
        color: '$colorMuted',
      },
      danger: {
        color: '$colorDanger',
      },
    },
  } as const,

  defaultVariants: {
    size: 'md',
    tone: 'default',
  },
})

export type LabelProps = GetProps<typeof Label>
