import { createFont, createTamagui, createTokens } from 'tamagui'
import { animations } from '../motion'
import { themes } from '../themes'
import { fontFaceTokens, fontTokens, tokens as rawTokens } from '../tokens'

const bodyFont = createFont({
  family: fontTokens.body,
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
  face: {
    400: { normal: fontFaceTokens.body },
    500: { normal: fontFaceTokens.bodyMedium },
    600: { normal: fontFaceTokens.bodySemiBold },
    700: { normal: fontFaceTokens.bodyBold },
  },
})

const headingFont = createFont({
  family: fontTokens.heading,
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
  face: {
    400: { normal: fontFaceTokens.heading, italic: fontFaceTokens.headingItalic },
    500: { normal: fontFaceTokens.headingMedium },
    600: { normal: fontFaceTokens.headingSemiBold },
  },
})

// Scoped Avatar initials scale; does not change existing heading or body defaults.
const avatarFont = createFont({
  family: fontTokens.heading,
  size: { sm: 12, md: 14, lg: 18, xl: 24 },
  lineHeight: { sm: 16, md: 20, lg: 28, xl: 32 },
  weight: { regular: '400', medium: '500' },
  letterSpacing: { sm: 0, md: 0, lg: 0, xl: 0 },
  face: {
    400: { normal: fontFaceTokens.heading },
    500: { normal: fontFaceTokens.headingMedium },
  },
})

const tamaguiTokens = createTokens({
  color: rawTokens.color,
  space: rawTokens.space,
  size: rawTokens.size,
  radius: rawTokens.radius,
  zIndex: rawTokens.zIndex,
})

const withTamaguiAliases = <T extends typeof themes.light | typeof themes.dark>(t: T) => ({
  ...t,
  'background-hover': t.backgroundHover,
  'background-press': t.backgroundPress,
  'background-focus': t.backgroundHover,
  'border-color': t.borderColor,
  'border-color-hover': t.borderColorHover,
  'border-color-focus': t.borderColorFocus,
  'outline-color': t.outlineColor,
  'shadow-color': t.scrim,
})

export const tamaguiConfig = createTamagui({
  animations,
  tokens: tamaguiTokens,
  themes: {
    light: withTamaguiAliases(themes.light),
    dark: withTamaguiAliases(themes.dark),
  },
  fonts: {
    body: bodyFont,
    heading: headingFont,
    avatar: avatarFont,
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
