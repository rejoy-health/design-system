import type { ReactNode } from 'react'
import { Text, View, XStack, YStack } from 'tamagui'

export interface SectionHeadingProps {
  title: string
  description?: string
  action?: ReactNode
  level?: 2 | 3
  id?: string
}

export function SectionHeading({
  title,
  description,
  action,
  level = 2,
  id,
}: SectionHeadingProps) {
  return (
    <XStack
      marginBottom="$4"
      flexWrap="wrap"
      alignItems="flex-end"
      justifyContent="space-between"
      gap="$6"
    >
      <YStack flex={1} minWidth={0}>
        <Text
          id={id}
          render={level === 2 ? 'h2' : 'h3'}
          fontFamily="heading"
          fontSize={level === 2 ? '$md' : '$sm'}
          lineHeight={level === 2 ? '$md' : '$sm'}
          color="colorHeading"
        >
          {title}
        </Text>
        {description ? (
          <Text
            marginTop="$1"
            maxWidth={672}
            fontFamily="$body"
            fontSize="$sm"
            lineHeight="$md"
            color="colorMuted"
          >
            {description}
          </Text>
        ) : null}
      </YStack>
      {action ? <View flexShrink={0}>{action}</View> : null}
    </XStack>
  )
}
