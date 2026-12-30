import type { SemanticColorToken } from '../../themes'

export const ICON_NAMES = [
  'alert-circle',
  'arrow-left',
  'arrow-right',
  'calendar',
  'calendar-plus',
  'check',
  'check-circle',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'copy',
  'eye',
  'eye-off',
  'home',
  'info',
  'layers',
  'loader',
  'log-out',
  'menu',
  'mic',
  'mic-off',
  'pencil',
  'phone-off',
  'play',
  'plus',
  'refresh-cw',
  'search',
  'settings',
  'shield-check',
  'square',
  'trash',
  'user',
  'user-plus',
  'users',
  'video',
  'video-off',
  'volume-2',
  'wrench',
  'x',
  'x-circle',
] as const

export type IconName = (typeof ICON_NAMES)[number]

export type IconSize = 'xs' | 'sm' | 'md' | 'lg'

export const ICON_SIZE_PX: Record<IconSize, number> = {
  xs: 14,
  sm: 16,
  md: 20,
  lg: 24,
}

export interface IconProps {
  name: IconName
  size?: IconSize
  color?: SemanticColorToken
  strokeWidth?: number
  'aria-hidden'?: boolean
}
