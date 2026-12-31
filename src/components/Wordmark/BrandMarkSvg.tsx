import { useTheme } from 'tamagui'
import { colorTokens } from '../../tokens'
import { BRAND_MARK_PATHS } from './BrandMarkPaths'

export { BRAND_MARK_PATHS }

/**
 * Web SVG component for the concentric Re:Joy brand mark.
 * Uses exact 0 0 116 116 viewBox with clipPath around (22, 21, 72, 72).
 */
export function BrandMarkSvg({
  size = 34,
  outerColor,
  innerColor,
  dotColor,
}: {
  size?: number
  outerColor?: string
  innerColor?: string
  dotColor?: string
}) {
  const theme = useTheme()
  const juniper = outerColor ?? (theme.juniper?.val as string | undefined) ?? colorTokens.deepJuniper
  const sage = innerColor ?? (theme.mistSage?.val as string | undefined) ?? colorTokens.mistSage
  const coral = dotColor ?? (theme.coral?.val as string | undefined) ?? colorTokens.coral

  return (
    <svg
      width={size}
      height={size}
      viewBox="20 19 76 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <path
        d={BRAND_MARK_PATHS.outer}
        stroke={juniper}
        strokeWidth="6.48"
        strokeLinecap="round"
      />
      <path
        d={BRAND_MARK_PATHS.inner}
        stroke={sage}
        strokeWidth="6.48"
        strokeLinecap="round"
      />
      <path d={BRAND_MARK_PATHS.dot} fill={coral} />
    </svg>
  )
}
