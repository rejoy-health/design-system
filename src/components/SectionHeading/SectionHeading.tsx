import type { ReactNode } from 'react'
import { Text, View, XStack, YStack } from 'tamagui'

export interface SectionHeadingProps {
  title: string
  description?: string
  action?: ReactNode
  level?: 2 | 3
  id?: string
  appearance?: 'patient' | 'therapist' | 'backoffice'
  size?: 'md'|'lg'
  spaced?:boolean
}

export function SectionHeading({
  title,
  description,
  action,
  level = 2,
  id,
  appearance='therapist',
  size,
  spaced=true,
}: SectionHeadingProps) {
  const sourceSize=size??(level===2?'lg':'md')
  const fontSize=appearance==='patient'?(sourceSize==='lg'?20:18):appearance==='backoffice'?(sourceSize==='lg'?20:18):(level===2?22:18)
  return (
    <XStack
      marginBottom={spaced?(appearance==="patient"?"$3":"$4"):0}
      flexWrap="wrap"
      alignItems="flex-end"
      justifyContent="space-between"
      gap="$6"
    >
      <YStack flex={1} minWidth={0}>
        <Text
          id={id}
          margin={0}
          render={level === 2 ? 'h2' : 'h3'}
          fontFamily="heading"
          fontSize={fontSize}
          fontWeight="400"
          lineHeight={fontSize>=22?"$md":"$sm"}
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
