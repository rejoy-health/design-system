import { XStack } from 'tamagui'
import { BrandMarkSvg } from './BrandMarkSvg'
import { WORDMARK_LETTER_PATHS } from './BrandMarkPaths'
import { WordmarkLetteringSvg } from './WordmarkLetteringSvg'
import type { WordmarkProps } from './Wordmark.types'

export function Wordmark({
  size = 34,
  showMark = true,
  title = 'Re:Joy',
}: WordmarkProps) {
  const isDecorative = title === ''
  // Scale letterforms proportionally based on height/width ratio (309 : 169)
  const letterHeight = size
  const letterWidth = Math.round(
    (letterHeight * WORDMARK_LETTER_PATHS.viewWidth) / WORDMARK_LETTER_PATHS.viewHeight,
  )

  return (
    <XStack
      alignItems="center"
      gap={10}
      userSelect="none"
      role={isDecorative ? undefined : 'img'}
      aria-hidden={isDecorative || undefined}
      aria-label={isDecorative ? undefined : title}
    >
      {showMark ? <BrandMarkSvg size={size} /> : null}
      <WordmarkLetteringSvg height={letterHeight} width={letterWidth} />
    </XStack>
  )
}
