import { Text, View, styled, type GetProps } from 'tamagui'

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'
export type AvatarTone = 'sandstone' | 'sage' | 'apricot'

const AvatarFrame = styled(View, {
  name: 'Avatar',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '$pill',
  flexShrink: 0,

  variants: {
    size: {
      sm: { width: 32, height: 32 },
      md: { width: 40, height: 40 },
      lg: { width: 56, height: 56 },
      xl: { width: 80, height: 80 },
    },
    tone: {
      sandstone: { backgroundColor: 'sandstone' },
      sage: { backgroundColor: 'mistSage' },
      apricot: { backgroundColor: 'apricot' },
    },
  } as const,

  defaultVariants: {
    size: 'md',
    tone: 'sandstone',
  },
})

const AvatarInitials = styled(Text, {
  name: 'AvatarInitials',
  fontFamily: 'heading',
  fontWeight: '500',
  color: 'juniper',
  userSelect: 'none',

  variants: {
    size: {
      sm: { fontSize: '$xs', lineHeight: '$xs' },
      md: { fontSize: '$sm', lineHeight: '$sm' },
      lg: { fontSize: '$lg', lineHeight: '$lg' },
      xl: { fontSize: '$md', lineHeight: '$md' },
    },
  } as const,

  defaultVariants: {
    size: 'md',
  },
})

type AvatarFrameProps = GetProps<typeof AvatarFrame>

export interface AvatarProps extends Omit<AvatarFrameProps, 'children' | 'size' | 'tone'> {
  /** One or two letters, e.g. "MT". */
  initials: string
  /** Warm palette background tone (default "sandstone"). */
  tone?: AvatarTone
  size?: AvatarSize
  /** Full name announced to screen readers. Omit when the name is already visible beside the avatar. */
  name?: string
}

export function Avatar({
  initials,
  tone = 'sandstone',
  size = 'md',
  name,
  ...rest
}: AvatarProps) {
  return (
    <AvatarFrame
      role={name ? 'img' : undefined}
      aria-label={name}
      aria-hidden={name ? undefined : true}
      size={size}
      tone={tone}
      {...rest}
    >
      <AvatarInitials size={size}>{initials}</AvatarInitials>
    </AvatarFrame>
  )
}
