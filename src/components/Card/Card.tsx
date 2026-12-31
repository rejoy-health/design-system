import type { ReactNode } from 'react'
import { View, styled, type GetProps,isWeb,useTheme } from 'tamagui'

export type CardVariant = 'default' | 'hero'
export type CardPadding = 'none' | 'sm' | 'md' | 'lg' | 'compact'
export type CardAppearance = 'legacy' | 'patient' | 'therapist' | 'backoffice'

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
      compact:{padding:'$5'},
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
  /** Source context: patient card, therapist card, or back-office panel. */
  appearance?: CardAppearance
}

export function Card({
  children,
  variant = 'default',
  padding,
  appearance = 'legacy',
  interactive = false,
  ...rest
}: CardProps) {
  const theme=useTheme()
  const patient=appearance==='patient',therapist=appearance==='therapist',backoffice=appearance==='backoffice'
  const selectedPadding=padding??(therapist||backoffice?'lg':'md')
  const defaultSurface=variant==='default'
  const shadow=defaultSurface&&isWeb?(patient?'0 1px 2px '+theme.cardShadow.val:therapist&&!interactive?'0 4px 8px '+theme.cardShadow.val:undefined):undefined
  return (
    <CardFrame variant={variant} padding={selectedPadding} interactive={interactive}
      {...(defaultSurface&&patient?{borderColor:interactive?'backgroundApp hover:borderColor':'backgroundApp'}:{})}
      {...(defaultSurface&&therapist&&interactive?{borderColor:'borderColorSubtle hover:workspaceCardHover'}:{})}
      {...(patient&&selectedPadding==='lg'?{paddingHorizontal:20,paddingVertical:20}:{})}
      {...(shadow?{style:{boxShadow:shadow}} as Record<string,unknown>:{})}
      {...rest}>
      {children}
    </CardFrame>
  )
}
