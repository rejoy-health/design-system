import type { ReactNode } from 'react'
import { Text, View, XStack, YStack } from 'tamagui'
import { Button, type ButtonVariant } from '../Button'
import { Icon, type IconName } from '../Icon'

export interface EmptyStateAction {
  label: string
  variant?: ButtonVariant
  loading?: boolean
  onPress: () => void
}

export interface EmptyStateProps {
  /** Optional custom illustration (e.g., JoyIcon). */
  illustration?: ReactNode
  /** Optional icon fallback when no custom illustration is provided. */
  icon?: IconName
  /** Primary title or message. */
  title: string
  /** Optional supporting description. */
  description?: string
  /** Tone for title emphasis. */
  tone?: 'default' | 'danger'
  /** Optional primary action button. */
  action?: EmptyStateAction
  /** Optional secondary action button. */
  secondaryAction?: EmptyStateAction
}

export function EmptyState({
  illustration,
  icon,
  title,
  description,
  tone = 'default',
  action,
  secondaryAction,
}: EmptyStateProps) {
  return (
    <YStack
      alignItems="center"
      justifyContent="center"
      paddingHorizontal="$6"
      paddingVertical="$8"
      gap="$3"
    >
      {illustration ? (
        <View marginBottom="$1">{illustration}</View>
      ) : icon ? (
        <View
          width={48}
          height={48}
          borderRadius="$pill"
          backgroundColor="backgroundSubtle"
          alignItems="center"
          justifyContent="center"
          marginBottom="$1"
        >
          <Icon
            name={icon}
            size="lg"
            color={tone === 'danger' ? 'colorDanger' : 'colorHeading'}
          />
        </View>
      ) : null}

      <Text
        fontFamily="heading"
        fontSize="$md"
        lineHeight="$md"
        fontWeight="500"
        color={tone === 'danger' ? '$colorDanger' : '$colorHeading'}
        textAlign="center"
      >
        {title}
      </Text>

      {description ? (
        <Text
          fontFamily="$body"
          fontSize="$md"
          lineHeight="$md"
          color="$colorMuted"
          textAlign="center"
          maxWidth={340}
        >
          {description}
        </Text>
      ) : null}

      {action || secondaryAction ? (
        <XStack gap="$3" marginTop="$2" flexWrap="wrap" justifyContent="center">
          {action ? (
            <Button
              variant={action.variant ?? 'secondary'}
              size="md"
              loading={action.loading}
              onPress={action.onPress}
            >
              {action.label}
            </Button>
          ) : null}
          {secondaryAction ? (
            <Button
              variant={secondaryAction.variant ?? 'ghost'}
              size="md"
              loading={secondaryAction.loading}
              onPress={secondaryAction.onPress}
            >
              {secondaryAction.label}
            </Button>
          ) : null}
        </XStack>
      ) : null}
    </YStack>
  )
}
