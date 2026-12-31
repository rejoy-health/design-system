import { XStack } from 'tamagui'
import { BrandMarkNativeSvg } from './BrandMarkSvg.native'
import { WORDMARK_LETTER_PATHS } from './BrandMarkPaths'
import { WordmarkLetteringNativeSvg } from './WordmarkLetteringSvg.native'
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
      accessibilityRole={isDecorative ? undefined : 'image'}
      accessibilityLabel={isDecorative ? undefined : title}
    >
      {showMark ? <BrandMarkNativeSvg size={size} /> : null}
      <WordmarkLetteringNativeSvg height={letterHeight} width={letterWidth} />
    </XStack>
  )
}
