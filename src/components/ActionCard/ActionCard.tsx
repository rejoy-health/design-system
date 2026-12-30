import type { ReactNode } from 'react'
import { Text, XStack, YStack } from 'tamagui'
import { Badge, type BadgeVariant } from '../Badge'
import { Button, type ButtonVariant } from '../Button'
import { Card, type CardProps } from '../Card'

export interface ActionCardBadge {
  label: string
  variant?: BadgeVariant
}

export interface ActionCardAction {
  label: string
  onPress: () => void
  variant?: ButtonVariant
  disabled?: boolean
  loading?: boolean
}

export interface ActionCardProps extends Omit<CardProps, 'children'> {
  title: string
  badge?: ActionCardBadge
  description?: string
  meta?: string
  action?: ActionCardAction
  children?: ReactNode
}

export function ActionCard({
  title,
  badge,
  description,
  meta,
  action,
  children,
  padding = 'lg',
  ...rest
}: ActionCardProps) {
  return (
    <Card padding={padding} {...rest}>
      <YStack gap="$2">
        <XStack alignItems="flex-start" justifyContent="space-between" gap="$3">
          <Text
            flex={1}
            fontFamily="heading"
            fontSize="$md"
            lineHeight="$md"
            fontWeight="500"
            color="colorHeading"
          >
            {title}
          </Text>
          {badge ? (
            <Badge variant={badge.variant ?? 'sage'}>{badge.label}</Badge>
          ) : null}
        </XStack>

        {description ? (
          <Text fontFamily="$body" fontSize="$sm" lineHeight="$md" color="color">
            {description}
          </Text>
        ) : null}

        {meta ? (
          <Text
            fontFamily="$body"
            fontSize="$sm"
            lineHeight="$sm"
            fontWeight="500"
            color="colorMuted"
          >
            {meta}
          </Text>
        ) : null}

        {children}

        {action ? (
          <Button
            variant={action.variant ?? 'primary'}
            size="md"
            fullWidth
            marginTop="$2"
            disabled={action.disabled}
            loading={action.loading}
            onPress={action.onPress}
          >
            {action.label}
          </Button>
        ) : null}
      </YStack>
    </Card>
  )
}
