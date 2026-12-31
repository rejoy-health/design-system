import { useId } from 'react'
import { colorTokens } from '../../tokens'
import { WORDMARK_LETTER_PATHS } from './BrandMarkPaths'

export interface WordmarkLetteringSvgProps {
  height: number
  width: number
}

/**
 * Web SVG rendering bespoke official Re:Joy wordmark vector letterforms
 * ("Re:" in #3A3A3A ink, "Joy" in #F37061 coral) with subtle warm inner shadow.
 */
export function WordmarkLetteringSvg({ height, width }: WordmarkLetteringSvgProps) {
  const rawId = useId()
  const uid = rawId.replace(/:/g, '')
  const clipId = `rejoy-wm-clip-${uid}`
  const joyFilterId = `rejoy-wm-joy-shadow-${uid}`
  const reFilterId = `rejoy-wm-re-shadow-${uid}`

  const inkColor = colorTokens.wordmarkInk
  const coralColor = colorTokens.wordmarkCoral

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${WORDMARK_LETTER_PATHS.viewWidth} ${WORDMARK_LETTER_PATHS.viewHeight}`}
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <g clipPath={`url(#${clipId})`}>
        {/* "Joy" — coral #F37061 with warm inner shadow */}
        <g filter={`url(#${joyFilterId})`}>
          <path d={WORDMARK_LETTER_PATHS.joy} fill={coralColor} />
        </g>
        {/* "Re:" — ink #3A3A3A with warm inner shadow */}
        <g filter={`url(#${reFilterId})`}>
          <path d={WORDMARK_LETTER_PATHS.re} fill={inkColor} />
        </g>
      </g>
      <defs>
        <filter
          id={joyFilterId}
          x="139.982"
          y="51.35"
          width="158.328"
          height="104.8"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1 0 0 0 0 0.854902 0 0 0 0 0.815686 0 0 0 0.25 0"
          />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow" />
        </filter>
        <filter
          id={reFilterId}
          x="5.5"
          y="51.5344"
          width="128.57"
          height="78.4"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="4" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1 0 0 0 0 0.854902 0 0 0 0 0.815686 0 0 0 0.25 0"
          />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow" />
        </filter>
        <clipPath id={clipId}>
          <rect
            width={WORDMARK_LETTER_PATHS.viewWidth}
            height="163"
            fill="white"
            transform="translate(0 6)"
          />
        </clipPath>
      </defs>
    </svg>
  )
}
