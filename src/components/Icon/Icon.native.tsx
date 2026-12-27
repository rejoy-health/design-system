import type { ComponentType } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Info,
  Loader2,
  LogOut,
  Plus,
  Search,
  Settings,
  User,
  Video,
  X,
} from 'lucide-react-native'
import { useTheme } from 'tamagui'
import { ICON_SIZE_PX, type IconName, type IconProps } from './Icon.types'

type NativeIconComponent = ComponentType<{
  size?: number
  color?: string
  strokeWidth?: number
  'aria-hidden'?: boolean
}>

const iconRegistry: Record<IconName, NativeIconComponent> = {
  'alert-circle': AlertCircle,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  calendar: Calendar,
  check: Check,
  'check-circle': CheckCircle2,
  'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  eye: Eye,
  'eye-off': EyeOff,
  info: Info,
  loader: Loader2,
  'log-out': LogOut,
  plus: Plus,
  search: Search,
  settings: Settings,
  user: User,
  video: Video,
  x: X,
}

export function Icon({
  name,
  size = 'sm',
  color = 'color',
  strokeWidth = 1.75,
  'aria-hidden': ariaHidden = true,
}: IconProps) {
  const theme = useTheme()
  const IconComponent = iconRegistry[name]
  const resolvedColor = theme[color]?.val ?? theme.color?.val ?? 'currentColor'

  return (
    <IconComponent
      size={ICON_SIZE_PX[size]}
      color={resolvedColor}
      strokeWidth={strokeWidth}
      aria-hidden={ariaHidden}
    />
  )
}

export { ICON_NAMES, type IconName, type IconProps, type IconSize } from './Icon.types'
