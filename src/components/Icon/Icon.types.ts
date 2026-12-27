import type { SemanticColorToken } from '../../themes'

export const ICON_NAMES = [
  'alert-circle',
  'arrow-left',
  'arrow-right',
  'calendar',
  'check',
  'check-circle',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'eye',
  'eye-off',
  'info',
  'loader',
  'log-out',
  'plus',
  'search',
  'settings',
  'user',
  'video',
  'x',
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
