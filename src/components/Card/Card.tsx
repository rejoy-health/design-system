import type { ReactNode } from 'react'
import { View, styled, type GetProps } from 'tamagui'

export type CardVariant = 'default' | 'hero'
export type CardPadding = 'none' | 'sm' | 'md' | 'lg'

const CardFrame = styled(View, {
  name: 'Card',
  borderRadius: '$lg',
  borderWidth: 1,
  borderStyle: 'solid',
  minWidth: 0,

  variants: {
    variant: {
      default: {
        backgroundColor: 'background',
        borderColor: 'borderColorSubtle',
      },
      hero: {
        backgroundColor: 'juniper',
        borderColor: 'juniper',
      },
    },
    padding: {
      none: {
        padding: 0,
      },
      sm: {
        paddingHorizontal: '$4',
        paddingVertical: '$3',
      },
      md: {
        padding: '$4',
      },
      lg: {
        padding: '$6',
      },
    },
    interactive: {
      true: {
        cursor: 'pointer',
        transition: 'quick',
        borderColor: 'borderColorSubtle hover:borderColor',
      },
    },
  } as const,

  defaultVariants: {
    variant: 'default',
    padding: 'md',
    interactive: false,
  },
})

type CardFrameProps = GetProps<typeof CardFrame>

export interface CardProps extends Omit<CardFrameProps, 'children' | 'variant' | 'padding' | 'interactive'> {
  children: ReactNode
  variant?: CardVariant
  padding?: CardPadding
  interactive?: boolean
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  interactive = false,
  ...rest
}: CardProps) {
  return (
    <CardFrame variant={variant} padding={padding} interactive={interactive} {...rest}>
      {children}
    </CardFrame>
  )
}
