import type { ReactNode } from 'react'
import { Text, View, YStack, isWeb, useTheme } from 'tamagui'
import { colorTokens } from '../../tokens'
import type { SemanticColorToken } from '../../themes'

export type AppIconMode = 'light' | 'dark'
export type AppIconShape = 'rounded' | 'squircle' | 'circle'
export type AppIconVariant = 'full' | 'mono'
export interface AppIconProps {
  size?: number; mode?: AppIconMode; shape?: AppIconShape; variant?: AppIconVariant
  /** Semantic theme token, not an arbitrary CSS gradient. */
  bgColor?: SemanticColorToken; bare?: boolean; label?: string; markDetail?: 'auto' | 'full'
}
export interface MarkColors { size: number; outerColor: string; innerColor: string; dotColor: string; simplified: boolean }
export function AppIconShell({ size = 112, mode = 'light', shape = 'rounded', variant = 'full',
  bgColor, bare = false, label, markDetail = 'auto', renderMark }: AppIconProps & { renderMark: (props: MarkColors) => ReactNode }) {
  const theme = useTheme()
  const dark = mode === 'dark', mono = variant === 'mono', showContainer = !bare && !mono
  const bg = bgColor ? String(theme[bgColor]?.val) : dark ? colorTokens.deepJuniper : colorTokens.white
  const outerColor = mono ? (dark ? colorTokens.sandstone : colorTokens.deepJuniper) : dark ? colorTokens.mistSage : colorTokens.deepJuniper
  const innerColor = mono ? outerColor : dark ? colorTokens.sandstone : colorTokens.mistSage
  const coralBackground = showContainer && !!bgColor && ['coral', 'coralHover', 'coralPress'].includes(bgColor)
  const dotColor = mono ? outerColor : coralBackground ? colorTokens.white : colorTokens.coral
  const radius = shape === 'circle' ? 9999 : Math.round(size * (shape === 'rounded' ? 0.22 : 0.32))
  const name = label ?? 'Re:Joy'
  return <YStack alignItems="center" gap="$3">
    <View width={size} height={size} alignItems="center" justifyContent="center"
      backgroundColor={showContainer ? bg : 'transparent'} borderRadius={showContainer ? radius : 0}
      {...(isWeb ? { role: 'img' as const, 'aria-label': name } : { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel: name })}>
      {renderMark({ size: showContainer ? Math.round(size * 0.64) : size, outerColor, innerColor, dotColor, simplified: markDetail === 'auto' && (showContainer ? Math.round(size * 0.64) : size) <= 24 })}
    </View>
    {label ? <Text fontFamily="$body" fontSize="$xs" fontWeight="500" color={dark ? 'sandstone' : 'colorMuted'} aria-hidden>{label}</Text> : null}
  </YStack>
}
