export const DESIGN_SYSTEM_VERSION = '0.0.1'

// Re:Joy canonical palette (sourced from Magic Patterns)
export const colorTokens = {
  coral: '#FF6A5C',
  coralHover: '#E45549',
  coralPress: '#D14539',
  coralSoft: 'rgba(255, 106, 92, 0.10)',
  coralBorder: 'rgba(255, 106, 92, 0.40)',

  deepJuniper: '#1F4D4A',
  deepJuniperHover: '#183D3A',
  deepJuniperPress: '#13302E',

  mistSage: '#AECFC1',
  mistSageSubtle: 'rgba(174, 207, 193, 0.20)',
  mistSageHover: 'rgba(174, 207, 193, 0.25)',
  mistSageBadge: 'rgba(174, 207, 193, 0.35)',
  mistSagePress: 'rgba(174, 207, 193, 0.40)',
  mistSageBorder: 'rgba(174, 207, 193, 0.60)',
  mistSageRibbon: 'rgba(174, 207, 193, 0.70)',
  mistSageReaction: 'rgba(174, 207, 193, 0.30)',
  juniperReaction: 'rgba(31, 77, 74, 0.40)',

  sandstone: '#E8DCCB',
  sandstoneWash: 'rgba(232, 220, 203, 0.40)',
  cloud: '#F6F7F8',
  cloudHeader: 'rgba(246, 247, 248, 0.80)',
  white: '#FFFFFF',
  whiteSoft: 'rgba(255, 255, 255, 0.80)',
  whiteVoiceControl: 'rgba(255, 255, 255, 0.20)',
  ink: '#0F1720',
  wordmarkInk: '#3A3A3A',
  wordmarkCoral: '#F37061',
  plumGray: '#73697E',
  plumGrayBorder: 'rgba(115, 105, 126, 0.25)',
  plumGrayDots: 'rgba(115, 105, 126, 0.30)',
  apricot: '#F2B27C',
  apricotSoft: 'rgba(242, 178, 124, 0.20)',
  apricotBorder: 'rgba(242, 178, 124, 0.60)',
  apricotInk: '#8A5320',
  error: '#B23D33',
  scrim: 'rgba(15, 23, 32, 0.40)',
  sheetScrim: 'rgba(31, 77, 74, 0.20)',
  modalScrim: 'rgba(31, 77, 74, 0.30)',
  overlayShadow: 'rgba(0, 0, 0, 0.15)',
  cardShadow: 'rgba(0, 0, 0, 0.05)',
  juniperCardHover: 'rgba(31, 77, 74, 0.50)',
  cloudCallout: 'rgba(246, 247, 248, 0.60)',
  sandstoneCallout: 'rgba(232, 220, 203, 0.30)',
  sandstoneCalloutBorder: 'rgba(232, 220, 203, 0.60)',
  coralCalloutBorder: 'rgba(255, 106, 92, 0.30)',
  callSurface: '#19232E',

  googleRed: '#EA4335',
  googleBlue: '#4285F4',
  googleYellow: '#FBBC05',
  googleGreen: '#34A853',
} as const

export const spaceTokens = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
} as const

export const sizeTokens = {
  sm: 32,
  md: 42,
  lg: 50,
} as const

export const radiusTokens = {
  0: 0,
  sm: 10,
  md: 12,
  lg: 16,
  pill: 9999,
} as const

export const zIndexTokens = {
  sm: 0,
  md: 100,
  lg: 200,
} as const

export const fontTokens = {
  heading: "'Literata', Georgia, serif",
  body: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
} as const

export const fontFaceTokens = {
  heading: 'Literata_400Regular',
  headingMedium: 'Literata_500Medium',
  headingSemiBold: 'Literata_600SemiBold',
  headingItalic: 'Literata_400Regular_Italic',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
} as const

export const tokens = {
  color: colorTokens,
  space: spaceTokens,
  size: sizeTokens,
  radius: radiusTokens,
  zIndex: zIndexTokens,
  font: fontTokens,
  fontFace: fontFaceTokens,
} as const
