import { colorTokens } from '../tokens'

export const lightTheme = {
  background: colorTokens.white,
  backgroundApp: colorTokens.cloud,
  screenHeaderSurface: colorTokens.cloudHeader,
  backgroundSubtle: colorTokens.mistSageSubtle,
  backgroundHover: colorTokens.mistSageHover,
  backgroundPress: colorTokens.mistSagePress,

  color: colorTokens.ink,
  colorHeading: colorTokens.deepJuniper,
  colorMuted: colorTokens.plumGray,
  colorDanger: colorTokens.error,

  borderColor: colorTokens.mistSage,
  borderColorHover: colorTokens.mistSage,
  borderColorFocus: colorTokens.deepJuniper,
  borderColorSubtle: colorTokens.mistSageBorder,
  borderColorStrong: colorTokens.deepJuniper,
  outlineColor: colorTokens.mistSage,

  coral: colorTokens.coral,
  coralHover: colorTokens.coralHover,
  coralPress: colorTokens.coralPress,
  coralSoft: colorTokens.coralSoft,
  coralBorder: colorTokens.coralBorder,
  onCoral: colorTokens.white,

  wordmarkInk: colorTokens.wordmarkInk,
  wordmarkCoral: colorTokens.wordmarkCoral,

  juniper: colorTokens.deepJuniper,
  juniperHover: colorTokens.deepJuniperHover,
  juniperPress: colorTokens.deepJuniperPress,
  onJuniper: colorTokens.white,
  onJuniperSoft: colorTokens.whiteSoft,
  voiceControlBg: colorTokens.whiteVoiceControl,

  sandstone: colorTokens.sandstone,
  feedEmphasis: colorTokens.sandstoneWash,
  mistSage: colorTokens.mistSage,
  sageBadgeBg: colorTokens.mistSageBadge,
  toastIconBg: colorTokens.mistSagePress,
  ribbonPending: colorTokens.mistSageRibbon,
  reactionBg: colorTokens.mistSageReaction,
  reactionBorder: colorTokens.juniperReaction,
  mutedBadgeBorder: colorTokens.plumGrayBorder,
  pageDotsInactive: colorTokens.plumGrayDots,
  toggleTrackMuted: colorTokens.plumGrayDots,
  apricot: colorTokens.apricot,
  apricotSoft: colorTokens.apricotSoft,
  apricotBorder: colorTokens.apricotBorder,
  apricotInk: colorTokens.apricotInk,
  scrim: colorTokens.scrim,
  sheetScrim: colorTokens.sheetScrim,
  modalScrim: colorTokens.modalScrim,
  overlayShadow: colorTokens.overlayShadow,
  cardShadow: colorTokens.cardShadow,
  workspaceCardHover: colorTokens.juniperCardHover,
  calloutCalm: colorTokens.cloudCallout,
  calloutWarm: colorTokens.sandstoneCallout,
  calloutWarmBorder: colorTokens.sandstoneCalloutBorder,
  calloutUrgentBorder: colorTokens.coralCalloutBorder,
  callSurface: colorTokens.callSurface,
  onDark: colorTokens.white,
} as const

export const darkTheme = {
  ...lightTheme,
  background: '#142024',
  backgroundApp: '#0F1720',
  screenHeaderSurface: 'rgba(15, 23, 32, 0.80)',
  color: '#F6F7F8',
  colorHeading: '#AECFC1',
  colorMuted: '#B3ACBC',
} as const

export const themes = {
  light: lightTheme,
  dark: darkTheme,
} as const

export type DesignSystemTheme = keyof typeof themes
export type SemanticColorToken = keyof typeof lightTheme
