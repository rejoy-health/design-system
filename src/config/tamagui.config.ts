import { createFont, createTamagui, createTokens } from 'tamagui'
import { animations } from '../motion'
import { themes } from '../themes'
import { tokens as rawTokens } from '../tokens'

const bodyFont = createFont({
  family: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
  size: {
    xs: 12,
    sm: 13,
    md: 14,
    lg: 16,
  },
  lineHeight: {
    xs: 16,
    sm: 18,
    md: 20,
    lg: 24,
  },
  weight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  letterSpacing: {
    xs: 0,
    sm: 0,
    md: 0,
    lg: -0.1,
  },
})

const headingFont = createFont({
  family: 'Literata, Georgia, serif',
  size: {
    sm: 18,
    md: 22,
    lg: 28,
    xl: 32,
  },
  lineHeight: {
    sm: 24,
    md: 28,
    lg: 34,
    xl: 38,
  },
  weight: {
    regular: '400',
    medium: '500',
    semibold: '600',
  },
  letterSpacing: {
    sm: -0.1,
    md: -0.2,
    lg: -0.3,
    xl: -0.4,
  },
})

const tamaguiTokens = createTokens({
  color: rawTokens.color,
  space: rawTokens.space,
  size: rawTokens.size,
  radius: rawTokens.radius,
  zIndex: rawTokens.zIndex,
})

export const tamaguiConfig = createTamagui({
  animations,
  tokens: tamaguiTokens,
  themes,
  fonts: {
    body: bodyFont,
    heading: headingFont,
  },
  defaultFont: 'body',
  settings: {
    defaultFont: 'body',
  },
})

export type RejoyTamaguiConfig = typeof tamaguiConfig

declare module 'tamagui' {
  interface TamaguiCustomConfig extends RejoyTamaguiConfig {}
}
