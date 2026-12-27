import type { ReactNode } from 'react'
import { Spinner, Text, YStack } from 'tamagui'
import { Wordmark } from '../Wordmark'

export interface LoadingScreenProps {
  /** Quiet tagline under the wordmark. */
  subtitle?: string
  /** Bottom status text announced to assistive tech. */
  statusText?: string
  /** Optional illustration slot (e.g. JoyIcon); defaults to a Spinner. */
  illustration?: ReactNode
  /** Whether to display the Re:Joy wordmark (default true). */
  showWordmark?: boolean
}

export function LoadingScreen({
  subtitle = 'A gentler way forward.',
  statusText = 'Preparing your space...',
  illustration,
  showWordmark = true,
}: LoadingScreenProps) {
  return (
    <YStack
      flex={1}
      width="100%"
      minHeight={320}
      backgroundColor="backgroundApp"
      padding="$6"
      alignItems="center"
      justifyContent="space-between"
      role="status"
      aria-live="polite"
    >
      <YStack flex={1} alignItems="center" justifyContent="center" gap="$4">
        {illustration ?? <Spinner size="large" color="colorHeading" />}
        {showWordmark ? <Wordmark size={36} /> : null}
        {subtitle ? (
          <Text
            fontFamily="$body"
            fontSize="$md"
            lineHeight="$md"
            color="colorMuted"
            textAlign="center"
          >
            {subtitle}
          </Text>
        ) : null}
      </YStack>

      {statusText ? (
        <Text
          fontFamily="$body"
          fontSize="$sm"
          lineHeight="$sm"
          color="colorMuted"
          textAlign="center"
          paddingBottom="$2"
        >
          {statusText}
        </Text>
      ) : null}
    </YStack>
  )
}
