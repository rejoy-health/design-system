import { Text, XStack, useTheme } from 'tamagui'
import type { WordmarkProps } from './Wordmark.types'

export function Wordmark({
  size = 34,
  showMark = true,
  title = 'Re:Joy',
}: WordmarkProps) {
  const theme = useTheme()
  const juniper = theme.juniper?.val
  const coral = theme.coral?.val
  const isDecorative = title === ''

  return (
    <XStack
      alignItems="center"
      gap={10}
      userSelect="none"
      role={isDecorative ? undefined : 'img'}
      aria-hidden={isDecorative || undefined}
      aria-label={isDecorative ? undefined : title}
    >
      {showMark ? (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0, display: 'block' }}
        >
          <path
            d="M12.2 8.4A12.5 12.5 0 1 0 26.8 9.2"
            stroke={juniper}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="18" cy="14" r="3" fill={coral} />
          <path
            d="M12.5 22.8c1.5-2.6 3.4-4 5.5-4s4 1.4 5.5 4"
            stroke={juniper}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      ) : null}
      <Text
        fontFamily="$heading"
        fontSize={22}
        lineHeight={24}
        fontWeight="500"
        letterSpacing={-0.3}
      >
        <Text fontFamily="$heading" color="juniper">
          Re:
        </Text>
        <Text fontFamily="$heading" color="coral">
          Joy
        </Text>
      </Text>
    </XStack>
  )
}
