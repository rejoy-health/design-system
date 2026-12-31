import { Path, Svg } from 'react-native-svg'
import { colorTokens } from '../../tokens'
import { WORDMARK_LETTER_PATHS } from './BrandMarkPaths'

export interface WordmarkLetteringNativeSvgProps {
  height: number
  width: number
}

/**
 * React Native SVG rendering bespoke official Re:Joy wordmark vector letterforms
 * ("Re:" in #3A3A3A ink, "Joy" in #F37061 coral).
 * Note on Shadow Parity: SVG feBlend / feComposite inner shadow filters are not supported
 * in React Native SVG runtimes; exact vector paths and brand colors are preserved faithfully.
 */
export function WordmarkLetteringNativeSvg({ height, width }: WordmarkLetteringNativeSvgProps) {
  const inkColor = colorTokens.wordmarkInk
  const coralColor = colorTokens.wordmarkCoral

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${WORDMARK_LETTER_PATHS.viewWidth} ${WORDMARK_LETTER_PATHS.viewHeight}`}
      fill="none"
    >
      {/* "Joy" — coral #F37061 */}
      <Path d={WORDMARK_LETTER_PATHS.joy} fill={coralColor} />
      {/* "Re:" — ink #3A3A3A */}
      <Path d={WORDMARK_LETTER_PATHS.re} fill={inkColor} />
    </Svg>
  )
}
