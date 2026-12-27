import type { ReactNode } from 'react'
import { Spinner, Text, View, isWeb, styled, type GetProps } from 'tamagui'
import type { SemanticColorToken } from '../../themes'
import { Icon, type IconName, type IconSize } from '../Icon'

export type ButtonVariant =
  | 'primary'
  | 'juniper'
  | 'secondary'
  | 'quiet'
  | 'ghost'
  | 'tertiary'
  | 'danger'

export type ButtonSize = 'sm' | 'md' | 'lg'
export type ButtonShape = 'rounded' | 'pill'

const ButtonFrame = styled(View, {
  name: 'Button',
  render: 'button',
  role: 'button',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '$2',
  borderStyle: 'solid',
  borderWidth: 1,
  borderColor: 'transparent',
  cursor: 'web:pointer',
  userSelect: 'none',
  transition: isWeb ? 'quick' : 'press',
  scale: isWeb ? 'press:0.985' : 'press:0.97',
  opacity: isWeb ? 1 : 'press:0.94',
  outlineColor: 'focus-visible:borderColor',
  outlineStyle: 'focus-visible:solid',
  outlineWidth: 'focus-visible:2px',
  outlineOffset: 'focus-visible:2px',

  variants: {
    variant: {
      primary: {
        backgroundColor: 'coral hover:coralHover press:coralPress',
        borderColor: 'transparent',
      },
      juniper: {
        backgroundColor: 'juniper hover:juniperHover press:juniperPress',
        borderColor: 'transparent',
      },
      secondary: {
        backgroundColor: 'transparent hover:backgroundHover press:backgroundPress',
        borderColor: 'juniper',
        borderWidth: 1.5,
      },
      quiet: {
        backgroundColor: 'background hover:backgroundSubtle press:backgroundHover',
        borderColor: 'borderColor',
      },
      ghost: {
        backgroundColor: 'transparent hover:backgroundSubtle press:backgroundHover',
        borderColor: 'transparent',
      },
      tertiary: {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
      },
      danger: {
        backgroundColor: 'background hover:coralSoft press:coralSoft',
        borderColor: 'coralBorder',
      },
    },
    size: {
      sm: {
        minHeight: '$sm',
        paddingHorizontal: '$3',
        paddingVertical: 6,
        borderRadius: '$sm',
      },
      md: {
        minHeight: '$md',
        paddingHorizontal: '$4',
        paddingVertical: 10,
        borderRadius: '$md',
      },
      lg: {
        minHeight: '$lg',
        paddingHorizontal: '$6',
        paddingVertical: 14,
        borderRadius: '$md',
      },
    },
    shape: {
      rounded: {},
      pill: {
        borderRadius: '$pill',
        paddingHorizontal: '$5',
      },
    },
    fullWidth: {
      true: {
        width: '100%',
      },
    },
    disabled: {
      true: {
        opacity: 0.5,
        cursor: 'web:not-allowed',
        pointerEvents: 'none',
      },
    },
  } as const,

  defaultVariants: {
    variant: 'primary',
    size: 'md',
    shape: 'rounded',
  },
})

const ButtonLabel = styled(Text, {
  name: 'ButtonLabel',
  fontFamily: '$body',
  fontWeight: '500',
  userSelect: 'none',

  variants: {
    variant: {
      primary: { color: '$onCoral' },
      juniper: { color: '$onJuniper' },
      secondary: { color: '$juniper' },
      quiet: { color: '$juniper' },
      ghost: { color: '$juniper' },
      tertiary: { color: 'colorMuted hover:coral' },
      danger: { color: '$colorDanger' },
    },
    size: {
      sm: { fontSize: '$sm', lineHeight: '$sm' },
      md: { fontSize: '$md', lineHeight: '$md' },
      lg: { fontSize: '$lg', lineHeight: '$lg' },
    },
  } as const,

  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
})

type ButtonFrameProps = GetProps<typeof ButtonFrame>

export interface ButtonProps
  extends Omit<ButtonFrameProps, 'children' | 'variant' | 'size' | 'shape' | 'fullWidth' | 'disabled'> {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  shape?: ButtonShape
  fullWidth?: boolean
  disabled?: boolean
  loading?: boolean
  icon?: IconName
  iconAfter?: IconName
  type?: 'button' | 'submit' | 'reset'
}

function getContentColor(variant: ButtonVariant): SemanticColorToken {
  if (variant === 'primary') return 'onCoral'
  if (variant === 'juniper') return 'onJuniper'
  if (variant === 'danger') return 'colorDanger'
  if (variant === 'tertiary') return 'colorMuted'
  return 'juniper'
}

const BUTTON_ICON_SIZE: Record<ButtonSize, IconSize> = {
  sm: 'xs',
  md: 'sm',
  lg: 'md',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  shape = 'rounded',
  fullWidth = false,
  loading = false,
  disabled = false,
  icon,
  iconAfter,
  type = 'button',
  onPress,
  ...rest
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading)
  const contentColor = getContentColor(variant)
  const iconSize = BUTTON_ICON_SIZE[size]
  const derivedLabel =
    typeof children === 'string' || typeof children === 'number'
      ? String(children)
      : undefined

  return (
    <ButtonFrame
      variant={variant}
      size={size}
      shape={shape}
      fullWidth={fullWidth}
      disabled={isDisabled}
      aria-busy={loading}
      onPress={isDisabled ? undefined : onPress}
      {...(isWeb
        ? ({ type } as Record<string, unknown>)
        : {
            accessible: true,
            accessibilityRole: 'button' as const,
            accessibilityLabel: derivedLabel,
            accessibilityState: { disabled: isDisabled, busy: loading },
          })}
      {...rest}
    >
      {loading ? (
        <Spinner size="small" color={contentColor} />
      ) : icon ? (
        <Icon name={icon} size={iconSize} color={contentColor} />
      ) : null}
      {typeof children === 'string' || typeof children === 'number' ? (
        <ButtonLabel variant={variant} size={size}>
          {children}
        </ButtonLabel>
      ) : (
        children
      )}
      {!loading && iconAfter ? (
        <Icon name={iconAfter} size={iconSize} color={contentColor} />
      ) : null}
    </ButtonFrame>
  )
}
