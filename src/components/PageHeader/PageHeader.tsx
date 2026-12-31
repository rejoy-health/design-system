import type { ReactNode } from 'react'
import { Text, View, XStack, YStack, isWeb, styled } from 'tamagui'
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
  /** Opt in to ScreenHeader. The screen layout uses actions as the trailing slot. */
  screen?: {
    tone?: 'flow' | 'live' | 'bare'
    align?: 'center' | 'left'
    content?: ReactNode
  }
}

export function PageHeader({
  eyebrow,
  title,
  meta,
  description,
  actions,
  onBack,
  backLabel,
  screen,
}: PageHeaderProps) {
  if (screen) {
    const { tone = 'flow', align = 'center', content } = screen
    const centered = align === 'center'
    const label = backLabel ?? 'Go back'
    return (
      <XStack
        render="header"
        alignItems="center"
        gap="$2"
        padding="$4"
        flexShrink={0}
        backgroundColor={tone === 'flow' ? (isWeb ? 'screenHeaderSurface' : 'backgroundApp') : tone === 'live' ? 'background' : 'transparent'}
        {...(isWeb && tone === 'flow' ? { style: { backdropFilter: 'blur(12px)' } } as Record<string, unknown> : {})}
        borderBottomWidth={tone === 'bare' ? 0 : 1}
        borderBottomColor="backgroundApp"
      >
        <View
          flexDirection="row"
          alignItems="center"
          flexShrink={0}
          minWidth={centered ? 40 : undefined}
        >
          {onBack ? (
            <View
              render="button"
              role="button"
              aria-label={label}
              onPress={onBack}
              {...(isWeb ? { type: 'button' } : { accessibilityLabel: label })}
              borderWidth={0}
              backgroundColor="transparent hover:backgroundSubtle press:backgroundHover"
              borderRadius="$pill"
              outlineColor="focus-visible:borderColor"
              outlineStyle="focus-visible:solid"
              outlineWidth="focus-visible:2px"
              padding={0}
              cursor="pointer"
              width={40}
              height={40}
              alignItems="center"
              justifyContent="center"
              marginLeft={-8}
            >
              <Icon name="chevron-left" size="lg" color="juniper" strokeWidth={1} />
            </View>
          ) : null}
        </View>
        <View
          flex={1}
          minWidth={0}
          flexDirection="row"
          alignItems="center"
          gap="$3"
          justifyContent={centered ? 'center' : 'flex-start'}
        >
          {content ?? (title ? (
            <Text
              fontFamily="$body"
              fontSize={10}
              fontWeight="700"
              textTransform="uppercase"
              letterSpacing={0.5}
              lineHeight="$xs"
              color="colorMuted"
              flexShrink={1}
              textAlign={centered ? 'center' : 'left'}
            >
              {title}
            </Text>
          ) : null)}
        </View>
        <View
          flexDirection="row"
          alignItems="center"
          justifyContent="flex-end"
          flexShrink={0}
          minWidth={centered ? 40 : undefined}
        >
          {actions}
        </View>
      </XStack>
    )
  }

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
            {backLabel ?? 'Back'}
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
