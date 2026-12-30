import type { ReactNode } from 'react'
import { Text, View, XStack, YStack, styled } from 'tamagui'
import { Icon } from '../Icon'

const BackButton = styled(View, {
  name: 'PageHeaderBack',
  render: 'button',
  flexDirection: 'row',
  alignItems: 'center',
  alignSelf: 'flex-start',
  gap: 6,
  marginBottom: '$4',
  padding: 0,
  borderWidth: 0,
  backgroundColor: 'transparent',
  cursor: 'pointer',
})

export interface PageHeaderProps {
  eyebrow?: string
  title: string
  meta?: ReactNode
  description?: string
  actions?: ReactNode
  /** Router-agnostic back handler; renders a back button when provided. */
  onBack?: () => void
  backLabel?: string
}

export function PageHeader({
  eyebrow,
  title,
  meta,
  description,
  actions,
  onBack,
  backLabel = 'Back',
}: PageHeaderProps) {
  return (
    <YStack render="header" marginBottom="$8">
      {onBack ? (
        <BackButton onPress={onBack}>
          <Icon name="chevron-left" size="sm" color="colorMuted" />
          <Text
            fontFamily="$body"
            fontSize="$sm"
            fontWeight="500"
            color="colorMuted hover:coral"
          >
            {backLabel}
          </Text>
        </BackButton>
      ) : null}

      <XStack
        flexWrap="wrap"
        alignItems="flex-start"
        justifyContent="space-between"
        gap="$6"
      >
        <YStack flex={1} minWidth={0}>
          {eyebrow ? (
            <Text
              marginBottom={6}
              fontFamily="$body"
              fontSize="$xs"
              fontWeight="500"
              textTransform="uppercase"
              letterSpacing={0.6}
              color="colorMuted"
            >
              {eyebrow}
            </Text>
          ) : null}

          <Text
            render="h1"
            fontFamily="heading"
            fontSize="$xl"
            lineHeight="$xl"
            color="colorHeading"
          >
            {title}
          </Text>

          {meta ? (
            <View marginTop={10}>{meta}</View>
          ) : null}

          {description ? (
            <Text
              marginTop="$3"
              maxWidth={768}
              fontFamily="$body"
              fontSize="$lg"
              lineHeight="$lg"
              color="color"
            >
              {description}
            </Text>
          ) : null}
        </YStack>

        {actions ? (
          <XStack flexShrink={0} alignItems="center" gap="$3">
            {actions}
          </XStack>
        ) : null}
      </XStack>
    </YStack>
  )
}
