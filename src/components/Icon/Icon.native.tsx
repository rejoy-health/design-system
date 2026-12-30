import type { ComponentType } from 'react'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Home,
  Info,
  Layers,
  Loader2,
  LogOut,
  Menu,
  Mic,
  MicOff,
  Pencil,
  PhoneOff,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Square,
  Trash2,
  User,
  UserPlus,
  Users,
  Video,
  VideoOff,
  Volume2,
  Wrench,
  X,
  XCircle,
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
  'calendar-plus': CalendarPlus,
  check: Check,
  'check-circle': CheckCircle2,
  'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  copy: Copy,
  eye: Eye,
  'eye-off': EyeOff,
  home: Home,
  info: Info,
  layers: Layers,
  loader: Loader2,
  'log-out': LogOut,
  menu: Menu,
  mic: Mic,
  'mic-off': MicOff,
  pencil: Pencil,
  'phone-off': PhoneOff,
  play: Play,
  plus: Plus,
  'refresh-cw': RefreshCw,
  search: Search,
  settings: Settings,
  'shield-check': ShieldCheck,
  square: Square,
  trash: Trash2,
  user: User,
  'user-plus': UserPlus,
  users: Users,
  video: Video,
  'video-off': VideoOff,
  'volume-2': Volume2,
  wrench: Wrench,
  x: X,
  'x-circle': XCircle,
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
