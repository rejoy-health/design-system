import type { ReactNode } from 'react'
import { Text, View, styled, type GetProps } from 'tamagui'
import type { SemanticColorToken } from '../../themes'
import { Icon, type IconName } from '../Icon'

export type BadgeVariant = 'sage' | 'apricot' | 'muted' | 'juniper' | 'error'

const BadgeFrame = styled(View, {
  name: 'Badge',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  alignSelf: 'flex-start',
  display: 'web:inline-flex',
  gap: 6,
  paddingHorizontal: 10,
  paddingVertical: 3,
  borderRadius: '$pill',
  borderWidth: 1,
  borderStyle: 'solid',

  variants: {
    variant: {
      sage: {
        backgroundColor: 'sageBadgeBg',
        borderColor: 'borderColor',
      },
      apricot: {
        backgroundColor: 'apricotSoft',
        borderColor: 'apricotBorder',
      },
      muted: {
        backgroundColor: 'backgroundApp',
        borderColor: 'mutedBadgeBorder',
      },
      juniper: {
        backgroundColor: 'juniper',
        borderColor: 'juniper',
      },
      error: {
        backgroundColor: 'coralSoft',
        borderColor: 'coralBorder',
      },
    },
  } as const,

  defaultVariants: {
    variant: 'sage',
  },
})

const BadgeText = styled(Text, {
  name: 'BadgeText',
  fontFamily: '$body',
  fontSize: '$xs',
  lineHeight: '$xs',
  fontWeight: '500',

  variants: {
    variant: {
      sage: { color: 'juniper' },
      apricot: { color: 'apricotInk' },
      muted: { color: 'colorMuted' },
      juniper: { color: 'onJuniper' },
      error: { color: 'colorDanger' },
    },
  } as const,

  defaultVariants: {
    variant: 'sage',
  },
})

type BadgeFrameProps = GetProps<typeof BadgeFrame>

export interface BadgeProps extends Omit<BadgeFrameProps, 'children' | 'variant'> {
  children: ReactNode
  variant?: BadgeVariant
  icon?: IconName
}

function getBadgeIconColor(variant: BadgeVariant): SemanticColorToken {
  if (variant === 'apricot') return 'apricotInk'
  if (variant === 'muted') return 'colorMuted'
  if (variant === 'juniper') return 'onJuniper'
  if (variant === 'error') return 'colorDanger'
  return 'juniper'
}

export function Badge({
  children,
  variant = 'sage',
  icon,
  ...rest
}: BadgeProps) {
  return (
    <BadgeFrame variant={variant} {...rest}>
      {icon ? <Icon name={icon} size="xs" color={getBadgeIconColor(variant)} /> : null}
      {typeof children === 'string' || typeof children === 'number' ? (
        <BadgeText variant={variant}>{children}</BadgeText>
      ) : (
        children
      )}
    </BadgeFrame>
  )
}
