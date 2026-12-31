import type { ReactNode } from 'react'
import { Text, View, styled, type GetProps } from 'tamagui'
import type { SemanticColorToken } from '../../themes'
import { Icon, type IconName } from '../Icon'

export type AlertTone = 'error' | 'success' | 'calm' | 'warm'

const AlertFrame = styled(View, {
  name: 'Alert',
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: 10,
  paddingHorizontal: 14,
  paddingVertical: '$3',
  borderRadius: '$md',
  borderWidth: 1,
  borderStyle: 'solid',

  variants: {
    tone: {
      error: {
        backgroundColor: 'coralSoft',
        borderColor: 'coralBorder',
      },
      success: {
        backgroundColor: 'backgroundHover',
        borderColor: 'borderColor',
      },
      calm: {
        backgroundColor: 'backgroundApp',
        borderColor: 'borderColorSubtle',
      },
      warm: {
        backgroundColor: 'apricotSoft',
        borderColor: 'apricotBorder',
      },
    },
  } as const,

  defaultVariants: {
    tone: 'calm',
  },
})

const AlertText = styled(Text, {
  name: 'AlertText',
  flex: 1,
  fontFamily: '$body',
  fontSize: '$sm',
  lineHeight: '$sm',
  fontWeight: '400',

  variants: {
    tone: {
      error: { color: 'colorDanger' },
      success: { color: 'colorHeading' },
      calm: { color: 'colorHeading' },
      warm: { color: 'colorHeading' },
    },
  } as const,

  defaultVariants: {
    tone: 'calm',
  },
})

const DismissButton = styled(View, {
  name: 'AlertDismiss',
  padding: '$1',
  borderRadius: '$sm',
  cursor: 'pointer',
  transition: 'quick',
  backgroundColor: 'transparent hover:backgroundSubtle',
})

const DEFAULT_ICONS: Record<AlertTone, IconName> = {
  error: 'alert-circle',
  success: 'check-circle',
  calm: 'info',
  warm: 'info',
}

const ICON_COLORS: Record<AlertTone, SemanticColorToken> = {
  error: 'colorDanger',
  success: 'colorHeading',
  calm: 'colorHeading',
  warm: 'apricotInk',
}

type AlertFrameProps = GetProps<typeof AlertFrame>

export interface AlertProps extends Omit<AlertFrameProps, 'children' | 'tone'> {
  children: ReactNode
  tone?: AlertTone
  /** Override the default tone icon, or pass null to hide it. */
  icon?: IconName | null
  /** Optional dismiss handler; renders a trailing close button when provided. */
  onDismiss?: () => void
  /** Back-office NoticeBar visual treatment; keep status semantics. */
  appearance?: 'default'|'backoffice'
}

export function Alert({
  children,
  tone = 'calm',
  icon,
  onDismiss,
  appearance="default",
  ...rest
}: AlertProps) {
  const resolvedIcon = icon === undefined ? (appearance === "backoffice" && tone === "success" ? "check" : appearance === "backoffice" && tone === "error" ? "alert-triangle" : DEFAULT_ICONS[tone]) : icon

  return (
    <AlertFrame
      role={tone === 'error' ? 'alert' : 'status'}
      tone={tone}
      {...(appearance==="backoffice"?{paddingHorizontal:"$4",gap:"$3"}:{})}
      {...rest}
    >
      {resolvedIcon ? (
        <View paddingTop={2}>
          <Icon name={resolvedIcon} size="sm" color={ICON_COLORS[tone]} />
        </View>
      ) : null}
      {typeof children === 'string' || typeof children === 'number' ? (
        <AlertText tone={tone} {...(appearance==="backoffice"?{color:"color",fontSize:"$md",lineHeight:"$lg"}:{})}>{children}</AlertText>
      ) : (
        <View flex={1} minWidth={0}>
          {children}
        </View>
      )}
      {onDismiss ? (
        <DismissButton
          role="button"
          aria-label="Dismiss"
          onPress={onDismiss}
        >
          <Icon name="x" size="sm" color="colorMuted" />
        </DismissButton>
      ) : null}
    </AlertFrame>
  )
}
