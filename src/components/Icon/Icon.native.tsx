import type { ComponentType } from 'react'
import { AlertCircle } from '@tamagui/lucide-icons-2/icons/AlertCircle'
import { ArrowLeft } from '@tamagui/lucide-icons-2/icons/ArrowLeft'
import { ArrowRight } from '@tamagui/lucide-icons-2/icons/ArrowRight'
import { Calendar } from '@tamagui/lucide-icons-2/icons/Calendar'
import { Check } from '@tamagui/lucide-icons-2/icons/Check'
import { CheckCircle2 } from '@tamagui/lucide-icons-2/icons/CheckCircle2'
import { ChevronDown } from '@tamagui/lucide-icons-2/icons/ChevronDown'
import { ChevronLeft } from '@tamagui/lucide-icons-2/icons/ChevronLeft'
import { ChevronRight } from '@tamagui/lucide-icons-2/icons/ChevronRight'
import { Eye } from '@tamagui/lucide-icons-2/icons/Eye'
import { EyeOff } from '@tamagui/lucide-icons-2/icons/EyeOff'
import { Info } from '@tamagui/lucide-icons-2/icons/Info'
import { Loader2 } from '@tamagui/lucide-icons-2/icons/Loader2'
import { LogOut } from '@tamagui/lucide-icons-2/icons/LogOut'
import { Plus } from '@tamagui/lucide-icons-2/icons/Plus'
import { Search } from '@tamagui/lucide-icons-2/icons/Search'
import { Settings } from '@tamagui/lucide-icons-2/icons/Settings'
import { User } from '@tamagui/lucide-icons-2/icons/User'
import { Video } from '@tamagui/lucide-icons-2/icons/Video'
import { X } from '@tamagui/lucide-icons-2/icons/X'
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
  const IconComponent = iconRegistry[name]
  return (
    <IconComponent
      size={ICON_SIZE_PX[size]}
      color={color}
      strokeWidth={strokeWidth}
      aria-hidden={ariaHidden}
    />
  )
}

export { ICON_NAMES, type IconName, type IconProps, type IconSize } from './Icon.types'
