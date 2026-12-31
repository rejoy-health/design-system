import type { ReactNode } from 'react'
import { Text, isWeb } from 'tamagui'

export type EyebrowTone = 'sage' | 'coral' | 'juniper' | 'muted'
export interface EyebrowProps {
  tone?: EyebrowTone
  as?: 'p' | 'span' | 'h2' | 'h3' | 'label' | 'legend'
  htmlFor?: string
  children: ReactNode
}
const colors = { sage: 'mistSage', coral: 'coral', juniper: 'juniper', muted: 'colorMuted' } as const

export function Eyebrow({ tone = 'sage', as = 'p', htmlFor, children }: EyebrowProps) {
  return (
    <Text render={isWeb ? as : undefined} htmlFor={isWeb && as === 'label' ? htmlFor : undefined}
      fontFamily="$body" fontSize={10} lineHeight="$xs" fontWeight="700"
      textTransform="uppercase" letterSpacing={0.5} color={colors[tone]}>
      {children}
    </Text>
  )
}
